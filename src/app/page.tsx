"use client";

import Image from "next/image";
import { useState } from 'react';
import {
  LinkIcon,
  PhotoIcon,
  QuestionMarkCircleIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  StarIcon,
} from '@heroicons/react/24/outline';

export default function Home() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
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
          <a href="#" className="flex items-center space-x-3 p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xs">T</span>
            </div>
            <div>
              <p className="font-medium text-gray-900">TikTok</p>
              <p className="text-sm text-gray-500">@janedoe</p>
              <p className="text-xs text-gray-400">2.5M followers</p>
            </div>
          </a>
          <a href="#" className="flex items-center space-x-3 p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xs">I</span>
            </div>
            <div>
              <p className="font-medium text-gray-900">Instagram</p>
              <p className="text-sm text-gray-500">@janedoe</p>
              <p className="text-xs text-gray-400">850K followers</p>
            </div>
          </a>
          <a href="#" className="flex items-center space-x-3 p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xs">Y</span>
            </div>
            <div>
              <p className="font-medium text-gray-900">YouTube</p>
              <p className="text-sm text-gray-500">Jane Doe</p>
              <p className="text-xs text-gray-400">1.2M subscribers</p>
            </div>
          </a>
          <a href="#" className="flex items-center space-x-3 p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xs">Th</span>
            </div>
            <div>
              <p className="font-medium text-gray-900">Threads</p>
              <p className="text-sm text-gray-500">@janedoe</p>
              <p className="text-xs text-gray-400">95K followers</p>
            </div>
          </a>
          <a href="#" className="flex items-center space-x-3 p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xs">X</span>
            </div>
            <div>
              <p className="font-medium text-gray-900">X (Twitter)</p>
              <p className="text-sm text-gray-500">@janedoe</p>
              <p className="text-xs text-gray-400">320K followers</p>
            </div>
          </a>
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
            <div className="flex-shrink-0 snap-center">
              <Image
                src="https://picsum.photos/280/200?random=4"
                alt="Collaboration 1"
                width={280}
                height={200}
                className="rounded-lg object-cover"
              />
            </div>
            <div className="flex-shrink-0 snap-center">
              <Image
                src="https://picsum.photos/280/200?random=5"
                alt="Collaboration 2"
                width={280}
                height={200}
                className="rounded-lg object-cover"
              />
            </div>
            <div className="flex-shrink-0 snap-center">
              <Image
                src="https://picsum.photos/280/200?random=8"
                alt="Collaboration 3"
                width={280}
                height={200}
                className="rounded-lg object-cover"
              />
            </div>
            <div className="flex-shrink-0 snap-center">
              <Image
                src="https://picsum.photos/280/200?random=9"
                alt="Collaboration 4"
                width={280}
                height={200}
                className="rounded-lg object-cover"
              />
            </div>
            <div className="flex-shrink-0 snap-center">
              <Image
                src="https://picsum.photos/280/200?random=10"
                alt="Collaboration 5"
                width={280}
                height={200}
                className="rounded-lg object-cover"
              />
            </div>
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
    </main>
  );
}
