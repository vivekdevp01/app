import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { fetchContactInfo } from "@/lib/api";

export default function WhatsAppFloat() {
    const [number, setNumber] = useState("917710661100");
    useEffect(() => {
        fetchContactInfo().then((d) => { if (d?.whatsapp_number) setNumber(d.whatsapp_number); }).catch(() => {});
    }, []);
    const message = encodeURIComponent("Hi Game On India! I'd like to know more.");
    return (
        <a
            data-testid="whatsapp-float-btn"
            href={`https://wa.me/${number}?text=${message}`}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-2xl shadow-[#25D366]/40 hover:scale-110 transition-transform"
            aria-label="Chat on WhatsApp"
        >
            <MessageCircle className="w-6 h-6 text-white" fill="white" strokeWidth={0} />
            <span className="absolute right-full mr-3 whitespace-nowrap goi-glass px-3 py-1.5 rounded-full text-xs font-medium hidden md:block">
                Chat with us
            </span>
        </a>
    );
}
