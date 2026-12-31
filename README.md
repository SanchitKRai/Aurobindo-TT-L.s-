# Life Sciences · Semester IV timetable

Sri Aurobindo College, University of Delhi · B.Sc. Life Sciences

The Figma Make redesign uses React, TypeScript, Vite and Tailwind CSS. The calendar illustration is inline SVG. Times follow Asia/Kolkata.

## Development

Use Node 22.12+ and pnpm 10. Run `pnpm install --frozen-lockfile`, then `pnpm dev`. Run `pnpm build` to type-check and generate the static site in `dist/`. Vercel serves this directory.

## Using the timetable

Select your DSE to see shared classes and your elective. **All** lists alternatives together. The clock and Today and Now indicators follow Indian Standard Time.

| DSE | Theory at 12:15–13:15 | Friday practical |
| --- | --- | --- |
| Botany · Industrial & Environmental Microbiology | Monday, Thursday | 13:15–17:15 |
| Zoology · Cell Growth & Regulation | Monday, Wednesday, Thursday | 08:15–10:15 |
| Chemistry · Polymers, Dyes & Natural Products | Monday, Wednesday | 13:15–17:15 |

## Schedule notes

The original Semester IV college grid takes precedence over the simplified chart. Tuesday's Botany practical changes faculty at 10:15. Friday's Botany practical lists AKM until 15:15 and MMG afterward. Faculty initials follow the grid. Confirm your VAC room with your group. The grid does not specify Apiculture rooms.

Edit the days array in src/App.tsx. Each slot uses minutes since midnight and ends exclusively. Set a course track only for electives. EVS rooms and teachers still need confirmation.
