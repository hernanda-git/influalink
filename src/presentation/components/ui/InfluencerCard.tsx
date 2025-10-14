import Image from 'next/image';
import { StarIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { InfluencerStatus } from '../../../domain/entities/Profile';

interface InfluencerCardProps {
  id: string;
  name: string;
  profileImageUrl: string;
  tags: string[];
  bio: string;
  starCount: number;
  status: InfluencerStatus;
}

const getStatusStyles = (status: InfluencerStatus) => {
  switch (status) {
    case 'Available':
      return {
        ringColor: 'border-green-400',
        badgeBg: 'bg-green-500',
        badgeText: 'Available'
      };
    case 'Full':
      return {
        ringColor: 'border-yellow-400',
        badgeBg: 'bg-yellow-500',
        badgeText: 'Full'
      };
    case 'Inactive':
      return {
        ringColor: 'border-gray-400',
        badgeBg: 'bg-gray-500',
        badgeText: 'Inactive'
      };
    default:
      return {
        ringColor: 'border-gray-300',
        badgeBg: 'bg-gray-500',
        badgeText: 'Unknown'
      };
  }
};

export default function InfluencerCard({
  id,
  name,
  profileImageUrl,
  tags,
  bio,
  starCount,
  status
}: InfluencerCardProps) {
  const statusStyles = getStatusStyles(status);

  return (
    <Link href={`/${id}`} className="block">
      <motion.div
        className="bg-white rounded-lg shadow-md p-6 cursor-pointer"
        whileHover={{
          scale: 1.02,
          boxShadow: "0 10px 25px rgba(0, 0, 0, 0.15)"
        }}
        whileTap={{
          scale: 0.98,
          transition: { duration: 0.1 }
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* Profile Header */}
        <div className="flex items-center space-x-4 mb-4">
          <div className="relative">
            {/* Status Ring */}
            <div className={`absolute inset-0 rounded-full border-4 ${statusStyles.ringColor} animate-pulse`}></div>
            {/* Profile Picture */}
            <Image
              src={profileImageUrl}
              alt={`${name} Profile`}
              width={80}
              height={80}
              className="relative rounded-full object-cover aspect-square overflow-hidden z-10"
            />
            {/* Status Badge */}
            <div className={`absolute -bottom-1 -right-1 ${statusStyles.badgeBg} text-white text-xs font-semibold px-2 py-1 rounded-full border-2 border-white z-20`}>
              {statusStyles.badgeText}
            </div>
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold text-gray-900">{name}</h3>
            {/* Star Count */}
            <div className="flex items-center space-x-1 text-yellow-400 mt-1">
              {Array.from({ length: starCount }, (_, i) => (
                <StarIcon key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          {tags.slice(0, 3).map((tag, index) => {
            const colors = ['bg-blue-100 text-blue-800', 'bg-pink-100 text-pink-800', 'bg-green-100 text-green-800', 'bg-purple-100 text-purple-800', 'bg-yellow-100 text-yellow-800'];
            return (
              <span key={tag} className={`${colors[index % colors.length]} px-2 py-1 rounded-full text-xs font-medium`}>
                {tag}
              </span>
            );
          })}
          {tags.length > 3 && (
            <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs font-medium">
              +{tags.length - 3} more
            </span>
          )}
        </div>

        {/* Bio */}
        <p className="text-gray-600 text-sm line-clamp-2">{bio}</p>
      </motion.div>
    </Link>
  );
}
