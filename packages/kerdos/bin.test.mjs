import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

const bin = fileURLToPath(new URL('./bin.js', import.meta.url))
const own = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'))
const cli = JSON.parse(readFileSync(new URL('../cli/package.json', import.meta.url), 'utf8'))
const run = (...args) => execFileSync('node', [bin, ...args], { encoding: 'utf8' })

test('versions stay in lockstep with @kerdosui/cli', () => {
  assert.equal(own.version, cli.version)
})

test('runs the CLI and reports its version', () => {
  assert.equal(run('--version').trim(), cli.version)
})

test('shows every command in help', () => {
  const help = run('--help')
  for (const command of ['init', 'add', 'list', 'diff', 'update']) assert.match(help, new RegExp(command))
})

test('is named kerdos and exposes only the kerdos bin', () => {
  assert.equal(own.name, 'kerdos')
  assert.deepEqual(Object.keys(own.bin), ['kerdos'])
})
