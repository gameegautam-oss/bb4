'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumbs() {
  const pathname = usePathname();
  if (pathname === '/') return null;

  const paths = pathname.split('/').filter(p => p);
  
  return (
    <nav className="flex px-4 py-3 text-gray-500 text-sm max-w-7xl mx-auto" aria-label="Breadcrumb">
      <ol className="inline-flex items-center space-x-1 md:space-x-3">
        <li className="inline-flex items-center">
          <Link href="/" className="inline-flex items-center hover:text-gold transition-colors">
            <Home size={14} className="mr-2" />
            Home
          </Link>
        </li>
        {paths.map((path, index) => {
          const href = `/${paths.slice(0, index + 1).join('/')}`;
          const isLast = index === paths.length - 1;
          const label = path.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

          return (
            <li key={path}>
              <div className="flex items-center">
                <ChevronRight size={14} className="mx-1 text-gray-400" />
                {isLast ? (
                  <span className="ml-1 md:ml-2 font-medium text-navy">{label}</span>
                ) : (
                  <Link href={href} className="ml-1 md:ml-2 hover:text-gold transition-colors">
                    {label}
                  </Link>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
