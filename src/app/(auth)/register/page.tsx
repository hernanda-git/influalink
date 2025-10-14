'use client';

import { useState } from 'react';
import Link from 'next/link';
import toast from 'react-hot-toast';

// Registration form data types
interface RegistrationData {
  // Personal Information
  name: string;
  email: string;
  phone: string;

  // Profile Information
  bio: string;
  tags: string[];
  profileImage?: File;

  // Social Media Accounts
  socialAccounts: {
    platform: string;
    username: string;
    followerCount: number;
    url?: string;
  }[];
}

const steps = [
  { id: 1, title: 'Basic Information', description: 'Your details' },
  { id: 2, title: 'Payment', description: 'QRIS payment' },
  { id: 3, title: 'Confirmation', description: 'Upload proof' },
];

export default function Register() {
  const [currentStep, setCurrentStep] = useState(1);

  // Form state management
  const [formData, setFormData] = useState<RegistrationData>({
    name: '',
    email: '',
    phone: '',
    bio: '',
    tags: [],
    socialAccounts: [
      { platform: 'Instagram', username: '', followerCount: 0, url: '' },
      { platform: 'TikTok', username: '', followerCount: 0, url: '' }
    ]
  });

  // Common platforms for social media
  const commonPlatforms = ['Instagram', 'TikTok', 'YouTube', 'Twitter', 'Facebook'];

  // Handle input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle tag input
  const handleTagInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && e.currentTarget.value.trim()) {
      e.preventDefault();
      const newTag = e.currentTarget.value.trim();
      if (!formData.tags.includes(newTag)) {
        setFormData(prev => ({
          ...prev,
          tags: [...prev.tags, newTag]
        }));
        toast.success(`Added "${newTag}" to your categories`);
      } else {
        toast.error(`"${newTag}" is already added`);
      }
      e.currentTarget.value = '';
    }
  };

  // Remove tag
  const removeTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
    toast.success(`Removed "${tagToRemove}" from your categories`);
  };

  // Handle social media account changes
  const handleSocialAccountChange = (index: number, field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      socialAccounts: prev.socialAccounts.map((account, i) =>
        i === index ? { ...account, [field]: value } : account
      )
    }));
  };

  // Add new social media account
  const addSocialAccount = () => {
    setFormData(prev => ({
      ...prev,
      socialAccounts: [...prev.socialAccounts, { platform: 'Instagram', username: '', followerCount: 0, url: '' }]
    }));
    toast.success('Added new social media account');
  };

  // Remove social media account
  const removeSocialAccount = (index: number) => {
    setFormData(prev => ({
      ...prev,
      socialAccounts: prev.socialAccounts.filter((_, i) => i !== index)
    }));
    toast.success('Removed social media account');
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Registration data:', formData);
    toast.success('Registration completed successfully!');
    // Handle registration logic here
  };

  return (
    <div className="min-h-screen bg-gray-50 py-4 px-4 sm:py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Join Influalink</h1>
          <p className="mt-2 text-gray-600">Create your account in 3 simple steps</p>
        </div>

        {/* Mobile-First Wizard */}
        <div className="mb-8">
          {/* Desktop Horizontal Layout */}
          <div className="hidden md:flex items-center justify-center">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                {/* Step Circle */}
                <div className={`flex items-center justify-center w-12 h-12 rounded-full border-2 ${
                  currentStep >= step.id
                    ? 'bg-fuchsia-600 border-fuchsia-600 text-white'
                    : 'bg-white border-gray-300 text-gray-400'
                }`}>
                  <span className="text-sm font-medium">{step.id}</span>
                </div>

                {/* Step Title and Description */}
                <div className="ml-4 mr-6">
                  <h3 className={`text-sm font-medium ${
                    currentStep >= step.id ? 'text-fuchsia-600' : 'text-gray-500'
                  }`}>
                    {step.title}
                  </h3>
                  <p className="text-xs text-gray-400">{step.description}</p>
                </div>

                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className={`h-0.5 flex-1 min-w-8 max-w-16 ${
                    currentStep > step.id ? 'bg-fuchsia-600' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>

          {/* Mobile Vertical Layout */}
          <div className="md:hidden">
            <div className="flex items-center justify-center mb-6">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  {/* Step Circle */}
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                    currentStep >= step.id
                      ? 'bg-fuchsia-600 border-fuchsia-600 text-white'
                      : currentStep === step.id
                      ? 'bg-fuchsia-50 border-fuchsia-300 text-fuchsia-600'
                      : 'bg-white border-gray-300 text-gray-400'
                  }`}>
                    <span className="text-sm font-semibold">{step.id}</span>
                  </div>

                  {/* Connector Line */}
                  {index < steps.length - 1 && (
                    <div className={`h-0.5 flex-1 min-w-4 ${
                      currentStep > step.id ? 'bg-fuchsia-600' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
              ))}
            </div>

            {/* Mobile Step Info */}
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                {steps[currentStep - 1].title}
              </h3>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="bg-white shadow rounded-lg p-6 sm:p-8">
          {currentStep === 1 && (
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 text-center">Basic Information</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-800">Personal Information</h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 transition-all duration-200"
                        placeholder="Enter your full name"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 transition-all duration-200"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 transition-all duration-200"
                      placeholder="+62 8xx-xxxx-xxxx"
                    />
                  </div>
                </div>

                {/* Profile Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-800">Profile Information</h3>

                  <div>
                    <label htmlFor="bio" className="block text-sm font-medium text-gray-700 mb-2">
                      Bio *
                    </label>
                    <textarea
                      id="bio"
                      name="bio"
                      value={formData.bio}
                      onChange={handleInputChange}
                      required
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 transition-all duration-200 resize-none"
                      placeholder="Tell us about yourself, your content style, and what makes you unique..."
                    />
                    <p className="text-xs text-gray-500 mt-1">Maximum 200 characters</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Content Categories/Tags *
                    </label>
                    <input
                      type="text"
                      onKeyDown={handleTagInput}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 transition-all duration-200"
                      placeholder="Type a category and press Enter (e.g., Beauty, Tech, Gaming)"
                    />
                    {formData.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {formData.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-fuchsia-100 text-fuchsia-800 border border-fuchsia-200"
                          >
                            {tag}
                            <button
                              type="button"
                              onClick={() => removeTag(tag)}
                              className="ml-2 text-fuchsia-600 hover:text-fuchsia-800"
                            >
                              ×
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Social Media Accounts */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-800">Social Media Accounts *</h3>
                    <button
                      type="button"
                      onClick={addSocialAccount}
                      className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors duration-200 text-sm font-medium"
                    >
                      + Add Account
                    </button>
                  </div>

                  <div className="space-y-4">
                    {formData.socialAccounts.map((account, index) => (
                      <div key={index} className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="text-sm font-medium text-gray-700">Account {index + 1}</h4>
                          {formData.socialAccounts.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeSocialAccount(index)}
                              className="text-red-500 hover:text-red-700 text-sm"
                            >
                              Remove
                            </button>
                          )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Platform
                            </label>
                            <select
                              value={account.platform}
                              onChange={(e) => handleSocialAccountChange(index, 'platform', e.target.value)}
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 transition-all duration-200"
                            >
                              {commonPlatforms.map(platform => (
                                <option key={platform} value={platform}>{platform}</option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Username *
                            </label>
                            <input
                              type="text"
                              value={account.username}
                              onChange={(e) => handleSocialAccountChange(index, 'username', e.target.value)}
                              required
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 transition-all duration-200"
                              placeholder="@yourusername"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Follower Count *
                            </label>
                            <input
                              type="number"
                              value={account.followerCount}
                              onChange={(e) => handleSocialAccountChange(index, 'followerCount', parseInt(e.target.value) || 0)}
                              required
                              min="0"
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 transition-all duration-200"
                              placeholder="10000"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Profile URL (Optional)
                            </label>
                            <input
                              type="url"
                              value={account.url || ''}
                              onChange={(e) => handleSocialAccountChange(index, 'url', e.target.value)}
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 transition-all duration-200"
                              placeholder="https://instagram.com/yourusername"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </form>
            </div>
          )}

          {currentStep === 2 && (
            <div className="text-center">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Payment</h2>
              <p className="text-gray-600 mb-6 sm:mb-8 px-2">Scan the QR code to complete your payment.</p>
              <div className="text-sm text-gray-500">
                QRIS payment interface will be implemented here
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="text-center">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Confirmation</h2>
              <p className="text-gray-600 mb-6 sm:mb-8 px-2">Upload your payment confirmation to complete registration.</p>
              <div className="text-sm text-gray-500">
                File upload interface will be implemented here
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="mt-8 space-y-4">
            {/* Desktop Layout */}
            <div className="hidden md:flex justify-between">
              <button
                onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                disabled={currentStep === 1}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  currentStep === 1
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-gray-600 text-white hover:bg-gray-700 active:bg-gray-800'
                }`}
              >
                Previous
              </button>

              <Link
                href="/login"
                className="px-6 py-3 bg-gray-600 text-white rounded-lg font-medium hover:bg-gray-700 active:bg-gray-800 transition-all duration-200"
              >
                Back to Login
              </Link>

              <button
                onClick={() => {
                  if (currentStep === 1) {
                    // Validate form data before proceeding
                    const isValid = formData.name && formData.email && formData.phone &&
                                   formData.bio && formData.tags.length > 0 &&
                                   formData.socialAccounts.every(acc => acc.username && acc.followerCount > 0);
                    if (isValid) {
                      setCurrentStep(2);
                      toast.success('Basic information saved successfully!');
                    } else {
                      toast.error('Please fill in all required fields before proceeding.');
                    }
                  } else {
                    setCurrentStep(Math.min(3, currentStep + 1));
                  }
                }}
                disabled={currentStep === 3}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  currentStep === 3
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-fuchsia-600 text-white hover:bg-fuchsia-700 active:bg-fuchsia-800'
                }`}
              >
                Next
              </button>
            </div>

            {/* Mobile Layout */}
            <div className="md:hidden space-y-3">
              <div className="flex gap-3">
                <button
                  onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                  disabled={currentStep === 1}
                  className={`flex-1 py-4 rounded-lg font-semibold text-base transition-all duration-200 ${
                    currentStep === 1
                      ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      : 'bg-gray-600 text-white active:bg-gray-700'
                  }`}
                >
                  Previous
                </button>

                <button
                  onClick={() => {
                    if (currentStep === 1) {
                      // Validate form data before proceeding
                      const isValid = formData.name && formData.email && formData.phone &&
                                     formData.bio && formData.tags.length > 0 &&
                                     formData.socialAccounts.every(acc => acc.username && acc.followerCount > 0);
                      if (isValid) {
                        setCurrentStep(2);
                        toast.success('Basic information saved successfully!');
                      } else {
                        toast.error('Please fill in all required fields before proceeding.');
                      }
                    } else {
                      setCurrentStep(Math.min(3, currentStep + 1));
                    }
                  }}
                  disabled={currentStep === 3}
                  className={`flex-1 py-4 rounded-lg font-semibold text-base transition-all duration-200 ${
                    currentStep === 3
                      ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      : 'bg-fuchsia-600 text-white active:bg-fuchsia-700'
                  }`}
                >
                  Next
                </button>
              </div>

              <div className="text-center">
                <Link
                  href="/login"
                  className="inline-block w-full py-3 bg-gray-600 text-white rounded-lg font-medium hover:bg-gray-700 active:bg-gray-800 transition-all duration-200"
                >
                  Back to Login
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
