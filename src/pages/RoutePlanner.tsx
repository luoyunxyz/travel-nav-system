import { useState, useEffect } from 'react';
import { Plus, Trash2, MapPin, Clock, Sparkles, Download, Save, Share2 } from 'lucide-react';
import { mockCities, mockAttractions } from '../data/mockData';
import { City, Attraction, DaySchedule } from '../types';

export default function RoutePlanner() {
  const [cities] = useState<City[]>(mockCities);
  const [availableAttractions, setAvailableAttractions] = useState<Attraction[]>([]);
  const [selectedAttraction, setSelectedAttraction] = useState<Attraction | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [routeName, setRouteName] = useState('');
  const [selectedCityId, setSelectedCityId] = useState<number | null>(null);
  const [travelDays, setTravelDays] = useState(3);
  const [itinerary, setItinerary] = useState<DaySchedule[]>([]);

  useEffect(() => {
    if (selectedCityId) {
      setAvailableAttractions(mockAttractions.filter(a => a.city_id === selectedCityId));
    } else {
      setAvailableAttractions([]);
    }
  }, [selectedCityId]);

  const handleGenerateRoute = () => {
    if (!selectedCityId) return;

    setIsGenerating(true);
    setTimeout(() => {
      const cityAttractions = mockAttractions.filter(a => a.city_id === selectedCityId);
      const city = cities.find(c => c.id === selectedCityId);
      
      const schedule: DaySchedule[] = [];
      const attractionsPerDay = Math.ceil(cityAttractions.length / travelDays);
      
      for (let day = 1; day <= travelDays; day++) {
        const start = (day - 1) * attractionsPerDay;
        const end = start + attractionsPerDay;
        const dayAttractions = cityAttractions.slice(start, end);
        
        const items = dayAttractions.map((attr, index) => ({
          id: Date.now() + index,
          attraction_id: attr.id,
          attraction_name: attr.name,
          attraction_image: attr.image_urls[0],
          order: index + 1,
          duration: 2,
          start_time: `0${9 + index}:00`.slice(-5),
        }));
        
        schedule.push({ day, items });
      }
      
      setItinerary(schedule.filter(d => d.items.length > 0));
      setRouteName(city ? `${city.name}${travelDays}日游` : '');
      setIsGenerating(false);
    }, 1000);
  };

  const handleAddAttraction = () => {
    if (!selectedAttraction) return;

    const lastDay = itinerary[itinerary.length - 1];
    const dayNumber = lastDay ? lastDay.day : 1;
    const itemOrder = lastDay ? lastDay.items.length + 1 : 1;

    const newItem = {
      id: Date.now(),
      attraction_id: selectedAttraction.id,
      attraction_name: selectedAttraction.name,
      attraction_image: selectedAttraction.image_urls[0],
      order: itemOrder,
      duration: 2,
      start_time: '09:00',
    };

    if (lastDay) {
      const updatedItinerary = itinerary.map(d =>
        d.day === dayNumber ? { ...d, items: [...d.items, newItem] } : d
      );
      setItinerary(updatedItinerary);
    } else {
      setItinerary([{ day: dayNumber, items: [newItem] }]);
    }

    setSelectedAttraction(null);
  };

  const handleAddDay = () => {
    const newDay = itinerary.length + 1;
    setItinerary([...itinerary, { day: newDay, items: [] }]);
  };

  const handleRemoveDay = (dayNumber: number) => {
    setItinerary(itinerary.filter(d => d.day !== dayNumber));
  };

  const handleRemoveItem = (dayNumber: number, itemId: number) => {
    setItinerary(itinerary.map(d =>
      d.day === dayNumber ? { ...d, items: d.items.filter(i => i.id !== itemId) } : d
    ));
  };

  const handleSaveRoute = () => {
    if (!selectedCityId || itinerary.length === 0) return;
    alert('行程已保存！（演示功能）');
  };

  const handleExport = () => {
    alert('行程导出功能开发中...');
  };

  const getDayTotalDuration = (day: DaySchedule) => {
    return day.items.reduce((sum, item) => sum + item.duration, 0);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-12">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold text-gray-800 mb-2">路线规划</h1>
          <p className="text-gray-500">智能规划您的完美旅行行程</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">目的地城市</label>
              <select
                value={selectedCityId || ''}
                onChange={(e) => {
                  setSelectedCityId(e.target.value ? Number(e.target.value) : null);
                  setItinerary([]);
                }}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 cursor-pointer"
              >
                <option value="">请选择城市</option>
                {cities.map((city) => (
                  <option key={city.id} value={city.id}>{city.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">旅行天数</label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setTravelDays(Math.max(1, travelDays - 1))}
                  className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                  -
                </button>
                <span className="text-2xl font-bold text-gray-800 w-12 text-center">{travelDays}</span>
                <button
                  onClick={() => setTravelDays(Math.min(14, travelDays + 1))}
                  className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                  +
                </button>
                <span className="text-gray-500">天</span>
              </div>
            </div>

            <div className="flex items-end">
              <button
                onClick={handleGenerateRoute}
                disabled={!selectedCityId || isGenerating}
                className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Sparkles className="w-5 h-5" />
                {isGenerating ? '生成中...' : '自动生成路线'}
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">可选景点</h3>
              
              {availableAttractions.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  请先选择城市
                </div>
              ) : (
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {availableAttractions.map((attraction) => (
                    <button
                      key={attraction.id}
                      onClick={() => setSelectedAttraction(attraction)}
                      className={`w-full flex items-center gap-3 p-3 rounded-xl transition-colors text-left ${
                        selectedAttraction?.id === attraction.id
                          ? 'bg-primary-50 border-2 border-primary-500'
                          : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
                      }`}
                    >
                      <img
                        src={attraction.image_urls[0]}
                        alt={attraction.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-800 line-clamp-1">{attraction.name}</p>
                        <p className="text-sm text-gray-500">¥{attraction.ticket_price}起</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {selectedAttraction && (
                <button
                  onClick={handleAddAttraction}
                  className="w-full mt-4 btn-primary flex items-center justify-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  添加到行程
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <input
                    type="text"
                    value={routeName}
                    onChange={(e) => setRouteName(e.target.value)}
                    placeholder="输入行程名称..."
                    className="text-xl font-display font-bold text-gray-800 bg-transparent border-none focus:outline-none placeholder-gray-400"
                  />
                  {selectedCityId && (
                    <p className="text-gray-500 text-sm">
                      {cities.find(c => c.id === selectedCityId)?.name} · {travelDays}日游
                    </p>
                  )}
                </div>
                <div className="flex gap-2">
                  <button onClick={handleExport} className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                    <Download className="w-5 h-5 text-gray-600" />
                  </button>
                  <button onClick={handleSaveRoute} disabled={!selectedCityId || itinerary.length === 0} className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50">
                    <Save className="w-5 h-5 text-gray-600" />
                  </button>
                  <button className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                    <Share2 className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
              </div>

              {itinerary.length === 0 ? (
                <div className="text-center py-16">
                  <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MapPin className="w-10 h-10 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-700 mb-2">暂无行程</h3>
                  <p className="text-gray-500 mb-4">选择城市后点击"自动生成路线"，或手动添加景点</p>
                  {selectedCityId && (
                    <button onClick={handleAddDay} className="btn-secondary">
                      添加第一天
                    </button>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  {itinerary.map((day) => (
                    <div key={day.day} className="border border-gray-200 rounded-xl overflow-hidden">
                      <div className="bg-gray-50 px-4 py-3 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center text-white font-bold">
                            {day.day}
                          </span>
                          <span className="font-semibold text-gray-800">第{day.day}天</span>
                          <span className="text-sm text-gray-500">
                            ({day.items.length}个景点 · {getDayTotalDuration(day)}小时)
                          </span>
                        </div>
                        {itinerary.length > 1 && (
                          <button
                            onClick={() => handleRemoveDay(day.day)}
                            className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        )}
                      </div>

                      <div className="p-4 space-y-3">
                        {day.items.length === 0 ? (
                          <p className="text-center text-gray-500 py-4">暂无景点，从左侧添加</p>
                        ) : (
                          day.items.map((item, index) => (
                            <div key={item.id} className="flex gap-3 p-3 bg-gray-50 rounded-lg">
                              <div className="flex flex-col items-center">
                                <span className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 text-xs font-bold">
                                  {index + 1}
                                </span>
                                {index < day.items.length - 1 && (
                                  <div className="w-0.5 h-full bg-primary-200 my-1" />
                                )}
                              </div>
                              <img
                                src={item.attraction_image}
                                alt={item.attraction_name}
                                className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                              />
                              <div className="flex-1">
                                <h4 className="font-medium text-gray-800">{item.attraction_name}</h4>
                                <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                                  <span className="flex items-center gap-1">
                                    <Clock className="w-4 h-4" />
                                    {item.start_time}
                                  </span>
                                  <span>约{item.duration}小时</span>
                                </div>
                              </div>
                              <button
                                onClick={() => handleRemoveItem(day.day, item.id)}
                                className="p-2 text-gray-400 hover:text-red-500 transition-colors self-start"
                              >
                                <Trash2 className="w-5 h-5" />
                              </button>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  ))}

                  <button
                    onClick={handleAddDay}
                    className="w-full py-4 border-2 border-dashed border-gray-200 rounded-xl text-gray-500 hover:border-primary-300 hover:text-primary-600 transition-colors flex items-center justify-center gap-2"
                  >
                    <Plus className="w-5 h-5" />
                    添加天数
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
