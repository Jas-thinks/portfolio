import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
  className?: string
  max?: number
  lift?: number
}

/** Layout wrapper kept so existing cards do not need to change. No tilt or glare. */
export default function Tilt({ children, className = '' }: Props) {
  return <div className={className}>{children}</div>
}
