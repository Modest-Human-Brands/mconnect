import Component from './component.vue'
import registerTemplate from '#server/utils/template-registry-email.ts'
import { z } from 'zod'
import { BRAND_LOGO_URL } from '#server/utils/brand.ts'

export const shootContractSchema = z.object({
  recipient: z.object({
    name: z.string(),
    role: z.string(),
  }),
  project: z.object({
    title: z.string(),
    quoteNumber: z.string(),
    quoteDate: z.date(),
    shootDate: z.date(),
    shootLocation: z.string(),
    callTime: z.iso.time(),
  }),
  totalAmount: z.number(),
  link: z.string(),
  tracking: z
    .object({
      emailId: z.string(),
      baseUrl: z.url().optional(),
    })
    .optional(),
  organization: z.object({
    id: z.string(),
    name: z.string(),
    legalName: z.string(),
    entityType: z.enum(['LLP', 'Private Limited', 'Proprietorship']),
    tradeRelationship: z.enum(['Primary', 'Trading As', 'Operating Division', 'Wholly-Owned Subsidiary', 'Special Purpose Vehicle']),
    gstin: z.string().optional(),
    pan: z.string().optional(),
    address: z.string(),
    foundedYear: z.number(),
    accountDetails: z.object({
      accountName: z.string(),
      accountNumber: z.number(),
      bankName: z.string(),
      ifscCode: z.string(),
    }),
    branding: z.object({
      logo: z.string(),
      color: z.object({
        primary: z.string(),
        accent: z.string(),
      }),
      font: z.string(),
    }),
    website: z.string().optional(),
    phone: z.string().optional(),
    contactEmail: z.email(),
    billingEmail: z.email(),
    whatsapp: z.string().optional(),
    socials: z.record(z.any(), z.any()).optional(),
    primaryContactId: z.string(),
    organizationMemberIds: z.array(z.string()),
    createdAt: z.string(),
    updatedAt: z.string(),
  }),
})

export type ShootContractPayload = z.infer<typeof shootContractSchema>

const placeholders: ShootContractPayload = {
  recipient: {
    name: 'Production Partner',
    role: 'Creative Director / Lead Specialist',
  },
  project: {
    title: 'Commercial Campaign Production & Visual Asset Pipeline',
    quoteNumber: 'MHB-CTR-2026-089',
    quoteDate: new Date(),
    shootDate: new Date(),
    shootLocation: 'Production Studio & On-Location Stage',
    callTime: '08:00 AM',
  },
  totalAmount: 150_000,
  link: 'https://modesthumanbrands.com',
  tracking: {
    emailId: '',
    baseUrl: 'http://localhost:3001',
  },
  organization: {
    id: 'modest-human-brands',
    name: 'Modest Human Brands',
    legalName: 'Modest Human Brands LLP',
    entityType: 'LLP',
    tradeRelationship: 'Primary',
    gstin: undefined,
    pan: 'ABCDE0123F',
    address: '17 NO, N S Road,harinavi Beltola, South 24 Parganas, West Bengal, India',
    foundedYear: 2025,
    accountDetails: {
      accountName: 'Modest Human Brands LLP',
      accountNumber: 1_234_567_890,
      bankName: 'HDFC Bank',
      ifscCode: 'HDFC0001234',
    },
    website: 'https://modesthumanbrands.com',
    contactEmail: 'contact@modesthumanbrands.com',
    billingEmail: 'billing@modesthumanbrands.com',
    primaryContactId: 'contact-1',
    organizationMemberIds: ['member-1'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    branding: {
      logo: BRAND_LOGO_URL,
      color: {
        primary: '#111827',
        accent: '#5945EA',
      },
      font: 'Exo2',
    },
    phone: '+919999999999',
    whatsapp: '+919999999999',
    socials: {
      instagram: 'https://www.instagram.com/modesthumanbrands/',
      facebook: 'https://facebook.com/modesthumanbrands',
      linkedin: 'https://linkedin.com/company/modest-human-brands',
      youtube: 'https://www.youtube.com/@modesthumanbrands',
    },
  },
}

registerTemplate({
  id: 'shoot-contract',
  label: 'Shoot Contract',
  description: 'The formal agreement or legal document outlining scope, terms, and obligations between parties.',
  schema: shootContractSchema,
  placeholders,
  subject: (rawData: ShootContractPayload) => {
    const pName = rawData?.project.title || placeholders.project.title
    const orgName = rawData?.organization?.name || placeholders.organization.name
    return `Talent Agreement for ${pName} - ${orgName}`
  },
  component: Component,
  transformPayload: (rawData: ShootContractPayload) => {
    const p = placeholders
    const org = rawData?.organization || {}
    const emailId = rawData?.tracking?.emailId || p.tracking?.emailId || 'unassigned-email'
    const baseUrl = rawData?.tracking?.baseUrl || 'https://connect.modesthumanbrands.com'

    const rawUrl = rawData?.link || p.link
    const separator = rawUrl.includes('?') ? '&' : '?'
    const destinationWithUtm = `${rawUrl}${separator}ref=mail-contract&utm_medium=email`
    const trackedCta = rawUrl === '#' ? '#' : `${baseUrl}/api/track/click?url=${encodeURIComponent(destinationWithUtm)}&e=${emailId}`
    const dynamicPixel = `${baseUrl}/api/track/open?e=${emailId}`
    const honeypotUrl = `${baseUrl}/api/track/trap?e=${emailId}`

    return {
      organizationName: org?.name || p.organization.name,
      organizationAddress: org?.address || p.organization!.address,
      organizationLogo: org?.branding?.logo || p.organization.branding.logo,
      organizationFont: org?.branding?.font || p.organization.branding.font,
      organizationColorPrimary: org?.branding?.color?.primary || p.organization.branding.color.primary,
      organizationColorAccent: org?.branding?.color?.accent || p.organization.branding.color.accent,
      organizationWebsite: org?.website || p.organization.website,

      recipientName: rawData?.recipient?.name || p.recipient.name,
      recipientRole: rawData?.recipient?.role || p.recipient.role,

      projectName: rawData?.project?.title || p.project.title,
      projectQuoteNumber: rawData?.project?.quoteNumber || p.project.quoteNumber,
      shootDate: rawData?.project?.shootDate || p.project.shootDate,
      shootLocation: rawData?.project?.shootLocation || p.project.shootLocation,
      callTime: rawData?.project?.callTime || p.project.callTime,

      totalAmount: rawData?.totalAmount || p.totalAmount,
      ctaUrl: trackedCta,
      trackingPixelUrl: dynamicPixel,
      honeypotUrl,
    }
  },
})
