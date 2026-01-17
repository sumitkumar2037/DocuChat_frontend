export default function FeatureCard({ icon: Icon, title, description }) {
  return (
    <div
      className="
        p-6 rounded-2xl border border-white/10
        transition-all duration-200
        hover:border-teal-400
        hover:shadow-lg hover:shadow-teal-500/20
      "
    >
      <Icon className="w-8 h-8 text-teal-400 mb-4" />
      <h3 className="font-semibold mb-1">{title}</h3>
      <p className="text-sm text-slate-400">{description}</p>
    </div>
  );
}
