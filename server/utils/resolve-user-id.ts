import type { H3Event } from 'nitro/h3'
import { authError, getAuth } from '#server/utils/auth.ts'

/** The Notion User page of the acting member (`x-user-id`), for `User` relations and the caller's phone number. */
export default function (event: H3Event) {
  const { userPageId } = getAuth(event)
  if (!userPageId) throw authError(403, 'Forbidden', 'x-user-id', 'This organization member is not linked to a User in Notion.', 'no_linked_user')
  return userPageId
}
