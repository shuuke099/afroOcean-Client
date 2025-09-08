"use client";

import Image from "next/image";

const categories = [
  { name: "Women", img: "https://picsum.photos/seed/women/80/80" },
  { name: "Curve", img: "https://picsum.photos/seed/curve/80/80" },
  { name: "Kids", img: "https://picsum.photos/seed/kids/80/80" },
  { name: "Men", img: "https://picsum.photos/seed/men/80/80" },
  { name: "Dresses", img: "https://picsum.photos/seed/dresses/80/80" },
  { name: "Tops", img: "https://picsum.photos/seed/tops/80/80" },
  { name: "Beachwear", img: "https://picsum.photos/seed/beachwear/80/80" },
];

export default function CategoryGrid() {
  return (
    <div className="grid grid-cols-4 sm:grid-cols-7 gap-4 text-center">
      {categories.map((cat, i) => (
        <div key={i} className="space-y-2">
          <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto overflow-hidden rounded-full border border-gray-200">
            <Image
              src={cat.img}
              alt={cat.name}
              width={80}
              height={80}
              className="object-cover"
            />
          </div>
          <p className="text-xs sm:text-sm font-medium text-gray-700">
            {cat.name}
          </p>
        </div>
      ))}
    </div>
  );
}
