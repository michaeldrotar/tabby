import { assets } from './content'
import type { ReactNode } from 'react'

export const CatFace = ({
  size,
  children,
}: {
  size: number
  children?: ReactNode
}) => (
  <svg viewBox="0 0 128 128" width={size} height={size} aria-hidden="true">
    <image href={assets.face} width="128" height="128" />
    {children}
  </svg>
)
