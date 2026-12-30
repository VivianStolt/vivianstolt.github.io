// Types for project markdown files, compiled by build/markdownContent.ts.
declare module '*.md' {
  import type { ProjectFile } from './schema.ts'
  const file: ProjectFile<Record<string, unknown>>
  export default file
}
