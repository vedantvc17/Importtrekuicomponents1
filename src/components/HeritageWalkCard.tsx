import { MapPin } from 'lucide-react';

interface HeritageWalk {
  id: string;
  title: string;
  description: string;
  image: string;
}

interface HeritageWalkCardProps {
  walk: HeritageWalk;
}

export function HeritageWalkCard({ walk }: HeritageWalkCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden group">
      <div className="relative h-48 overflow-hidden">
        <img
          src={walk.image}
          alt={walk.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-white mb-1">{walk.title}</h3>
        </div>
      </div>
      <div className="p-4 sm:p-6">
        <p className="text-gray-600 text-sm sm:text-base mb-4">{walk.description}</p>
        <button className="w-full sm:w-auto rounded-lg bg-[#2d5f3f] px-6 py-2.5 text-sm text-white hover:bg-[#244d33] transition-colors">
          Book Heritage Walk
        </button>
      </div>
    </div>
  );
}
