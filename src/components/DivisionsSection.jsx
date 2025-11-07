// src/components/DivisionsSection.jsx
import pic_1 from "../assets/pic_1.jpg";
export default function DivisionsSection() {
  const divisions = [
    {
      title: "BUSINESS SUPPORT",
      text: "Since 2001, we have been a leading expert in business support recruitment, placing outstanding PAs, EAs, and admin professionals across all industries.",
    },
    {
      title: "PRIVATE",
      text: "Our dedicated private team offer a bespoke approach to matching high-calibre private household and family office staff with UHNWI and family offices.",
    },
    {
      title: "FINANCE AND ACCOUNTING",
      text: "With deep industry knowledge, our expert finance recruiters place outstanding temp, contract, and permanent professionals across all financial industries.",
    },
    {
      title: "HR",
      text: "Our dedicated HR division is led by expert consultants who recruit top permanent and temporary HR professionals for businesses across Europe and internationally.",
    },
    {
      title: "DIGITAL",
      text: "Tiger Digital connects forward-thinking companies with exceptional digital talent, and matches ambitious professionals with roles that reflect their values and strengths.",
    },
    {
      title: "EMPLOYER OF RECORD",
      text: "In addition to recruitment, we act as your Employer of Record, enabling you to manage and pay global employees without a local entity. We can support across Europe, the UK and US.",
    },
  ];

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-14">
        {/* Title */}
        <h2 className="text-[26px] md:text-[32px] font-semibold uppercase text-black">
          Our <span className="font-extrabold">Divisions</span>
        </h2>

        {/* Orange underline */}
        <div className="mt-3 flex items-center gap-2">
          <span className="h-[3px] w-10 bg-[#FF8B41] rounded" />
          <span className="h-[6px] w-[6px] bg-[#FF8B41] rounded-full" />
        </div>

        {/* Division cards */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
          {divisions.map((d, i) => (
            <div
              key={i}
              className="rounded-lg bg-[#E8E1D0] p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition"
            >
              <div>
                <h3 className="text-lg font-bold text-black uppercase">
                  {d.title}
                </h3>

                <div className="mt-2 flex items-center gap-2">
                  <span className="h-[2px] w-6 bg-[#FF8B41]" />
                  <span className="h-[5px] w-[5px] bg-[#FF8B41] rounded-full" />
                </div>

                <p className="mt-3 text-[15px] text-gray-800 leading-6">
                  {d.text}
                </p>
              </div>
              <a
                href="#"
                className="mt-6 self-start rounded-[4px] bg-[#FF8B41] px-5 py-2 text-[12px] font-bold uppercase text-white hover:bg-[#e8771c] transition"
              >
                Learn More
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Workplaces section */}
      <div className="mx-auto max-w-6xl px-6 py-20 grid gap-10 md:grid-cols-2 items-center">
        {/* Left Image */}
        <div className="relative">
          {/* background overlay block */}
          <div className="absolute -top-5 -left-5 w-[80%] h-[80%] bg-[#E8E1D0] -z-10 rounded"></div>
          <img
            src={pic_1}
            alt="Workplaces"
            className="rounded-md shadow-md object-cover w-full"
          />
        </div>

        {/* Right Text */}
        <div>
          <h3 className="text-[22px] md:text-[28px] font-semibold uppercase text-black">
            Setting the Standard for Excellent{" "}
            <span className="font-extrabold">Workplaces</span>
          </h3>

          <div className="mt-3 flex items-center gap-2">
            <span className="h-[3px] w-10 bg-[#FF8B41] rounded" />
            <span className="h-[6px] w-[6px] bg-[#FF8B41] rounded-full" />
          </div>

          <p className="mt-5 text-[15px] text-gray-800 leading-7">
            Tiger Recruitment has been recognised as one of <em>The Times’</em>{" "}
            Best Places to Work and a <em>Newsweek</em> Top 100 Global Most
            Loved Workplace for 2025. These awards are a testament to our
            commitment to supporting our staff, and we are incredibly proud to
            be named among the world’s leading workplaces.
          </p>

          <p className="mt-5 text-[15px] text-gray-800 leading-7">
            To find out how you can become part of the Tiger team, visit our
            careers page.
          </p>

          <a
            href="#careers"
            className="mt-6 inline-block rounded-[4px] bg-[#FF8B41] px-5 py-2 text-[12px] font-bold uppercase text-white hover:bg-[#e8771c] transition"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
}
