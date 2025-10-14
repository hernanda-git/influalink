"use client";

import Image from "next/image";
import { SiTiktok, SiInstagram, SiYoutube, SiX } from 'react-icons/si';
import { BsThreads } from 'react-icons/bs';
import { Toaster } from 'react-hot-toast';
import { motion } from 'framer-motion';
import {
  LinkIcon,
  PhotoIcon,
  QuestionMarkCircleIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  StarIcon,
  GlobeAltIcon,
  ClipboardDocumentIcon,
  ArrowTopRightOnSquareIcon,
} from '@heroicons/react/24/outline';
import FloatingActionButton from '../../presentation/components/ui/FloatingActionButton';
import { useProfileViewModel } from '../../presentation/hooks/useProfileViewModel';

interface ProfilePageProps {
  params: Promise<{
    slug: string;
  }>;
}

function ProfileDetailPageClient({ slug }: { slug: string }) {
  const {
    // State
    profile,
    socialMediaAccounts,
    featuredPosts,
    collaborations,
    faqs,
    otherLinks,
    copiedLink,
    isStarred,
    openFAQ,

    // Actions
    copyToClipboard,
    redirectToLink,
    toggleFAQ,
    toggleStar,

    // Utility methods
    formatFollowerCount
  } = useProfileViewModel(slug);

  // Structured data for SEO
  const structuredData = profile ? {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "mainEntity": {
      "@type": "Person",
      "name": profile.name,
      "description": profile.bio,
      "image": profile.profileImageUrl,
      "sameAs": socialMediaAccounts.map(account => `https://${account.platform.toLowerCase()}.com/${account.username}`),
      "knowsAbout": profile.tags,
      "hasOccupation": {
        "@type": "Occupation",
        "name": "Content Creator",
        "occupationLocation": {
          "@type": "Country",
          "name": "Worldwide"
        }
      }
    },
    "publisher": {
      "@type": "Organization",
      "name": "Influalink.io",
      "url": "https://influalink.io"
    }
  } : null;

  const sectionVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <>
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      )}
      <motion.main
        className="min-h-screen bg-gray-50 py-8 px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
      {/* Profile Header */}
      <motion.div
        className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6 mb-6 relative"
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.1 }}
      >
        {/* Star Count */}
        {profile && (
          <div className="absolute top-4 right-4 flex items-center -space-x-1 text-yellow-400" style={{ textShadow: '1px 1px 2px rgba(255,255,255,0.8), -1px -1px 2px rgba(0,0,0,0.3)' }}>
            {Array.from({ length: profile.starCount }, (_, i) => (
              <StarIcon key={i} className="w-4 h-4 fill-current" />
            ))}
          </div>
        )}
        <div className="flex flex-col items-center mt-8">
          <div className="relative">
            {/* Availability Status Ring */}
            <div className="absolute inset-0 rounded-full border-4 border-green-400 animate-pulse"></div>
            {/* Profile Picture */}
            {profile && (
              <Image
                src={profile.profileImageUrl}
                alt={`${profile.name} Profile`}
                width={200}
                height={200}
                className="relative rounded-full object-cover aspect-square overflow-hidden z-10"
                priority
              />
            )}
            {/* Availability Badge */}
            {profile?.isAvailable && (
              <div className="absolute -bottom-2 -right-2 bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded-full border-2 border-white z-20">
                Available
              </div>
            )}
          </div>
          {profile && (
            <>
              <h1 className="text-2xl font-bold text-gray-900 mt-4">{profile.name}</h1>
              <div className="flex flex-wrap justify-center gap-2 mt-3 mb-2">
                {profile.tags.map((tag, index) => {
                  const colors = ['bg-blue-100 text-blue-800', 'bg-pink-100 text-pink-800', 'bg-green-100 text-green-800', 'bg-purple-100 text-purple-800', 'bg-yellow-100 text-yellow-800'];
                  return (
                    <span key={tag} className={`${colors[index % colors.length]} px-3 py-1 rounded-full text-sm font-medium`}>
                      {tag}
                    </span>
                  );
                })}
              </div>
              <p className="text-gray-600 mt-2 text-center max-w-xs">{profile.bio}</p>
            </>
          )}
        </div>
      </motion.div>

      {/* Social Media */}
      <motion.section
        className="max-w-md mx-auto mb-6"
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.2 }}
      >
        <div className="flex items-center space-x-2 mb-4">
          <LinkIcon className="w-5 h-5 text-gray-500" />
          <h2 className="text-xl font-semibold text-gray-900">Social Media</h2>
        </div>
        <div className="space-y-3">
          {socialMediaAccounts.map((account) => {
            const getIcon = () => {
              switch (account.platform.toLowerCase()) {
                case 'tiktok':
                  return <SiTiktok className="text-white text-lg" />;
                case 'instagram':
                  return <SiInstagram className="text-white text-lg" />;
                case 'youtube':
                  return <SiYoutube className="text-white text-lg" />;
                case 'threads':
                  return <BsThreads className="text-white text-lg" />;
                case 'x (twitter)':
                  return <SiX className="text-white text-lg" />;
                default:
                  return <GlobeAltIcon className="text-white text-lg" />;
              }
            };

            const getIconBg = () => {
              switch (account.platform.toLowerCase()) {
                case 'tiktok':
                  return 'bg-black';
                case 'instagram':
                  return 'bg-gradient-to-br from-purple-500 to-pink-500';
                case 'youtube':
                  return 'bg-red-600';
                case 'threads':
                  return 'bg-black';
                case 'x (twitter)':
                  return 'bg-black';
                default:
                  return 'bg-gray-500';
              }
            };

            return (
              <button
                key={account.id}
                onClick={() => redirectToLink(account.url || '#')}
                className="w-full flex items-center space-x-3 p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow text-left"
              >
                <div className={`w-10 h-10 ${getIconBg()} rounded-full flex items-center justify-center`}>
                  {getIcon()}
                </div>
                <div>
                  <p className="font-medium text-gray-900">{account.platform}</p>
                  <p className="text-sm text-gray-500">{account.username}</p>
                  <p className="text-xs text-gray-400">{formatFollowerCount(account.followerCount)} followers</p>
                </div>
              </button>
            );
          })}
        </div>
      </motion.section>

      {/* Featured Posts */}
      <section className="max-w-md mx-auto mb-6">
        <div className="flex items-center space-x-2 mb-4">
          <PhotoIcon className="w-5 h-5 text-gray-500" />
          <h2 className="text-xl font-semibold text-gray-900">Featured Posts</h2>
        </div>
        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex space-x-4 pb-4 snap-x snap-mandatory">
            {featuredPosts.map((post) => (
              <div key={post.id} className="flex-shrink-0 snap-center">
                <Image
                  src={post.imageUrl}
                  alt={post.altText}
                  width={280}
                  height={200}
                  className="rounded-lg object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Previous Collaborations */}
      <section className="max-w-md mx-auto mb-6">
        <div className="flex items-center space-x-2 mb-4">
          <PhotoIcon className="w-5 h-5 text-gray-500" />
          <h2 className="text-xl font-semibold text-gray-900">Previous Collaborations</h2>
        </div>
        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex space-x-4 pb-4 snap-x snap-mandatory">
            {collaborations.map((collaboration) => (
              <div key={collaboration.id} className="flex-shrink-0 snap-center w-72">
                <div className="bg-white rounded-lg shadow-sm overflow-hidden h-80 flex flex-col">
                  <Image
                    src={collaboration.imageUrl}
                    alt={collaboration.title}
                    width={280}
                    height={200}
                    className="w-full h-48 object-cover flex-shrink-0"
                  />
                  <div className="p-4 flex-1 flex flex-col">
                    <h3 className="font-semibold text-gray-900 text-sm mb-2 line-clamp-1">{collaboration.title}</h3>
                    <p className="text-gray-600 text-xs mb-3 line-clamp-3 flex-1">{collaboration.description}</p>
                    <div className="flex items-center justify-between mt-auto">
                      <span className="text-gray-400 text-xs">{collaboration.timestamp}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-md mx-auto mb-6">
        <div className="flex items-center space-x-2 mb-4">
          <QuestionMarkCircleIcon className="w-5 h-5 text-gray-500" />
          <h2 className="text-xl font-semibold text-gray-900">Frequently Asked Questions</h2>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={faq.id} className="bg-white rounded-lg shadow-sm">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full p-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <h3 className="font-medium text-gray-900 pr-4">{faq.question}</h3>
                {openFAQ === index ? (
                  <ChevronUpIcon className="w-5 h-5 text-gray-400 flex-shrink-0" />
                ) : (
                  <ChevronDownIcon className="w-5 h-5 text-gray-400 flex-shrink-0" />
                )}
              </button>
              {openFAQ === index && (
                <div className="px-4 pb-4">
                  <p className="text-gray-600 text-sm">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Other Links */}
      <section className="max-w-md mx-auto mb-6">
        <div className="flex items-center space-x-2 mb-4">
          <GlobeAltIcon className="w-5 h-5 text-gray-500" />
          <h2 className="text-xl font-semibold text-gray-900">Other Links</h2>
        </div>
        <div className="space-y-3">
          {otherLinks.map((link) => (
            <div key={link.id} className="flex items-center justify-between p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div>
                <p className="font-medium text-gray-900">{link.title}</p>
                <p className="text-sm text-gray-500">{link.description || link.url}</p>
              </div>
              <div className="flex items-center space-x-1">
                <button
                  onClick={() => copyToClipboard(link.url, link.id)}
                  className={`p-2 rounded-md transition-colors ${
                    copiedLink === link.id
                      ? 'text-green-600 bg-green-100'
                      : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
                  }`}
                  title="Copy link"
                >
                  <ClipboardDocumentIcon className="w-5 h-5" />
                </button>
                <button
                  onClick={() => redirectToLink(link.url)}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
                  title="Open link"
                >
                  <ArrowTopRightOnSquareIcon className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Star Toggle */}
      <motion.section
        className="max-w-md mx-auto mb-16"
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.8 }}
      >
        <div className="flex items-center space-x-2 mb-4">
          <StarIcon className="w-5 h-5 text-gray-500" />
          <h2 className="text-xl font-semibold text-gray-900">Support & Star</h2>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <p className="text-gray-600 text-center mb-4">
            Do you find this influencer reliable and authentic? Show your support by giving them a star!
          </p>
          <div className="flex justify-center">
            <button
              onClick={toggleStar}
              className={`flex items-center space-x-3 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                isStarred
                  ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200 border-2 border-yellow-300'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border-2 border-gray-300'
              }`}
            >
              <StarIcon className={`w-6 h-6 ${isStarred ? 'fill-current text-yellow-500' : 'text-gray-500'}`} />
              <span className="text-lg">{isStarred ? 'Starred!' : 'Give a Star'}</span>
            </button>
          </div>
        </div>
      </motion.section>

      {/* Floating Action Button */}
      <FloatingActionButton
        whatsappNumber="6281280031995"
        shareUrl=""
      />

      {/* Toast Notifications */}
      <Toaster position="top-center" />
    </motion.main>
    </>
  );
}

export default async function ProfileDetailPage({ params }: ProfilePageProps) {
  const { slug } = await params;
  return <ProfileDetailPageClient slug={slug} />;
}
