import { useRuntimeConfig } from 'nitro/runtime-config'
import { defineEventHandler, HTTPError, readValidatedBody } from 'nitro/h3'
import { z } from 'zod'
import http from '#server/utils/http.ts'
import apiKeyHeaders from '#server/utils/api-key.ts'
import resolveOrgSlug from '#server/utils/resolve-org-slug.ts'
import notion from '#server/utils/notion.ts'
import notionNormalizeId from '#server/utils/notion-normalize-id.ts'
import type { NotionDB } from '~/server/types'

const bodySchema = z.object({
  from: z.string(),
  to: z.string(),
  subject: z.string(),
  text: z.string().optional(),
  html: z.string().optional(),
  direction: z.enum(['inbound', 'outbound']).default('inbound'),
  date: z.iso.datetime({ offset: true }).optional(),
})

export default defineEventHandler(async (event) => {
  try {
    const orgSlug = resolveOrgSlug(event)
    const { from, to, subject, text, html, direction, date } = await readValidatedBody(event, bodySchema)

    const config = useRuntimeConfig()
    const notionDbId = JSON.parse(config.private.notionDbId) as NotionDB

    // The contact is the other party: the sender of inbound mail, the first recipient of outbound mail.
    const counterparty = direction === 'outbound' ? to.split(',')[0]!.trim() : from

    const emailMatch = counterparty.match(/<([^>]+)>/)
    const rawEmail = emailMatch ? emailMatch[1] : counterparty

    const nameMatch = counterparty.match(/^"?(.*?)"?\s*</)
    const fallbackName = rawEmail.split('@')[0]
    const pocPerson = nameMatch && nameMatch[1].trim() ? nameMatch[1].trim() : fallbackName

    console.log(
      JSON.stringify(
        {
          brand: 'Unknown',
          company: 'Unknown',
          email: rawEmail.toLowerCase().trim(),
          address: 'Unknown',
          pocPerson,
          status: 'Active',
        },
        null,
        2
      )
    )

    const { contactId } = await http('/api/contacts', {
      baseURL: config.public.connectUrl,
      headers: apiKeyHeaders(orgSlug),
      method: 'PUT',
      body: {
        brand: 'Unknown',
        company: 'Unknown',
        email: rawEmail.toLowerCase().trim(),
        address: 'Unknown',
        pocPerson,
        status: 'Active',
      },
    })

    const emailPage = await notion.pages.create({
      parent: { data_source_id: notionDbId.email },
      properties: {
        Title: {
          title: [{ text: { content: subject || 'No Subject' } }],
        },
        Content: {
          rich_text: [{ text: { content: (text || 'HTML content only').slice(0, 2000) } }],
        },
        Status: {
          status: { name: direction === 'outbound' ? 'Sent' : 'Received' },
        },
        Direction: {
          select: { name: direction === 'outbound' ? 'Outbound' : 'Inbound' },
        },
        Timestamp: {
          date: { start: date ?? new Date().toISOString() },
        },
        ...(contactId ? { Contact: { relation: [{ id: notionNormalizeId(contactId) }] } } : {}),
      },
    })

    return {
      success: true,
      interactionId: emailPage.id,
    }
  } catch (error: any) {
    console.error('API connect/text/email/receive POST', error)

    if (error instanceof Error && 'statusCode' in error) {
      throw error
    }

    throw new HTTPError({
      statusCode: 500,
      statusMessage: 'Failed to process incoming email.',
    })
  }
})
