const FEATURES = [
  {
    title: "Free shipping",
    description: "On all orders over $75. Always.",
    icon: (
      <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-6 w-6">
        <path strokeLinecap="round" d="M3 7h11v8H3zM14 10h4l3 3v2h-7" />
        <circle cx="6.5" cy="17" r="1.5" />
        <circle cx="17.5" cy="17" r="1.5" />
      </svg>
    ),
  },
  {
    title: "30-day returns",
    description: "Changed your mind? No problem.",
    icon: (
      <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-6 w-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12a9 9 0 1015-6.7M3 4v5h5" />
      </svg>
    ),
  },
  {
    title: "Secure checkout",
    description: "Encrypted payments and data.",
    icon: (
      <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-6 w-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4z" />
      </svg>
    ),
  },
  {
    title: "Real support",
    description: "Humans ready to help, always.",
    icon: (
      <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-6 w-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 10a8 8 0 0116 0v5a3 3 0 01-3 3h-1v-6h4M4 10v5a3 3 0 003 3h1v-6H4" />
      </svg>
    ),
  },
];

export default function FeaturesStrip() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((feature) => (
          <div key={feature.title} className="flex items-start gap-3">
            <div className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-primary-soft text-primary-hover">
              {feature.icon}
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900">{feature.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
