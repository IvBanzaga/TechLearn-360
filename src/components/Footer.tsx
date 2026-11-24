import { NAV_ITEMS, SOLUTIONS } from '../data/landingContent';
import { SITE_CONFIG } from '../data/siteConfig';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onOpenLegal: (type: 'privacy' | 'legal') => void;
  onOpenVrDemo: () => void;
}

export function Footer({ onOpenLegal, onOpenVrDemo }: FooterProps) {
  const activeSocials = SITE_CONFIG.socialLinks.filter((item) => item.enabled);

  return (
    <footer className="relative bg-[#070F1F] text-slate-300">
      <div
        aria-hidden="true"
        className="pointer-events-none -mt-px overflow-hidden bg-[#F4F7FB] leading-none"
      >
        <svg
          viewBox="0 0 1440 48"
          preserveAspectRatio="none"
          className="block h-8 w-full sm:h-11"
        >
          <path
            d="M0,36 C480,2 960,2 1440,36 L1440,48 L0,48 Z"
            fill="#070F1F"
          />
          <path
            d="M0,36 C480,2 960,2 1440,36"
            fill="none"
            stroke="rgba(34, 211, 238, 0.22)"
            strokeWidth="1.25"
          />
        </svg>
      </div>
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BrandLogo variant="dark" size="md" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {SITE_CONFIG.description}
            </p>
            <p className="mt-3 text-xs font-medium text-[#22D3EE]">{SITE_CONFIG.slogan}</p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white">Navegación</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Servicios</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SOLUTIONS.map((sol) => (
                <li key={sol.id}>
                  <a
                    href="#soluciones"
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {sol.title}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenVrDemo}
                  className="text-left text-[#22D3EE] transition-colors hover:text-white cursor-pointer"
                >
                  Demostración Aula TechLearn 360 VR
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Contacto y redes</h3>
            <p className="mt-4 text-sm text-slate-400">
              Correo de proyecto:{' '}
              <span className="font-mono text-xs text-slate-300">{SITE_CONFIG.contactEmail}</span>
            </p>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
              {activeSocials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  className="text-slate-400 transition-colors hover:text-[#22D3EE]"
                >
                  {social.label}
                </a>
              ))}
            </div>
            <p className="mt-4 text-xs text-slate-500">
              Enlaces sociales configurables en la configuración del sitio.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} TechLearn 360. Proyecto de formación tecnológica e inmersiva.</p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="transition-colors hover:text-white cursor-pointer"
            >
              Política de privacidad
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('legal')}
              className="transition-colors hover:text-white cursor-pointer"
            >
              Aviso legal
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
