// FooterSection.jsx
const FooterSection = () => {
  return (
    <footer className="bg-gray-900 text-gray-200 py-12 px-6 md:px-16 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* About */}
        <div>
          <h3 className="text-xl font-bold text-white mb-4">GreenTech</h3>
          <p>
            Empowering individuals and communities to build a sustainable future through technology and eco-conscious practices.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-bold text-white mb-4">Quick Links</h3>
          <ul>
            <li className="mt-2 hover:text-white cursor-pointer">Home</li>
            <li className="mt-2 hover:text-white cursor-pointer">Features</li>
            <li className="mt-2 hover:text-white cursor-pointer">Community</li>
            <li className="mt-2 hover:text-white cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-bold text-white mb-4">Contact Us</h3>
          <p>Email: info@greentech.com</p>
          <p className="mt-2">Phone: +91 9876543210</p>
          <p className="mt-2">Address: 123 Green St, Eco City</p>
        </div>
      </div>

      <div className="text-center mt-12 border-t border-gray-700 pt-6 text-gray-400">
        © {new Date().getFullYear()} GreenTech. All rights reserved.
      </div>
    </footer>
  );
};

export default FooterSection;
