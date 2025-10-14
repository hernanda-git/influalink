"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  Bars3Icon,
  XMarkIcon,
  PhoneIcon,
  ShareIcon,
  ClipboardDocumentIcon
} from '@heroicons/react/24/outline';
import { FaWhatsapp } from 'react-icons/fa';

interface FloatingActionButtonProps {
  whatsappNumber?: string;
  shareUrl?: string;
}

export default function FloatingActionButton({
  whatsappNumber = "6281280031995",
  shareUrl: initialShareUrl = ''
}: FloatingActionButtonProps) {
  const [shareUrl, setShareUrl] = useState(initialShareUrl);

  useEffect(() => {
    // Set the actual URL after component mounts to avoid hydration mismatch
    setShareUrl(window.location.href);
  }, []);
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleWhatsApp = () => {
    const message = "Hi! I'm interested in collaborating with you.";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    setIsOpen(false);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Jane Doe - Fashion & Lifestyle Influencer',
          text: 'Check out this amazing influencer profile!',
          url: shareUrl,
        });
      } catch (err) {
        // Fallback to clipboard
        handleCopyLink();
      }
    } else {
      handleCopyLink();
    }
    setIsOpen(false);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      toast.success('Link copied to clipboard!');
    } catch (err) {
      console.error('Failed to copy link:', err);
      toast.error('Failed to copy link');
    }
    setIsOpen(false);
  };

  const menuItems = [
    {
      icon: FaWhatsapp,
      onClick: handleWhatsApp,
      color: 'bg-green-500 hover:bg-green-600',
    },
    {
      icon: ShareIcon,
      onClick: handleShare,
      color: 'bg-black hover:bg-gray-800',
    },
    {
      icon: ClipboardDocumentIcon,
      onClick: handleCopyLink,
      color: 'bg-black hover:bg-gray-800',
    },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Menu Items */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />

            {/* Menu Items */}
            {menuItems.map((item, index) => {
              // Position buttons in a semi-circle above and to the left of the main FAB
              const positions = [
                { x: 0, y: -80 }, // Above (top)
                { x: -60, y: -60 }, // Top-left diagonal
                { x: -80, y: 0 }, // Left
              ];

              const position = positions[index];

              return (
                <motion.div
                  key={index}
                  initial={{
                    opacity: 0,
                    scale: 0,
                    x: 0,
                    y: 0,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    x: position.x,
                    y: position.y,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0,
                    x: 0,
                    y: 0,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 20,
                    delay: index * 0.1,
                  }}
                  className="absolute bottom-0 right-0"
                >
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={item.onClick}
                    className={`w-12 h-12 rounded-full ${item.color} text-white shadow-lg flex items-center justify-center`}
                  >
                    <item.icon className="w-5 h-5" />
                  </motion.button>
                </motion.div>
              );
            })}
          </>
        )}
      </AnimatePresence>

      {/* Main FAB */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={toggleMenu}
        className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-md border border-white/30 shadow-2xl flex items-center justify-center relative overflow-hidden group"
        style={{
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
        }}
      >
        {/* Glassmorphism effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-white/10 rounded-full" />

        {/* Animated hamburger/X icon */}
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="relative z-10"
        >
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div
                key="hamburger"
                initial={{ opacity: 0, rotate: -180 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 180 }}
                transition={{ duration: 0.2 }}
              >
                <Bars3Icon className="w-5 h-5 text-gray-700" />
              </motion.div>
            ) : (
              <motion.div
                key="close"
                initial={{ opacity: 0, rotate: -180 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 180 }}
                transition={{ duration: 0.2 }}
              >
                <XMarkIcon className="w-5 h-5 text-gray-700" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Ripple effect on hover */}
        <motion.div
          className="absolute inset-0 rounded-full bg-white/20"
          initial={{ scale: 0, opacity: 0 }}
          whileHover={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
      </motion.button>
    </div>
  );
}
