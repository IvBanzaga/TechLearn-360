import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Copy, Info, RotateCcw } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

interface ContactSectionProps {
  preselectedService: string;
  onOpenPrivacy: () => void;
}

interface FormState {
  name: string;
  email: string;
  profile: string;
  service: string;
  message: string;
  acceptedPrivacy: boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  profile?: string;
  service?: string;
  message?: string;
  acceptedPrivacy?: string;
}

const USER_PROFILES = [
  'Estudiante',
  'Persona en búsqueda de empleo',
  'Autónomo',
  'Pequeña empresa',
  'Profesional tecnológico',
];

const SERVICE_OPTIONS = [
  'Formación tecnológica',
  'Inteligencia artificial',
  'Realidad aumentada',
  'Experiencia VR Meta Quest 3S',
  'Asistencia tecnológica',
  'Plan gratuito',
  'Plan Premium',
  'Plan Empresas',
];

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  profile: '',
  service: '',
  message: '',
  acceptedPrivacy: false,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactSection({ preselectedService, onOpenPrivacy }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedSnapshot, setValidatedSnapshot] = useState<FormState | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
      setValidatedSnapshot(null);
    }
  }, [preselectedService]);

  const validate = (data: FormState): FormErrors => {
    const next: FormErrors = {};
    if (data.name.trim().length < 2) {
      next.name = 'Introduce tu nombre completo (mínimo 2 caracteres).';
    }
    if (!EMAIL_PATTERN.test(data.email.trim())) {
      next.email = 'Introduce una dirección de correo electrónico válida.';
    }
    if (!data.profile) {
      next.profile = 'Selecciona tu perfil de usuario.';
    }
    if (!data.service) {
      next.service = 'Selecciona el servicio o plan de interés.';
    }
    if (data.message.trim().length < 15) {
      next.message = 'Escribe un mensaje breve de al menos 15 caracteres.';
    }
    if (!data.acceptedPrivacy) {
      next.acceptedPrivacy = 'Debes aceptar la política de privacidad para continuar.';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setValidatedSnapshot({ ...form });
    setCopied(false);
  };

  const handleCopySummary = async () => {
    if (!validatedSnapshot) return;
    const summaryText = [
      `Consulta TechLearn 360`,
      `Nombre: ${validatedSnapshot.name}`,
      `Correo: ${validatedSnapshot.email}`,
      `Perfil: ${validatedSnapshot.profile}`,
      `Servicio de interés: ${validatedSnapshot.service}`,
      `Mensaje: ${validatedSnapshot.message}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setValidatedSnapshot(null);
    setCopied(false);
  };

  return (
    <section
      id="contacto"
      className="techlearn-surface-contact relative pb-16 pt-12 sm:pb-20 sm:pt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#2563EB]">Contacto</p>
            <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-[#0B162C] sm:text-4xl">
              Cuéntanos qué necesitas aprender o implementar
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Si quieres conocer más detalles sobre TechLearn 360, consultar futuros planes para
              equipos o probar la aplicación educativa de Meta Quest 3S, completa el formulario.
            </p>

            <div className="mt-8 space-y-5 border-t border-slate-200 pt-6 text-sm text-slate-600">
              <div>
                <p className="font-semibold text-[#0B162C]">Correo de referencia del proyecto</p>
                <p className="mt-1 font-mono text-xs text-slate-600">{SITE_CONFIG.contactEmail}</p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-start gap-3">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
                  <p className="text-xs leading-relaxed text-slate-600">
                    <span className="font-semibold text-[#0B162C]">Entorno sin backend conectado: </span>
                    esta primera versión valida todos los campos del formulario en el navegador y
                    genera un resumen local de tu consulta, pero no transmite datos a ningún
                    servidor externo hasta conectar el backend oficial.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              {validatedSnapshot ? (
                <div role="status" aria-live="polite" className="space-y-6">
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#06B6D4]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#0B162C]">
                        Formulario validado correctamente (modo demostración local)
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        Tus datos han superado la validación. Como esta versión no tiene un
                        servidor de correo conectado, no se ha realizado ningún envío externo.
                        Puedes copiar el resumen estructurado de tu consulta o editar los campos.
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 gap-3 rounded-xl bg-[#F4F7FB] p-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-medium text-slate-500">Nombre</dt>
                      <dd className="mt-0.5 font-semibold text-[#0B162C]">
                        {validatedSnapshot.name}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-slate-500">Correo electrónico</dt>
                      <dd className="mt-0.5 font-semibold text-[#0B162C]">
                        {validatedSnapshot.email}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-slate-500">Perfil de usuario</dt>
                      <dd className="mt-0.5 font-semibold text-[#0B162C]">
                        {validatedSnapshot.profile}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-slate-500">Servicio de interés</dt>
                      <dd className="mt-0.5 font-semibold text-[#0B162C]">
                        {validatedSnapshot.service}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-medium text-slate-500">Mensaje</dt>
                      <dd className="mt-0.5 text-slate-700">{validatedSnapshot.message}</dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#0B162C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] cursor-pointer"
                    >
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      {copied ? 'Resumen copiado' : 'Copiar resumen'}
                    </button>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B162C] transition-colors hover:bg-slate-50 cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      Preparar otra consulta
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-[#0B162C]"
                      >
                        Nombre
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Tu nombre y apellidos"
                        aria-invalid={Boolean(errors.name)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0B162C] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-semibold text-[#0B162C]"
                      >
                        Correo electrónico
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="nombre@ejemplo.com"
                        aria-invalid={Boolean(errors.email)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0B162C] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-profile"
                        className="block text-sm font-semibold text-[#0B162C]"
                      >
                        Perfil de usuario
                      </label>
                      <select
                        id="contact-profile"
                        value={form.profile}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, profile: e.target.value }));
                          if (errors.profile)
                            setErrors((prev) => ({ ...prev, profile: undefined }));
                        }}
                        aria-invalid={Boolean(errors.profile)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0B162C] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                      >
                        <option value="">Selecciona una opción</option>
                        {USER_PROFILES.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                      {errors.profile && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">{errors.profile}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-sm font-semibold text-[#0B162C]"
                      >
                        Servicio de interés
                      </label>
                      <select
                        id="contact-service"
                        value={form.service}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, service: e.target.value }));
                          if (errors.service)
                            setErrors((prev) => ({ ...prev, service: undefined }));
                        }}
                        aria-invalid={Boolean(errors.service)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0B162C] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                      >
                        <option value="">Selecciona una opción</option>
                        {SERVICE_OPTIONS.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">{errors.service}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-[#0B162C]"
                    >
                      Mensaje
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Describe brevemente tus objetivos formativos, dudas técnicas o interés en TechLearn 360..."
                      aria-invalid={Boolean(errors.message)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0B162C] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">{errors.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="flex items-start gap-3 text-sm text-slate-600 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.acceptedPrivacy}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, acceptedPrivacy: e.target.checked }));
                          if (errors.acceptedPrivacy)
                            setErrors((prev) => ({ ...prev, acceptedPrivacy: undefined }));
                        }}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
                      />
                      <span>
                        He leído y acepto la{' '}
                        <button
                          type="button"
                          onClick={onOpenPrivacy}
                          className="font-semibold text-[#2563EB] underline underline-offset-2 hover:text-[#1D4ED8] cursor-pointer"
                        >
                          política de privacidad
                        </button>{' '}
                        de TechLearn 360.
                      </span>
                    </label>
                    {errors.acceptedPrivacy && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.acceptedPrivacy}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full rounded-xl bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 sm:w-auto cursor-pointer"
                    >
                      Validar y preparar consulta
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
