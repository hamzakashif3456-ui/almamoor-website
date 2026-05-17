import { MessageCircle } from "lucide-react";

function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/971563464549"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50"
    >

      <div className="bg-green-500 hover:bg-green-600 transition duration-300 w-16 h-16 rounded-full flex items-center justify-center shadow-2xl hover:scale-110">

        <MessageCircle className="text-white w-8 h-8" />

      </div>

    </a>
  );
}

export default WhatsAppButton;