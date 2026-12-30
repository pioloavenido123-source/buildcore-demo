import { PlaceholderPage } from '../components/PlaceholderPage'

/**
 * Contact placeholder — Stage 5 adds the contact form, which (SPEC.md hard
 * rule) never sends, stores or transmits anything: acknowledgement is local
 * component state, visibly labeled as demo behavior.
 */
export function ContactPage() {
  return (
    <PlaceholderPage
      title="Contact"
      stage="Stage 5"
      note="The contact form will be built here — it never sends anything (labeled demo behavior)."
    />
  )
}
