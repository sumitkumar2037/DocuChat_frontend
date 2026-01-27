import { useRef, useState } from "react";
import {
  Plus,
  Send,
  Trash2,
  FileText,
  MessageSquare,
  Zap,
  Shield,
} from "lucide-react";
import FeatureCard from "../components/FeatureCard";

export default function Home({ onStartChat, onExit }) {
  const fileInputRef = useRef(null);

  const [files, setFiles] = useState([]);
  const [message, setMessage] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadDone, setUploadDone] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [statusMsg, setStatusMsg] = useState("Preparing document…");


  const handlePlusClick = () => {
    fileInputRef.current.click();
  };

  const handleFileSelect = async (e) => {
    const selectedFiles = Array.from(e.target.files);
    if (selectedFiles.length === 0) return;

    setFiles(selectedFiles);
    setUploading(true);
    setUploadDone(false);
    setProcessing(true);

    try {
      const formData = new FormData();
      formData.append("file", selectedFiles[0]);

      const res = await fetch(`${import.meta.env.VITE_PUBLIC_API_URL}/upload`, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Upload failed");

      const data = await res.json();
      sessionStorage.setItem("token", data.token);

      pollStatus(data.guest_id);
    } catch (err) {
      setFiles([]);
      setProcessing(false);
    } finally {
      setUploading(false);
    }
  };
  const pollStatus = (guest_id) => {
    const token = sessionStorage.getItem("token");
    const interval = setInterval(async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_PUBLIC_API_URL}/status`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          }
        });
        const data = await res.json();

        console.log("Status:", data.status);

        if (data.status === "completed") {
          clearInterval(interval);
          setUploadDone(true);
          setProcessing(false);
          setStatusMsg("");
        }

        if (data.status === "failed") {
          clearInterval(interval);
          setProcessing(false);
          setStatusMsg("Document processing failed");
        }
      } catch {
        clearInterval(interval);
        setProcessing(false);
        setStatusMsg("Unable to check document status");
      }
    }, 2000);
  };



  const removeFile = () => {
    setFiles([]);
    onExit?.();
    setMessage("");
    setUploadDone(false);
    setUploading(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = ""; 
    }
  };

  const canSend =
    files.length > 0 &&
    message.trim().length > 0 &&
    uploadDone &&
    !uploading &&
    !processing;


  return (
    <div className="px-4 sm:px-6 py-10 sm:py-16 max-w-6xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-5xl font-bold text-teal-300 mb-3">DocuChat</h1>
        <p className="text-slate-400 text-lg">
          Upload your documents and get intelligent answers powered by AI
        </p>
      </div>

      <div className="mb-14 max-w-3xl mx-auto border border-teal-500/30 bg-teal-500/5 rounded-2xl p-6 flex gap-4">
        <div className="w-10 h-10 rounded-xl bg-teal-400/20 flex items-center justify-center">
          <Trash2 className="w-5 h-5 text-teal-400" />
        </div>
        <div>
          <h4 className="font-semibold mb-1">
            Safe for Testing & Private Chats
          </h4>
          <p className="text-sm text-slate-400">
            Your documents and chat history are automatically cleared when you
            leave or after 5 minutes of inactivity.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        <FeatureCard
          icon={FileText}
          title="Document Analysis"
          description="Upload PDFs, docs, and more"
        />
        <FeatureCard
          icon={MessageSquare}
          title="Natural Conversations"
          description="Ask in plain language"
        />
        <FeatureCard
          icon={Zap}
          title="Instant Answers"
          description="Powered by your documents"
        />
        <FeatureCard
          icon={Shield}
          title="Secure & Private"
          description="Your data stays protected"
        />
      </div>

      <div className="max-w-4xl mx-auto mt-10 sm:mt-14">
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-4 py-3">
          <button
            onClick={handlePlusClick}
            disabled={files.length > 0}
            className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white/10"
          >
            <Plus className="w-5 h-5" />
          </button>

          {files.length > 0 && (
            <div className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-lg">
              <FileText className="w-4 h-4 text-teal-400" />
              <span className="text-sm max-w-[140px] truncate">
                {files[0].name}
              </span>
              <button onClick={removeFile}>
                <Trash2 className="w-4 h-4 text-red-400 hover:text-red-300" />
              </button>
            </div>
          )}

          <input
            value={message}
            onKeyDown={(e) => {
              if (e.key === "Enter" && canSend) {
                onStartChat({ files, message });
              }
            }}
            onChange={(e) => setMessage(e.target.value)}
            disabled={files.length === 0 || uploading}
            placeholder={
              uploading
                ? "Analyzing document..."
                : files.length > 0
                  ? "Ask anything about your documents..."
                  : "Upload a document to continue..."
            }
            className="flex-1 bg-transparent outline-none text-slate-200 placeholder:text-slate-500"
          />

          <div
            title={
              status === "failed"
                ? "Document processing failed. Please re-upload."
                : status === "processing"
                  ? "Document is still being processed in background"
                  : ""
            }
            className="inline-block"
          >
            <button
              disabled={!canSend}
              onClick={() => onStartChat({ files, message })}
              className={`w-12 h-12 rounded-xl flex items-center justify-center transition
      ${
        canSend
          ? "bg-teal-500 hover:bg-teal-400"
          : "bg-slate-600 cursor-not-allowed"
      }`}
            >
              {uploading ? (
                <span className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
              ) : (
                <Send className="w-5 h-5 text-black" />
              )}
            </button>
          </div>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.doc,.docx,.txt,.md"
          onChange={handleFileSelect}
          className="hidden"
        />

        <p className="text-center text-xs text-slate-500 mt-4">
          DocuChat can make mistakes. Verify important information.
        </p>
      </div>
    </div>
  );
}
