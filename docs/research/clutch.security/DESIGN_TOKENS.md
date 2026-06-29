# clutch.security — Design Tokens (extracted)

Source: https://www.clutch.security/ (Next.js SSR, single CSS bundle fc1a5b9300d85e15.css)

## Color
- Primary blue (CTA / accent): #004DFF
- Accent orange: #FF7C17  (dark variant #CB5714)
- Ink / near-black: #191919, pure #000000
- Body gray: #878787
- Mist / section bg: #F5F5F5, #F9F9F9
- Borders: #DCDCDC, #D1D1D1
- Tints: #D9E4FF (blue), #E6C5F7 (purple)

## Type
- Family: Inter (next/font)
- Hero: ~72px / semibold / tight tracking
- Section H2: ~48px / semibold
- Body: 16–18px / gray

## Layout
- Max width: 7xl (1280px), px-6 gutters
- Section rhythm: py-28 (~7rem)
- Radius: pills (full) for buttons, 2xl-3xl for cards
- Font scale + Tailwind utility-driven (matches scaffold Tailwind v4)

## Assets
- 113 media files downloaded -> /public/images/clutch/
- Registry: src/lib/clutch-assets.ts
