export default function InfluencerCardSkeleton() {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      {/* Profile Header */}
      <div className="flex items-center space-x-4 mb-4">
        <div className="relative">
          {/* Profile Picture Skeleton */}
          <div className="w-20 h-20 rounded-full bg-gray-200 animate-pulse"></div>
          {/* Status Badge Skeleton */}
          <div className="absolute -bottom-1 -right-1 w-8 h-4 bg-gray-300 rounded-full animate-pulse"></div>
        </div>
        <div className="flex-1 space-y-2">
          {/* Name Skeleton */}
          <div className="h-6 bg-gray-200 rounded animate-pulse w-3/4"></div>
          {/* Star Count Skeleton */}
          <div className="flex items-center space-x-1">
            {Array.from({ length: 5 }, (_, i) => (
              <div key={i} className="w-4 h-4 bg-gray-200 rounded animate-pulse"></div>
            ))}
          </div>
        </div>
      </div>

      {/* Tags Skeleton */}
      <div className="flex flex-wrap gap-2 mb-3">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="h-6 bg-gray-200 rounded-full animate-pulse w-16"></div>
        ))}
        <div className="h-6 bg-gray-200 rounded-full animate-pulse w-12"></div>
      </div>

      {/* Bio Skeleton */}
      <div className="space-y-2">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-full"></div>
        <div className="h-4 bg-gray-200 rounded animate-pulse w-5/6"></div>
      </div>
    </div>
  );
}
