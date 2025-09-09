import React, { useState } from "react";

// Sample products data
const products = [
  { name: "Reusable Water Bottle", desc: "Made from BPA-free recycled material.", price: 499, img: "/images/ecoswapimages/bottle.jpg" },
  { name: "Organic Cotton Tote", desc: "Stylish, strong, and sustainable for daily use.", price: 299, img: "/images/ecoswapimages/bag.jpg" },
  { name: "Wooden Toothbrush", desc: "Biodegradable handle with soft bristles.", price: 129, img: "/images/ecoswapimages/brush.jpg" },
  { name: "Bamboo Cutlery Set", desc: "Reusable fork, spoon & knife for everyday use.", price: 349, img: "/images/ecoswapimages/cutlary.jpg" },
  { name: "Beeswax Food Wraps", desc: "A natural alternative to plastic wrap.", price: 199, img: "/images/ecoswapimages/wraps.jpg" },
  { name: "Recycled Paper Notebook", desc: "100% post-consumer recycled paper.", price: 89, img: "/images/ecoswapimages/notebook.jpg" },
  { name: "Stainless Steel Straw Set", desc: "Rust-proof & reusable drinking straws.", price: 159, img: "/images/ecoswapimages/steaw.jpg" },
  { name: "Organic Herbal Soap", desc: "No chemicals, only nature’s best oils & herbs.", price: 79, img: "/images/ecoswapimages/soap.jpg" },
  { name: "Grow Your Plant Kit", desc: "Includes seeds, organic soil & pot.", price: 249, img: "/images/ecoswapimages/planttray.jpg" },
  { name: "Portable Solar Light", desc: "Chargeable solar lamp for outdoor use.", price: 799, img: "/images/ecoswapimages/solarlight.webp" },
  { name: "Recycled Paper Pen", desc: "Eco pen made from recycled newspaper.", price: 59, img: "/images/ecoswapimages/pen.webp" },
  { name: "Steel Lunch Box", desc: "Plastic-free leakproof lunchbox.", price: 549, img: "/images/ecoswapimages/lunchbox.jpg" },
  { name: "Kitchen Compost Bin", desc: "Odor-free indoor composting made easy.", price: 399, img: "/images/ecoswapimages/composte.jpg" },
  { name: "Natural Face Wash", desc: "Chemical-free skincare with aloe and neem.", price: 129, img: "/images/ecoswapimages/facewash.jpg" },
  { name: "Bamboo Tissues", desc: "Soft & sustainable tissue paper alternative.", price: 179, img: "/images/ecoswapimages/tissue.jpg" },
];

const Marketplace = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");

  const filteredProducts = products
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sort === "low") return a.price - b.price;
      if (sort === "high") return b.price - a.price;
      return 0;
    });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="relative h-64 md:h-80 bg-green-900 text-white flex items-center justify-center">
        <div className="absolute inset-0 bg-green-900 bg-opacity-80 flex flex-col items-center justify-center text-center px-6">
          <h1 className="text-4xl md:text-5xl font-bold">EcoSwap Marketplace</h1>
          <p className="mt-3 max-w-xl">
            Discover, compare, and choose sustainable, eco-friendly alternatives that protect our planet.
          </p>
        </div>
      </header>

      {/* Search & Filters */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 mt-8 flex flex-col md:flex-row md:justify-between gap-4">
        <input
          type="text"
          placeholder="Search eco-products..."
          className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="">Sort by</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>

      {/* Products Grid */}
      <section className="max-w-7xl mx-auto px-6 md:px-16 mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map((p, index) => (
          <div key={index} className="bg-white rounded-2xl shadow-lg p-4 hover:shadow-xl transition flex flex-col">
            <img src={p.img} alt={p.name} className="rounded-lg object-cover h-48 w-full mb-4" />
            <h3 className="text-lg font-semibold text-gray-800">{p.name}</h3>
            <p className="text-gray-600 mt-1 flex-1">{p.desc}</p>
            <span className="mt-3 font-bold text-green-700 text-lg">₹{p.price}</span>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Marketplace;
