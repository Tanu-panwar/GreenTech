import { useState } from "react";

const MultiStepCarbonTracker = () => {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    name: "",
    age: "",
    email: "",
    electricity: "",
    appliances: "",
    travel: "",
    meat: "",
  });
  const [results, setResults] = useState(null);

  const handleChange = (e) => setData({ ...data, [e.target.name]: e.target.value });

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const calculateCarbon = () => {
    const electricityCarbon = (Number(data.electricity) || 0) * 0.5;
    const appliancesCarbon = (Number(data.appliances) || 0) * 1;
    const travelCarbon = (Number(data.travel) || 0) * 0.2;
    const meatCarbon = (Number(data.meat) || 0) * 2.5;
    const total = electricityCarbon + appliancesCarbon + travelCarbon + meatCarbon;

    setResults({
      electricity: electricityCarbon.toFixed(2),
      appliances: appliancesCarbon.toFixed(2),
      travel: travelCarbon.toFixed(2),
      meat: meatCarbon.toFixed(2),
      total: total.toFixed(2),
    });

    nextStep();
  };

  return (
    <section className="py-16 px-6 md:px-16 bg-gray-50 min-h-screen">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold text-[#003e29] text-center">Carbon Footprint Tracker</h2>
        <p className="text-gray-600 mt-2 text-center">
          Fill your details step-by-step for an accurate carbon footprint
        </p>

        {/* Step 1: Personal Details */}
        {step === 1 && (
          <div className="mt-8 space-y-4">
            <div>
              <label className="block text-gray-700 font-semibold">Name</label>
              <input
                type="text"
                name="name"
                value={data.name}
                onChange={handleChange}
                className="w-full mt-2 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#467061]"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold">Age</label>
              <input
                type="number"
                name="age"
                value={data.age}
                onChange={handleChange}
                className="w-full mt-2 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#467061]"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold">Email</label>
              <input
                type="email"
                name="email"
                value={data.email}
                onChange={handleChange}
                className="w-full mt-2 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#467061]"
              />
            </div>
            <button
              onClick={nextStep}
              className="mt-6 w-full bg-[#467061] hover:bg-[#5a7f68] text-white py-3 rounded-full font-semibold"
            >
              Next
            </button>
          </div>
        )}

        {/* Step 2: Home Details */}
        {step === 2 && (
          <div className="mt-8 space-y-4">
            <div>
              <label className="block text-gray-700 font-semibold">Electricity usage (kWh)</label>
              <input
                type="number"
                name="electricity"
                value={data.electricity}
                onChange={handleChange}
                className="w-full mt-2 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#467061]"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold">Number of Appliances</label>
              <input
                type="number"
                name="appliances"
                value={data.appliances}
                onChange={handleChange}
                className="w-full mt-2 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#467061]"
              />
            </div>
            <div className="flex justify-between mt-6">
              <button onClick={prevStep} className="px-6 py-3 bg-gray-300 rounded-full font-semibold">Back</button>
              <button onClick={nextStep} className="px-6 py-3 bg-[#467061] text-white rounded-full font-semibold hover:bg-[#5a7f68]">Next</button>
            </div>
          </div>
        )}

        {/* Step 3: Travel & Diet */}
        {step === 3 && (
          <div className="mt-8 space-y-4">
            <div>
              <label className="block text-gray-700 font-semibold">Travel (km/day)</label>
              <input
                type="number"
                name="travel"
                value={data.travel}
                onChange={handleChange}
                className="w-full mt-2 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#467061]"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold">Meat meals/day</label>
              <input
                type="number"
                name="meat"
                value={data.meat}
                onChange={handleChange}
                className="w-full mt-2 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#467061]"
              />
            </div>
            <div className="flex justify-between mt-6">
              <button onClick={prevStep} className="px-6 py-3 bg-gray-300 rounded-full font-semibold">Back</button>
              <button onClick={calculateCarbon} className="px-6 py-3 bg-[#467061] text-white rounded-full font-semibold hover:bg-[#5a7f68]">Calculate</button>
            </div>
          </div>
        )}

        {/* Step 4: Results */}
        {step === 4 && results && (
          <div className="mt-8">
            <h3 className="text-2xl font-bold text-[#003e29] text-center">Hello {data.name}, your Carbon Footprint</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4 text-center">
              {["electricity", "appliances", "travel", "meat"].map((key) => (
                <div key={key} className="p-4 bg-[#e6f0eb] rounded-xl shadow">
                  <p className="text-gray-700 font-semibold">{key.charAt(0).toUpperCase() + key.slice(1)}</p>
                  <p className="text-[#467061] font-bold">{results[key]} kg CO₂</p>
                </div>
              ))}
            </div>
            <p className="text-center mt-6 text-xl font-bold text-[#003e29]">
              Total: {results.total} kg CO₂
            </p>
            <div className="flex justify-center mt-6">
              <button onClick={() => setStep(1)} className="px-6 py-3 bg-[#467061] text-white rounded-full font-semibold hover:bg-[#5a7f68]">
                Start Over
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default MultiStepCarbonTracker;
