import type { ContactChannel } from "@/content/site";

export function SocialIcon({ label }: Pick<ContactChannel, "label">) {
  if (label === "Email") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6.5h18v11H3z" /><path d="m4 7.5 8 6 8-6" /></svg>;
  }

  if (label === "PDF") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5" /><path d="M12 11v6" /><path d="m9.5 14.5 2.5 2.5 2.5-2.5" /></svg>;
  }

  if (label === "Phone") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.5h3l1.5 4-2 1.3a11 11 0 0 0 6.1 6.1l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z" /></svg>;
  }

  if (label === "GitHub") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8a9.3 9.3 0 0 0-2.94 18.12c.46.08.63-.2.63-.45v-1.8c-2.57.56-3.11-1.09-3.11-1.09-.42-1.07-1.03-1.36-1.03-1.36-.84-.58.06-.57.06-.57.93.07 1.42.96 1.42.96.83 1.42 2.17 1.01 2.7.77.08-.6.32-1.01.59-1.24-2.05-.23-4.21-1.03-4.21-4.58 0-1.01.36-1.84.96-2.49-.1-.23-.42-1.18.09-2.45 0 0 .78-.25 2.56.95A8.9 8.9 0 0 1 12 7.26a8.9 8.9 0 0 1 2.33.31c1.78-1.2 2.56-.95 2.56-.95.51 1.27.19 2.22.09 2.45.6.65.96 1.48.96 2.49 0 3.56-2.16 4.34-4.22 4.57.33.29.63.85.63 1.72v2.62c0 .25.17.54.64.45A9.3 9.3 0 0 0 12 2.8Z" /></svg>;
  }

  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.2 9.3v9.5M5.2 5.7v.1M9.5 18.8v-5.3c0-2.6 4.2-2.8 4.2 0v5.3M9.5 9.3v9.5M13.7 12.7c.4-2.2 5.1-2.5 5.1 1.3v4.8" /></svg>;
}
