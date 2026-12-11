import type { ElementType, ReactNode } from 'react'

type Props = {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  as?: 'div' | 'li' | 'p' | 'section'
}

/** Static wrapper. Content is visible immediately; no scroll-triggered motion. */
export default function Reveal({ children, className, as = 'div' }: Props) {
  const Tag = as as ElementType
  return <Tag className={className}>{children}</Tag>
}
