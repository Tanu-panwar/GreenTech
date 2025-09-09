
const CommunitySection = () => {
  return (
    <section className="py-20 bg-[#003e29] text-white px-6 md:px-16 rounded-2xl mt-20">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold">
          Join the Green Movement with <span className="text-[#467061]">GreenTech</span>
        </h2>
        <p className="mt-4 text-gray-200 text-lg">
          Be part of a community that cares about sustainability and wants to make a real impact.
        </p>
        <button className="mt-8 bg-[#467061] hover:bg-[#5a7f68] text-white font-semibold py-3 px-8 rounded-full transition">
          Join Community
        </button>
      </div>
    </section>
  );
};

export default CommunitySection;
