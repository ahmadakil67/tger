import ReactCountryFlag from "react-country-flag";

export default function Navbar() {
  return (
    <header className="relative z-50 bg-white">
      {/* thin beige line at very top */}
      <div className="h-[2px] w-full bg-beige" />

      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between py-10">
          {/* LEFT: Logo */}
          <a href="/" className="flex items-start -ml-1">
            {" "}
            {/* nudge further left */}
            <div className="relative flex flex-col items-start leading-none">
              {/* Orange accents – aligned flush left, not outside */}
              <span className="absolute left-0 -top-[1px] h-[14px] w-[3px] rounded bg-[#FF8B41]" />
              <span className="absolute left-0 top-[18px] h-[3px] w-[6px] rounded bg-[#FF8B41]" />
              <span className="sr-only">Tiger Recruitment</span>

              {/* Larger TGER */}
              <div className="pl-3 text-[36px] md:text-[40px] font-semibold tracking-wide text-[#111827] leading-none">
                <span className="text-[#FF8B41]">T</span>GER
              </div>

              {/* Recruitment directly below */}
              <span className="pl-3 mt-[2px] text-[11px] font-semibold text-[#FF8B41]">
                Recruitment
              </span>
            </div>
          </a>

          {/* CENTER: Nav links with more spacing */}
          <nav aria-label="Primary" className="flex-1">
            <ul className="flex items-center justify-center gap-12">
              {" "}
              {/* was gap-10 */}
              {[
                "JOBSEEKERS",
                "EMPLOYERS",
                "DIVISIONS",
                "ABOUT",
                "INSIGHTS",
                "PA COLLECTIVE®",
                "JOBS",
              ].map((label) => (
                <li key={label}>
                  <a
                    href="#"
                    className="text-[13px] font-semibold tracking-wider text-gray-900 hover:text-[#FF8B41] transition" // wider letter spacing
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* RIGHT: Numbers + buttons stacked */}
          <div className="flex flex-col items-end text-right mr-6 leading-[1.15]">
            <div className="text-[12px] font-semibold text-gray-800">
              <span className="text-[#FF8B41]">WEST END OFFICE: </span>
              <a
                href="tel:+442079171801"
                className="text-[#FF8B41] hover:underline"
              >
                020 7917 1801
              </a>
            </div>
            <div className="text-[12px] font-semibold text-gray-800">
              <span className="text-[#FF8B41]">CITY OFFICE: </span>
              <a
                href="tel:+442035971624"
                className="text-[#FF8B41] hover:underline"
              >
                020 3597 1624
              </a>
            </div>

            <div className="mt-2 flex items-center gap-2">
              <a
                href="#login"
                className="inline-flex items-center rounded-[4px] bg-[#FF8B41] px-4 py-[6px] text-[12px] font-bold text-white hover:opacity-90"
              >
                LOGIN
              </a>
              <a
                href="#contact"
                className="inline-flex items-center rounded-[4px] border border-gray-700 px-4 py-[6px] text-[12px] font-bold text-gray-800 hover:border-[#FF8B41] hover:text-[#FF8B41]"
              >
                CONTACT
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT EDGE: vertical flag rail using React flags */}
      <div className="pointer-events-auto absolute right-2 top-1/2 -translate-y-1/2">
        <ul className="flex flex-col items-center gap-[3px]">
          {[
            { code: "GB", title: "United Kingdom" },
            { code: "AE", title: "United Arab Emirates" },
            { code: "US", title: "United States" },
            { code: "CH", title: "Switzerland" },
            { code: "EU", title: "European Union" },
          ].map((f) => (
            <li key={f.code}>
              <a
                href="#"
                className="block hover:border-[#FF8B41]"
                title={f.title}
              >
                <ReactCountryFlag
                  countryCode={f.code}
                  svg
                  style={{
                    width: "22px", // smaller width
                    height: "15px", // smaller height
                    borderRadius: "2px",
                  }}
                />
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* bottom hairline like site */}
      <div className="mt-3 h-px w-full bg-gray-200" />
    </header>
  );
}
