import localFont from 'next/font/local'

// Two families are loaded:
//   - Cinzel             -> main headings (h1, h2) and .cinzel-font
//   - Plus Jakarta Sans  -> subheadings, body text and UI
// Both are variable fonts SELF-HOSTED from their official repositories
// (NDISCOVER/Cinzel and tokotype/PlusJakartaSans), one file each, with the OFL
// license alongside. The build must never depend on Google Fonts;
// `scripts/check-drift.mjs` rejects that loader under src/.
//
// next/font/local resolves `path` relative to THIS file, and every argument
// must be a literal (the compiler reads it statically).
export const cinzel = localFont({
  src: [{ path: '../app/fonts/cinzel/cinzel-wght.ttf', weight: '400 900', style: 'normal' }],
  display: 'swap',
  variable: '--font-cinzel',
  adjustFontFallback: 'Times New Roman',
})

export const plusJakartaSans = localFont({
  src: [
    {
      path: '../app/fonts/plus-jakarta-sans/plus-jakarta-sans-wght.woff2',
      weight: '200 800',
      style: 'normal',
    },
  ],
  display: 'swap',
  variable: '--font-jakarta',
  adjustFontFallback: 'Arial',
})
