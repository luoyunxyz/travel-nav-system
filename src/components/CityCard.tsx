import { useNavigate } from 'react-router-dom';
import { MapPin, Calendar, Wallet } from 'lucide-react';
import { City } from '../types';

interface Props {
  city: City;
}

export default function CityCard({ city }: Props) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/cities/${city.id}`)}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer card-hover group flex-shrink-0 w-64"
    >
      <div className="relative h-40">
        <img
          src={city.image_url}
          alt={city.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="text-xl font-display font-bold text-white mb-1">{city.name}</h3>
          <p className="text-white/80 text-sm">{city.name_en}</p>
        </div>
      </div>

      <div className="p-4">
        <p className="text-gray-600 text-sm line-clamp-2 mb-4">
          {city.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {city.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>

        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <span>{city.best_season}</span>
          </div>
          <div className="flex items-center gap-1">
            <Wallet className="w-4 h-4" />
            <span>¥{city.avg_cost}/天</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            <span className="truncate max-w-20">{city.province}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
