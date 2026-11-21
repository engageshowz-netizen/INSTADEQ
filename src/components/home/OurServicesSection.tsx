'use client';

import React from 'react';
import { FIVE_CORE_SERVICES, CoreServiceOption } from '@/lib/data/servicesData';

interface OurServicesSectionProps {
  selectedCategoryId: string | null;
  onSelectCategory: (category: CoreServiceOption) => void;
  onSelectFilter: (id: string | null) => void;
}

// Curated high-resolution visual setups for each service
const SERVICE_GALLERY: Record<string, string[]> = {
  decoration: [
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=85',
  ],
  tents: [
    'https://images.unsplash.com/photo-1545232979-fbf6711a3788?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1510076857177-7470076d4098?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1478147427282-58a87a120781?auto=format&fit=crop&w=1200&q=85',
  ],
  catering: [
    'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=85',
  ],
  dj: [
    'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85',
  ],
  photography: [
    'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=85',
  ],
};

export default function OurServicesSection({
  selectedCategoryId,
  onSelectCategory,
  onSelectFilter,
}: OurServicesSectionProps) {
  // If a category is selected, show its gallery images. Otherwise, show the flagship images.
  const imagesToShow: { url: string; serviceId: string }[] = [];

  if (selectedCategoryId && SERVICE_GALLERY[selectedCategoryId]) {
    SERVICE_GALLERY[selectedCategoryId].forEach((url) => {
      imagesToShow.push({ url, serviceId: selectedCategoryId });
    });
  } else {
    // Show one flagship image from each of the 5 services
    FIVE_CORE_SERVICES.forEach((service) => {
      imagesToShow.push({ url: service.image, serviceId: service.id });
    });
  }

  const handleImageClick = (serviceId: string) => {
    const matched = FIVE_CORE_SERVICES.find((s) => s.id === serviceId);
    if (matched) {
      onSelectCategory(matched);
    }
  };

  return (
    <section id="our-services-section" className="w-full mt-10 sm:mt-12 scroll-mt-24">
      {/* Centered Heading: "OUR SERVICES" */}
      <div className="text-center mb-5 sm:mb-6">
        <h2 className="text-2xl sm:text-3xl font-black text-[#1C1C1C] tracking-tight uppercase">
          OUR SERVICES
        </h2>
      </div>

      {/* ONLY IMAGES — NO OTHER DETAILS (As explicitly requested) */}
      <div className="space-y-4">
        {imagesToShow.map((item, index) => (
          <div
            key={index}
            onClick={() => handleImageClick(item.serviceId)}
            className="w-full h-56 sm:h-72 md:h-80 rounded-3xl overflow-hidden bg-stone-100 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group"
          >
            <img
              src={item.url}
              alt="Service Setup"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
