import { motion } from 'framer-motion';
import Button from './Button';
import { Link } from 'react-router-dom';

function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section className="relative h-screen flex items-center justify-center text-center text-white overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary opacity-90"></div>
      {/* Optional: Background Image Overlay */}
      {/* <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(/path/to/your/image.jpg)', opacity: 0.2 }}></div> */}

      <motion.div
        className="relative z-10 max-w-4xl mx-auto px-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="text-5xl md:text-7xl font-extrabold leading-tight mb-6"
          variants={itemVariants}
        >
          <span className="block">Transforming Ideas into</span>
          <span className="block text-accent">Digital Reality.</span>
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl mb-10 max-w-2xl mx-auto"
          variants={itemVariants}
        >
          Pribadi Ajat Sudrajat is your partner in building innovative web solutions,
          mobile applications, and robust digital strategies that drive growth.
        </motion.p>
        <motion.div variants={itemVariants}>
          <Link to="/contact">
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-primary">
              Get a Free Consultation
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Hero;