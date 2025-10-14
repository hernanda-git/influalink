"use client";

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import InfluencerCard from '../presentation/components/ui/InfluencerCard';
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
              Linked Influencers
            </h1>
            <p className="text-lg md:text-xl text-indigo-600/80 max-w-3xl mx-auto leading-relaxed font-light">
              Be part of our influencer seeker and demand network with precise, location-based data for authentic connections
            </p>
          </div>
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          </div>
        </div>
      </main>
    );
  }

  const handleNavigation = () => {
    setIsNavigating(true);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 }
    }
  };

  return (
    <motion.main
      className="min-h-screen bg-gray-50 py-8 px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h1 className="text-4xl md:text-5xl font-light text-slate-800 mb-4 tracking-tight">
            Linked Influencers
          </h1>
          <p className="text-lg md:text-xl text-indigo-600/80 max-w-3xl mx-auto leading-relaxed font-light">
            Be part of our influencer seeker and demand network with precise, location-based data for authentic connections
          </p>
        </motion.div>

        {/* Influencers Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {influencers.map((influencer) => (
            <motion.div key={influencer.id} variants={itemVariants}>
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
            </motion.div>
          ))}
        </motion.div>

        {influencers.length === 0 && (
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <p className="text-gray-500">No influencers found.</p>
          </motion.div>
        )}
      </div>

      {/* Full Page Navigation Overlay */}
      <AnimatePresence>
        {isNavigating && (
          <motion.div
            className="fixed inset-0 bg-gradient-to-br from-gray-900/20 via-gray-800/30 to-gray-900/20 backdrop-blur-sm flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="bg-white/95 backdrop-blur-md rounded-2xl p-8 flex flex-col items-center space-y-6 shadow-2xl border border-white/20"
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: 0.1, type: "spring", stiffness: 300, damping: 25 }}
            >
              <motion.div
                className="relative"
                initial={{ rotate: 0 }}
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <div className="w-16 h-16 border-4 border-blue-500/20 border-t-blue-500 rounded-full"></div>
                <div className="absolute inset-2 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full opacity-80"></div>
              </motion.div>
              <div className="text-center space-y-2">
                <p className="text-xl font-semibold text-gray-800">Opening influencer profile...</p>
                <p className="text-sm text-gray-600">Please wait while we load the content</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.main>
  );
}
