import { Star } from 'lucide-react';

interface Props {
  minRating: number;
  onChange: (rating: number) => void;
}

export default function RatingFilter({ minRating, onChange }: Props) {
  const ratings = [0, 1, 2, 3, 4];

  return (
    <div>
      <h4 className="text-sm font-medium text-gray-700 mb-3">评分</h4>
      <div className="flex flex-wrap gap-2">
        {ratings.map((rating) => (
          <button
            key={rating}
            onClick={() => onChange(rating)}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-300 ${
              minRating === rating
                ? 'bg-primary-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {rating > 0 && <Star className="w-4 h-4" />}
            <span>{rating === 0 ? '全部' : `${rating}分以上`}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
