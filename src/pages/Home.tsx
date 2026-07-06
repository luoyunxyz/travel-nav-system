import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Compass, Sparkles, ChevronRight, TrendingUp } from 'lucide-react';
import { mockCities, mockAttractions } from '../data/mockData';
import AttractionCard from '../components/AttractionCard';
import CityCard from '../components/CityCard';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const hotCities = mockCities.slice(0, 6);
  const hotAttractions = mockAttractions.slice(0, 8);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/attractions?keyword=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const features = [
    {
      icon: MapPin,
      title: '景点查询',
      description: '搜索全国景点，查看详细信息',
      path: '/attractions',
    },
    {
      icon: Compass,
      title: '城市推荐',
      description: '发现热门旅游城市',
      path: '/cities',
    },
    {
      icon: Sparkles,
      title: '路线规划',
      description: '智能规划完美行程',
      path: '/route-planner',
    },
    {
      icon: TrendingUp,
      title: '热门排行',
      description: '探索最受欢迎目的地',
      path: '/attractions',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="relative h-[70vh] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary-400 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary-400 rounded-full blur-3xl" />
        </div>
        
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-4 animate-slide-up">
              发现世界的美好
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              一站式旅游导航系统，帮您规划完美旅程
            </p>
            
            <div className="relative animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="搜索景点、城市..."
                className="w-full pl-12 pr-32 py-4 bg-white rounded-2xl text-gray-800 text-lg shadow-xl focus:outline-none focus:ring-4 focus:ring-white/30"
              />
              <button
                onClick={handleSearch}
                className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-2 bg-gradient-primary text-white font-medium rounded-xl hover:opacity-90 transition-opacity"
              >
                搜索
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-gray-50 to-transparent" />
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {features.map((feature, index) => (
              <button
                key={feature.path}
                onClick={() => navigate(feature.path)}
                className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 card-hover text-left"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-1">{feature.title}</h3>
                <p className="text-sm text-gray-500">{feature.description}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-display font-bold text-gray-800">热门城市</h2>
              <p className="text-gray-500 mt-1">探索最受欢迎的旅游目的地</p>
            </div>
            <button
              onClick={() => navigate('/cities')}
              className="flex items-center gap-2 text-primary-600 font-medium hover:text-primary-700 transition-colors"
            >
              查看全部
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-4">
            {hotCities.map((city) => (
              <CityCard key={city.id} city={city} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-display font-bold text-gray-800">热门景点</h2>
              <p className="text-gray-500 mt-1">游客最爱打卡的景点推荐</p>
            </div>
            <button
              onClick={() => navigate('/attractions')}
              className="flex items-center gap-2 text-primary-600 font-medium hover:text-primary-700 transition-colors"
            >
              查看全部
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {hotAttractions.map((attraction) => (
              <AttractionCard key={attraction.id} attraction={attraction} size="small" />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
            开启您的旅行计划
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            无论是周末短途游还是长途旅行，TravelNav 都能帮您规划完美行程
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/route-planner')}
              className="px-8 py-4 bg-white text-primary-600 font-semibold rounded-xl hover:bg-gray-50 transition-colors shadow-lg"
            >
              开始规划路线
            </button>
            <button
              onClick={() => navigate('/cities')}
              className="px-8 py-4 bg-white/20 text-white font-semibold rounded-xl hover:bg-white/30 transition-colors border border-white/30"
            >
              浏览城市推荐
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}