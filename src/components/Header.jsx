import { LogOut } from "lucide-react";

export default function Header({ showExit, onExit }) {
  return (
    <header className="fixed top-0 w-full h-16 px-6 flex items-center justify-between bg-slate-900/80 backdrop-blur border-b border-white/10 z-50">
      <div className="flex items-center gap-2 text-teal-400 font-semibold">
        DocuChat
      </div>

      {showExit && (
        <button
          onClick={onExit}
          className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-white/20 hover:bg-white/10"
        >
          <LogOut className="w-4 h-4" />
          Exit
        </button>
      )}
    </header>
  );
}
