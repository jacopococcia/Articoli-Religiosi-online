import { buildWhatsAppChatUrl, WHATSAPP_DISPLAY_NUMBER } from '../lib/contact';

interface WhatsAppButtonProps {
  raisedForBanner?: boolean;
}

export function WhatsAppButton({ raisedForBanner = false }: WhatsAppButtonProps) {
  const whatsappUrl = buildWhatsAppChatUrl();

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Apri chat WhatsApp al numero ${WHATSAPP_DISPLAY_NUMBER} (apre una nuova scheda)`}
      className={`fixed right-4 z-40 inline-flex h-12 min-w-[48px] items-center justify-center gap-2 rounded-full bg-[#1f7a4c] px-3.5 text-sm font-medium text-white shadow-md transition-all hover:bg-[#17603b] focus:outline-none focus:ring-2 focus:ring-[#1f7a4c] focus:ring-offset-2 sm:right-6 sm:px-4 ${
        raisedForBanner ? 'bottom-28 sm:bottom-20' : 'bottom-5 sm:bottom-6'
      }`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-5 w-5 shrink-0 fill-current"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12.03 2C6.5 2 2.02 6.48 2.02 12c0 1.97.57 3.81 1.56 5.36L2 22l4.79-1.53A9.94 9.94 0 0 0 12.03 22C17.56 22 22.04 17.52 22.04 12S17.56 2 12.03 2Zm5.84 14.12c-.25.7-1.45 1.35-2.01 1.43-.52.08-1.18.11-1.91-.12-.44-.14-1.01-.33-1.74-.64-3.06-1.32-5.06-4.43-5.21-4.63-.15-.2-1.24-1.65-1.24-3.15s.79-2.24 1.07-2.54c.28-.3.61-.38.82-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.25.61.87 2.11.94 2.26.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.46.53-.15.15-.31.32-.13.62.18.3.79 1.3 1.7 2.11 1.17 1.04 2.16 1.36 2.46 1.51.31.15.49.13.67-.08.18-.2.77-.9.97-1.21.2-.3.41-.25.69-.15.28.1 1.79.84 2.09 1 .31.15.51.23.59.35.07.13.07.73-.18 1.43Z" />
      </svg>
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
