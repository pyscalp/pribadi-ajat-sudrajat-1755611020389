import { NavLink } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import { navLinks } from '../utils/constants';

function Footer() {
  return (
    <footer className="bg-dark text-gray-300 py-10">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand Info */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-4">Ajat Sudrajat</h3>
          <p className="text-gray-400">
            Dedicated to crafting exceptional digital experiences and empowering businesses through technology.
          </p>
        </div>

        {/* Navigation Links */}
        <div>
          <h4 className="text-xl font-semibold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.path}
                  className="text-gray-400 hover:text-primary transition-colors duration-300"
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Social Media & Contact */}
        <div>
          <h4 className="text-xl font-semibold text-white mb-4">Connect With Us</h4>
          <div className="flex space-x-4 mb-4">
            <a href="#" className="text-gray-400 hover:text-primary transition-colors duration-300" aria-label="Facebook">
              <Facebook size={24} />
            </a>
            <a href="#" className="text-gray-400 hover:text-primary transition-colors duration-300" aria-label="Twitter">
              <Twitter size={24} />
            </a>
            <a href="#" className="text-gray-400 hover:text-primary transition-colors duration-300" aria-label="LinkedIn">
              <Linkedin size={24} />
            </a>
            <a href="#" className="text-gray-400 hover:text-primary transition-colors duration-300" aria-label="Instagram">
              <Instagram size={24} />
            </a>
          </div>
          <p className="text-gray-400">Email: info@ajatsudrajat.com</p>
          <p className="text-gray-400">Phone: +62 812 3456 7890</p>
        </div>
      </div>
      <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-500">
        &copy; {new Date().getFullYear()} Pribadi Ajat Sudrajat. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;