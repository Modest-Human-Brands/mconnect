import { useRuntimeConfig } from 'nitro/runtime-config'
import notion from '#server/utils/notion.ts'

// Organization slugs never change once set, so a slug -> page id cache is safe for the process lifetime.
const pageIdBySlug = new Map<string, Promise<string>>()

/** Resolves an organization slug (the page's `Id` text) to its Notion page id, for calls that need `x-org-id`. */
export default function (slug: string) {
  let pageId = pageIdBySlug.get(slug)
  if (!pageId) {
    pageId = (async () => {
      const raw = useRuntimeConfig().private.notionDbId as string
      const source = raw ? (JSON.parse(raw) as Record<string, string | undefined>).organization : undefined
      if (!source) throw new Error('NOTION_DB_ID has no "organization" data source')
      const { results } = await notion.dataSources.query({ data_source_id: source, filter: { property: 'Id', rich_text: { equals: slug } }, page_size: 1 })
      if (!results[0]) throw new Error(`No organization has the Id "${slug}"`)
      return results[0].id
    })()
    pageId.catch(() => pageIdBySlug.delete(slug)) // do not cache failures
    pageIdBySlug.set(slug, pageId)
  }
  return pageId
}
