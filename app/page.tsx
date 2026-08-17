import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { ProjectsOverview } from "@/components/projects-overview"
import { ProjectDetail } from "@/components/project-detail"
import { Advisor } from "@/components/advisor"
import { VisitForm } from "@/components/visit-form"
import { SiteFooter } from "@/components/site-footer"
import { PROJECTS } from "@/lib/site"

export default function HomePage() {
  const [sumaqWasi, finaEstampa, anqari] = PROJECTS

  return (
    <main>
      <SiteHeader />
      <Hero />
      <ProjectsOverview />

      <ProjectDetail
        project={sumaqWasi}
        gallery={[
          {
            src: "/images/lotes-medidos.png",
            alt: "Lote de terreno campestre nivelado y listo para construir en Sumaq Wasi",
          },
          {
            src: "/images/hero-campo.png",
            alt: "Vista aérea del entorno campestre de Sumaq Wasi con áreas verdes",
          },
        ]}
      />

      <ProjectDetail project={finaEstampa} reversed />

      <ProjectDetail
        project={anqari}
        gallery={[
          {
            src: "/images/anqari-club.png",
            alt: "Render del club central de Anqari con piscina y áreas comunes",
          },
          {
            src: "/images/lotes-medidos.png",
            alt: "Lotes disponibles en Anqari Ciudadela Club",
          },
        ]}
      />

      <Advisor />
      <VisitForm />
      <SiteFooter />
    </main>
  )
}
