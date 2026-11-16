"use client";

import { useState } from "react";

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState([
        {
            role: "bot",
            text: "Hello! Welcome to Allymaiya Finance. 👋 Main aapki kis tarah help kar sakta hoon?",
        },
    ]);

    const getReply = (message) => {
        const text = message.toLowerCase();

        if (text.includes("loan")) {
            return "Hum loan se related information dene mein help kar sakte hain. Aap kis type ke loan ke baare mein jaanna chahte hain?";
        }

        if (text.includes("contact") || text.includes("whatsapp")) {
            return "Aap hamare WhatsApp support button par click karke contact kar sakte hain.";
        }

        if (text.includes("service")) {
            return "Allymaiya Finance ki services ke baare mein jaankari ke liye apna question likhiye.";
        }

        if (text.includes("hello") || text.includes("hi") || text.includes("namaste")) {
            return "Namaste! Welcome to Allymaiya Finance. Aap kya jaanna chahte hain?";
        }

        return "Thank you for contacting Allymaiya Finance! 😊 Ye abhi demo chatbot hai. Real AI replies ke liye baad mein API connect karenge.";
    };

    const sendMessage = (message = input) => {
        const question = message.trim();
        if (!question) return;

        setMessages((prev) => [
            ...prev,
            { role: "user", text: question },
            { role: "bot", text: getReply(question) },
        ]);

        setInput("");
    };

    return (
        <div className="fixed bottom-[104px] right-6 z-[9998]">
            {isOpen && (
                <div className="mb-4 flex h-[450px] w-[340px] max-w-[calc(100vw-40px)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">

                    <div className="flex items-center justify-between bg-[#021d3a] p-4 text-white">
                        <div>
                            <h3 className="font-bold">Allymaiya AI Assistant</h3>
                            <p className="text-xs text-orange-300">
                                Online • Demo Support
                            </p>
                        </div>

                        <button
                            onClick={() => {
                                setIsOpen(false);
                                setMessages([
                                    {
                                        role: "bot",
                                        text: "Hello! Welcome to Allymaiya Finance. 👋 Main aapki kis tarah help kar sakta hoon?",
                                    },
                                ]);
                                setInput("");
                            }}
                            className="text-4xl font-sm-bold text-white hover:text-orange-400 transition"
                        >
                            ×
                        </button>
                    </div>

                    <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50 p-4">
                        {messages.map((msg, index) => (
                            <div
                                key={index}
                                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"
                                    }`}
                            >
                                <div
                                    className={`max-w-[85%] rounded-xl px-3 py-2 text-sm ${msg.role === "user"
                                        ? "bg-[#021d3a] text-white"
                                        : "border border-slate-200 bg-white text-slate-800"
                                        }`}
                                >
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="space-y-2 border-t border-slate-200 bg-white p-3">
                        <div className="flex flex-wrap gap-2">
                            {["Loan", "Our Services", "Contact"].map((item) => (
                                <button
                                    key={item}
                                    onClick={() => sendMessage(item)}
                                    className="rounded-full border border-orange-400 px-3 py-1 text-xs text-[#021d3a] hover:bg-orange-100"
                                >
                                    {item}
                                </button>
                            ))}
                        </div>

                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                sendMessage();
                            }}
                            className="flex gap-2"
                        >
                            <input
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Type your message..."
                                className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-orange-500"
                            />

                            <button
                                type="submit"
                                className="rounded-lg bg-gradient-to-r from-[#f59e0b] to-[#d97706] px-4 py-2 text-sm font-semibold text-white hover:bg-orange-600"
                            >
                                Send
                            </button>
                        </form>
                    </div>
                </div>
            )}

            <button
                onClick={() => setIsOpen(!isOpen)}
                className="relative ml-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-[#f59e0b] to-[#d97706] text-white shadow-xl transition duration-300 hover:scale-110 hover:bg-orange-600"
                aria-label="Open Allymaiya AI Assistant"
            >
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-8 w-8"
                >
                    <path
                        d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l-2 2v-7.5A7.5 7.5 0 0 1 10.5 6H12"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        d="M16 2l.9 2.1L19 5l-2.1.9L16 8l-.9-2.1L13 5l2.1-.9L16 2z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        d="M20 8l.6 1.4L22 10l-1.4.6L20 12l-.6-1.4L18 10l1.4-.6L20 8z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>

                <span className="absolute -right-1 -top-1 rounded-full border-2 border-white bg-[#021d3a] px-2 py-0.5 text-[10px] font-bold tracking-wide text-white">
                    AI
                </span>
            </button>
        </div>
    );
}