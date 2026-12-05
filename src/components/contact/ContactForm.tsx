import React, { useState } from 'react';
import {
  Send,
  AlertTriangle,
  CheckCircle2,
  MessageCircle,
  Mail,
} from 'lucide-react';
import { siteConfig, getWhatsAppUrl } from '../../data/siteConfig';

interface FormValues {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubmitStatus =
  | { type: 'idle' }
  | { type: 'submitting' }
  | { type: 'sent' }
  | { type: 'not_configured' }
  | { type: 'error'; message: string };

const initialValues: FormValues = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

export const ContactForm: React.FC = () => {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>({ type: 'idle' });

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!data.name.trim() || data.name.trim().length < 2) {
      nextErrors.name = 'Veuillez saisir votre nom complet (au moins 2 caractères).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!data.email.trim()) {
      nextErrors.email = 'Veuillez saisir votre adresse e-mail.';
    } else if (!emailRegex.test(data.email.trim())) {
      nextErrors.email = 'Le format de l’adresse e-mail semble invalide.';
    }

    const cleanPhone = data.phone.replace(/[\s\-().]/g, '');
    if (!data.phone.trim()) {
      nextErrors.phone = 'Veuillez saisir votre numéro de téléphone.';
    } else if (!/^\+?\d{8,15}$/.test(cleanPhone)) {
      nextErrors.phone =
        'Veuillez saisir un numéro de téléphone valide (8 à 15 chiffres).';
    }

    if (!data.subject.trim() || data.subject.trim().length < 3) {
      nextErrors.subject = 'Veuillez préciser l’objet de votre demande.';
    }

    if (!data.message.trim() || data.message.trim().length < 10) {
      nextErrors.message =
        'Veuillez rédiger un message d’au moins 10 caractères.';
    }

    return nextErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const endpoint = siteConfig.contactFormEndpoint.trim();

    if (!endpoint) {
      // Aucun backend configuré : ne jamais simuler un envoi réussi.
      setStatus({ type: 'not_configured' });
      return;
    }

    setStatus({ type: 'submitting' });
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        setStatus({
          type: 'error',
          message: `Le service d’envoi a répondu avec une erreur (code ${response.status}). Le message n’a pas pu être transmis.`,
        });
        return;
      }

      setStatus({ type: 'sent' });
      setValues(initialValues);
    } catch {
      setStatus({
        type: 'error',
        message:
          'Impossible de joindre le service d’envoi configuré. Vérifiez votre connexion ou utilisez WhatsApp / e-mail.',
      });
    }
  };

  const prefilledWhatsAppMessage = `Bonjour AgroMarket Sénégal,\nNom : ${values.name}\nObjet : ${values.subject}\nTéléphone : ${values.phone}\nE-mail : ${values.email}\nMessage : ${values.message}`;

  const mailtoHref = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
    values.subject || 'Contact AgroMarket Sénégal'
  )}&body=${encodeURIComponent(
    `Nom : ${values.name}\nTéléphone : ${values.phone}\nE-mail : ${values.email}\n\n${values.message}`
  )}`;

  const inputBase =
    'mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm text-forest-950 placeholder:text-forest-400 transition focus:outline-none focus:ring-2';

  return (
    <div className="rounded-3xl border border-forest-100 bg-white p-6 shadow-soft sm:p-8 lg:p-10">
      <h2 className="font-display text-2xl font-semibold text-forest-950 sm:text-3xl">
        Envoyer un message
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-forest-800/80">
        Renseignez le formulaire ci-dessous pour toute demande d’information, de
        partenariat producteur ou d’approvisionnement professionnel.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-semibold text-forest-900"
            >
              Nom complet <span className="text-sun-600">*</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={values.name}
              onChange={handleChange}
              placeholder="Ex. Aminata Ndiaye"
              aria-invalid={Boolean(errors.name)}
              className={`${inputBase} ${
                errors.name
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                  : 'border-forest-200 focus:border-forest-600 focus:ring-forest-100'
              }`}
            />
            {errors.name && (
              <p className="mt-1.5 text-xs font-medium text-red-600">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-forest-900"
            >
              Adresse e-mail <span className="text-sun-600">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              placeholder="exemple@domaine.sn"
              aria-invalid={Boolean(errors.email)}
              className={`${inputBase} ${
                errors.email
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                  : 'border-forest-200 focus:border-forest-600 focus:ring-forest-100'
              }`}
            />
            {errors.email && (
              <p className="mt-1.5 text-xs font-medium text-red-600">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-semibold text-forest-900"
            >
              Téléphone <span className="text-sun-600">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={values.phone}
              onChange={handleChange}
              placeholder="+221 77 000 00 00"
              aria-invalid={Boolean(errors.phone)}
              className={`${inputBase} ${
                errors.phone
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                  : 'border-forest-200 focus:border-forest-600 focus:ring-forest-100'
              }`}
            />
            {errors.phone && (
              <p className="mt-1.5 text-xs font-medium text-red-600">
                {errors.phone}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="subject"
              className="block text-sm font-semibold text-forest-900"
            >
              Objet <span className="text-sun-600">*</span>
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              value={values.subject}
              onChange={handleChange}
              placeholder="Partenariat producteur, devis CHR, renseignement…"
              aria-invalid={Boolean(errors.subject)}
              className={`${inputBase} ${
                errors.subject
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                  : 'border-forest-200 focus:border-forest-600 focus:ring-forest-100'
              }`}
            />
            {errors.subject && (
              <p className="mt-1.5 text-xs font-medium text-red-600">
                {errors.subject}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-sm font-semibold text-forest-900"
          >
            Message <span className="text-sun-600">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={values.message}
            onChange={handleChange}
            placeholder="Décrivez votre besoin, votre région ou votre activité…"
            aria-invalid={Boolean(errors.message)}
            className={`${inputBase} ${
              errors.message
                ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                : 'border-forest-200 focus:border-forest-600 focus:ring-forest-100'
            }`}
          />
          {errors.message && (
            <p className="mt-1.5 text-xs font-medium text-red-600">
              {errors.message}
            </p>
          )}
        </div>

        {status.type === 'sent' && (
          <div
            className="flex items-start gap-3 rounded-2xl border border-leaf-300 bg-leaf-50 p-4 text-sm text-forest-900"
            role="status"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-leaf-600" />
            <div>
              <p className="font-semibold">Message transmis avec succès.</p>
              <p className="mt-1 text-forest-800/85">
                Merci pour votre message. L’équipe d’AgroMarket Sénégal vous
                répondra dans les meilleurs délais.
              </p>
            </div>
          </div>
        )}

        {status.type === 'not_configured' && (
          <div
            className="rounded-2xl border border-sun-300 bg-sun-50 p-5 text-sm text-forest-950"
            role="status"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-sun-600" />
              <div>
                <p className="font-semibold">
                  Formulaire validé — Aucun service d’envoi automatique n’est
                  configuré
                </p>
                <p className="mt-1.5 leading-relaxed text-forest-900/85">
                  Ce site est une vitrine statique sans serveur ni base de
                  données. Tant qu’aucun endpoint d’envoi (ex. Formspree ou API)
                  n’est renseigné dans{' '}
                  <code className="rounded bg-white px-1.5 py-0.5 text-xs font-semibold">
                    src/data/siteConfig.ts
                  </code>
                  , votre message n’est pas transmis automatiquement.
                </p>
                <p className="mt-2 font-medium text-forest-900">
                  Vous pouvez transmettre immédiatement votre message validé via :
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href={getWhatsAppUrl(prefilledWhatsAppMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-leaf-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-leaf-500"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Envoyer sur WhatsApp
                  </a>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded-full border border-forest-300 bg-white px-4 py-2 text-xs font-semibold text-forest-900 transition hover:bg-forest-50"
                  >
                    <Mail className="h-4 w-4 text-sun-600" aria-hidden="true" />
                    Ouvrir dans votre messagerie
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {status.type === 'error' && (
          <div
            className="flex items-start gap-3 rounded-2xl border border-red-300 bg-red-50 p-4 text-sm text-red-900"
            role="alert"
          >
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
            <p>{status.message}</p>
          </div>
        )}

        <div className="pt-2">
          <button
            type="submit"
            disabled={status.type === 'submitting'}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-forest-900 px-8 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-forest-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Send className="h-4 w-4 text-sun-300" aria-hidden="true" />
            {status.type === 'submitting'
              ? 'Envoi en cours…'
              : 'Valider et envoyer'}
          </button>
        </div>
      </form>
    </div>
  );
};
