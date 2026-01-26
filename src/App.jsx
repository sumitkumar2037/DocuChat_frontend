import { useState } from "react";
import Header from "./components/Header";
import Home from "./pages/Home";
import Chat from "./pages/Chat";
import toast, { Toaster } from "react-hot-toast";

export default function App() {
  const [page, setPage] = useState("home");
  const [chatPayload, setChatPayload] = useState(null);


  const handleFatalError = (message) => {
    toast.error(message + ". Redirecting…", {
      style: {
        padding: "24px 28px",
        fontSize: "1.125rem",
      },
    });
    sessionStorage.removeItem("token");
    setTimeout(() => {
      exitChat();
    }, 2000);
  };

  const startChat = ({ files, message }) => {
    setChatPayload({ files, message });
    setPage("chat");
  };

  const exitChat = async () => {
    const token = sessionStorage.getItem("token");

    try {
      if (token) {
        await fetch("http://localhost:8000/logout", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
      }
    } catch (err) {
      onFatalError?.("something went wrong .");
      console.warn("Logout cleanup failed");
    } finally {
      sessionStorage.removeItem("token");
      setChatPayload(null);
      setPage("home");
    }
  };


  const isChat = page === "chat";

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 2000,
          style: {
            background: "#1f2937",
            color: "#fff",
          },
        }}
      />

      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <Header showExit={isChat} onExit={exitChat} />

        <main className="pt-20">
          {page === "home" ? (
            <Home onStartChat={startChat} onExit={exitChat} />
          ) : (
            <Chat
              payload={chatPayload}
              onFatalError={handleFatalError}
              onExit={exitChat}
            />
          )}
        </main>
      </div>
    </>
  );
}
