import { MessageCircle } from "lucide-react";
import type { MouseEvent } from "react";

const WHATSAPP_PHONE = "919138576821";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hello CA Samvad, I would like to know more about your services."
);
const WHATSAPP_URL = `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${WHATSAPP_MESSAGE}`;
const WHATSAPP_WEB_URL = `https://web.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${WHATSAPP_MESSAGE}`;
const WHATSAPP_APP_URL = `whatsapp://send?phone=${WHATSAPP_PHONE}&text=${WHATSAPP_MESSAGE}`;

const isMobileDevice = () =>
  typeof navigator !== "undefined" &&
  /Android|iPhone|iPad|iPod|IEMobile|Opera Mini/i.test(navigator.userAgent);

const openWhatsApp = (event: MouseEvent<HTMLAnchorElement>) => {
  event.preventDefault();

  if (isMobileDevice()) {
    window.location.href = WHATSAPP_APP_URL;
    window.setTimeout(() => {
      window.location.href = WHATSAPP_URL;
    }, 900);
    return;
  }

  window.location.href = WHATSAPP_WEB_URL;
};

const WhatsAppWidget = () => (
  <a
    href={WHATSAPP_URL}
    onClick={openWhatsApp}
    aria-label="Chat on WhatsApp"
    className="fixed bottom-5 right-5 md:bottom-7 md:right-7 z-[9999] w-14 h-14 md:w-16 md:h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-[0_8px_24px_rgba(37,211,102,0.45)] hover:scale-110 hover:shadow-[0_12px_32px_rgba(37,211,102,0.6)] transition-transform duration-300 ease-out"
  >
    <MessageCircle size={26} className="text-white" fill="white" />
  </a>
);

export default WhatsAppWidget;
