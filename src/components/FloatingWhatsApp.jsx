import React from "react";
import WhatsAppIcon from "./WhatsAppIcon";
import { openDirectWhatsAppChat } from "../utils/whatsapp";

export default function FloatingWhatsApp() {
  return (
    <button
      type="button"
      className="floating-whatsapp"
      onClick={() => openDirectWhatsAppChat()}
      aria-label="WhatsApp Us at +91 96009 91432"
      title="WhatsApp Us"
    >
      <WhatsAppIcon size={24} />
      <span className="floating-whatsapp-label">WhatsApp Us</span>
    </button>
  );
}
