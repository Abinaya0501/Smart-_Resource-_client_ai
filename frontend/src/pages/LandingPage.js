import React from 'react';
import { Link } from 'react-router-dom';
import { FaHandsHelping, FaTruck, FaUsers, FaLeaf, FaHeart } from 'react-icons/fa';

function LandingPage() {
  return (
    <div className="bg-white">
      {/* Navigation */}
      <nav className="flex justify-between items-center px-8 py-4 bg-green-600 text-white">
        <h1 className="text-2xl font-bold">🌱 SmartResourceHub</h1>
        <Link to="/login" className="bg-white text-green-600 px-6 py-2 rounded-lg font-semibold">
          Login
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-500 to-blue-500 text-white py-20 text-center">
        <h2 className="text-5xl font-bold mb-4">Share More. Waste Less. Change Lives.</h2>
        <p className="text-xl mb-8">A platform for food redistribution, item sharing, learning & volunteering</p>
        <Link to="/login" className="bg-orange-500 text-white px-8 py-3 rounded-lg text-lg font-bold hover:bg-orange-600">
          Get Started
        </Link>
        <p className="text-sm mt-4">💚 10% of every transaction goes to NGOs</p>
      </section>

      {/* Features */}
      <section className="py-20 px-8">
        <h3 className="text-4xl font-bold text-center mb-12">What We Do</h3>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          <FeatureCard icon={<FaLeaf />} title="Food & Items" desc="Share food, clothes, furniture & more" />
          <FeatureCard icon={<FaUsers />} title="Connect & Learn" desc="Find volunteers & teachers nearby" />
          <FeatureCard icon={<FaTruck />} title="Fast Delivery" desc="Real-time tracking & updates" />
          <FeatureCard icon={<FaHandsHelping />} title="Support NGOs" desc="Direct support to verified organizations" />
          <FeatureCard icon={<FaHeart />} title="Impact Driven" desc="Every action creates positive change" />
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-green-100 py-16 text-center">
        <h3 className="text-3xl font-bold mb-4">Ready to Make a Difference?</h3>
        <Link to="/login" className="bg-green-600 text-white px-8 py-3 rounded-lg text-lg font-bold hover:bg-green-700">
          Join Our Community
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 text-center">
        <p>© 2024 SmartResourceHub. All rights reserved.</p>
        <p className="text-sm mt-2">💚 Every transaction supports NGOs</p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="bg-white border-2 border-green-200 p-6 rounded-lg text-center hover:shadow-lg transition">
      <div className="text-4xl mb-4">{icon}</div>
      <h4 className="text-xl font-bold mb-2">{title}</h4>
      <p className="text-gray-600">{desc}</p>
    </div>
  );
}

export default LandingPage;
