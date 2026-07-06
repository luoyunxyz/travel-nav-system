import { useState, useEffect, useCallback } from 'react';

import { Search, Sun, Snowflake, Flower2, Leaf, Users, ShoppingCart, ChefHat, Compass } from 'lucide-react';
import { mockCities } from '../data/mockData';
import { City } from '../types';
import { THEME_CATEGORIES, SEASONS, BUDGET_RANGES, TRAVEL_STYLES } from '../types';
import CityCard from '../components/CityCard';

const themeIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Umbrella: Sun,
  BookOpen: Leaf,
  Compass: Compass,
  ChefHat: ChefHat,
  Users: Users,
  ShoppingCart: ShoppingCart,
  Snowflake: Snowflake,
  Flower2: Flower2,
};

export default function Cities() {
  const [cities, setCities] = useState<City[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTheme, setSelectedTheme] = useState<string | undefined>();
  const [selectedSeason, setSelectedSeason] = useState<string | undefined>();
  const [selectedBudget, setSelectedBudget] = useState<string | undefined>();
  const [selectedStyle, setSelectedStyle] = useState<string | undefined>();
  const [showFilters, setShowFilters] = useState(false);
  const [total, setTotal] = useState(0);

  const applyFilters = useCallback(() => {
    let data = [...mockCities];

    if (selectedTheme) {
      data = data.filter(c => c.theme.includes(selectedTheme));
    }

    if (searchQuery) {
      data = data.filter(c => c.name.includes(searchQuery) || c.name_en?.includes(searchQuery));
    }

    if (selectedSeason) {
      data = data.filter(c => c.best_season.includes(selectedSeason));
    }

    if (selectedBudget) {
      const budgetRange = BUDGET_RANGES.find(b => b.id === selectedBudget);
      if (budgetRange) {
        data = data.filter(c => c.avg_cost >= budgetRange.min && c.avg_cost <= budgetRange.max);
      }
    }

    if (selectedStyle) {
      data = data.filter(c => c.tags.some(t => t.includes(selectedStyle)));
    }

    setCities(data);
    setTotal(data.length);
  }, [selectedTheme, searchQuery, selectedSeason, selectedBudget, selectedStyle]);

  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      applyFilters();
    }
  };

  const clearFilters = () => {
    setSelectedTheme(undefined);
    setSelectedSeason(undefined);
    setSelectedBudget(undefined);
    setSelectedStyle(undefined);
    setSearchQuery('');
  };

  const hasActiveFilters = selectedTheme || selectedSeason || selectedBudget || selectedStyle || searchQuery;

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-12">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold text-gray-800 mb-2">城市推荐</h1>
          <p className="text-gray-500">探索全国热门旅游城市，发现您的下一个目的地</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="搜索城市名称..."
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                showFilters ? 'bg-primary-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              筛选条件
            </button>
            <button onClick={applyFilters} className="btn-primary">
              搜索
            </button>
          </div>

          {showFilters && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 pt-6 border-t border-gray-100">
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-3">最佳旅行季节</h4>
                <div className="flex flex-wrap gap-2">
                  {SEASONS.map((season) => (
                    <button
                      key={season}
                      onClick={() => setSelectedSeason(selectedSeason === season ? undefined : season)}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-300 ${
                        selectedSeason === season
                          ? 'bg-primary-500 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {season}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-3">预算范围</h4>
                <div className="flex flex-wrap gap-2">
                  {BUDGET_RANGES.map((budget) => (
                    <button
                      key={budget.id}
                      onClick={() => setSelectedBudget(selectedBudget === budget.id ? undefined : budget.id)}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-300 ${
                        selectedBudget === budget.id
                          ? 'bg-primary-500 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {budget.name}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-3">旅行风格</h4>
                <div className="flex flex-wrap gap-2">
                  {TRAVEL_STYLES.slice(0, 6).map((style) => (
                    <button
                      key={style}
                      onClick={() => setSelectedStyle(selectedStyle === style ? undefined : style)}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-300 ${
                        selectedStyle === style
                          ? 'bg-primary-500 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {hasActiveFilters && (
            <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-100">
              {searchQuery && (
                <span className="tag flex items-center gap-2">
                  关键词: {searchQuery}
                  <button onClick={() => setSearchQuery('')} className="hover:text-primary-700">×</button>
                </span>
              )}
              {selectedTheme && (
                <span className="tag flex items-center gap-2">
                  主题: {THEME_CATEGORIES.find(t => t.id === selectedTheme)?.name}
                  <button onClick={() => setSelectedTheme(undefined)} className="hover:text-primary-700">×</button>
                </span>
              )}
              {selectedSeason && (
                <span className="tag flex items-center gap-2">
                  季节: {selectedSeason}
                  <button onClick={() => setSelectedSeason(undefined)} className="hover:text-primary-700">×</button>
                </span>
              )}
              {selectedBudget && (
                <span className="tag flex items-center gap-2">
                  预算: {BUDGET_RANGES.find(b => b.id === selectedBudget)?.name}
                  <button onClick={() => setSelectedBudget(undefined)} className="hover:text-primary-700">×</button>
                </span>
              )}
              <button onClick={clearFilters} className="text-sm text-gray-500 hover:text-gray-700">
                清除筛选
              </button>
            </div>
          )}
        </div>

        <div className="mb-8">
          <h2 className="text-xl font-display font-bold text-gray-800 mb-4">主题分类</h2>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setSelectedTheme(undefined)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                !selectedTheme
                  ? 'bg-gradient-primary text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-gray-50 shadow-sm'
              }`}
            >
              全部城市
            </button>
            {THEME_CATEGORIES.map((theme) => {
              const Icon = themeIconMap[theme.icon] || Compass;
              return (
                <button
                  key={theme.id}
                  onClick={() => setSelectedTheme(selectedTheme === theme.id ? undefined : theme.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                    selectedTheme === theme.id
                      ? 'bg-gradient-primary text-white shadow-lg'
                      : 'bg-white text-gray-600 hover:bg-gray-50 shadow-sm'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {theme.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mb-6">
          <p className="text-gray-500">
            共 <span className="font-semibold text-gray-800">{total}</span> 个城市
          </p>
        </div>

        {cities.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Compass className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">暂无城市</h3>
            <p className="text-gray-500">换个筛选条件试试吧</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cities.map((city) => (
              <CityCard key={city.id} city={city} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}