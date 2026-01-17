import { Shield, Award, Users, FileCheck } from 'lucide-react';
import { motion } from 'motion/react';

export function TrustBadges() {
  const badges = [
    {
      icon: Shield,
      title: 'Certified Trek Leaders',
      color: 'from-green-500 to-emerald-600',
    },
    {
      icon: Award,
      title: 'First Aid Trained',
      color: 'from-blue-500 to-cyan-600',
    },
    {
      icon: FileCheck,
      title: 'Forest Permissions',
      color: 'from-orange-500 to-amber-600',
    },
    {
      icon: Users,
      title: '10,000+ Happy Trekkers',
      color: 'from-purple-500 to-pink-600',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
      {badges.map((badge, index) => {
        const Icon = badge.icon;
        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-3 group hover:-translate-y-1"
          >
            <div className={`size-12 rounded-lg bg-gradient-to-br ${badge.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
              <Icon className="size-6 text-white" />
            </div>
            <p className="text-sm text-gray-700 leading-tight">{badge.title}</p>
          </motion.div>
        );
      })}
    </div>
  );
}
