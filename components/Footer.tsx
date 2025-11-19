import React from 'react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* About Section */}
        <div>
          <h3 className="text-xl font-bold mb-4 text-white">FitForce Gym</h3>
          <p className="text-gray-400 mb-4 leading-relaxed">
            Transform your body and mind with our state-of-the-art facilities and expert trainers.
          </p>
          <div className="flex gap-4">
            <a href="#" className="bg-gray-800 hover:bg-blue-600 p-2 rounded-full transition-colors duration-300">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="bg-gray-800 hover:bg-pink-600 p-2 rounded-full transition-colors duration-300">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="bg-gray-800 hover:bg-blue-400 p-2 rounded-full transition-colors duration-300">
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
          <a href="#about" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-200">About Us</a>
          <a href="#classes" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-200">Classes</a>
          <a href="#trainers" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-200">Trainers</a>
          <a href="#pricing" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-200">Membership</a>
          <a href="#contact" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-200">Contact</a>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Services</h3>
          <a href="#" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-200">Personal Training</a>
          <a href="#" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-200">Group Classes</a>
          <a href="#" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-200">Nutrition Plans</a>
          <a href="#" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-200">Yoga & Pilates</a>
          <a href="#" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-200">CrossFit</a>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Contact Us</h3>
          <div className="flex items-start gap-3 mb-3">
            <MapPin className="w-5 h-5 text-blue-500 mt-1 flex-shrink-0" />
            <p className="text-gray-400">123 Fitness Street, Workout City, FC 12345</p>
          </div>
          <div className="flex items-center gap-3 mb-3">
            <Phone className="w-5 h-5 text-blue-500 flex-shrink-0" />
            <a href="tel:+1234567890" className="text-gray-400 hover:text-white transition-colors duration-200">
              +1 (234) 567-890
            </a>
          </div>
          <div className="flex items-center gap-3 mb-3">
            <Mail className="w-5 h-5 text-blue-500 flex-shrink-0" />
            <a href="mailto:info@fitforcegym.com" className="text-gray-400 hover:text-white transition-colors duration-200">
              info@fitforcegym.com
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-4 mt-8 pt-8 border-t border-gray-800">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-center text-gray-500">© 2024 FitForce Gym. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
