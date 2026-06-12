export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-8 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold text-white">Carlos Martínez</p>
          <p className="mt-1">
            Analista de Ciberseguridad · Desarrollador Junior
          </p>
        </div>

        <div className="flex gap-5">
          <a
            href="https://github.com/carlosemartinezp"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-cyan-400"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/carlosemartinez-dev"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-cyan-400"
          >
            LinkedIn
          </a>

          <a
            href="mailto:contacto@carlosemartinez.dev"
            className="transition hover:text-cyan-400"
          >
            Correo
          </a>
        </div>

        <p>© 2026 Carlos Martínez</p>
      </div>
    </footer>
  );
}
