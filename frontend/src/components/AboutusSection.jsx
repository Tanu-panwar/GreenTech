import React from "react";

const AboutUsSection = () => {
  return (
    <section className="py-20 bg-gray-50 px-6 md:px-16">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[#003e29] mb-4">
          About <span className="text-[#467061]">GreenTech</span>
        </h2>
        <p className="text-gray-600 mb-8">
          GreenTech is a sustainable platform dedicated to empowering individuals 
          and communities to reduce their carbon footprint and live eco-friendly. 
          We combine technology, awareness, and community engagement to create a 
          greener future for everyone.
        </p>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-[#003e29] mb-2">Our Mission</h3>
            <p className="text-gray-600">
              To provide easy-to-use tools and resources that help people track 
              and reduce their environmental impact.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-[#003e29] mb-2">Our Vision</h3>
            <p className="text-gray-600">
              A sustainable world where communities are empowered to make eco-conscious 
              choices that protect our planet for future generations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;
