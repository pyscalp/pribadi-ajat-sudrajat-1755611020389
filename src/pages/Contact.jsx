import SectionHeading from '../components/SectionHeading';
import ContactForm from '../components/ContactForm';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';

function Contact() {
  return (
    <div className="bg-light py-16 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          title="Get in Touch"
          subtitle="We'd love to hear from you! Reach out to us for inquiries, collaborations, or a free consultation."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 md:mb-24">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="bg-white p-8 rounded-lg shadow-lg flex flex-col justify-center"
          >
            <h3 className="text-3xl font-bold text-dark mb-6 text-center lg:text-left">Contact Information</h3>
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <Mail size={32} className="text-primary flex-shrink-0" />
                <div>
                  <p className="text-gray-600 text-lg">Email Us:</p>
                  <a href="mailto:info@ajatsudrajat.com" className="text-dark font-semibold text-xl hover:text-primary transition-colors">info@ajatsudrajat.com</a>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Phone size={32} className="text-primary flex-shrink-0" />
                <div>
                  <p className="text-gray-600 text-lg">Call Us:</p>
                  <a href="tel:+6281234567890" className="text-dark font-semibold text-xl hover:text-primary transition-colors">+62 812 3456 7890</a>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <MapPin size={32} className="text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="text-gray-600 text-lg">Visit Our Office:</p>
                  <p className="text-dark font-semibold text-xl">Jl. Contoh No. 123, Kota Contoh, Indonesia</p>
                </div>
              </div>
            </div>
            <div className="mt-8">
              <h4 className="text-xl font-semibold text-dark mb-4">Follow Us:</h4>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-700 hover:text-primary transition-colors duration-300" aria-label="Facebook">
                  <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                    <Mail size={32} /> {/* Using Mail as a generic social icon placeholder */}
                  </motion.div>
                </a>
                <a href="#" className="text-gray-700 hover:text-primary transition-colors duration-300" aria-label="Twitter">
                  <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                    <Phone size={32} /> {/* Using Phone as a generic social icon placeholder */}
                  </motion.div>
                </a>
                <a href="#" className="text-gray-700 hover:text-primary transition-colors duration-300" aria-label="LinkedIn">
                  <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                    <MapPin size={32} /> {/* Using MapPin as a generic social icon placeholder */}
                  </motion.div>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <ContactForm />
        </div>

        {/* Map Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="bg-white rounded-lg shadow-lg overflow-hidden"
        >
          <h3 className="text-3xl font-bold text-dark p-6 text-center border-b border-gray-200">Find Us on the Map</h3>
          <div className="w-full h-80 bg-gray-200 flex items-center justify-center text-gray-500 text-lg">
            {/* Placeholder for Google Maps iframe or similar */}
            Map Placeholder (e.g., Google Maps Embed)
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Contact;