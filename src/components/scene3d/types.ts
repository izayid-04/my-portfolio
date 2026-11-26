export type HotspotId = "laptop" | "notebook" | "frame" | "bookshelf" | "envelope"

export interface Scene3DProject {
  title: string
  description: string
  href?: string
  githubUrl?: string
  image?: string
  tags: string[]
  companyName?: string
}

export interface Scene3DDiploma {
  title: string
  institution?: string
  date?: string
}

export interface Scene3DData {
  projects: Scene3DProject[]
  diplomas: Scene3DDiploma[]
  aboutParagraphs: string[]
  resumeUrl: string | null
}
