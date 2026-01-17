import { Upload } from "lucide-react";

export default function FileUpload() {
  return (
    <div className="mt-8">
      <div className="border border-dashed border-slate-600 rounded-xl p-6 text-center hover:border-teal-500 transition">
        <Upload className="mx-auto mb-3 text-slate-400" />
        <p className="text-sm text-slate-300">Drop files here</p>
        <p className="text-xs text-slate-500 mt-1">
          PDF, DOC, TXT, MD supported
        </p>
      </div>
    </div>
  );
}
