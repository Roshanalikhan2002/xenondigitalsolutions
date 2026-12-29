import { site } from "@/lib/site";

/** Shown when an inquiry did not reach us, with the two direct ways to get in touch. */
export function SendError({ message, whatsappHref = site.whatsapp.url }: { message: string; whatsappHref?: string }) {
  const link = "font-semibold text-white underline underline-offset-4";

  return (
    <div role="alert" className="rounded-md bg-red-500/15 px-3 py-3 text-sm leading-6 text-red-100">
      <p>{message}</p>
      <p className="mt-1">
        Email{" "}
        <a className={link} href={`mailto:${site.contactEmail}`}>
          {site.contactEmail}
        </a>{" "}
        or message us on{" "}
        <a className={link} href={whatsappHref} target="_blank" rel="noopener noreferrer">
          WhatsApp ({site.whatsapp.number})
        </a>
        .
      </p>
    </div>
  );
}
