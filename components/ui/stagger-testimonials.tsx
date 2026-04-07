"use client"

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const SQRT_5000 = Math.sqrt(5000);

const testimonials = [
  { tempId: 0, imgSrc: "/images/testimonials/neide.png" },
  { tempId: 1, imgSrc: "/images/testimonials/alice.png" },
  { tempId: 2, imgSrc: "/images/testimonials/gabrielle.png" },
  { tempId: 3, imgSrc: "/images/testimonials/elisangela.png" },
  { tempId: 4, imgSrc: "/images/testimonials/edna.png" }
];

interface TestimonialCardProps {
  position: number;
  testimonial: typeof testimonials[0];
  handleMove: (steps: number) => void;
  cardSize: number;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ 
  position, 
  testimonial, 
  handleMove, 
  cardSize 
}) => {
  const isCenter = position === 0;

  return (
    <div
      onClick={() => handleMove(position)}
      className={cn(
        "absolute left-1/2 top-1/2 cursor-pointer transition-all duration-500 ease-in-out bg-white rounded-[24px] overflow-hidden border border-gray-100 shadow-2xl flex items-center justify-center p-1",
        isCenter ? "z-10 scale-100 ring-2 ring-[#C9A84C]/10" : "z-0 opacity-60 grayscale-0"
      )}
      style={{
        width: cardSize,
        height: cardSize * 1.75, // Standardized aspect ratio to fit vertical screenshots without cropping
        transform: `
          translate(-50%, -50%) 
          translateX(${(cardSize / 1.5) * position}px)
          translateY(${isCenter ? -30 : position % 2 ? 15 : -15}px)
          rotate(${isCenter ? 0 : position % 2 ? 2.5 : -2.5}deg)
          scale(${isCenter ? 1 : 0.85})
        `,
        boxShadow: isCenter ? "0 35px 60px -15px rgba(0, 0, 0, 0.3)" : "none"
      }}
    >
      <div className="w-full h-full relative flex items-center justify-center bg-gray-50 rounded-[20px] overflow-hidden">
        <img
          src={testimonial.imgSrc}
          alt="Avaliação Mary Costa"
          className="w-full h-full object-contain"
          loading="lazy"
        />
      </div>
    </div>
  );
};

export const StaggerTestimonials: React.FC = () => {
  const [cardSize, setCardSize] = useState(320);
  const [testimonialsList, setTestimonialsList] = useState(testimonials);

  const handleMove = (steps: number) => {
    const newList = [...testimonialsList];
    if (steps > 0) {
      for (let i = steps; i > 0; i--) {
        const item = newList.shift();
        if (!item) return;
        newList.push({ ...item, tempId: Math.random() });
      }
    } else {
      for (let i = steps; i < 0; i++) {
        const item = newList.pop();
        if (!item) return;
        newList.unshift({ ...item, tempId: Math.random() });
      }
    }
    setTestimonialsList(newList);
  };

  useEffect(() => {
    const updateSize = () => {
      const { matches } = window.matchMedia("(min-width: 768px)");
      setCardSize(matches ? 400 : 300); // Restored original large sizes
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{ height: 800 }} // Sufficient height for vertical cards
    >
      {testimonialsList.map((testimonial, index) => {
        const position = testimonialsList.length % 2
          ? index - (testimonialsList.length + 1) / 2
          : index - testimonialsList.length / 2;
        return (
          <TestimonialCard
            key={testimonial.tempId}
            testimonial={testimonial}
            handleMove={handleMove}
            position={position}
            cardSize={cardSize}
          />
        );
      })}
      <div className="absolute bottom-10 left-1/2 flex -translate-x-1/2 gap-8 z-20">
        <button
          onClick={() => handleMove(-1)}
          className={cn(
            "flex h-14 w-14 items-center justify-center transition-all duration-300",
            "bg-white rounded-full border border-gray-100 text-[#C9A84C] hover:bg-[#C9A84C] hover:text-white hover:border-[#C9A84C] shadow-xl",
          )}
          aria-label="Anterior"
        >
          <ChevronLeft size={28} />
        </button>
        <button
          onClick={() => handleMove(1)}
          className={cn(
            "flex h-14 w-14 items-center justify-center transition-all duration-300",
            "bg-white rounded-full border border-gray-100 text-[#C9A84C] hover:bg-[#C9A84C] hover:text-white hover:border-[#C9A84C] shadow-xl",
          )}
          aria-label="Próximo"
        >
          <ChevronRight size={28} />
        </button>
      </div>
    </div>
  );
};
