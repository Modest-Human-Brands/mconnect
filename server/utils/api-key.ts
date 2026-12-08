import { useRuntimeConfig } from 'nitro/runtime-config'

/**
 * Headers for the service calling its own protected `system` API (see server/middleware/auth.ts): the API key and
 * the Notion page ID of the organization the work is for. There is no member.
 */
export default function (orgId: string) {
  return { 'x-api-key': useRuntimeConfig().private.apiKey as string, 'x-org-id': orgId }
}
