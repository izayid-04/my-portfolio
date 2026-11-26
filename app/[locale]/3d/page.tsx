import { getTranslations } from "next-intl/server"
import { prisma } from "@/lib/prisma"
import { localize } from "@/lib/localize"
import { Scene3DExperience } from "@/components/scene3d/scene-3d-experience"
import type { Scene3DData } from "@/components/scene3d/types"

export async function generateMetadata() {
  const t = await getTranslations("meta.scene3d")
  return {
    title: t("title"),
    description: t("description"),
    robots: { index: false, follow: false },
  }
}

export default async function Scene3DPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "about" })

  const data: Scene3DData = {
    projects: [],
    diplomas: [],
    aboutParagraphs: t.raw("paragraphs") as string[],
    resumeUrl: null,
  }

  try {
    const dbProjects = await prisma.project.findMany({
      where: { published: true },
      orderBy: [{ order: "asc" }, { createdAt: "desc" }],
      include: { company: true },
    })
    data.projects = dbProjects.map((p) => ({
      title: localize(p.title, p.titleEn, locale),
      description: localize(p.description, p.descriptionEn, locale),
      href: p.href || undefined,
      githubUrl: p.githubUrl || undefined,
      image: p.image || undefined,
      tags: p.tags || [],
      companyName: p.company?.name,
    }))
  } catch (error) {
    console.error("Erreur de récupération des projets (scène 3D):", error)
  }

  try {
    const dbDiplomas = await prisma.diploma.findMany({
      where: { published: true },
      orderBy: [{ order: "asc" }, { createdAt: "desc" }],
      include: { institution: true },
    })
    data.diplomas = dbDiplomas.map((d) => ({
      title: localize(d.title, d.titleEn, locale),
      institution: d.institution?.name,
      date: d.date || undefined,
    }))
  } catch (error) {
    console.error("Erreur de récupération des diplômes (scène 3D):", error)
  }

  try {
    const resume = await prisma.resume.findUnique({ where: { id: "active" } })
    const useEn = locale === "en" && resume?.pdfUrlEn
    data.resumeUrl = (useEn ? resume?.pdfUrlEn : resume?.pdfUrl) || null
  } catch (error) {
    console.error("Erreur de récupération du CV (scène 3D):", error)
  }

  return <Scene3DExperience data={data} />
}
