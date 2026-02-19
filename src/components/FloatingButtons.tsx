import { MessageCircle, Phone } from "lucide-react";

const FloatingButtons = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <a
        href="https://wa.me/+61422116913"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-[#25D366] hover:bg-[#20BD5A] text-foreground w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110"
        aria-label="WhatsApp"
      >
        <MessageCircle className="w-6 h-6" fill="white" stroke="white" />
      </a>
      <a
        href="tel:+61458658817"
        className="bg-primary hover:bg-orange-hover text-primary-foreground w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110"
        aria-label="Call us"
      >
        <Phone className="w-6 h-6" />
      </a>
    </div>
  );
};

export default FloatingButtons;
