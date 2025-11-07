import tgerBg from "../assets/tger.png";
export default function HeroBanner() {
  return (
    <section
      className="relative bg-cover bg-center bg-no-repeat text-white"
      style={{
        backgroundImage: `url(${tgerBg})`,
      }}
    >
      {/* Overlay gradient for clarity */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content wrapper */}
      <div className="relative z-10 mx-auto max-w-6xl ml-50 px-6 py-28 text-left">
        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
          A FIERCELY DISTINCTIVE <br />
          RECRUITMENT AGENCY
        </h1>

        {/* Small orange divider */}
        <div className="h-[2px] w-6 bg-[#FF8B41] mb-5"></div>

        {/* Question lines */}
        <div className="flex flex-wrap gap-8 text-sm text-gray-200 mb-6">
          <p>Are you an employer?</p>
          <p>Are you a jobseeker?</p>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4">
          <a
            href="#hire"
            className="inline-block bg-[#FF8B41] hover:bg-[#e8771c] text-white font-bold text-sm px-6 py-3 rounded-sm shadow-sm transition"
          >
            HIRE STAFF
          </a>
          <a
            href="#cv"
            className="inline-block bg-[#FF8B41] hover:bg-[#e8771c] text-white font-bold text-sm px-6 py-3 rounded-sm shadow-sm transition"
          >
            SUBMIT YOUR CV
          </a>
          <a
            href="#jobs"
            className="inline-block bg-[#FF8B41] hover:bg-[#e8771c] text-white font-bold text-sm px-6 py-3 rounded-sm shadow-sm transition"
          >
            BROWSE JOBS
          </a>
        </div>
      </div>

      {/* Optional Certified B logo at bottom-left */}
      <div className="absolute bottom-10 left-6 flex flex-col items-center text-white text-sm">
        <div className="font-semibold mb-1">Certified</div>
        <div className="text-4xl font-bold border-2 border-white rounded-full w-10 h-10 flex items-center justify-center">
          B
        </div>
        <div>Corporation</div>
      </div>
    </section>
  );
}
