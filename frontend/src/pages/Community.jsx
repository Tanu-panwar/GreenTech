import React from "react";
import { Leaf, Users, BarChart2, Award } from "lucide-react";

const benefits = [
  { icon: <Leaf size={48} className="text-green-700 mx-auto" />, title: "Eco Challenges", desc: "Participate in weekly challenges to reduce your carbon footprint." },
  { icon: <Users size={48} className="text-green-700 mx-auto" />, title: "Networking", desc: "Connect with eco-conscious people and share ideas." },
  { icon: <BarChart2 size={48} className="text-green-700 mx-auto" />, title: "Insights & Reports", desc: "Track your progress and see how you impact the planet." },
  { icon: <Award size={48} className="text-green-700 mx-auto" />, title: "Rewards & Recognition", desc: "Earn badges and rewards for sustainable actions." },
];

const members = [
  { name: "Vansh", role: "Green Innovator", img: "/images/community/vansh.jpg" },
  { name: "Tanu", role: "Sustainability Leader", img: "/images/community/tanu.jpg" },
];

const Community = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <header className="relative h-64 md:h-80 bg-green-900 text-white flex items-center justify-center text-center">
        <div className="absolute inset-0 bg-green-900 bg-opacity-80 flex flex-col items-center justify-center px-6">
          <h1 className="text-4xl md:text-5xl font-bold">Join the GreenTech Community</h1>
          <p className="mt-3 max-w-xl">
            Be part of a movement that cares about sustainability and making a real impact.
          </p>
        </div>
      </header>

      {/* Benefits Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-16 mt-12">
        <h2 className="text-3xl font-bold text-[#003e29] text-center">Why Join Us?</h2>
        <p className="text-gray-600 text-center mt-2 mb-8">
          Explore the benefits of becoming an active member of our eco-conscious community
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {benefits.map((b, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition text-center">
              {b.icon}
              <h3 className="mt-4 text-xl font-semibold text-[#003e29]">{b.title}</h3>
              <p className="mt-2 text-gray-600">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Members / Testimonials */}
      <section className="max-w-7xl mx-auto px-6 md:px-16 mt-16">
        <h2 className="text-3xl font-bold text-[#003e29] text-center">Meet Our Members</h2>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {members.map((m, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center hover:scale-105 transition-transform">
              <img src={m.img} alt={m.name} className="w-24 h-24 rounded-full object-cover" />
              <h3 className="mt-4 text-xl font-semibold text-[#003e29]">{m.name}</h3>
              <p className="text-gray-600">{m.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-16 mt-16 text-center py-16 bg-[#467061] rounded-2xl text-white">
        <h2 className="text-3xl font-bold">Ready to Make a Difference?</h2>
        <p className="mt-3 mb-6">Join our community and start your sustainable journey today.</p>
        <button className="bg-white text-[#467061] px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition flex items-center justify-center gap-2 mx-auto">
          Join Now
        </button>
      </section>
    </div>
  );
};

export default Community;
