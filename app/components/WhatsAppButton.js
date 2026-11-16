import { discoverValidationDepths } from "next/dist/server/app-render/instant-validation/instant-validation";

export default function WhatsAppButton() {
    return (
        <a
            href="https://wa.me/918130513072?text=Hello%2C%20I%20want%20to%20know%20about%20your%20finance%20services."
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            className="fixed bottom-6 right-6 z-[9999] flex items-center justify-center w-16 h-16 bg-[#25D366] rounded-full shadow-xl hover:scale-110 transition-transform duration-300"
        >
            <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-40"></span>

            <svg
                viewBox="0 0 32 32"
                className="relative z-10 w-9 h-9 fill-white"
            >
                <path d="M16 .5C7.45.5.5 7.4.5 15.9c0 2.7.7 5.3 2 7.6L.4 31.5l8.2-2.1c2.3 1.2 4.8 1.8 7.4 1.8h.1c8.5 0 15.4-6.9 15.4-15.4C31.5 7.3 24.5.5 16 .5zm0 27.9c-2.3 0-4.5-.6-6.5-1.8l-.5-.3-4.9 1.3 1.3-4.8-.3-.5a12.5 12.5 0 1 1 10.9 6.1zm6.9-9.4c-.4-.2-2.2-1.1-2.5-1.2-.4-.1-.6-.2-.9.2-.3.4-1 1.2-1.2 1.4-.2.3-.5.3-.9.1-.4-.2-1.6-.6-3.1-2-1.2-1.1-2-2.4-2.2-2.8-.2-.4 0-.6.2-.8l.6-.7c.2-.2.3-.4.4-.6.1-.3 0-.5 0-.7-.1-.2-.9-2.1-1.2-2.8-.3-.7-.6-.6-.9-.6h-.8c-.3 0-.7.1-1.1.5-.4.4-1.4 1.3-1.4 3.2 0 1.9 1.4 3.7 1.6 4 .2.3 2.8 4.3 6.8 6 .9.4 1.6.6 2.1.7.9.3 1.7.2 2.3.1.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.7.2-1.8-.1-.2-.4-.3-.8-.5z" />
            </svg>
        </a>
    )
}