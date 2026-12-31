/**
 * Pictures of the front page hero, exported from Vivian's Figma file and compressed to WebP.
 * The blue tint of the portrait is part of the picture. The "mask" pictures only hold the shape
 * of the letters, so the background can be blurred inside them.
 */
import portrait from '../../assets/hero/portrait.webp'
import stolt from '../../assets/hero/stolt.webp'
import stoltMask from '../../assets/hero/stolt-mask.webp'
import vivian from '../../assets/hero/vivian.webp'
import vivianMask from '../../assets/hero/vivian-mask.webp'

export const heroPortrait = { src: portrait, width: 797, height: 1367 }

export const heroLetters = [
  { src: vivian, mask: vivianMask, width: 1750, height: 423 },
  { src: stolt, mask: stoltMask, width: 1749, height: 433 },
]
