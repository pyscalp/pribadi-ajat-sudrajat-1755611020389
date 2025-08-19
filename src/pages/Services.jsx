import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import { servicesData } from '../utils/constants';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

function Services() {
  return (
    <div className="bg-light py-16 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          title="Our Comprehensive Services"
          subtitle="We offer a full spectrum of digital solutions to help your business thrive in the modern landscape."
        />

        {/* Service Cards */}
        <section className="mb-16 md:mb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </section>

        {/* Pricing Section (Simplified) */}
        <section className="mb-16 md:mb-24">
          <SectionHeading
            title="Transparent Pricing"
            subtitle="Flexible plans to suit your project needs and budget."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="bg-white p-8 rounded-lg shadow-lg text-center border-t-4 border-primary"
            >
              <h3 className="text-3xl font-bold text-dark mb-4">Standard Package</h3>
              <p className="text-gray-600 mb-6">Ideal for small to medium businesses</p>
              <p className="text-5xl font-extrabold text-primary mb-6">$1500<span className="text-lg text-gray-500">/project</span></p>
              <ul className="text-gray-700 text-left space-y-3 mb-8">
                <li className="flex items-center"><Check size={20} className="text-accent mr-2 flex-shrink-0" /> Responsive Web Design</li>
                <li className="flex items-center"><Check size={20} className="text-accent mr-2 flex-shrink-0" /> Up to 5 Pages</li>
                <li className="flex items-center"><Check size={20} className="text-accent mr-2 flex-shrink-0" /> Basic SEO Optimization</li>
                <li className="flex items-center"><Check size={20} className="text-accent mr-2 flex-shrink-0" /> 1 Month Support</li>
              </ul>
              <Button variant="primary" size="lg">Get Started</Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white p-8 rounded-lg shadow-lg text-center border-t-4 border-accent"
            >
              <h3 className="text-3xl font-bold text-dark mb-4">Premium Package</h3>
              <p className="text-gray-600 mb-6">For growing businesses and complex projects</p>
              <p className="text-5xl font-extrabold text-accent mb-6">$3500<span className="text-lg text-gray-500">/project</span></p>
              <ul className="text-gray-700 text-left space-y-3 mb-8">
                <li className="flex items-center"><Check size={20} className="text-accent mr-2 flex-shrink-0" /> Custom Web/App Development</li>
                <li className="flex items-center"><Check size={20} className="text-accent mr-2 flex-shrink-0" /> Unlimited Pages/Features</li>
                <li className="flex items-center"><Check size={20} className="text-accent mr-2 flex-shrink-0" /> Advanced SEO & Analytics</li>
                <li className="flex items-center"><Check size={20} className="text-accent mr-2 flex-shrink-0" /> 6 Months Priority Support</li>
              </ul>
              <Button variant="secondary" size="lg">Contact for Quote</Button>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section>
          <SectionHeading
            title="Why Choose Us?"
            subtitle="Our commitment to quality, innovation, and client satisfaction sets us apart."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="bg-white p-6 rounded-lg shadow-lg text-center"
            >
              <Check size={48} className="text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-dark mb-2">Expert Team</h3>
              <p className="text-gray-600">
                Leverage our experienced professionals who are passionate about digital innovation.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white p-6 rounded-lg shadow-lg text-center"
            >
              <Check size={48} className="text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-dark mb-2">Tailored Solutions</h3>
              <p className="text-gray-600">
                We craft custom solutions that perfectly align with your unique business objectives.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white p-6 rounded-lg shadow-lg text-center"
            >
              <Check size={48} className="text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-dark mb-2">Ongoing Support</h3>
              <p className="text-gray-600">
                Our partnership extends beyond launch with dedicated support and maintenance.
              </p>
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Services;