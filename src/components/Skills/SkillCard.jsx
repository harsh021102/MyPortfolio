import { motion } from 'framer-motion';
import TechIcon from '../UI/TechIcon';
import Card from '../UI/Card';

const SkillCard = ({ skill }) => (
  <Card as={motion.div} whileHover={{ y: -4 }} className="flex flex-col items-center gap-3 py-6 text-center">
    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
      <TechIcon name={skill.icon} size={24} />
    </div>
    <p className="text-sm font-medium text-text-primary">{skill.name}</p>
  </Card>
);

export default SkillCard;
