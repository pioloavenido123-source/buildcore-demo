import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router'

/**
 * Button — three variants:
 *   - primary:   orange fill, carbon ink (CTAs on carbon surfaces)
 *   - ghost:     transparent on dark, hairline border, concrete ink
 *                (secondary actions; pairs with primary on dark surfaces)
 *   - onLight:   concrete fill, carbon ink, used on concrete sections
 *   - link:      underline-on-hover, used inline in body copy
 *
 * Two render modes — render as <Link to="..."> via the `to` prop, or as a
 * real <button>/<a> via the standard `type` / `href` props. The renderer
 * picks the right tag from what is passed.
 *
 * Size scale is `md` (default) and `lg` for hero CTAs.
 */

type Variant = 'primary' | 'ghost' | 'onLight' | 'link'
type Size = 'md' | 'lg'

const BASE =
  'inline-flex items-center justify-center gap-2 font-semibold uppercase tracking-[0.16em] transition-colors duration-150 ease-out'

const SIZE: Record<Size, string> = {
  md: 'px-5 py-3 text-sm',
  lg: 'px-7 py-4 text-sm',
}

const VARIANT: Record<Variant, string> = {
  primary:
    'bg-orange text-carbon hover:bg-concrete hover:text-carbon focus-visible:bg-concrete focus-visible:text-carbon',
  ghost:
    'border border-concrete/30 bg-transparent text-concrete hover:border-orange hover:text-orange focus-visible:border-orange focus-visible:text-orange',
  onLight:
    'bg-carbon text-concrete hover:bg-orange hover:text-carbon focus-visible:bg-orange focus-visible:text-carbon',
  link: 'inline px-0 py-0 text-orange underline-offset-4 hover:underline hover:text-concrete',
}

function classesFor(variant: Variant, size: Size, extra: string | undefined): string {
  return `${BASE} ${SIZE[size]} ${VARIANT[variant]} ${extra ?? ''}`
}

export interface ButtonProps {
  'data-testid'?: string
  variant?: Variant
  size?: Size
  className?: string
  children: ReactNode
  to?: string
  href?: string
  type?: 'button' | 'submit' | 'reset'
  /** Optional id for the rendered element. */
  id?: string
  /** Optional aria-label override; defaults to children if they are text. */
  'aria-label'?: string
}

export function Button(props: ButtonProps) {
  const variant = props.variant ?? 'primary'
  const size = props.size ?? 'md'
  const cls = classesFor(variant, size, props.className)

  // Router link — typed subset of props only.
  if (props.to !== undefined) {
    const linkProps: LinkProps = {
      to: props.to,
      id: props.id,
      'aria-label': props['aria-label'],
      className: cls,
      children: props.children,
    }
    return <Link {...linkProps} data-testid={props['data-testid']}>{props.children}</Link>
  }

  // External anchor — typed subset.
  if (props.href !== undefined) {
    const anchorProps: ComponentPropsWithoutRef<'a'> = {
      href: props.href,
      id: props.id,
      'aria-label': props['aria-label'],
      className: cls,
      children: props.children,
    }
    return <a {...anchorProps} data-testid={props['data-testid']}>{props.children}</a>
  }

  // Plain <button>.
  const buttonProps: ComponentPropsWithoutRef<'button'> = {
    type: props.type ?? 'button',
    id: props.id,
    'aria-label': props['aria-label'],
    className: cls,
    children: props.children,
  }
  return <button {...buttonProps} data-testid={props['data-testid']}>{props.children}</button>
}
