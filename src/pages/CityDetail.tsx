import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronRight, MapPin, Calendar, DollarSign, Star, Utensils, Bus, Heart } from 'lucide-react';
import { mockCities, mockAttractions, mockFoods } from '../data/mockData';
import { City, Attraction, Food } from '../types';
import AttractionCard from '../components/AttractionCard';

export default function CityDetail() {
  const { id } = useParams<{ id: string }>();
  const [city, setCity] = useState<City | null>(null);
  const [attractions, setAttractions] = useState<Attraction[]>([]);
  const [foods, setFoods] = useState<Food[]>([]);
  const [isFavorite, setIsFavorite] = useState(false);
  const [activeTab, setActiveTab] = useState<'attractions' | 'food'>('attractions');
  const navigate = useNavigate();

  useEffect(() => {
    const cityData = mockCities.find(c => c.id === Number(id));
    if (cityData) {
      setCity(cityData);
      setAttractions(mockAttractions.filter(a => a.city_id === Number(id)));
      setFoods(mockFoods.filter(f => f.city_id === Number(id)));
    }
  }, [id]);

  const handlePlanRoute = () => {
    navigate('/route-planner');
  };

  if (!city) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 pb-12">
        <div className="container mx-auto px-4 text-center py-16">
          <p className="text-gray-500">城市不存在</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative">
        <div className="h-72 md:h-96 overflow-hidden">
          <img
            src={city.image_url}
            alt={city.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <button
            onClick={() => navigate(-1)}
            className="absolute top-4 left-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
          >
            <ChevronRight className="w-6 h-6 rotate-180" />
          </button>
        </div>

        <div className="absolute bottom-4 left-4 right-4 md:left-8 md:right-8">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">
                {city.name}
              </h1>
              <p className="text-white/80">{city.name_en}</p>
            </div>
            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 ${
                isFavorite
                  ? 'bg-accent-500 text-white'
                  : 'bg-white/20 backdrop-blur-sm text-white hover:bg-white/30'
              }`}
            >
              <Heart className={`w-7 h-7 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-8 relative z-10">
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex flex-wrap gap-4 mb-6">
            {city.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 bg-primary-50 text-primary-600 rounded-full text-sm font-medium">
                {tag}
              </span>
            ))}
          </div>

          <p className="text-gray-600 leading-relaxed mb-6">{city.description}</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-primary-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500">最佳季节</p>
                <p className="text-sm font-medium text-gray-800">{city.best_season}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-accent-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-accent-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500">平均消费</p>
                <p className="text-sm font-medium text-gray-800">¥{city.avg_cost}/天</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-secondary-100 rounded-lg flex items-center justify-center">
                <MapPin className="w-5 h-5 text-secondary-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500">所属省份</p>
                <p className="text-sm font-medium text-gray-800">{city.province}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Star className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500">推荐指数</p>
                <p className="text-sm font-medium text-gray-800">4.8</p>
              </div>
            </div>
          </div>

          <div className="flex gap-4 mt-6">
            <button onClick={handlePlanRoute} className="flex-1 btn-primary">
              规划路线
            </button>
            <button className="btn-secondary">分享城市</button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex border-b border-gray-200 mb-4">
            <button
              onClick={() => setActiveTab('attractions')}
              className={`flex-1 py-3 text-center font-medium transition-colors flex items-center justify-center gap-2 ${
                activeTab === 'attractions' ? 'text-primary-600 border-b-2 border-primary-600' : 'text-gray-500'
              }`}
            >
              <MapPin className="w-5 h-5" />
              必游景点 ({attractions.length})
            </button>
            <button
              onClick={() => setActiveTab('food')}
              className={`flex-1 py-3 text-center font-medium transition-colors flex items-center justify-center gap-2 ${
                activeTab === 'food' ? 'text-primary-600 border-b-2 border-primary-600' : 'text-gray-500'
              }`}
            >
              <Utensils className="w-5 h-5" />
              特色美食 ({foods.length})
            </button>
          </div>

          {activeTab === 'attractions' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {attractions.length === 0 ? (
                <div className="col-span-full text-center py-8">
                  <MapPin className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                  <p className="text-gray-500">暂无景点</p>
                </div>
              ) : (
                attractions.map((attraction) => (
                  <AttractionCard key={attraction.id} attraction={attraction} size="small" />
                ))
              )}
            </div>
          )}

          {activeTab === 'food' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {foods.length === 0 ? (
                <div className="col-span-full text-center py-8">
                  <Utensils className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                  <p className="text-gray-500">暂无美食</p>
                </div>
              ) : (
                foods.map((food) => (
                  <div key={food.id} className="bg-gray-50 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                    <img
                      src={food.image_url}
                      alt={food.name}
                      className="w-full h-32 object-cover"
                    />
                    <div className="p-4">
                      <h4 className="font-medium text-gray-800 mb-1">{food.name}</h4>
                      <p className="text-sm text-gray-500">{food.description}</p>
                      {food.address && (
                        <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {food.address}
                        </p>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h2 className="text-xl font-display font-bold text-gray-800 mb-4">交通指南</h2>
          <div className="space-y-4">
            <div className="flex gap-4 p-4 bg-primary-50 rounded-xl">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Bus className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-800 mb-2">公共交通</h4>
                <p className="text-sm text-gray-600">
                  {city.name}拥有完善的公共交通系统，包括地铁、公交等，方便游客出行。主要景点均可通过公共交通到达。
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-4 bg-secondary-50 rounded-xl">
              <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-secondary-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-800 mb-2">自驾指南</h4>
                <p className="text-sm text-gray-600">
                  {city.name}交通便利，高速公路网发达。市区内设有多个停车场，建议使用导航软件规划路线。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
