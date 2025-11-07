// src/components/AboutSection.jsx
export default function AboutSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-5xl px-6 py-14">
        {/* Heading */}
        <h2 className="text-[28px] md:text-[34px] leading-tight tracking-wide text-black uppercase">
          Recruitment Agency Specialising in Exceptional Support{" "}
          <span className="font-extrabold">Staff</span>
        </h2>

        {/* Orange accent (line + dot) */}
        <div className="mt-4 flex items-center gap-2">
          <span className="h-[3px] w-10 bg-[#FF8B41] rounded" />
          <span className="h-[6px] w-[6px] bg-[#FF8B41] rounded-full" />
        </div>

        {/* Body copy */}
        <div className="mt-6 space-y-5 text-[15px] leading-7 text-gray-800">
          <p>
            Tiger Recruitment is an award-winning global recruitment agency with offices in London’s West End and City,
            New York, Dubai, Zurich and Dublin. We are renowned for matching exceptional staff to businesses and private
            individuals. We balance a boutique and fiercely distinctive approach to recruitment with the advantage a
            global network gives us.
          </p>
          <p>
            Initially set up in 2001 as an administrative recruitment agency with a focus on personal assistant (PA)
            recruitment and secretarial recruitment, we have since expanded our areas of expertise to encompass HR
            recruitment, financial recruitment, private staff recruitment and technology recruitment.
          </p>
          <p>
            As a Certified B Corp, our brand is synonymous with excellence, positivity, integrity, dedication and gravitas
            and we aim to deliver an exceptional service to our clients and candidates in everything we do.
          </p>
          <p>
            Our expert consultants only work with high-calibre individuals and offer a tailored approach to recruitment
            in London and beyond. This is what makes us one of the market-leading permanent and temp recruitment agencies
            in London.
          </p>
        </div>

        {/* CTA */}
        <div className="mt-6">
          <a
            href="#hire-staff"
            className="inline-block rounded-[4px] bg-[#FF8B41] px-5 py-3 text-[12px] font-bold uppercase tracking-wide text-white hover:bg-[#e8771c] transition"
          >
            Hire Staff
          </a>
        </div>
      </div>
    </section>
  );
}
