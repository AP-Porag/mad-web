// content/customLayouts.ts
import type { ComponentType } from 'react'

// REPLACE WITH:
import type { WorkStudy } from '@/lib/mdx'
import type { BlogPost } from '@/lib/mdx'
import type { Service } from '@/content/services'

// ---------------------------------------------------------------------------
// Custom layout override registry.
//
// Maps a slug to a custom React component. When a slug has an entry here,
// the dynamic [slug]/page.tsx orchestrator renders the custom component
// instead of the starter template. All other slugs are untouched.
//
// Workflow to add a custom page:
//   1. Build the component at /components/work/[slug]/CustomPage.tsx
//      (or /components/services/[slug]/ or /components/blog/[slug]/)
//   2. Import it below with next/dynamic so the bundle stays lean
//   3. Add it to the appropriate map keyed by slug
//   4. Push — that slug now uses the custom design
//
// generateMetadata and JSON-LD stay in the page orchestrator so SEO
// consistency is enforced regardless of which layout renders.
// ---------------------------------------------------------------------------

export type CustomServicePageProps = { service: Service }
export type CustomCaseStudyPageProps = { study: WorkStudy }
export type CustomBlogPostProps = { post: BlogPost }

type ServiceLayoutMap = Record<string, ComponentType<CustomServicePageProps>>
type CaseStudyLayoutMap = Record<string, ComponentType<CustomCaseStudyPageProps>>
type BlogPostLayoutMap = Record<string, ComponentType<CustomBlogPostProps>>

export const customServiceLayouts: ServiceLayoutMap = {
  // Example (future):
  // 'custom-databases': dynamic(() =>
  //   import('@/components/services/custom-databases/CustomPage'),
  // ),
}

export const workCustomLayouts: CaseStudyLayoutMap = {
  // Example (future):
  // 'logistics-inventory-system': dynamic(() =>
  //   import('@/components/work/logistics-inventory-system/CustomPage'),
  // ),
}

export const customBlogPostLayouts: BlogPostLayoutMap = {
  // Example (future):
  // 'excel-to-web-app-guide': dynamic(() =>
  //   import('@/components/blog/excel-to-web-app-guide/CustomPage'),
  // ),
}

// Alias exports matching the project setup doc naming, so either name works
// in orchestrators.
export const customCaseStudyLayouts = workCustomLayouts