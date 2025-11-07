// src/components/WhyChoose.jsx
export default function WhyChoose() {
  const items = [
    {
      title: "Expert Talent Sourcing",
      text:
        "With established divisions across business support, private, digital, HR and finance, each of our specialist consultants have in-depth knowledge of their markets.",
      Icon: SearchIcon,
    },
    {
      title: "Global Reach",
      text:
        "We have offices in major commercial hubs including the UK, Europe, the US and Middle East, so we can provide local market and hiring trends, wherever you are.",
      Icon: GlobeIcon,
    },
    {
      title: "Personalised Approach",
      text:
        "Grounded by five core values—dedication, positivity, excellence, integrity and gravitas—our consultants provide a high-quality, unique approach to every business.",
      Icon: HandshakeIcon,
    },
    {
      title: "Unmatched Candidate Care",
      text:
        "Our consultants provide guidance and support at every stage of the recruitment journey, ensuring each applicant is set up for success.",
      Icon: HeartIcon,
    },
  ];

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-14">
        {/* Heading */}
        <h2 className="text-center text-[22px] md:text-[28px] font-semibold uppercase tracking-wide text-black">
          Why Choose Tiger <span className="font-extrabold">Recruitment?</span>
        </h2>

        {/* Grid */}
        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2">
          {items.map(({ title, text, Icon }) => (
            <div key={title} className="text-center">
              {/* Icon circle */}
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#FF8B41]">
                <Icon className="h-7 w-7 text-white" />
              </div>

              {/* Title */}
              <h3 className="mt-3 text-base font-semibold text-gray-900">{title}</h3>

              {/* Copy */}
              <p className="mx-auto mt-2 max-w-md text-[14.5px] leading-7 text-gray-700">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- tiny inline icons (no deps) ---------- */
function SearchIcon({ className = "h-6 w-6" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor">
      <circle cx="11" cy="11" r="7" strokeWidth="2" />
      <path d="M20 20l-3.5-3.5" strokeWidth="2" />
    </svg>
  );
}
function GlobeIcon({ className = "h-6 w-6" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor">
      <circle cx="12" cy="12" r="9" strokeWidth="2" />
      <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" strokeWidth="2" />
    </svg>
  );
}
function HandshakeIcon({ className = "h-6 w-6" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor">
      <path d="M4 12l4-4 4 4 4-4 4 4" strokeWidth="2" />
      <path d="M2 12l6 6h8l6-6" strokeWidth="2" />
    </svg>
  );
}
function HeartIcon({ className = "h-6 w-6" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 21s-7.5-4.6-9.6-8.2C.6 10 2 6.5 5.4 6.1 7.2 5.9 8.9 6.8 10 8c1.1-1.2 2.8-2.1 4.6-1.9 3.4.4 4.8 3.9 3 6.7C19.5 16.4 12 21 12 21z" />
    </svg>
  );
}
