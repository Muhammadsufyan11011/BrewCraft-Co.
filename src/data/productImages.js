/**
 * HD product imagery (Unsplash — free for commercial use per Unsplash License).
 * High width + q=90 stays sharp on retina; fit=crop keeps cards consistent.
 */
export function hdImage(photoId, extraParams = '', width = 1600) {
  const base = `https://images.unsplash.com/${photoId}`;
  const core = `auto=format&w=${width}&q=90&fit=crop`;
  return extraParams ? `${base}?${core}&${extraParams}` : `${base}?${core}`;
}

/** Hero art — extra-wide for large viewports */
export const heroCoffeeImage = hdImage('photo-1497935586351-b67a49e012bf', 'crop=entropy', 2400);
export const heroCoffeeImageAlt = 'Warm overhead view of roasted coffee beans';
