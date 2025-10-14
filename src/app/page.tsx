"use client";

import Image from "next/image";
import { useState } from 'react';
import { SiTiktok, SiInstagram, SiYoutube, SiX } from 'react-icons/si';
import { BsThreads } from 'react-icons/bs';
import toast, { Toaster } from 'react-hot-toast';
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
import FloatingActionButton from '../presentation/components/ui/FloatingActionButton';
import { OTHER_LINKS_DATA } from '../shared/constants/links';
import { Link } from '../domain/entities/Link';
import { openSocialMediaProfile } from '../shared/utils/deepLinkUtils';



export default function Home() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const [copiedLink, setCopiedLink] = useState<string | null>(null);
  const [isStarred, setIsStarred] = useState<boolean>(false);

  const copyToClipboard = async (link: string, identifier: string) => {
    try {
      await navigator.clipboard.writeText(link);
      setCopiedLink(identifier);
      toast.success('Link copied to clipboard!');
      setTimeout(() => setCopiedLink(null), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
      toast.error('Failed to copy link');
    }
  };

  const redirectToLink = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const toggleStar = () => {
    setIsStarred(!isStarred);
    if (isStarred) {
      toast('Star removed.');
    } else {
      toast.success('You starred this influencer!');
    }
  };

  // Structured data for SEO
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "mainEntity": {
      "@type": "Person",
      "name": "Jane Doe",
      "description": "Fashion and lifestyle influencer sharing daily inspirations and tips.",
      "image": "/images/dummy_profile_pic.jpg",
      "sameAs": [
        "https://tiktok.com/@janedoe",
        "https://instagram.com/@janedoe",
        "https://youtube.com/janedoe",
        "https://threads.net/@janedoe",
        "https://twitter.com/janedoe"
      ],
      "knowsAbout": ["Fashion", "Beauty", "Lifestyle", "Travel"],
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
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />
      <main className="min-h-screen bg-gray-50 py-8 px-4">
      {/* Profile Header */}
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6 mb-6 relative">
        {/* Star Count */}
        <div className="absolute top-4 right-4 flex items-center -space-x-1 text-yellow-400" style={{ textShadow: '1px 1px 2px rgba(255,255,255,0.8), -1px -1px 2px rgba(0,0,0,0.3)' }}>
          {Array.from({ length: 3 }, (_, i) => (
            <StarIcon key={i} className="w-4 h-4 fill-current" />
          ))}
        </div>
        <div className="flex flex-col items-center mt-8">
          <div className="relative">
            {/* Availability Status Ring */}
            <div className="absolute inset-0 rounded-full border-4 border-green-400 animate-pulse"></div>
            {/* Profile Picture */}
            <Image
              src="/images/dummy_profile_pic.jpg"
              alt="Jane Doe Profile"
              width={200}
              height={200}
              className="relative rounded-full object-cover aspect-square overflow-hidden z-10"
              priority
            />
            {/* Availability Badge */}
            <div className="absolute -bottom-2 -right-2 bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded-full border-2 border-white z-20">
              Available
            </div>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mt-4">Jane Doe</h1>
          <div className="flex flex-wrap justify-center gap-2 mt-3 mb-2">
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">Fashion</span>
            <span className="bg-pink-100 text-pink-800 px-3 py-1 rounded-full text-sm font-medium">Beauty</span>
            <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">Lifestyle</span>
            <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">Travel</span>
          </div>
          <p className="text-gray-600 mt-2 text-center max-w-xs">Fashion and lifestyle influencer sharing daily inspirations and tips.</p>
        </div>
      </div>

      {/* Social Media */}
      <section className="max-w-md mx-auto mb-6">
        <div className="flex items-center space-x-2 mb-4">
          <LinkIcon className="w-5 h-5 text-gray-500" />
          <h2 className="text-xl font-semibold text-gray-900">Social Media</h2>
        </div>
        <div className="space-y-3">
          <button
            onClick={() => openSocialMediaProfile('tiktok', '@janedoe')}
            className="w-full flex items-center space-x-3 p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow text-left"
          >
            <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
              <SiTiktok className="text-white text-lg" />
            </div>
            <div>
              <p className="font-medium text-gray-900">TikTok</p>
              <p className="text-sm text-gray-500">@janedoe</p>
              <p className="text-xs text-gray-400">2.5M followers</p>
            </div>
          </button>
          <button
            onClick={() => openSocialMediaProfile('instagram', '@janedoe')}
            className="w-full flex items-center space-x-3 p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow text-left"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
              <SiInstagram className="text-white text-lg" />
            </div>
            <div>
              <p className="font-medium text-gray-900">Instagram</p>
              <p className="text-sm text-gray-500">@janedoe</p>
              <p className="text-xs text-gray-400">850K followers</p>
            </div>
          </button>
          <button
            onClick={() => openSocialMediaProfile('youtube', 'Jane Doe')}
            className="w-full flex items-center space-x-3 p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow text-left"
          >
            <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
              <SiYoutube className="text-white text-lg" />
            </div>
            <div>
              <p className="font-medium text-gray-900">YouTube</p>
              <p className="text-sm text-gray-500">Jane Doe</p>
              <p className="text-xs text-gray-400">1.2M subscribers</p>
            </div>
          </button>
          <button
            onClick={() => openSocialMediaProfile('threads', '@janedoe')}
            className="w-full flex items-center space-x-3 p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow text-left"
          >
            <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
              <BsThreads className="text-white text-lg" />
            </div>
            <div>
              <p className="font-medium text-gray-900">Threads</p>
              <p className="text-sm text-gray-500">@janedoe</p>
              <p className="text-xs text-gray-400">95K followers</p>
            </div>
          </button>
          <button
            onClick={() => openSocialMediaProfile('x', '@janedoe')}
            className="w-full flex items-center space-x-3 p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow text-left"
          >
            <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
              <SiX className="text-white text-lg" />
            </div>
            <div>
              <p className="font-medium text-gray-900">X (Twitter)</p>
              <p className="text-sm text-gray-500">@janedoe</p>
              <p className="text-xs text-gray-400">320K followers</p>
            </div>
          </button>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="max-w-md mx-auto mb-6">
        <div className="flex items-center space-x-2 mb-4">
          <PhotoIcon className="w-5 h-5 text-gray-500" />
          <h2 className="text-xl font-semibold text-gray-900">Featured Posts</h2>
        </div>
        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex space-x-4 pb-4 snap-x snap-mandatory">
            <div className="flex-shrink-0 snap-center">
              <Image
                src="https://picsum.photos/280/200?random=1"
                alt="Featured Post 1"
                width={280}
                height={200}
                className="rounded-lg object-cover"
              />
            </div>
            <div className="flex-shrink-0 snap-center">
              <Image
                src="https://picsum.photos/280/200?random=2"
                alt="Featured Post 2"
                width={280}
                height={200}
                className="rounded-lg object-cover"
              />
            </div>
            <div className="flex-shrink-0 snap-center">
              <Image
                src="https://picsum.photos/280/200?random=3"
                alt="Featured Post 3"
                width={280}
                height={200}
                className="rounded-lg object-cover"
              />
            </div>
            <div className="flex-shrink-0 snap-center">
              <Image
                src="https://picsum.photos/280/200?random=6"
                alt="Featured Post 4"
                width={280}
                height={200}
                className="rounded-lg object-cover"
              />
            </div>
            <div className="flex-shrink-0 snap-center">
              <Image
                src="https://picsum.photos/280/200?random=7"
                alt="Featured Post 5"
                width={280}
                height={200}
                className="rounded-lg object-cover"
              />
            </div>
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
            {[
              {
                id: 1,
                image: "https://picsum.photos/280/200?random=4",
                title: "Nike Women's Collection Campaign",
                description: "Featured in Nike's latest women's activewear launch, showcasing their sustainable Dri-FIT collection with 850K+ reach and 45K+ engagements across Instagram and TikTok",
                timestamp: "15-10-2024"
              },
              {
                id: 2,
                image: "https://picsum.photos/280/200?random=5",
                title: "Fenty Beauty x Jane Doe Collaboration",
                description: "Exclusive partnership for Fenty Beauty's Pro Filt'r Soft Matte Longwear Foundation launch, including authentic reviews, tutorials, and a limited-time discount code for followers",
                timestamp: "20-09-2024"
              },
              {
                id: 3,
                image: "https://picsum.photos/280/200?random=8",
                title: "Airbnb Luxe Experiences",
                description: "Curated luxury travel content featuring Airbnb's premium experiences in Europe, including private chef dinners and yacht charters with 2.1M total impressions",
                timestamp: "25-08-2024"
              },
              {
                id: 4,
                image: "https://picsum.photos/280/200?random=9",
                title: "Starbucks Red Cup Campaign",
                description: "Holiday season partnership with Starbucks featuring their iconic red cup collection, custom holiday recipes, and behind-the-scenes content from their roasting facilities",
                timestamp: "10-07-2024"
              },
              {
                id: 5,
                image: "https://picsum.photos/280/200?random=10",
                title: "Lululemon Align Collection",
                description: "Six-month ambassador program with Lululemon showcasing their Align leggings and sports bras, including workout tutorials, size inclusivity content, and community challenges",
                timestamp: "05-06-2024"
              }
            ].map((collaboration) => (
              <div key={collaboration.id} className="flex-shrink-0 snap-center w-72">
                <div className="bg-white rounded-lg shadow-sm overflow-hidden h-80 flex flex-col">
                  <Image
                    src={collaboration.image}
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
          {[
            {
              question: "What types of collaborations are you interested in?",
              answer: "I'm open to fashion brands, beauty products, lifestyle brands, and travel experiences that align with my authentic style and values."
            },
            {
              question: "What's your typical collaboration process?",
              answer: "Initial outreach → Brand brief review → Content planning → Content creation → Posting schedule → Performance reporting."
            },
            {
              question: "Do you work with international brands?",
              answer: "Yes! I work with brands worldwide and have experience with shipping, customs, and international collaboration logistics."
            },
            {
              question: "What's your response time for inquiries?",
              answer: "I typically respond to collaboration inquiries within 24-48 hours during business days."
            },
            {
              question: "Do you offer exclusive content or limited-time promotions?",
              answer: "Absolutely! I can create exclusive content, behind-the-scenes footage, and special discount codes for your brand's audience."
            }
          ].map((faq, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm">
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
          {OTHER_LINKS_DATA.links.map((link: Link) => (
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
      <section className="max-w-md mx-auto mb-16">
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
      </section>

      {/* Floating Action Button */}
      <FloatingActionButton
        whatsappNumber="6281280031995"
        shareUrl=""
      />

      {/* Toast Notifications */}
      <Toaster position="top-center" />
    </main>
    </>
  );
}
