import { useState, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { Filter, MapPin, Grid, List, Search, ChevronDown } from 'lucide-react';
import { mockAttractions, mockCities } from '../data/mockData';
import { Attraction, SearchFilters } from '../types';
import AttractionCard from '../components/AttractionCard';
import RatingFilter from '../components/RatingFilter';
import { ATTRACTION_TYPES } from '../types';

export default function Attractions() {
  const [attractions, setAttractions] = useState<Attraction[]>([]);
  const [filters, setFilters] = useState<SearchFilters>({});
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const location = useLocation();

  const applyFilters = useCallback(() => {
    let data = [...mockAttractions];
    
    if (filters.keyword) {
      data = data.filter(a => 
        a.name.includes(filters.keyword) || 
        a.description.includes(filters.keyword)
      );
    }
    
    if (filters.cityId) {
      data = data.filter(a => a.city_id === filters.cityId);
    }
    
    if (filters.type) {
      data = data.filter(a => a.type === filters.type);
    }
    
    if (filters.minRating !== undefined) {
      data = data.filter(a => a.rating >= filters.minRating);
    }
    
    setTotal(data.length);
    
    const limit = 12;
    const start = (page - 1) * limit;
    const end = start + limit;
    setAttractions(data.slice(start, end));
  }, [filters, page]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const keyword = params.get('keyword');
    if (keyword) {
      setFilters({ keyword });
    }
    applyFilters();
  }, [location.search, applyFilters]);

  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  const handleKeywordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters((prev) => ({ ...prev, keyword: e.target.value, cityId: undefined }));
    setPage(1);
  };

  const handleCityChange = (cityId: number | undefined) => {
    setFilters((prev) => ({ ...prev, cityId }));
    setPage(1);
  };

  const handleTypeChange = (type: string | undefined) => {
    setFilters((prev) => ({ ...prev, type }));
    setPage(1);
  };

  const handleRatingChange = (minRating: number) => {
    setFilters((prev) => ({ ...prev, minRating: minRating > 0 ? minRating : undefined }));
    setPage(1);
  };

  const clearFilters = () => {
    setFilters({});
    setPage(1);
  };

  const hasActiveFilters = Object.values(filters).some(Boolean);

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-12">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold text-gray-800 mb-2">景点查询</h1>
          <p className="text-gray-500">探索全国热门景点，发现您的下一个目的地</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={filters.keyword || ''}
                onChange={handleKeywordChange}
                placeholder="搜索景点名称..."
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            <div className="relative">
              <select
                value={filters.cityId || ''}
                onChange={(e) => handleCityChange(e.target.value ? Number(e.target.value) : undefined)}
                className="appearance-none w-full md:w-64 pl-4 pr-10 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 cursor-pointer"
              >
                <option value="">选择城市</option>
                {mockCities.map((city) => (
                  <option key={city.id} value={city.id}>{city.name}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>

            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                isFilterOpen
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Filter className="w-5 h-5" />
              筛选
            </button>
          </div>

          {hasActiveFilters && (
            <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-100">
              {filters.keyword && (
                <span className="tag flex items-center gap-2">
                  关键词: {filters.keyword}
                  <button onClick={() => { setFilters((prev) => ({ ...prev, keyword: undefined })); setPage(1); }} className="hover:text-primary-700">×</button>
                </span>
              )}
              {filters.cityId && (
                <span className="tag flex items-center gap-2">
                  城市: {mockCities.find((c) => c.id === filters.cityId)?.name}
                  <button onClick={() => { setFilters((prev) => ({ ...prev, cityId: undefined })); setPage(1); }} className="hover:text-primary-700">×</button>
                </span>
              )}
              {filters.type && (
                <span className="tag flex items-center gap-2">
                  类型: {ATTRACTION_TYPES.find((t) => t.id === filters.type)?.name}
                  <button onClick={() => { setFilters((prev) => ({ ...prev, type: undefined })); setPage(1); }} className="hover:text-primary-700">×</button>
                </span>
              )}
              {filters.minRating && (
                <span className="tag flex items-center gap-2">
                  评分: {filters.minRating}分以上
                  <button onClick={() => { setFilters((prev) => ({ ...prev, minRating: undefined })); setPage(1); }} className="hover:text-primary-700">×</button>
                </span>
              )}
              <button onClick={clearFilters} className="text-sm text-gray-500 hover:text-gray-700">
                清除筛选
              </button>
            </div>
          )}
        </div>

        {isFilterOpen && (
          <div className="bg-white rounded-2xl shadow-sm p-6 mb-6 animate-slide-down">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-3">景点类型</h4>
                <div className="flex flex-wrap gap-2">
                  {ATTRACTION_TYPES.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => handleTypeChange(filters.type === type.id ? undefined : type.id)}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-300 ${
                        filters.type === type.id
                          ? 'bg-primary-500 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {type.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="md:col-span-2">
                <RatingFilter minRating={filters.minRating || 0} onChange={handleRatingChange} />
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-500">
            共 <span className="font-semibold text-gray-800">{total}</span> 个景点
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'grid' ? 'bg-primary-500 text-white' : 'bg-gray-100 text-gray-600'
              }`}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'list' ? 'bg-primary-500 text-white' : 'bg-gray-100 text-gray-600'
              }`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>

        {attractions.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">暂无景点</h3>
            <p className="text-gray-500">换个筛选条件试试吧</p>
          </div>
        ) : (
          <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4' : 'grid-cols-1'}`}>
            {attractions.map((attraction) => (
              <AttractionCard
                key={attraction.id}
                attraction={attraction}
                size={viewMode === 'grid' ? 'small' : 'medium'}
              />
            ))}
          </div>
        )}

        {total > 12 && (
          <div className="flex items-center justify-center gap-4 mt-10">
            <button
              onClick={() => setPage((prev) => Math.max(1, prev - 1))}
              disabled={page === 1}
              className="px-4 py-2 bg-white border border-gray-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
            >
              上一页
            </button>
            <span className="text-gray-600">
              第 <span className="font-semibold">{page}</span> 页，共{' '}
              <span className="font-semibold">{Math.ceil(total / 12)}</span> 页
            </span>
            <button
              onClick={() => setPage((prev) => Math.min(Math.ceil(total / 12), prev + 1))}
              disabled={page >= Math.ceil(total / 12)}
              className="px-4 py-2 bg-white border border-gray-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
            >
              下一页
            </button>
          </div>
        )}
      </div>
    </div>
  );
}