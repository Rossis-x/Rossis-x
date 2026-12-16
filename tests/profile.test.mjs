import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')
const read = rel => fs.readFileSync(path.join(ROOT, rel), 'utf8')

const zh = read('README.md')
const en = read('README.en.md')
const snakeYml = read('.github/workflows/snake.yml')
const metricsYml = read('.github/workflows/metrics.yml')
const manifest = JSON.parse(read('assets/manifest.json'))

test('required local assets exist', () => {
  for (const item of manifest.assets) {
    const abs = path.join(ROOT, item.path)
    assert.ok(fs.existsSync(abs), `Missing asset: ${item.path}`)
    assert.ok(fs.statSync(abs).size > 0, `Empty asset: ${item.path}`)
  }
})

test('both READMEs use jassdingk identity, slogan, email, and soft-gold + ice-blue palette', () => {
  assert.match(zh, /不为空想家，只做行动派/)
  assert.match(en, /Not a dreamer, always a builder/)
  for (const [name, content] of [['README.md', zh], ['README.en.md', en]]) {
    assert.match(content, /jassdingk\/jassdingk\/output\/github-contribution-grid-snake\.svg/, `${name}: snake svg owner`)
    assert.match(content, /jassdingk\/jassdingk\/output\/metrics\.left\.svg/, `${name}: metrics.left owner`)
    assert.match(content, /jassdingk\/jassdingk\/output\/metrics\.right\.svg/, `${name}: metrics.right owner`)
    assert.match(content, /2943404064@qq\.com/, `${name}: email`)
    assert.match(content, /color=E8D090/, `${name}: dark soft-gold typing color`)
    assert.match(content, /color=B08D44/, `${name}: light soft-gold typing color`)
    assert.match(content, /6ec1e4/, `${name}: ice-blue badge`)
    assert.match(content, /d4b46a/, `${name}: soft-gold badge`)
    assert.match(content, /js,ts,nodejs,py,rust,cpp/, `${name}: requested core 6 skill icons`)
    assert.doesNotMatch(content, /1661715118@qq\.com/, `${name}: no leaked reference email`)
    assert.doesNotMatch(content, /Fish-under-sea\/Fish-under-sea\/output/, `${name}: no reference output branch`)
    assert.doesNotMatch(content, /nodehtml/, `${name}: no broken skillicons slug`)
  }
})

test('workflows share concurrency group and preserve output branch artifacts', () => {
  assert.match(snakeYml, /group:\s*profile-artifacts/)
  assert.match(metricsYml, /group:\s*profile-artifacts/)
  assert.match(snakeYml, /git fetch --depth=1 origin output/)
  assert.match(snakeYml, /keep_history:\s*true/)
  assert.match(metricsYml, /METRICS_TOKEN/)
  assert.match(metricsYml, /metrics\.left\.svg/)
  assert.match(metricsYml, /metrics\.right\.svg/)
})
