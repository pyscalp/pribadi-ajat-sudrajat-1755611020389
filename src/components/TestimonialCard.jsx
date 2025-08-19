import { motion } from 'framer-motion';
import Card from './Card';
import { Star } from 'lucide-react';

function TestimonialCard({ quote, name, title }) {
  return (
    <Card className="flex flex-col items-center text-center p-6">
      <div className="flex text-accent mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={24} fill="currentColor" stroke="none" />
        ))}
      </div>
      <p className="text-gray-700 italic mb-4 text-lg">"{quote}"</p>
      <p className="font-semibold text-dark text-lg">{name}</p>
      <p className="text-gray-600 text-sm">{title}</p>
    </Card>
  );
}

export default TestimonialCard;