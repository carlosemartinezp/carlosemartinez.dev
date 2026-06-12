export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 py-16">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-cyan-400">
          Analista de Ciberseguridad · Desarrollador Junior
        </p>

        <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-6xl">
          Construyo soluciones web y herramientas técnicas con enfoque en
          seguridad, claridad y aprendizaje real.
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
          Soy Carlos Martínez, profesional en tecnología enfocado en
          ciberseguridad, desarrollo de software y construcción de proyectos
          reales que demuestran evolución técnica.
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <a
            href="/projects"
            className="rounded-md bg-cyan-400 px-5 py-3 text-center text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            Ver proyectos
          </a>

          <a
            href="/contact"
            className="rounded-md border border-slate-700 px-5 py-3 text-center text-sm font-semibold text-slate-100 transition hover:border-cyan-400 hover:text-cyan-300"
          >
            Contactar
          </a>
        </div>
      </section>

      <section className="border-t border-slate-800 px-6 py-16">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-3">
          <article>
            <h2 className="text-xl font-semibold text-white">Sobre mí</h2>
            <p className="mt-3 text-slate-300">
              Combino experiencia en ciberseguridad con desarrollo de software
              para crear soluciones prácticas, mantenibles y orientadas a
              problemas reales.
            </p>
          </article>

          <article>
            <h2 className="text-xl font-semibold text-white">Proyectos</h2>
            <p className="mt-3 text-slate-300">
              Desarrollo proyectos como herramientas de análisis de seguridad,
              sitios web profesionales y casos de estudio documentados.
            </p>
          </article>

          <article>
            <h2 className="text-xl font-semibold text-white">Contacto</h2>
            <p className="mt-3 text-slate-300">
              Este sitio será el centro de mi presencia profesional, conectado
              con GitHub, LinkedIn y mi correo profesional.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
