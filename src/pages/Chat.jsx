import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function Chat({ payload, onFatalError }) {
  if (!payload) return null;

  const { files, message: firstMessage } = payload;

  const [messages, setMessages] = useState([
    { role: "user", content: firstMessage },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);

  const bottomRef = useRef(null);
  const ranOnceRef = useRef(false);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (ranOnceRef.current) return;
    ranOnceRef.current = true;

    async function fetchAI() {
      const token = sessionStorage.getItem("token");
      console.log("token", token);
      try {
        const formData = new FormData();
        formData.append("query", firstMessage);

        const res = await fetch(`${import.meta.env.VITE_PUBLIC_API_URL}/chat`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        });
        if (res.status === 401) {
          const err = await res.json();
          onFatalError?.(err.detail || "Session expired");
          return;
        }
        if (!res.ok) {
          throw new Error("Server error");
        }

        const data = await res.json();

        console.log(data.ai_message);

        setMessages((m) => [
          ...m,
          { role: "assistant", content: data.ai_message },
        ]);
      } catch (err) {
        setMessages((m) => [
          ...m,
          {
            role: "assistant",
            content: err.message || "Something went wrong.",
          },
        ]);
      } finally {
        setLoading(false);
      }
    }

    fetchAI();
  }, [firstMessage]);

  const sendFollowUp = async () => {
    if (!input.trim()) return;

    const userMsg = input;
    setInput("");
    setMessages((m) => [...m, { role: "user", content: userMsg }]);
    setLoading(true);
    const token = sessionStorage.getItem("token");

    try {
      const token = sessionStorage.getItem("token");

      if (!token) {
        onFatalError?.("Session expired.");
        return;
      }

      const formData = new FormData();
      formData.append("query", userMsg);
      const res = await fetch(`${import.meta.env.VITE_PUBLIC_API_URL}/chat`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (res.status === 401) {
        const err = await res.json();
        onFatalError?.(err.detail || "Session expired");
        return;
      }
      if (!res.ok) {
        throw new Error("Server error");
      }

      const data = await res.json();

      setMessages((m) => [
        ...m,
        { role: "assistant", content: data.ai_message },
      ]);
    } catch (err) {
      content: err.message || "Something went wrong.";
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-[calc(100vh-5rem)] flex flex-col">
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-4xl mx-auto space-y-4">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex ${
                m.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[85%] sm:max-w-[70%] px-4 py-3 rounded-2xl text-sm leading-relaxed
    overflow-hidden
    ${
      m.role === "user"
        ? "bg-teal-500 text-black rounded-br-sm"
        : "bg-white/10 text-slate-200 rounded-bl-sm"
    }`}
              >
                {m.role === "assistant" ? (
                  <div className="prose prose-invert max-w-none overflow-x-auto">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {m.content}
                    </ReactMarkdown>
                  </div>
                ) : (
                  m.content
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="bg-white/10 px-4 py-3 rounded-2xl">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin inline-block" />
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      </div>

      <div className="border-t border-white/10 bg-slate-900 px-4 py-3">
        <div className="max-w-4xl mx-auto flex items-center gap-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendFollowUp()}
            placeholder="Ask a follow-up question…"
            className="flex-1 bg-white/5 rounded-xl px-4 py-3 outline-none text-slate-200"
          />

          <button
            onClick={sendFollowUp}
            disabled={loading}
            className={`w-11 h-11 rounded-xl flex items-center justify-center ${
              loading
                ? "bg-slate-600 cursor-not-allowed"
                : "bg-teal-500 hover:bg-teal-400"
            }`}
          >
            <Send className="w-5 h-5 text-black" />
          </button>
        </div>
      </div>
    </div>
  );
}
