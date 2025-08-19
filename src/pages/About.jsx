import SectionHeading from '../components/SectionHeading';
import { teamMembers } from '../utils/constants';
import { motion } from 'framer-motion';
import Card from '../components/Card';

function About() {
  return (
    <div className="bg-light py-16 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          title="About Pribadi Ajat Sudrajat"
          subtitle="Empowering businesses with innovative digital solutions and a commitment to excellence."
        />

        {/* Company Story */}
        <section className="mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="bg-white p-8 rounded-lg shadow-lg max-w-4xl mx-auto"
          >
            <h3 className="text-3xl font-bold text-dark mb-6 text-center">Our Story</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Founded by Pribadi Ajat Sudrajat, our journey began with a simple yet powerful vision: to bridge the gap between complex technological challenges and practical, user-friendly solutions. With years of experience in the digital landscape, Ajat recognized the growing need for bespoke web and mobile applications that truly resonate with business goals and user needs.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Since our inception, we've grown into a dedicated team of passionate developers, designers, and strategists. We pride ourselves on a collaborative approach, working closely with clients to understand their unique challenges and deliver solutions that not only meet but exceed expectations. Our commitment to quality, innovation, and client satisfaction is at the heart of everything we do.
            </p>
            <p className="text-gray-700 leading-relaxed">
              We believe in building long-term partnerships, providing ongoing support and adapting to the ever-evolving digital world. Let us help you navigate your digital transformation journey.
            </p>
          </motion.div>
        </section>

        {/* Mission, Vision, Values */}
        <section className="mb-16 md:mb-24">
          <SectionHeading
            title="Our Mission, Vision & Values"
            subtitle="Guiding principles that define our work and our commitment to clients."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <h3 className="text-2xl font-semibold text-dark mb-3">Our Mission</h3>
              <p className="text-gray-700">
                To empower businesses and individuals by delivering cutting-edge, reliable, and scalable digital solutions that drive growth and foster innovation.
              </p>
            </Card>
            <Card>
              <h3 className="text-2xl font-semibold text-dark mb-3">Our Vision</h3>
              <p className="text-gray-700">
                To be a leading digital partner, recognized for our excellence in technology, creative problem-solving, and unwavering dedication to client success.
              </p>
            </Card>
            <Card>
              <h3 className="text-2xl font-semibold text-dark mb-3">Our Values</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>Innovation</li>
                <li>Integrity</li>
                <li>Client-Centricity</li>
                <li>Excellence</li>
                <li>Collaboration</li>
              </ul>
            </Card>
          </div>
        </section>

        {/* Team Section */}
        <section>
          <SectionHeading
            title="Meet Our Team"
            subtitle="A passionate group of experts dedicated to your success."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-primary"
                />
                <h3 className="text-xl font-semibold text-dark mb-2">{member.name}</h3>
                <p className="text-primary font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default About;