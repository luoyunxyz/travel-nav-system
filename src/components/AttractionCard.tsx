import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Star, MapPin } from 'lucide-react';
import { Attraction } from '../types';

interface Props {
  attraction: Attraction;
  size?: 'small' | 'medium' | 'large';
  showCity?: boolean;
}

export default function AttractionCard({ attraction, size = 'medium', showCity = true }: Props) {
  const navigate = useNavigate();
  const [favorite, setFavorite] = useState(false);

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorite(!favorite);
  };

  const sizeClasses = {
    small: 'col-span-1',
    medium: 'col-span-1 md:col-span-2',
    large: 'col-span-1 md:col-span-3',
  };

  return (
    <div
      onClick={() => navigate(`/attractions/${attraction.id}`)}
      className={`${sizeClasses[size]} bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer card-hover group`}
    >
      <div className="relative">
        <img
          src={attraction.image_urls[0]}
          alt={attraction.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <button
          onClick={handleFavorite}
          className={`absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
            favorite
              ? 'bg-accent-500 text-white'
              : 'bg-white/80 text-gray-400 hover:bg-white hover:text-accent-500'
          }`}
        >
          <Heart className={`w-5 h-5 ${favorite ? 'fill-current' : ''}`} />
        </button>
        {attraction.ticket_price > 0 ? (
          <div className="absolute bottom-3 left-3 px-3 py-1 bg-accent-500 text-white text-sm font-medium rounded-lg">
            ¥{attraction.ticket_price}起
          </div>
        ) : (
          <div className="absolute bottom-3 left-3 px-3 py-1 bg-secondary-500 text-white text-sm font-medium rounded-lg">
            免费
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold text-gray-800 group-hover:text-primary-600 transition-colors line-clamp-1">
            {attraction.name}
          </h3>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-sm font-medium text-gray-600">{attraction.rating}</span>
          </div>
        </div>

        {showCity && attraction.city_name && (
          <div className="flex items-center gap-1 text-gray-500 text-sm mb-2">
            <MapPin className="w-4 h-4" />
            <span>{attraction.city_name}</span>
          </div>
        )}

        <p className="text-gray-500 text-sm line-clamp-2 mb-3">
          {attraction.description}
        </p>

        <div className="flex items-center justify-between">
          <span className="tag">{attraction.type === 'natural' ? '自然风光' : attraction.type === 'historic' ? '历史古迹' : attraction.type === 'theme-park' ? '主题乐园' : attraction.type === 'food' ? '美食街区' : attraction.type === 'shopping' ? '购物商圈' : attraction.type === 'cultural' ? '文化艺术' : attraction.type === 'beach' ? '海滨度假' : '森林公园'}</span>
          <span className="text-gray-400 text-xs">{attraction.open_time}</span>
        </div>
      </div>
    </div>
  );
}
