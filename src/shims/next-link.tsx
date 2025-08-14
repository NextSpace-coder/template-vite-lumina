import React from 'react'
import { Link as RouterLink, type LinkProps as RouterLinkProps } from 'react-router-dom'

export type NextLinkProps = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  href: RouterLinkProps['to']
}

export default function Link({ href, children, ...rest }: NextLinkProps) {
  return (
    <RouterLink to={href as RouterLinkProps['to']} {...rest}>
      {children}
    </RouterLink>
  )
}
