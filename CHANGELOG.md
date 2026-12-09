# Changelog

## v0.5.20

[compare changes](https://github.com/Modest-Human-Brands/mconnect/compare/v0.5.19...v0.5.20)

### 🚀 Enhancements

- Update environment configuration, enhance email templates with dynamic branding ([89091d4](https://github.com/Modest-Human-Brands/mconnect/commit/89091d4))
- Add plugin to retrieve NOTION_DB_ID from environment at start-up ([155baca](https://github.com/Modest-Human-Brands/mconnect/commit/155baca))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.5.19

[compare changes](https://github.com/Modest-Human-Brands/mconnect/compare/v0.5.17...v0.5.19)

### 🩹 Fixes

- Correct punctuation in email templates for improved readability ([ce9fc70](https://github.com/Modest-Human-Brands/mconnect/commit/ce9fc70))

### 💅 Refactors

- Reorganize .env.example structure and add missing environment variables ([3fd31e0](https://github.com/Modest-Human-Brands/mconnect/commit/3fd31e0))
- Update .env.example structure and integrate environment variables into nitro.config ([2d5b5c2](https://github.com/Modest-Human-Brands/mconnect/commit/2d5b5c2))
- Enhance API auth by adding x-org-id and x-user-id headers across multiple endpoints ([d06a968](https://github.com/Modest-Human-Brands/mconnect/commit/d06a968))
- Update nitro configuration and dependencies ([b6d0b0c](https://github.com/Modest-Human-Brands/mconnect/commit/b6d0b0c))
- Replace $fetch with custom http client in multiple files for consistent API calls ([533dc8e](https://github.com/Modest-Human-Brands/mconnect/commit/533dc8e))
- Update authentication handling and improve API documentation for clarity ([51f080d](https://github.com/Modest-Human-Brands/mconnect/commit/51f080d))

### 🤖 CI

- **release:** Update version ([cb866f7](https://github.com/Modest-Human-Brands/mconnect/commit/cb866f7))
- **release:** Update version ([16f36f4](https://github.com/Modest-Human-Brands/mconnect/commit/16f36f4))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))
- Shba007 ([@shba007](https://github.com/shba007))

## v0.5.18

[compare changes](https://github.com/Modest-Human-Brands/mconnect/compare/v0.5.17...v0.5.18)

### 💅 Refactors

- Reorganize .env.example structure and add missing environment variables ([3fd31e0](https://github.com/Modest-Human-Brands/mconnect/commit/3fd31e0))
- Update .env.example structure and integrate environment variables into nitro.config ([2d5b5c2](https://github.com/Modest-Human-Brands/mconnect/commit/2d5b5c2))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.5.17

[compare changes](https://github.com/Modest-Human-Brands/mconnect/compare/v0.5.16...v0.5.17)

### 🚀 Enhancements

- Add Postman API collection and update dependencies ([37b4b66](https://github.com/Modest-Human-Brands/mconnect/commit/37b4b66))
- **email:** Per-organization mail accounts with two-way sync, and template/PDF thumbnail tasks ([544f1e1](https://github.com/Modest-Human-Brands/mconnect/commit/544f1e1))
- Enhance sms, whatsApp templates with recipient object structure, add livekit webhook support ([6590e5d](https://github.com/Modest-Human-Brands/mconnect/commit/6590e5d))
- Implement API key authentication for protected routes and update related configurations ([c07374f](https://github.com/Modest-Human-Brands/mconnect/commit/c07374f))
- Add webhook support for inbound SMS/WhatsApp and organization slug handling for LiveKit ([61c51c6](https://github.com/Modest-Human-Brands/mconnect/commit/61c51c6))

### 🩹 Fixes

- Update renewalType options in retainer contract schema ([3565ace](https://github.com/Modest-Human-Brands/mconnect/commit/3565ace))

### 💅 Refactors

- **api:** Update endpoint URLs and clean up email account ([5aeace7](https://github.com/Modest-Human-Brands/mconnect/commit/5aeace7))
- Update organization slug handling and clean up request schemas ([4d5700b](https://github.com/Modest-Human-Brands/mconnect/commit/4d5700b))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.5.16

[compare changes](https://github.com/Modest-Human-Brands/mconnect/compare/v0.5.15...v0.5.16)

### 🩹 Fixes

- Rename engagementMonths to months in retainer contract schema and related logic ([8c1ce9a](https://github.com/Modest-Human-Brands/mconnect/commit/8c1ce9a))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.5.15

[compare changes](https://github.com/Modest-Human-Brands/mconnect/compare/v0.5.14...v0.5.15)

### 🚀 Enhancements

- Add p-retry, p-throttle dependencies, update email template logic, and adjust task scheduling ([71cd0c2](https://github.com/Modest-Human-Brands/mconnect/commit/71cd0c2))

### 🩹 Fixes

- Added date-fns for date management & updated retainer contract ([45334ce](https://github.com/Modest-Human-Brands/mconnect/commit/45334ce))
- Update utm parameter handling in email templates for consistent tracking ([b72bc75](https://github.com/Modest-Human-Brands/mconnect/commit/b72bc75))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.5.14

[compare changes](https://github.com/Modest-Human-Brands/mconnect/compare/v0.5.13...v0.5.14)

### 🚀 Enhancements

- Update email templates and API error messages for improved clarity and context ([f89a16d](https://github.com/Modest-Human-Brands/mconnect/commit/f89a16d))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.5.13

[compare changes](https://github.com/Modest-Human-Brands/mconnect/compare/v0.5.12...v0.5.13)

### 🚀 Enhancements

- Enhance email templates and API to require organization ID for better context and validation ([434b31f](https://github.com/Modest-Human-Brands/mconnect/commit/434b31f))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.5.12

[compare changes](https://github.com/Modest-Human-Brands/mconnect/compare/v0.5.11...v0.5.12)

### 🚀 Enhancements

- Update organization details and contact information across multiple email and SMS templates ([49f67e4](https://github.com/Modest-Human-Brands/mconnect/commit/49f67e4))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.5.11

[compare changes](https://github.com/Modest-Human-Brands/mconnect/compare/v0.5.10...v0.5.11)

### 💅 Refactors

- Clear emailId fields in tracking objects across multiple email templates ([72c2651](https://github.com/Modest-Human-Brands/mconnect/commit/72c2651))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.5.10

[compare changes](https://github.com/Modest-Human-Brands/mconnect/compare/v0.5.9...v0.5.10)

### 💅 Refactors

- Enhance parseSchemaVariables function to improve schema parsing and type resolution ([c05146c](https://github.com/Modest-Human-Brands/mconnect/commit/c05146c))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.5.9

[compare changes](https://github.com/Modest-Human-Brands/mconnect/compare/v0.5.8...v0.5.9)

### 🚀 Enhancements

- Add retainer and shoot contract email templates with validation schemas ([69bb77b](https://github.com/Modest-Human-Brands/mconnect/commit/69bb77b))

### 🩹 Fixes

- Remove emoji from greeting in outreach email template test ([17a586d](https://github.com/Modest-Human-Brands/mconnect/commit/17a586d))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.5.8

[compare changes](https://github.com/Modest-Human-Brands/mconnect/compare/v0.5.7...v0.5.8)

### 🏡 Chore

- Update email templates to change accent color to #5945EA and improve formatting consistency ([#5945](https://github.com/Modest-Human-Brands/mconnect/issues/5945))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.5.7

[compare changes](https://github.com/Modest-Human-Brands/mconnect/compare/v0.5.6...v0.5.7)

### 🚀 Enhancements

- **email-templates:** Update invoice, otp, project delivery, quotation, and receipt templates ([519052f](https://github.com/Modest-Human-Brands/mconnect/commit/519052f))

### 🩹 Fixes

- Add optional chaining for recipient name and role in templates ([957ecad](https://github.com/Modest-Human-Brands/mconnect/commit/957ecad))

### 💅 Refactors

- Email templates contract, internship completion certificate, outreach, project delivery ([e04c6ab](https://github.com/Modest-Human-Brands/mconnect/commit/e04c6ab))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.5.6

[compare changes](https://github.com/Modest-Human-Brands/mconnect/compare/v0.5.5...v0.5.6)

### 🚀 Enhancements

- **email-templates:** Enhance email templates with detailed descriptions and new receipt ([afb6974](https://github.com/Modest-Human-Brands/mconnect/commit/afb6974))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.5.5

[compare changes](https://github.com/Modest-Human-Brands/mconnect/compare/v0.5.4...v0.5.5)

### 🩹 Fixes

- Update scheduled tasks to include telemetry sync and refactor email handling ([547a712](https://github.com/Modest-Human-Brands/mconnect/commit/547a712))

### 💅 Refactors

- Update outreach and project delivery email templates with new schema and placeholders ([0b18761](https://github.com/Modest-Human-Brands/mconnect/commit/0b18761))
- Improve code readability and structure in email handling functions ([bfbfc37](https://github.com/Modest-Human-Brands/mconnect/commit/bfbfc37))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.5.4

[compare changes](https://github.com/Modest-Human-Brands/mconnect/compare/v0.5.3...v0.5.4)

### 🩹 Fixes

- Add geoip-lite data copy to Dockerfile for runtime access ([ff18131](https://github.com/Modest-Human-Brands/mconnect/commit/ff18131))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.5.3

[compare changes](https://github.com/Modest-Human-Brands/mconnect/compare/v0.5.2...v0.5.3)

### 🚀 Enhancements

- Enhance email templates with tracking capabilities and dynamic links ([0ecdbb3](https://github.com/Modest-Human-Brands/mconnect/commit/0ecdbb3))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.5.2

[compare changes](https://github.com/Modest-Human-Brands/mconnect/compare/v0.5.1...v0.5.2)

### 💅 Refactors

- Add tracking schema to email templates and prevent self tracking ([a6550d7](https://github.com/Modest-Human-Brands/mconnect/commit/a6550d7))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.5.1

[compare changes](https://github.com/Modest-Human-Brands/mconnect/compare/v0.5.0...v0.5.1)

### 🚀 Enhancements

- Update package dependencies and improve tracking functionality ([cffc12c](https://github.com/Modest-Human-Brands/mconnect/commit/cffc12c))

### 💅 Refactors

- **email-templates:** Adopt canonical field naming and add template guide ([12f2450](https://github.com/Modest-Human-Brands/mconnect/commit/12f2450))
- Update import paths to use absolute imports and improve template registration ([0245ed7](https://github.com/Modest-Human-Brands/mconnect/commit/0245ed7))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.5.0

[compare changes](https://github.com/Modest-Human-Brands/mconnect/compare/v0.4.9...v0.5.0)

### 🚀 Enhancements

- ⚠️ Integrate nitro-mcp-toolkit and add health tool ([262b5d0](https://github.com/Modest-Human-Brands/mconnect/commit/262b5d0))
- Add SMS and WhatsApp interaction endpoints with template support ([443c86d](https://github.com/Modest-Human-Brands/mconnect/commit/443c86d))

### 🏡 Chore

- Update dependencies and add new email template for content release ([695e8ca](https://github.com/Modest-Human-Brands/mconnect/commit/695e8ca))
- Deps updated ([a362db1](https://github.com/Modest-Human-Brands/mconnect/commit/a362db1))

#### ⚠️ Breaking Changes

- ⚠️ Integrate nitro-mcp-toolkit and add health tool ([262b5d0](https://github.com/Modest-Human-Brands/mconnect/commit/262b5d0))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.4.9

### 💅 Refactors

- Email templates to improve formatting and data handling ([8d354d5](https://github.com/Modest-Human-Brands/mconnect/commit/8d354d5))

### 🏡 Chore

- Apply code fixes [skip ci] ([9eb4773](https://github.com/Modest-Human-Brands/mconnect/commit/9eb4773))

### ❤️ Contributors

- Shba007 ([@shba007](https://github.com/shba007))
- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.4.8

[compare changes](https://github.com/Modest-Human-Brands/mconnect/compare/v0.4.7...v0.4.8)

### 🚀 Enhancements

- Add connectUrl to config and update API base URLs to use it ([e183fab](https://github.com/Modest-Human-Brands/mconnect/commit/e183fab))

### 🩹 Fixes

- Correct shootDate formatting and update email templates for contracts, invoices, and quotations ([96bd056](https://github.com/Modest-Human-Brands/mconnect/commit/96bd056))

### 🏡 Chore

- Apply code fixes [skip ci] ([73f852e](https://github.com/Modest-Human-Brands/mconnect/commit/73f852e))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))
- Shba007 ([@shba007](https://github.com/shba007))

## v0.4.7

[compare changes](https://github.com/Modest-Human-Brands/mconnect/compare/v0.4.6...v0.4.7)

### 🚀 Enhancements

- Update email templates and schemas for contracts, invoices, and quotations ([3cd5df8](https://github.com/Modest-Human-Brands/mconnect/commit/3cd5df8))

### 💅 Refactors

- Update date fields to use Date objects in email templates ([9bb26ed](https://github.com/Modest-Human-Brands/mconnect/commit/9bb26ed))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.4.6

[compare changes](https://github.com/Modest-Human-Brands/mconnect/compare/v0.4.5...v0.4.6)

### 💅 Refactors

- **quotation-template:** Update deliverables structure and improve readability ([22733c7](https://github.com/Modest-Human-Brands/mconnect/commit/22733c7))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.4.5

[compare changes](https://github.com/Modest-Human-Brands/mconnect/compare/v0.4.4...v0.4.5)

### 🚀 Enhancements

- **email-templates:** Add organizationColorAccent to ContractV1 template ([931c9c9](https://github.com/Modest-Human-Brands/mconnect/commit/931c9c9))

### 🩹 Fixes

- **email-provider:** Use default fromName and fromEmail for email sending ([3024e11](https://github.com/Modest-Human-Brands/mconnect/commit/3024e11))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.4.4

[compare changes](https://github.com/Modest-Human-Brands/mconnect/compare/v0.4.3...v0.4.4)

### 🚀 Enhancements

- **email-templates:** Add ContractV1 email template and update related components ([6eb7cac](https://github.com/Modest-Human-Brands/mconnect/commit/6eb7cac))
- Update email templates for contract, internship completion, project delivery, and quotation ([a710787](https://github.com/Modest-Human-Brands/mconnect/commit/a710787))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.4.3

[compare changes](https://github.com/Modest-Human-Brands/mconnect/compare/v0.4.2...v0.4.3)

### 💅 Refactors

- Sms and whatsapp message handling to unify property names, improve database interactions ([aff383c](https://github.com/Modest-Human-Brands/mconnect/commit/aff383c))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.4.2

[compare changes](https://github.com/Modest-Human-Brands/mconnect/compare/v0.4.1...v0.4.2)

### 🚀 Enhancements

- Add NotionOrganization type and update related handlers to support organization configurations ([274db4b](https://github.com/Modest-Human-Brands/mconnect/commit/274db4b))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.4.1

[compare changes](https://github.com/Modest-Human-Brands/mconnect/compare/v0.4.0...v0.4.1)

### 🚀 Enhancements

- Otp email template added ([af6fecd](https://github.com/Modest-Human-Brands/mconnect/commit/af6fecd))
- Update README with project roadmap and progress; refactor API response handling and types ([cfd28a5](https://github.com/Modest-Human-Brands/mconnect/commit/cfd28a5))

### 💅 Refactors

- Db schema and api schema updated ([395e99f](https://github.com/Modest-Human-Brands/mconnect/commit/395e99f))
- Rename 'Sender' to 'Contact' in SMS and email handling for consistency ([5ba01e0](https://github.com/Modest-Human-Brands/mconnect/commit/5ba01e0))

### 🏡 Chore

- Update dependencies and improve type definitions ([f1ae3c9](https://github.com/Modest-Human-Brands/mconnect/commit/f1ae3c9))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.4.0

[compare changes](https://github.com/Modest-Human-Brands/mconnect/compare/v0.3.1...v0.4.0)

### 🚀 Enhancements

- ⚠️ Add WhatsApp template registration with Zod schema validation ([a68cbbb](https://github.com/Modest-Human-Brands/mconnect/commit/a68cbbb))
- Add Project Delivery email template and refactor interaction ID properties ([5d9fbe2](https://github.com/Modest-Human-Brands/mconnect/commit/5d9fbe2))

### 💅 Refactors

- Simplify template registration by removing unused properties and updating schemas ([8d76c47](https://github.com/Modest-Human-Brands/mconnect/commit/8d76c47))

### 🏡 Chore

- Update dependencies and enhance type definitions for email and WhatsApp handlers ([4cecf7a](https://github.com/Modest-Human-Brands/mconnect/commit/4cecf7a))

#### ⚠️ Breaking Changes

- ⚠️ Add WhatsApp template registration with Zod schema validation ([a68cbbb](https://github.com/Modest-Human-Brands/mconnect/commit/a68cbbb))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.3.1

[compare changes](https://github.com/Modest-Human-Brands/mconnect/compare/v0.3.0...v0.3.1)

### 🩹 Fixes

- Streamline email and SMS handling by removing unused 'channel', and remove false zod validation ([d277d00](https://github.com/Modest-Human-Brands/mconnect/commit/d277d00))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.3.0

[compare changes](https://github.com/Modest-Human-Brands/mconnect/compare/v0.2.6...v0.3.0)

### 🚀 Enhancements

- Refactor email and sms templates, add new imap polling job ([e445511](https://github.com/Modest-Human-Brands/mconnect/commit/e445511))
- Add voice call handling steps and integrate with Notion CRM ([93cb8d8](https://github.com/Modest-Human-Brands/mconnect/commit/93cb8d8))
- ⚠️ Migrated from motia to nitro ([5918878](https://github.com/Modest-Human-Brands/mconnect/commit/5918878))
- ⚠️ Sip trunking added ([92b1038](https://github.com/Modest-Human-Brands/mconnect/commit/92b1038))
- Refactor phone call handling, and add status webhook ([15141f5](https://github.com/Modest-Human-Brands/mconnect/commit/15141f5))

#### ⚠️ Breaking Changes

- ⚠️ Migrated from motia to nitro ([5918878](https://github.com/Modest-Human-Brands/mconnect/commit/5918878))
- ⚠️ Sip trunking added ([92b1038](https://github.com/Modest-Human-Brands/mconnect/commit/92b1038))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.2.6

[compare changes](https://github.com/Modest-Human-Brands/mconnect/compare/v0.2.5...v0.2.6)

### 🚀 Enhancements

- Add internship completion template ([e22cdf5](https://github.com/Modest-Human-Brands/mconnect/commit/e22cdf5))

### 🏡 Chore

- Update dependencies and improve documentation ([d75b54b](https://github.com/Modest-Human-Brands/mconnect/commit/d75b54b))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.2.5

[compare changes](https://github.com/shba007/mconnect/compare/v0.2.4...v0.2.5)

### 💅 Refactors

- Simplify Dockerfile by removing unnecessary stages and using consistent base images ([81b37d0](https://github.com/shba007/mconnect/commit/81b37d0))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.2.4

[compare changes](https://github.com/shba007/mconnect/compare/v0.2.3...v0.2.4)

### 💅 Refactors

- Remove redundant name fields from module configurations in iii-config-production.yaml ([1156a15](https://github.com/shba007/mconnect/commit/1156a15))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.2.3

[compare changes](https://github.com/shba007/mconnect/compare/v0.2.2...v0.2.3)

### 🩹 Fixes

- Add .dockerignore and update iii-config-production.yaml with module names ([c58354b](https://github.com/shba007/mconnect/commit/c58354b))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.2.2

[compare changes](https://github.com/shba007/mconnect/compare/v0.2.1...v0.2.2)

### 🩹 Fixes

- Remove unnecessary apk add commands and update exec command in iii-config.yaml ([977f23f](https://github.com/shba007/mconnect/commit/977f23f))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.2.1

[compare changes](https://github.com/shba007/mconnect/compare/v0.2.0...v0.2.1)

### 🩹 Fixes

- Update build command in Dockerfile and format apk add commands ([c174979](https://github.com/shba007/mconnect/commit/c174979))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))

## v0.2.0

### 🚀 Enhancements

- Initialize project with essential configurations and modules ([693699e](https://github.com/shba007/mconnect/commit/693699e))
- **email:** Add email templates and API integration for Hostinger ([a5d7453](https://github.com/shba007/mconnect/commit/a5d7453))

### 🩹 Fixes

- **build:** ⚠️ Update build script to include external dependencies ([5defddc](https://github.com/shba007/mconnect/commit/5defddc))

### 💅 Refactors

- Rename project from MotiaTemplate to MConnect and update related references ([048a07b](https://github.com/shba007/mconnect/commit/048a07b))

### 🤖 CI

- **release:** Update version ([a17ac60](https://github.com/shba007/mconnect/commit/a17ac60))
- **release:** Update version ([c8e183f](https://github.com/shba007/mconnect/commit/c8e183f))

#### ⚠️ Breaking Changes

- **build:** ⚠️ Update build script to include external dependencies ([5defddc](https://github.com/shba007/mconnect/commit/5defddc))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))
- Shba007 ([@shba007](https://github.com/shba007))

## v0.2.0

### 🚀 Enhancements

- Initialize project with essential configurations and modules ([693699e](https://github.com/shba007/mconnect/commit/693699e))
- **email:** Add email templates and API integration for Hostinger ([a5d7453](https://github.com/shba007/mconnect/commit/a5d7453))

### 🩹 Fixes

- **build:** ⚠️ Update build script to include external dependencies ([5defddc](https://github.com/shba007/mconnect/commit/5defddc))

### 💅 Refactors

- Rename project from MotiaTemplate to MConnect and update related references ([048a07b](https://github.com/shba007/mconnect/commit/048a07b))

### 🤖 CI

- **release:** Update version ([a17ac60](https://github.com/shba007/mconnect/commit/a17ac60))
- **release:** Update version ([c8e183f](https://github.com/shba007/mconnect/commit/c8e183f))

#### ⚠️ Breaking Changes

- **build:** ⚠️ Update build script to include external dependencies ([5defddc](https://github.com/shba007/mconnect/commit/5defddc))

### ❤️ Contributors

- Shirsendu Bairagi ([@shba007](https://github.com/shba007))
- Shba007 ([@shba007](https://github.com/shba007))
