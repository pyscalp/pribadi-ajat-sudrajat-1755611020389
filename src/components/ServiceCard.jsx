import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import Card from './Card';

function ServiceCard({ icon, title, description, features }) {
  const IconComponent = LucideIcons[icon];

  return (
    <Card className="flex flex-col items-center text-center p-6">
      {IconComponent && (
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          className="text-primary mb-4"
        >
          <IconComponent size={64} strokeWidth={1.5} />
        </motion.div>
      )}
      <h3 className="text-2xl font-semibold text-dark mb-3">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <ul className="text-gray-700 text-left w-full space-y-2">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center">
            <LucideIcons.Check size={20} className="text-accent mr-2 flex-shrink-0" />
            {feature}
          </li>
        ))}
      </ul>
    </Card>
  );
}

export default ServiceCard;