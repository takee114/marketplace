"use client";

import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#2c3e50] text-white mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* About Us */}
          <div>
            <h3 className="text-xl font-semibold mb-4">About Us</h3>
            <p className="text-gray-300 text-sm">
              GD Car Marketplace is your trusted destination for finding the
              perfect vehicle.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "Featured Cars", href: "/featured" },
                { label: "Find Dealers", href: "/dealers" },
                { label: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={18} />
                123 Car Street, Auto City, AC 12345
              </li>
              <li className="flex items-start gap-2">
                <Phone size={18} />
                (555) 123-4567
              </li>
              <li className="flex items-start gap-2">
                <Mail size={18} />
                info@gdcarmarket.com
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4 text-gray-300">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
                <a
                  href="#"
                  key={idx}
                  aria-label={`Visit our ${Icon.name} page`}
                  className="hover:text-white transition-colors"
                >
                  <Icon size={24} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-600 mt-12 pt-6 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} GD Car Marketplace. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
