import type { H3Event } from 'nitro/h3'
import { getAuth } from '#server/utils/auth.ts'

/** The organization's `Id` text (e.g. `modest-human-brands`), which storage is keyed by, for the organization in `x-org-id`. */
export default function (event: H3Event) {
  return getAuth(event).orgSlug
}
