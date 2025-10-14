"use client";

import { useEffect, useState } from 'react';
import InfluencerCard from '../presentation/components/ui/InfluencerCard';
import InfluencerCardSkeleton from '../presentation/components/ui/InfluencerCardSkeleton';
import { MockProfileRepository } from '../infrastructure/repositories/ProfileRepository';
import { InfluencerStatus } from '../domain/entities/Profile';

type InfluencerSummary = {
  id: string;
  name: string;
  profileImageUrl: string;
  tags: string[];
  bio: string;
  starCount: number;
  status: InfluencerStatus;
};

export default function Home() {
  const [influencers, setInfluencers] = useState<InfluencerSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [isNavigating, setIsNavigating] = useState(false);

  useEffect(() => {
    const loadInfluencers = async () => {
      try {
        const repository = new MockProfileRepository();
        const summaries = repository.getAllProfileSummaries();
        setInfluencers(summaries);
      } catch (error) {
        console.error('Error loading influencers:', error);
      } finally {
        setLoading(false);
      }
    };

    loadInfluencers();
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-light text-slate-800 mb-4 tracking-tight">
              Influencers Network
            </h1>
            <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed font-light">
              Part of our synchronized influencer seeker and demand network with precise, authentic connections
            </p>
          </div>
          {/* Skeleton Loading Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }, (_, i) => (
              <div
                key={i}
                className={`animate-fade-in opacity-0`}
                style={{
                  animationDelay: `${i * 0.1}s`,
                  animationFillMode: 'forwards'
                }}
              >
                <InfluencerCardSkeleton />
              </div>
            ))}
          </div>
        </div>
      </main>
    );
  }

  const handleNavigation = () => {
    setIsNavigating(true);
  };

  return (
    <main className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-light text-slate-800 mb-4 tracking-tight">
            Influencers Network
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed font-light">
            Part of our synchronized influencer seeker and demand network with precise, authentic connections
          </p>
        </div>

        {/* Influencers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {influencers.map((influencer) => (
            <div key={influencer.id}>
              <div onClick={handleNavigation}>
                <InfluencerCard
                  id={influencer.id}
                  name={influencer.name}
                  profileImageUrl={influencer.profileImageUrl}
                  tags={influencer.tags}
                  bio={influencer.bio}
                  starCount={influencer.starCount}
                  status={influencer.status}
                />
              </div>
            </div>
          ))}
        </div>

        {influencers.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No influencers found.</p>
          </div>
        )}
      </div>

      {/* Full Page Navigation Overlay */}
      {isNavigating && (
        <div className="fixed inset-0 bg-gradient-to-br from-gray-900/20 via-gray-800/30 to-gray-900/20 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white/95 backdrop-blur-md rounded-2xl p-8 flex flex-col items-center space-y-6 shadow-2xl border border-white/20">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
              <div className="absolute inset-2 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full opacity-80"></div>
            </div>
            <div className="text-center space-y-2">
              <p className="text-xl font-semibold text-gray-800">Opening influencer profile...</p>
              <p className="text-sm text-gray-600">Please wait while we load the content</p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
