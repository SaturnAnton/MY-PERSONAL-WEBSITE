import type { ComponentPropsWithoutRef } from 'react'

/** Link a un altro sito: si apre in una nuova scheda senza passare window.opener. */
export default function ExternalLink(props: ComponentPropsWithoutRef<'a'>) {
  return <a {...props} target="_blank" rel="noopener noreferrer" />
}
