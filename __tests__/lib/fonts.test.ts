import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'

// Mock next/font/local so it echoes the call's configuration back out.
// next/jest's default mock returns literal "variable", which strips the
// data we care about (the configured CSS variable name and the src files).
jest.mock('next/font/local', () => ({
  __esModule: true,
  default: (config: Record<string, unknown>) => ({
    className: 'mock-className',
    style: { fontFamily: 'mock-family' },
    variable: config.variable,
    src: config.src,
    display: config.display,
  }),
}))

import { cinzel, plusJakartaSans } from '../../src/lib/fonts'

const ROOT = join(__dirname, '..', '..')
const SRC_DIR = join(ROOT, 'src')
// next/font/local resolves each `path` relative to the calling module.
const FONTS_MODULE_DIR = join(SRC_DIR, 'lib')

type LocalSrc = { path: string; weight: string; style: string }
type MockFont = { variable?: string; src?: LocalSrc[]; display?: string }

const fonts = [cinzel, plusJakartaSans] as unknown as MockFont[]

describe('fonts module exports', () => {
  it('exposes the two CSS variables with swap display', () => {
    expect(fonts.map((f) => f.variable)).toEqual(['--font-cinzel', '--font-jakarta'])
    expect(fonts.map((f) => f.display)).toEqual(['swap', 'swap'])
  })

  it('keeps each variable weight range in the normal style', () => {
    const faces = fonts.map((f) => f.src!.map(({ weight, style }) => ({ weight, style })))
    expect(faces).toEqual([
      [{ weight: '400 900', style: 'normal' }],
      [{ weight: '200 800', style: 'normal' }],
    ])
  })

  it('loads each variable family from one committed font file with its license', () => {
    for (const font of fonts) {
      expect(font.src).toHaveLength(1)
      const abs = resolve(FONTS_MODULE_DIR, font.src![0].path)
      expect(existsSync(abs)).toBe(true)
      // woff2 or TrueType magic number, not an LFS pointer or stub.
      expect(['774f4632', '00010000']).toContain(readFileSync(abs).subarray(0, 4).toString('hex'))
      expect(readFileSync(join(abs, '..', 'OFL.txt'), 'utf8')).toContain(
        'SIL Open Font License, Version 1.1'
      )
    }
  })
})

describe('no Google-hosted fonts', () => {
  const walk = (dir: string): string[] =>
    readdirSync(dir).flatMap((n) => {
      const full = join(dir, n)
      return statSync(full).isDirectory() ? walk(full) : [full]
    })

  // Same rule as check:drift's googleFontFindings: an import, re-export, dynamic
  // import or require of the module counts; naming it in a comment does not
  // (src/lib/fonts.ts explains in a comment why it is banned).
  const NEXT_FONT_GOOGLE =
    /\b(?:from|import|require)\s*\(?\s*(?:\/\*[^*]*\*+(?:[^/*][^*]*\*+)*\/\s*)*(['"])next\/font\/google(?:\/[^'"]*)?\1/g
  // Same scan as check:drift's commentSpans: one pass that tracks strings and
  // url(...), so a `//` or `/*` inside a string is not a comment. '...' and
  // "..." strings end at a line break, as in JS.
  const commentSpans = (body: string) => {
    const spans: Array<[number, number]> = []
    let i = 0
    while (i < body.length) {
      const ch = body[i]
      if (ch === '"' || ch === "'" || ch === '`') {
        i++
        while (i < body.length && body[i] !== ch && (ch === '`' || body[i] !== '\n')) {
          i += body[i] === '\\' ? 2 : 1
        }
        i++
      } else if (/^url\(/i.test(body.slice(i, i + 4))) {
        const end = body.indexOf(')', i)
        i = end === -1 ? body.length : end + 1
      } else if (ch === '/' && (body[i + 1] === '*' || body[i + 1] === '/')) {
        const end = body[i + 1] === '*' ? body.indexOf('*/', i + 2) : body.indexOf('\n', i)
        const stop = end === -1 ? body.length : body[i + 1] === '*' ? end + 2 : end
        spans.push([i, stop])
        i = stop
      } else i++
    }
    return spans
  }
  const inComment = (code: string, at: number) =>
    commentSpans(code).some(([start, stop]) => at >= start && at < stop)
  const flagged = (code: string) =>
    [...code.matchAll(NEXT_FONT_GOOGLE)].some((m) => !inComment(code, m.index ?? 0))

  it('never imports next/font/google anywhere under src/', () => {
    const offenders = walk(SRC_DIR)
      .filter((f) => /\.(tsx?|jsx?|mjs|cjs)$/.test(f))
      .filter((f) => flagged(readFileSync(f, 'utf8')))
      .map((f) => f.slice(ROOT.length + 1))
    expect(offenders).toEqual([])
  })

  it('applies that rule to imports but not to comments', () => {
    expect(flagged("import { Lato } from 'next/font/google'")).toBe(true)
    expect(flagged("const u = 'https://x.example'; import('next/font/google')")).toBe(true)
    expect(flagged("await import(/* webpackPrefetch: true */ 'next/font/google')")).toBe(true)
    expect(flagged("// import { Lato } from 'next/font/google'")).toBe(false)
    expect(flagged("const u = '//cdn.example'; import('next/font/google')")).toBe(true)
    expect(flagged("const x = 1// import('next/font/google')")).toBe(false)
    expect(flagged("const s = '/*'; import('next/font/google')")).toBe(true)
    expect(flagged("/*\n import { Lato } from 'next/font/google'\n*/")).toBe(false)
  })

  it('imports next/font/local in src/lib/fonts.ts', () => {
    const body = readFileSync(join(FONTS_MODULE_DIR, 'fonts.ts'), 'utf8')
    expect(body).toMatch(/from\s+['"]next\/font\/local['"]/)
  })
})
