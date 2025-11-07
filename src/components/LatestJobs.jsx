// src/components/LatestJobs.jsx
import { useEffect, useMemo, useState } from "react";

/* tiny icons (inline svgs) */
const Pin = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4 text-gray-700">
    <path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z"/>
  </svg>
);
const Money = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4 text-gray-700">
    <path fill="currentColor" d="M3 6h18v12H3zM5 8v8h14V8H5zm7 1a3 3 0 1 1 0 6 3 3 0 0 1 0-6z"/>
  </svg>
);
const Clock = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4 text-gray-700">
    <path fill="currentColor" d="M12 2a10 10 0 1 0 .001 20.001A10 10 0 0 0 12 2Zm1 10.59V7h-2v6l5 3 .99-1.71L13 12.59z"/>
  </svg>
);

/* demo jobs — replace with API data */
const JOBS = [
  { title: "RECRUITMENT COORDINATOR", location: "DUBAI, AE", salary: "GBP £30,000.00 - GBP £45,000.00", type: "PERMANENT" },
  { title: "BUSINESS DEVELOPMENT MANAGER", location: "DUBAI, AE", salary: "30,000.00 AED - 40,000.00 AED", type: "PERMANENT" },
  { title: "HEAD OF INFRASTRUCTURE- CRYPTO MARKETS", location: "DUBAI, AE", salary: "30,000.00 AED - 35,000.00 AED", type: "PERMANENT" },
  { title: "FINANCE TRAINEE- EMIRATIZATION", location: "DUBAI, AE", salary: "15,000.00 AED - 16,000.00 AED", type: "PERMANENT" },
  { title: "INTERIOR DESIGNER", location: "DUBAI, AE", salary: "COMPETITIVE", type: "PERMANENT" },
  { title: "PROJECT MANAGER- YACHT INTERIOR", location: "DUBAI, AE", salary: "25,000.00 AED - 30,000.00 AED", type: "PERMANENT" },
];

export default function LatestJobs() {
  const [page, setPage] = useState(0);
  const [cols, setCols] = useState(3); // cards per row

  // responsive columns (1 / 2 / 3)
  useEffect(() => {
    const calc = () => {
      const w = window.innerWidth;
      setCols(w >= 1024 ? 3 : w >= 768 ? 2 : 1);
    };
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);

  const pageCount = useMemo(() => Math.ceil(JOBS.length / cols), [cols]);

  const go = (dir) => {
    setPage((p) => {
      if (dir === "prev") return (p - 1 + pageCount) % pageCount;
      return (p + 1) % pageCount;
    });
  };

  // slice jobs for current page
  const start = page * cols;
  const current = JOBS.slice(start, start + cols);

  return (
    <section className="bg-[#E8E1D0]">
      <div className="mx-auto max-w-6xl px-6 py-12">
        {/* heading */}
        <h2 className="text-[26px] md:text-[32px] font-semibold uppercase text-black">
          Latest <span className="font-extrabold">Jobs</span>
        </h2>
        <div className="mt-2 flex items-center gap-2">
          <span className="h-[3px] w-8 bg-[#FF8B41] rounded" />
          <span className="h-[6px] w-[6px] bg-[#FF8B41] rounded-full" />
        </div>

        {/* intro paragraph */}
        <p className="mt-4 text-[15px] leading-7 text-gray-800 max-w-4xl">
          We’re a market-leading recruitment agency and specialise in placing
          <a className="text-[#FF8B41] hover:underline ml-1" href="#"> permanent jobs</a>,
          <a className="text-[#FF8B41] hover:underline ml-1" href="#"> temporary jobs</a> and contract roles.
          We have sought-after
          <a className="text-[#FF8B41] hover:underline ml-1" href="#"> business support jobs</a>,
          <a className="text-[#FF8B41] hover:underline ml-1" href="#"> private household positions</a>, along with
          <a className="text-[#FF8B41] hover:underline ml-1" href="#"> HR jobs</a>,
          <a className="text-[#FF8B41] hover:underline ml-1" href="#"> finance jobs</a> and
          <a className="text-[#FF8B41] hover:underline ml-1" href="#"> digital jobs</a>.
        </p>
        <p className="mt-3 text-[15px] leading-7 text-gray-800 max-w-3xl">
          Headquartered in <a className="text-[#FF8B41] hover:underline" href="#">London</a>, with offices in
          <a className="text-[#FF8B41] hover:underline ml-1" href="#">Dubai</a>,
          <a className="text-[#FF8B41] hover:underline ml-1" href="#">New York</a>,
          <a className="text-[#FF8B41] hover:underline ml-1" href="#">Dublin</a> and
          <a className="text-[#FF8B41] hover:underline ml-1" href="#">Zurich</a>, we can assist with both local and international opportunities.
        </p>

        {/* carousel row */}
        <div className="relative mt-8">
          {/* arrows */}
          <button
            onClick={() => go("prev")}
            aria-label="Previous"
            className="absolute -left-10 top-1/2 -translate-y-1/2 grid h-9 w-9 place-items-center rounded-full border bg-white/90 shadow hover:bg-white"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5">
              <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" fill="none" />
            </svg>
          </button>
          <button
            onClick={() => go("next")}
            aria-label="Next"
            className="absolute -right-10 top-1/2 -translate-y-1/2 grid h-9 w-9 place-items-center rounded-full border bg-white/90 shadow hover:bg-white"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5">
              <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" fill="none" />
            </svg>
          </button>

          {/* cards */}
          <div className={`grid gap-6 ${cols === 1 ? "grid-cols-1" : cols === 2 ? "grid-cols-2" : "grid-cols-3"}`}>
            {current.map((j, i) => (
              <article
                key={`${j.title}-${i}`}
                className="rounded-lg bg-white p-5 shadow-sm border border-gray-200"
              >
                <h3 className="line-clamp-1 text-sm font-bold uppercase tracking-wide text-gray-900">
                  {j.title}
                </h3>

                <div className="mt-2 flex items-center gap-2">
                  <span className="h-[2px] w-6 bg-[#FF8B41]" />
                  <span className="h-[5px] w-[5px] bg-[#FF8B41] rounded-full" />
                </div>

                <ul className="mt-4 space-y-2 text-sm text-gray-800">
                  <li className="flex items-start gap-2">
                    <Pin /> <span className="leading-5">{j.location}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Money /> <span className="leading-5">{j.salary}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Clock /> <span className="leading-5">{j.type}</span>
                  </li>
                </ul>

                <div className="mt-5 flex justify-end">
                  <a
                    href="#"
                    className="rounded-[4px] border border-[#FF8B41] px-3 py-1.5 text-[11px] font-bold uppercase text-[#FF8B41] hover:bg-[#FF8B41] hover:text-white transition"
                  >
                    View Job
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* dots */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {Array.from({ length: pageCount }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              aria-label={`Go to page ${i + 1}`}
              className={`h-2.5 w-2.5 rounded-full transition ${
                i === page ? "bg-[#FF8B41]" : "bg-[#e2caa6]"
              }`}
            />
          ))}
        </div>

        {/* View all */}
        <div className="mt-5 flex justify-center">
          <a
            href="#all-jobs"
            className="inline-block rounded-[4px] bg-[#FF8B41] px-6 py-2.5 text-[12px] font-bold uppercase text-white hover:bg-[#e8771c] transition"
          >
            View All Jobs
          </a>
        </div>
      </div>
    </section>
  );
}
