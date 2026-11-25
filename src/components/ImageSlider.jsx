import React, { useState, useEffect } from "react";

export default function ImageSlider({ images }) {
  const imageList = Array.isArray(images) && images.length > 0
    ? images
    : typeof images === "string" && images.trim() !== ""
    ? [images]
    : ["/home.jpg"];

  const [selectedImage, setSelectedImage] = useState(imageList[0]);

  useEffect(() => {
    if (imageList.length > 0) {
      setSelectedImage(imageList[0]);
    }
  }, [images]);

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Main Preview Box */}
      <div className="relative w-full h-[360px] sm:h-[440px] bg-slate-950 rounded-3xl border border-slate-800 p-6 flex items-center justify-center overflow-hidden group shadow-2xl">
        <img
          src={selectedImage}
          alt="Product Showcase"
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            e.target.src = "/home.jpg";
          }}
        />
      </div>

      {/* Thumbnails row */}
      {imageList.length > 1 && (
        <div className="flex items-center gap-3 overflow-x-auto pb-2">
          {imageList.map((img, idx) => {
            const isSelected = img === selectedImage;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedImage(img)}
                className={`w-20 h-20 rounded-2xl bg-slate-950 p-2 border transition-all duration-200 shrink-0 overflow-hidden ${
                  isSelected
                    ? "border-orange-500 ring-2 ring-orange-500/30 scale-105"
                    : "border-slate-800 hover:border-slate-600 opacity-70 hover:opacity-100"
                }`}
              >
                <img
                  src={img}
                  alt={`thumbnail-${idx}`}
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.target.src = "/home.jpg";
                  }}
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
