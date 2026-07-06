import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Clock, MapPin, Ticket, Star, Bus, Train, Car, MessageCircle, ChevronRight, Plus } from 'lucide-react';
import { mockAttractions, mockReviews } from '../data/mockData';
import { Attraction, Review, TransportationInfo } from '../types';
import ImageCarousel from '../components/ImageCarousel';
import StarRating from '../components/StarRating';
import AttractionCard from '../components/AttractionCard';

export default function AttractionDetail() {
  const { id } = useParams<{ id: string }>();
  const [attraction, setAttraction] = useState<Attraction | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [nearby, setNearby] = useState<Attraction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'reviews' | 'transportation'>('reviews');
  const navigate = useNavigate();

  useEffect(() => {
    const attractionData = mockAttractions.find(a => a.id === Number(id));
    if (attractionData) {
      setAttraction(attractionData);
      setReviews(mockReviews.filter(r => r.attraction_id === Number(id)));
      setNearby(
        mockAttractions
          .filter(a => a.city_id === attractionData.city_id && a.id !== Number(id))
          .slice(0, 4)
      );
    }
    setIsLoading(false);
  }, [id]);

  const transportation: TransportationInfo = {
    bus: ['乘坐1路、5路、10路公交车到景点站下车', '乘坐旅游专线直达'],
    subway: ['地铁2号线至XX站下车，步行约10分钟'],
    driving: '导航至景点名称，景区内设有停车场',
  };

  const handleAddToRoute = () => {
    navigate('/route-planner');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 pb-12">
        <div className="container mx-auto px-4">
          <div className="animate-pulse">
            <div className="h-72 bg-gray-200 rounded-2xl mb-6" />
            <div className="h-8 bg-gray-200 rounded mb-2 w-1/3" />
            <div className="h-4 bg-gray-200 rounded mb-4 w-1/2" />
            <div className="h-4 bg-gray-200 rounded mb-2" />
            <div className="h-4 bg-gray-200 rounded mb-2" />
            <div className="h-4 bg-gray-200 rounded mb-2" />
            <div className="h-4 bg-gray-200 rounded mb-2" />
          </div>
        </div>
      </div>
    );
  }

  if (!attraction) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 pb-12">
        <div className="container mx-auto px-4 text-center py-16">
          <p className="text-gray-500">景点不存在</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative">
        <div className="h-72 md:h-96 overflow-hidden">
          <img
            src={attraction.image_urls[0]}
            alt={attraction.name}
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
                {attraction.name}
              </h1>
              <div className="flex items-center gap-4 text-white/80">
                <div className="flex items-center gap-1">
                  <MapPin className="w-5 h-5" />
                  <span>{attraction.city_name}</span>
                </div>
                <StarRating rating={attraction.rating} size="md" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-8 relative z-10">
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-primary-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500">开放时间</p>
                <p className="text-sm font-medium text-gray-800">{attraction.open_time}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-accent-100 rounded-lg flex items-center justify-center">
                <Ticket className="w-5 h-5 text-accent-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500">门票价格</p>
                <p className="text-sm font-medium text-gray-800">
                  {attraction.ticket_price > 0 ? `¥${attraction.ticket_price}起` : '免费'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-secondary-100 rounded-lg flex items-center justify-center">
                <MapPin className="w-5 h-5 text-secondary-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500">地址</p>
                <p className="text-sm font-medium text-gray-800 line-clamp-1">{attraction.address}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Star className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500">评分</p>
                <p className="text-sm font-medium text-gray-800">{attraction.rating}</p>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <button onClick={handleAddToRoute} className="flex-1 btn-primary flex items-center justify-center gap-2">
              <Plus className="w-5 h-5" />
              添加到路线
            </button>
            <button className="btn-secondary">分享</button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <ImageCarousel images={attraction.image_urls} />
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h2 className="text-xl font-display font-bold text-gray-800 mb-4">景点介绍</h2>
          <p className="text-gray-600 leading-relaxed">{attraction.description}</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex border-b border-gray-200 mb-4">
            <button
              onClick={() => setActiveTab('reviews')}
              className={`flex-1 py-3 text-center font-medium transition-colors ${
                activeTab === 'reviews' ? 'text-primary-600 border-b-2 border-primary-600' : 'text-gray-500'
              }`}
            >
              用户评论 ({reviews.length})
            </button>
            <button
              onClick={() => setActiveTab('transportation')}
              className={`flex-1 py-3 text-center font-medium transition-colors ${
                activeTab === 'transportation' ? 'text-primary-600 border-b-2 border-primary-600' : 'text-gray-500'
              }`}
            >
              交通指引
            </button>
          </div>

          {activeTab === 'reviews' && (
            <div className="space-y-4">
              {reviews.length === 0 ? (
                <div className="text-center py-8">
                  <MessageCircle className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                  <p className="text-gray-500">暂无评论</p>
                </div>
              ) : (
                reviews.map((review) => (
                  <div key={review.id} className="flex gap-4">
                    <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0">
                      {review.user_name.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-gray-800">{review.user_name}</span>
                        <StarRating rating={review.rating} size="sm" />
                      </div>
                      <p className="text-gray-600 text-sm">{review.content}</p>
                      <p className="text-xs text-gray-400 mt-1">{review.created_at.split('T')[0]}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'transportation' && (
            <div className="space-y-6">
              <div className="flex gap-4 p-4 bg-primary-50 rounded-xl">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Bus className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-800 mb-2">公交路线</h4>
                  <ul className="space-y-1">
                    {transportation.bus.map((line, index) => (
                      <li key={index} className="text-sm text-gray-600">{line}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex gap-4 p-4 bg-secondary-50 rounded-xl">
                <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Train className="w-6 h-6 text-secondary-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-800 mb-2">地铁线路</h4>
                  <ul className="space-y-1">
                    {transportation.subway.map((line, index) => (
                      <li key={index} className="text-sm text-gray-600">{line}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex gap-4 p-4 bg-accent-50 rounded-xl">
                <div className="w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Car className="w-6 h-6 text-accent-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-800 mb-2">自驾路线</h4>
                  <p className="text-sm text-gray-600">{transportation.driving}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {nearby.length > 0 && (
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-display font-bold text-gray-800">附近景点</h2>
              <button className="flex items-center gap-1 text-primary-600 text-sm font-medium">
                查看全部 <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {nearby.map((item) => (
                <AttractionCard key={item.id} attraction={item} size="small" />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}