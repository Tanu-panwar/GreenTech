import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section
      className="bg-[#003e29] text-white py-20 px-6 md:px-16 text-center md:text-left"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* Left Text */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Track Your Carbon.  
            <span className="text-[#467061]"> Go Green with GreenTech.</span>
          </h1>
          <p className="mt-4 text-lg text-gray-200">
            Empowering you to measure, reduce, and offset your carbon footprint.  
            Together, we build a sustainable future.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4">
            <Link
              to="/carbon-tracker"
              className="px-6 py-3 rounded-2xl bg-[#467061] hover:bg-[#35584b] transition text-white font-semibold shadow-lg"
            >
              Start Tracking
            </Link>
            <Link
              to="/marketplace"
              className="px-6 py-3 rounded-2xl border-2 border-[#467061] text-[#467061] hover:bg-[#467061] hover:text-white transition font-semibold"
            >
              Explore Marketplace
            </Link>
          </div>
        </div>

        {/* Right Image / Illustration */}
        <div className="flex justify-center">
          <img
            src="/images/landingimages/bg.landing.png"
            alt="GreenTech Hero"
            className="w-80 md:w-[400px] drop-shadow-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
