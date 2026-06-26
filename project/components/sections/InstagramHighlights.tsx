'use client';

import * as React from 'react';
import { cn } from '@/utils/cn';

interface HighlightItem {
  label: string;
  emoji: string;
  targetId: string; // To scroll to a category or section
}

const HIGHLIGHTS: HighlightItem[] = [
  { label: "Lil' Cuties 🧸", emoji: '🧸', targetId: 'lil-cuties' },
  { label: 'Blooms 🌷', emoji: '🌷', targetId: 'blooms' },
  { label: 'Keychains 🎀', emoji: '🎀', targetId: 'keychains-accessories' },
  { label: 'Custom Dolls 🧑‍🎨', emoji: '🧑‍🎨', targetId: 'custom-dolls' },
  { label: 'Reviews 🫶', emoji: '🫶', targetId: 'testimonials' },
];

export function InstagramHighlights() {
  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="border-b border-border bg-background py-8">
      <div className="mx-auto max-w-xl px-4 sm:px-6">
        <div className="flex items-center justify-start gap-6 overflow-x-auto pb-2 scrollbar-none md:justify-center">
          {HIGHLIGHTS.map((item, index) => (
            <button
              key={index}
              onClick={() => handleScroll(item.targetId)}
              className="group flex shrink-0 flex-col items-center gap-2 outline-none focus:ring-0"
            >
              {/* Outer circle with gradient border on hover */}
              <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-muted bg-gradient-to-tr from-amber-200 via-rose-300 to-red-400 p-[3px] transition-transform duration-300 group-hover:scale-105 active:scale-95">
                {/* Inner white circle */}
                <div className="flex h-full w-full items-center justify-center rounded-full bg-background">
                  {/* Emoji wrapper */}
                  <span className="text-3xl filter drop-shadow-sm transition-transform duration-300 group-hover:scale-110">
                    {item.emoji}
                  </span>
                </div>
              </div>
              <span className="text-xs font-medium text-muted-foreground transition-colors group-hover:text-primary">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
