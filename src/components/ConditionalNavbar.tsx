'use client';

import { usePathname } from 'next/navigation';
import Navbar from '../presentation/components/layout/Navbar';

export default function ConditionalNavbar() {
  const pathname = usePathname();

  // Debug: log current pathname
  console.log('Current pathname:', pathname);

  // Don't show navbar on auth pages
  if (pathname === '/register' || pathname === '/login' || pathname === '/forgot-password') {
    console.log('Hiding navbar for auth page:', pathname);
    return null;
  }

  console.log('Showing navbar for page:', pathname);
  return <Navbar />;
}
