/**
 * @jest-environment node
 */
import { execFileSync, spawnSync } from 'child_process'
import path from 'path'
import vercelConfig from '@/vercel.json'

// Vercel runs `ignoreCommand` in the app's Root Directory before building:
// exit 0 skips the build, exit 1 builds, and any other exit code fails the
// deployment. These run the real command against this checkout.
const appDir = path.join(__dirname, '..')

function ignoreExitCode(previousSha: string): number | null {
  return spawnSync('sh', ['-c', vercelConfig.ignoreCommand], {
    cwd: appDir,
    env: { ...process.env, VERCEL_GIT_PREVIOUS_SHA: previousSha },
  }).status
}

describe('vercel.json ignoreCommand', () => {
  it("builds a branch's first push, which has no previous deployment", () => {
    expect(ignoreExitCode('')).toBe(1)
  })

  it('builds, rather than failing, when the previous commit is gone from the clone', () => {
    expect(ignoreExitCode('deadbeef'.repeat(5))).toBe(1)
  })

  it('skips the build when nothing under the app changed since the previous commit', () => {
    const head = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: appDir }).toString().trim()
    expect(ignoreExitCode(head)).toBe(0)
  })
})
