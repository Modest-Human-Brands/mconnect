import { defineEventHandler } from 'nitro/h3'
import { useRuntimeConfig } from 'nitro/runtime-config'
import { assertApiKey, matchesSecret, resolveAuth, type RouteKind } from '#server/utils/auth.ts'

/**
 * Which check each route needs; the first match wins and every other /api/ route is `user`.
 * - public: cannot send an x-api-key, each protected another way or public by design
 * - system: machine-to-machine, so an organization (`x-org-id`) but no member (the mail sync task)
 */
const ROUTES: [RegExp, RouteKind][] = [
  [/^\/api\/health$/, 'public'],
  [/^\/api\/track\//, 'public'], // opened by email recipients' mail clients
  [/^\/api\/interaction\/phone\/status$/, 'public'], // LiveKit webhook, verified by its signed Authorization header
  [/^\/api\/email\/accounts\/oauth\/[^/]+\/callback$/, 'public'], // provider redirect, verified by a one-time state
  [/^\/api\/interaction\/(sms|whatsapp)\/template\/preview$/, 'public'], // WebSocket: browsers cannot set headers on it
  [/^\/api\/interaction\/email\/receive$/, 'system'],
  [/^\/api\/contacts$/, 'system'], // also called by the receive routes for the sender's contact
  [/^\/api\//, 'user'],
]

// Inbound provider webhooks: providers rarely send custom headers, so these also accept the webhook secret as
// `?secret=` and the organization's Notion page ID as `?org=` (set both in the provider's webhook URL). No member.
const WEBHOOK_ROUTES = [/^\/api\/interaction\/(sms|whatsapp)\/receive$/]

export default defineEventHandler(async (event) => {
  const url = new URL(event.req.url)
  const { pathname } = url
  if (!pathname.startsWith('/api/') || event.req.method === 'OPTIONS') return

  if (WEBHOOK_ROUTES.some((route) => route.test(pathname))) {
    const { apiKey, webhookSecret } = useRuntimeConfig().private as { apiKey: string; webhookSecret: string }
    if (!matchesSecret(url.searchParams.get('secret'), webhookSecret)) assertApiKey(event, apiKey)
    event.context.auth = await resolveAuth(event, 'system', url.searchParams.get('org'))
    return
  }

  const kind = ROUTES.find(([pattern]) => pattern.test(pathname))?.[1] ?? 'user'
  if (kind === 'public') return
  assertApiKey(event, useRuntimeConfig().private.apiKey as string | undefined)
  event.context.auth = await resolveAuth(event, kind)
})
