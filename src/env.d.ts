interface ImportMetaEnv {
  readonly PUBLIC_SITE_URL?: string;
  readonly PUBLIC_DEPLOY_TARGET: 'vercel' | 'github-pages';
  readonly PUBLIC_FORM_ENDPOINT?: string;
  readonly PUBLIC_GA_ID?: string;
  readonly PUBLIC_GSC_VERIFICATION?: string;
  readonly PUBLIC_TURNSTILE_SITE_KEY?: string;
  readonly TURNSTILE_SECRET_KEY?: string;
  readonly RESEND_API_KEY?: string;
  readonly CONTACT_TO_EMAIL?: string;
  readonly CONTACT_FROM_EMAIL?: string;
}
interface ImportMeta { readonly env: ImportMetaEnv }
