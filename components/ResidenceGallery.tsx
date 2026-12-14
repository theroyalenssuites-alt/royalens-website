"use client";

import { useState } from "react";
import { X, ZoomIn } from "lucide-react";

interface FeatureItem {
  title: string;
  description: string;
  image: string;
}

export function ResidenceGallery({ items }: { items: FeatureItem[] }) {
  const [selected, setSelected] = useState<FeatureItem | null>(null);

  return (
    <>
      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
        {items.map((feat) => (
          <div
            key={feat.title}
            className="overflow-hidden rounded-sm border border-[#1C1A17]/10 bg-white shadow-sm transition-transform hover:-translate-y-1"
          >
            <button
              type="button"
              onClick={() => setSelected(feat)}
              className="group relative aspect-[4/3] w-full overflow-hidden bg-[#1C1A17] block text-left"
              aria-label={`View full ${feat.title} photo`}
            >
              <img
                src={feat.image}
                alt={feat.title}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute bottom-3 right-3 rounded-full bg-black/60 p-2 text-white opacity-0 transition-opacity group-hover:opacity-100">
                <ZoomIn className="h-4 w-4" />
              </span>
            </button>
            <div className="p-6 text-center">
              <h3 className="font-serif text-2xl font-semibold text-[#1C1A17]">
                {feat.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3D3833]">
                {feat.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-sm bg-[#1C1A17] p-3 text-[#FAF7F2]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close image"
              className="absolute right-4 top-4 rounded-full bg-black/60 p-2 text-white hover:bg-black"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={selected.image}
              alt={selected.title}
              className="w-full max-h-[80vh] object-contain rounded-sm"
            />
            <p className="mt-3 px-2 pb-1 font-serif text-lg font-semibold text-center">
              {selected.title}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
