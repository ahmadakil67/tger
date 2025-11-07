import { useEffect, useMemo, useRef, useState } from "react";

/* ----- Icons ----- */
function Star({ filled = true, className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} ${filled ? "fill-[#fbbc04]" : "fill-gray-300"}`}>
      <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.787 1.402 8.167L12 18.896l-7.336 3.868 1.402-8.167L.132 9.21l8.2-1.192z" />
    </svg>
  );
}
function GoogleG({ size = 20 }) {
  return (
    <svg viewBox="0 0 24 24" style={{ width: size, height: size }}>
      <path
        fill="#EA4335"
        d="M12 10.2v3.6h5.1c-.2 1.4-1.5 4.1-5.1 4.1-3.1 0-5.7-2.6-5.7-5.8S8.9 6.3 12 6.3c1.8 0 3 .8 3.7 1.6l2.5-2.4C16.9 3.8 14.7 2.9 12 2.9 6.9 2.9 2.7 7.1 2.7 12.2s4.2 9.3 9.3 9.3c5.4 0 8.9-3.8 8.9-9.1 0-.6-.1-1.1-.2-1.6H12z"
      />
    </svg>
  );
}

/* ----- Data (replace with real) ----- */
const REVIEWS = [
  {
    name: "kerrie",
    avatar: "https://i.pravatar.cc/80?img=5",
    daysAgo: 16,
    rating: 5,
    text:
      "Ella Brown is fab at Tiger Recruitment. She found me work quickly and placed me in various temp roles and kept me updated throughout.",
  },
  {
    name: "Victor Benson",
    avatar: "https://i.pravatar.cc/80?img=12",
    daysAgo: 16,
    rating: 5,
    text:
      "Ella Brown was really amazing and very professional all through the recruitment process.",
  },
  {
    name: "Miriam A.",
    avatar: "https://i.pravatar.cc/80?img=19",
    daysAgo: 12,
    rating: 5,
    text:
      "Seamless experience from first call to offer. Highly recommend Tiger for both temp and perm roles.",
  },
  {
    name: "Emily Williamson",
    avatar: "https://i.pravatar.cc/80?img=31",
    daysAgo: 1095,
    rating: 5,
    text:
      "Thank you so much to Natasha for finding me such a fabulous new job! The whole process was smooth and supportive.",
  },
  {
    name: "Miranda",
    avatar: "https://i.pravatar.cc/80?img=15",
    daysAgo: 1095,
    rating: 5,
    text:
      "The most brilliant experience with Tiger Recruitment, from start to finish. They managed to place me into my new job with a great team.",
  },
];

/* ----- Component ----- */
export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const containerRef = useRef(null);

  // 1/2/3 cards visible based on width
  const visible = useMemo(() => {
    if (typeof window === "undefined") return 1;
    const w = window.innerWidth;
    if (w >= 1024) return 3;
    if (w >= 768) return 2;
    return 1;
  }, []);

  // auto-advance
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % REVIEWS.length), 4500);
    return () => clearInterval(id);
  }, []);

  // slide width calculation (one card step)
  const trackStyle = useMemo(() => {
    const cardPercent = 100 / REVIEWS.length; // each card's width as % of track
    const step = cardPercent; // slide by one card
    return {
      width: `${(REVIEWS.length * 100) / visible}%`,
      transform: `translateX(-${index * step}%)`,
    };
  }, [index, visible]);

  const go = (dir) => {
    setIndex((i) => {
      if (dir === "prev") return (i - 1 + REVIEWS.length) % REVIEWS.length;
      return (i + 1) % REVIEWS.length;
    });
  };

  return (
    <section className="relative bg-white">
      {/* Title */}
      <div className="container mx-auto max-w-6xl px-6">
        <h2 className="mt-12 text-center text-[26px] md:text-[34px] font-semibold leading-tight text-[#FF8B41]">
          Trusted by industry-leading employers and outstanding
          <br className="hidden md:block" />
          jobseekers across the globe
        </h2>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 md:grid-cols-5">
          {/* Left summary (mimics Google widget) */}
          <div className="md:col-span-2 flex items-center gap-4">
            <img
              src="https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?q=80&w=200"
              alt="Company"
              className="h-16 w-16 rounded-full object-cover border"
            />
            <div>
              <div className="font-semibold text-gray-900">Tiger Recruitment</div>
              <div className="mt-1 flex items-center gap-2">
                <span className="text-lg font-bold text-gray-900">4.5</span>
                <div className="flex items-center">
                  {[...Array(4)].map((_, i) => <Star key={i} />)}
                  {/* 5th star partially empty look */}
                  <Star />
                </div>
              </div>
              <div className="text-sm text-gray-500">
                Based on <a href="#" className="text-[#4285F4] hover:underline">249 reviews</a>
              </div>
              <div className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                <span>powered by</span>
                <div className="flex items-center gap-1">
                  <GoogleG />
                  <span className="font-medium">Google</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right carousel */}
          <div className="relative md:col-span-3">
            <div ref={containerRef} className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={trackStyle}
              >
                {REVIEWS.map((r, i) => (
                  <div
                    key={i}
                    className="w-full"
                    style={{ width: `${100 / REVIEWS.length}%` }}
                  >
                    <article className="mx-2 rounded-lg border border-gray-700/40 bg-white p-5 shadow-sm">
                      <header className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <img
                            src={r.avatar}
                            alt={r.name}
                            className="h-10 w-10 rounded-full object-cover"
                          />
                          <div className="leading-tight">
                            <div className="font-semibold text-gray-900">{r.name}</div>
                            <div className="text-xs text-gray-500">
                              {r.daysAgo >= 365
                                ? `${Math.floor(r.daysAgo / 365)} years ago`
                                : `${r.daysAgo} days ago`}
                            </div>
                          </div>
                        </div>
                        <GoogleG />
                      </header>

                      <div className="mt-3 flex">
                        {[...Array(5)].map((_, si) => (
                          <Star key={si} filled={si < r.rating} />
                        ))}
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-gray-700 line-clamp-6">
                        {r.text}
                      </p>
                    </article>
                  </div>
                ))}
              </div>
            </div>

            {/* Arrows (round ghost) */}
            <button
              aria-label="Previous"
              onClick={() => go("prev")}
              className="absolute left-[-18px] top-1/2 -translate-y-1/2 h-9 w-9 rounded-full border border-gray-300 bg-white/90 grid place-items-center shadow-sm hover:bg-white"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5">
                <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" fill="none" />
              </svg>
            </button>
            <button
              aria-label="Next"
              onClick={() => go("next")}
              className="absolute right-[-18px] top-1/2 -translate-y-1/2 h-9 w-9 rounded-full border border-gray-300 bg-white/90 grid place-items-center shadow-sm hover:bg-white"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5">
                <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" fill="none" />
              </svg>
            </button>

            {/* Dots */}
            <div className="mt-4 flex items-center justify-center gap-2">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`h-2 w-2 rounded-full transition ${
                    i === (index % REVIEWS.length) ? "bg-[#FF8B41]" : "bg-gray-300"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
