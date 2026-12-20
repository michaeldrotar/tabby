import { createElement } from 'react'

export const CAT_EYE_RADIUS = 11.8

export const CatEye = ({
  x,
  y = 74.7,
  className,
}: {
  x: number
  y?: number
  className?: string
}) =>
  createElement(
    'g',
    { transform: `translate(${x} ${y})` },
    createElement(
      'g',
      { className },
      createElement('circle', { r: CAT_EYE_RADIUS, fill: '#031a39' }),
      createElement('circle', { r: 6.5, fill: '#0a1016' }),
      createElement('circle', { cx: -4, cy: -4, r: 2.3, fill: 'white' }),
    ),
  )
