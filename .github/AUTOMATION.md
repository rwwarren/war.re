# Code coverage

Coverage uploads to Codecov under per-source flags (see `codecov.yml`); each
upload step lives in `ci.yml`:

- **`ryan`** — `subdomains/ryan` runs Jest with `--coverage`, uploading
  `coverage/lcov.info`.
- **`main`** — `main/` runs Jest with `--coverage` (`yarn test:coverage`),
  uploading `coverage/lcov.info`.
- **`main-e2e`** — supplements the `main` unit coverage with Playwright V8
  coverage of what the browser actually executes. `yarn e2e:coverage`
  (`COVERAGE=1`) collects V8 coverage during the smoke run, maps it back to
  source via `monocart-coverage-reports` (`main/e2e/fixtures.ts` +
  `global-setup`/`global-teardown`), and writes `main/coverage/e2e/lcov.info`.
  Source maps are emitted by `productionBrowserSourceMaps` in `next.config.js`;
  the report is scoped to `pages/`/`components/`/`lib/` source files.

## One-time setup

Add `CODECOV_TOKEN` to the repo secrets so the upload authenticates:
`Settings → Secrets and variables → Actions → New repository secret`. Get the
token from [codecov.io](https://codecov.io) after connecting this repo. The
upload step does not fail CI if the token is missing, but coverage will not be
reported until it is set.

# Dependabot automation

This repo fully automates dependency updates end to end:

1. **PR opened** — Dependabot opens grouped PRs on a weekly schedule
   (`.github/dependabot.yml`). Minor and patch updates are grouped per app.
2. **Build tested** — `ci.yml` runs `format:check`, `lint`, `typecheck`, and
   `build` for each affected app.
3. **UI tested** — the same CI jobs build the static export and run Playwright
   smoke tests against it (`yarn e2e`) for both `main` and `subdomains/ryan`.
4. **Auto-merged** — `dependabot-auto-merge.yml` enables GitHub native
   auto-merge for **minor and patch** updates. GitHub squash-merges the PR
   automatically once all required checks pass. **Major** version bumps are
   left open for manual review.

## One-time repository setup

The auto-merge workflow enables GitHub's native auto-merge, which only takes
effect when these repo settings are in place. They are configured in the
GitHub UI / API, not in code, so they must be set once by a maintainer.

### 1. Allow auto-merge

`Settings > General > Pull Requests > Allow auto-merge` ✅

### 2. Protect `main` and require the CI check

`Settings > Branches > Add branch ruleset` (or classic branch protection) for
`main`:

- Require a pull request before merging
- **Require status checks to pass before merging**, and select **`CI Passed`**
  as the required check.

`CI Passed` is the aggregate gate in `ci.yml`; it always runs and only succeeds
when every build + UI test job that ran has passed (skipped jobs for untouched
apps are allowed). Requiring this single check is what holds the auto-merge
until the build and UI tests are green.

### CLI equivalents

```bash
# Allow auto-merge on the repo
gh api -X PATCH repos/rwwarren/war.re -f allow_auto_merge=true

# Require the CI Passed check on main (classic branch protection)
gh api -X PATCH repos/rwwarren/war.re/branches/main/protection \
  -F required_status_checks.strict=true \
  -F 'required_status_checks.checks[][context]=CI Passed' \
  -F enforce_admins=false \
  -F required_pull_request_reviews= \
  -F restrictions=
```

## PR preview screenshots

Same-repo PRs (the owner's branches and Dependabot) get desktop + mobile
screenshots of both apps' `/n` page as an auto-updating inline comment. **Fork
PRs are deliberately excluded** — their capture job is skipped, so untrusted
fork code is never built or run by this automation. Two workflows implement it;
the commenting path depends on whether the PR's token can write:

- `pr-screenshots.yml` — runs on `pull_request` for **same-repo PRs only**,
  builds both apps and captures screenshots via `scripts/screenshot.mjs`. For
  the owner's own branches the token is writable, so it publishes the inline
  comment directly via `scripts/post-screenshots.sh` — including on the PR that
  first adds this workflow. It also uploads the screenshots as an artifact.
- `pr-screenshots-comment.yml` — handles **Dependabot PRs**, whose token in the
  workflow above is read-only. It runs on `workflow_run` from the default branch
  (trusted base context, write token, never checks out PR code), downloads the
  artifact, and posts the comment. Human same-repo PRs are excluded here so no
  comment is posted twice. As defense in depth it validates the artifact's PR
  number and binds it to the built commit's SHA.

Both paths share `scripts/post-screenshots.sh`, which commits the images to the
orphan `pr-screenshots` branch and posts/updates a single sticky comment.
`pr-screenshots-cleanup.yml` deletes a PR's images from that branch when the PR
closes, so it does not accumulate old screenshots.

### Keeping Vercel and branches tidy

- Each app is its own Vercel project, and a push used to build both. The
  `ignoreCommand` in each `vercel.json` skips the build when nothing under that
  app's directory has changed since the branch's last successful deployment
  (`VERCEL_GIT_PREVIOUS_SHA`). A branch's first push always builds, and so does
  any push where that commit is gone from the clone (a force-pushed or
  rebased branch, such as a Dependabot rebase, or a branch recreated after its
  PR merged). The command exits 1 there: Vercel fails the deployment on any
  exit code but 0 (skip) and 1 (build), and a bare `git diff` against a
  missing commit exits 128. `__tests__/vercelIgnore.test.ts` in each app runs
  the real command against each case.
- The `pr-screenshots` branch holds no app, so Vercel must not try to deploy it.
  `git.deploymentEnabled` in `main/vercel.json` and `subdomains/ryan/vercel.json`
  disables that branch for both Vercel projects, and `post-screenshots.sh` writes
  the same configs onto the branch itself (which also makes the projects' Root
  Directories exist, avoiding the "Root Directory does not exist" build error).
- Enable **Settings → General → Pull Requests → Automatically delete head
  branches** so merged `claude/*` and Dependabot branches are removed instead of
  lingering. (`gh api -X PATCH repos/rwwarren/war.re -f delete_branch_on_merge=true`)

Notes:

- Inline images are served from `raw.githubusercontent.com`, which **requires
  the repo to be public**. For a private repo, read the screenshots from the
  `pr-screenshots` artifact on the "PR screenshots" run instead.
- The same-repo path also needs **Settings → Actions → General → Workflow
  permissions = Read and write** so the `GITHUB_TOKEN` can comment.
- Dependabot/fork screenshots only start appearing once this is merged to
  `main`, because `workflow_run` workflows execute from the default branch.
- The `pr-screenshots` branch is data only — exclude it from branch protection.

## Tuning the policy

- **Merge scope** — edit the `if:` condition in
  `dependabot-auto-merge.yml`. Add `version-update:semver-major` to also
  auto-merge majors, or drop `semver-minor` to auto-merge patches only.
- **Schedule / grouping** — edit `.github/dependabot.yml`.
