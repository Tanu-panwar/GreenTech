const features = [
  {
    title: "Carbon Tracker",
    desc: "Measure your carbon footprint in real-time and get insights to reduce it.",
    icon: "🌍",
  },
  {
    title: "Eco Marketplace",
    desc: "Buy and sell eco-friendly products to promote sustainable living.",
    icon: "🛒",
  },
  {
    title: "Community",
    desc: "Connect with people who care about the planet and share green ideas.",
    icon: "🤝",
  },
  {
    title: "Dashboard",
    desc: "Track progress with interactive charts and detailed reports.",
    icon: "📊",
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-20 bg-gray-50 px-6 md:px-16">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[#003e29]">
          Why Choose <span className="text-[#467061]">GreenTech?</span>
        </h2>
        <p className="mt-3 text-gray-600">
          Empowering individuals and communities to build a sustainable future.
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((f, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition"
            >
              <div className="text-4xl">{f.icon}</div>
              <h3 className="mt-4 text-xl font-semibold text-[#003e29]">
                {f.title}
              </h3>
              <p className="mt-2 text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
