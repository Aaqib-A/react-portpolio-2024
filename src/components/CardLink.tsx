import type { MouseEvent, ReactNode } from 'react'

interface CardLinkProps {
  href: string
  className?: string
  title?: string
  children: ReactNode
}

/**
 * A link that wraps a whole card or row and opens in a new tab.
 *
 * Pressing inside a link normally starts dragging the link, so its text can't be selected the way a
 * plain card's can. With dragging off and an explicit `user-select: text` (Chrome won't start a
 * selection inside a link without it), a press-and-drag selects text, and the click that ends the
 * selection doesn't open the link.
 */
export function CardLink({ href, className, title, children }: CardLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title={title}
      draggable={false}
      onClick={(e) => {
        if (endsSelection(e)) e.preventDefault()
      }}
      className={`select-text ${className ?? ''}`}
    >
      {children}
    </a>
  )
}

/** True when the click comes at the end of a drag that selected text in the link. */
function endsSelection(e: MouseEvent<HTMLAnchorElement>) {
  const selection = window.getSelection()
  return !!selection && !selection.isCollapsed && selection.containsNode(e.currentTarget, true)
}
