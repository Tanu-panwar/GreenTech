import React, { useState } from "react";

const ContactUsSection = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Contact Form Data:", form);
    setSuccess("Thank you! Your message has been received.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section className="py-20 bg-white px-6 md:px-16">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[#003e29] mb-4">
          Contact <span className="text-[#467061]">Us</span>
        </h2>
        <p className="text-gray-600 mb-8">
          Have questions or want to collaborate? Send us a message and we’ll get back to you.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          <div>
            <label className="block text-gray-700">Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="Your Name"
              className="w-full p-2 border rounded"
              autoComplete="name"
            />
          </div>

          <div>
            <label className="block text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="you@example.com"
              className="w-full p-2 border rounded"
              autoComplete="email"
            />
          </div>

          <div>
            <label className="block text-gray-700">Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              placeholder="Your message..."
              className="w-full p-2 border rounded"
              rows="5"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#003e29] text-white py-2 rounded hover:bg-[#467061] transition"
          >
            Send Message
          </button>
          {success && <p className="mt-2 text-green-500">{success}</p>}
        </form>
      </div>
    </section>
  );
};

export default ContactUsSection;
