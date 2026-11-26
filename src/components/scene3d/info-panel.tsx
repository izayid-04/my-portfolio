"use client"

import { AnimatePresence, motion } from "motion/react"
import { useTranslations } from "next-intl"
import {
  BookOpen,
  ExternalLink,
  FileText,
  Github,
  GraduationCap,
  Laptop,
  Mail,
  User,
  X,
} from "lucide-react"
import { Link } from "@/i18n/navigation"
import { useSceneSelection } from "./scene-selection-context"
import type { Scene3DData } from "./types"

const ICONS = {
  laptop: Laptop,
  notebook: FileText,
  envelope: Mail,
  frame: User,
  bookshelf: GraduationCap,
} as const

export function InfoPanel({ data }: { data: Scene3DData }) {
  const { selected, select } = useSceneSelection()
  const t = useTranslations("scene3d")

  const Icon = selected ? ICONS[selected] : null

  return (
    <AnimatePresence>
      {selected && (
        <motion.aside
          key={selected}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 40 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="pointer-events-auto absolute right-3 top-3 bottom-3 z-20 flex w-[min(92vw,380px)] flex-col overflow-hidden rounded-2xl border border-border/60 bg-card/90 shadow-2xl backdrop-blur-xl sm:right-6 sm:top-6 sm:bottom-6"
        >
          <div className="flex items-center justify-between border-b border-border/50 px-4 py-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              {Icon && <Icon className="size-4 text-primary" />}
              {t(`panels.${selected}.title`)}
            </div>
            <button
              type="button"
              onClick={() => select(null)}
              className="rounded-full p-1.5 text-muted-foreground transition hover:bg-muted hover:text-foreground"
              aria-label={t("close")}
            >
              <X className="size-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-4">
            {selected === "laptop" && <ProjectsPanel data={data} />}
            {selected === "notebook" && <CvPanel data={data} />}
            {selected === "envelope" && <ContactPanel />}
            {selected === "frame" && <AboutPanel data={data} />}
            {selected === "bookshelf" && <DiplomasPanel data={data} />}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}

function ProjectsPanel({ data }: { data: Scene3DData }) {
  if (data.projects.length === 0) {
    return <EmptyState />
  }

  return (
    <ul className="flex flex-col gap-3">
      {data.projects.map((project) => (
        <li
          key={project.title}
          className="rounded-xl border border-border/60 bg-background/60 p-3"
        >
          <p className="text-sm font-medium text-foreground">{project.title}</p>
          {project.companyName && (
            <p className="text-xs text-muted-foreground">{project.companyName}</p>
          )}
          <p className="mt-1 line-clamp-3 text-xs text-muted-foreground">{project.description}</p>
          {project.tags.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {project.tags.slice(0, 4).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
          <div className="mt-2 flex gap-3">
            {project.href && (
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
              >
                <ExternalLink className="size-3" /> Live
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground hover:underline"
              >
                <Github className="size-3" /> GitHub
              </a>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}

function CvPanel({ data }: { data: Scene3DData }) {
  const t = useTranslations("scene3d.panels.notebook")
  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm text-muted-foreground">{t("description")}</p>
      {data.resumeUrl ? (
        <a
          href={data.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90"
        >
          <FileText className="size-4" />
          {t("openCta")}
        </a>
      ) : null}
      <Link
        href="/cv"
        className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition hover:border-primary/60"
      >
        {t("pageCta")}
      </Link>
    </div>
  )
}

function ContactPanel() {
  const t = useTranslations("scene3d.panels.envelope")
  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm text-muted-foreground">{t("description")}</p>
      <Link
        href="/contact"
        className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90"
      >
        <Mail className="size-4" />
        {t("cta")}
      </Link>
    </div>
  )
}

function AboutPanel({ data }: { data: Scene3DData }) {
  if (data.aboutParagraphs.length === 0) {
    return <EmptyState />
  }
  return (
    <div className="flex flex-col gap-3">
      {data.aboutParagraphs.map((paragraph, index) => (
        <p key={index} className="text-sm leading-relaxed text-muted-foreground">
          {paragraph}
        </p>
      ))}
    </div>
  )
}

function DiplomasPanel({ data }: { data: Scene3DData }) {
  if (data.diplomas.length === 0) {
    return <EmptyState />
  }
  return (
    <ul className="flex flex-col gap-3">
      {data.diplomas.map((diploma, index) => (
        <li key={index} className="rounded-xl border border-border/60 bg-background/60 p-3">
          <div className="flex items-start gap-2">
            <BookOpen className="mt-0.5 size-4 shrink-0 text-primary" />
            <div>
              <p className="text-sm font-medium text-foreground">{diploma.title}</p>
              {diploma.institution && (
                <p className="text-xs text-muted-foreground">{diploma.institution}</p>
              )}
              {diploma.date && <p className="text-xs text-muted-foreground">{diploma.date}</p>}
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}

function EmptyState() {
  const t = useTranslations("scene3d")
  return <p className="text-sm text-muted-foreground">{t("empty")}</p>
}
