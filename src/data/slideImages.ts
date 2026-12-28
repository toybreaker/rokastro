// Shared by Slide.astro (post pages) and PreloadHeroes.astro (listings), so the
// file warmed on a listing is exactly the one the post page asks for.
export const slideWidths = [800, 1280, 1920]

// Displayed photo widths: the container tops out at 1130px.
export const fullSizes = '(min-width: 1256px) 1130px, 94vw'
const smallGridSizes =
  '(min-width: 1256px) 367px, (min-width: 702px) 46vw, 94vw'
const bigGridSizes = '(min-width: 1256px) 558px, (min-width: 850px) 46vw, 94vw'

// Photos below the hero follow the grid set by the post's bodyClass.
export function gridSizes(bodyClass?: string | null) {
  if (bodyClass?.includes('grid_small')) return smallGridSizes
  if (bodyClass?.includes('grid_big')) return bigGridSizes
  return fullSizes
}
