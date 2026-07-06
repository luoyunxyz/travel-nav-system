import { Star } from 'lucide-react';

interface Props {
  rating: number;
  maxRating?: number;
  size?: 'sm' | 'md' | 'lg';
  showNumber?: boolean;
}

export default function StarRating({ rating, maxRating = 5, size = 'md', showNumber = true }: Props) {
  const sizeClasses = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  const numberSizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  };

  const stars = Array.from({ length: maxRating }, (_, index) => {
    const starValue = index + 1;
    const isFilled = starValue <= rating;
    const isHalf = !isFilled && starValue - 0.5 <= rating;

    return (
      <Star
        key={index}
        className={`${sizeClasses[size]} transition-colors ${
          isFilled || isHalf ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    );
  });

  return (
    <div className="flex items-center gap-1">
      <div className="flex">{stars}</div>
      {showNumber && (
        <span className={`font-medium text-gray-600 ${numberSizeClasses[size]}`}>
          {rating}
        </span>
      )}
    </div>
  );
}
