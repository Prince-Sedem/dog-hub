import { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentImages, setCurrentImages] = useState([]);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      disable: "mobile",
    });
  }, []);

  useEffect(() => {
    const handleKey = (e) => {
      if (!selectedImage) return;

      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "Escape") setSelectedImage(null);
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedImage, currentIndex, currentImages]);

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % currentImages.length;
    setCurrentIndex(nextIndex);
    setSelectedImage(currentImages[nextIndex]);
  };

  const handlePrev = () => {
    const prevIndex =
      (currentIndex - 1 + currentImages.length) % currentImages.length;
    setCurrentIndex(prevIndex);
    setSelectedImage(currentImages[prevIndex]);
  };

  // ================= Images =================
  const financingdevImages = [
    "/images/dog7.jpg",
    "/images/dog6.jpg",
    "/images/dog5.jpg",
    "/images/dog1.png",
  ];

  const unwomencommImages = [
    "/images/dog2.png",
    "/images/dog3.png",
    "/images/dog4.png",
    "/images/dog5.jpg",
  ];

  const unsocialdevImages = [
    "/images/dog7.jpg",
    "/images/dog6.jpg",
    "/images/dog5.jpg",
    "/images/dog1.png",
  ];

  // ================= IMAGE GRID =================
  const ImageGrid = ({ images }) => (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {images.map((img, index) => (
        <div
          key={index}
          data-aos="fade-up"
          className="overflow-hidden rounded-xl group"
        >
          <img
            src={img}
            alt=""
            className="w-full h-40 object-cover group-hover:scale-110 transition duration-300 cursor-pointer"
            onClick={() => {
              setSelectedImage(img);
              setCurrentIndex(index);
              setCurrentImages(images);
            }}
          />
        </div>
      ))}
    </div>
  );

  return (
    <section id="gallery">
      <div className="bg-gray-500 p-6 md:p-12 space-y-16">
        <h1
          data-aos="fade-up"
          className=" px-4 py-2 rounded-full text-3xl md:text-5xl
            tracking-wide font-bold text-center"
        >
          OUR {" "}   
          <span className="text-orange-600"> 
          GALLERY </span>
        </h1>

        {/* Puppy Yoga */}
        <div>
          <h2
            data-aos="fade-up"
            className="text-black text-2xl md:text-3xl font-bold mb-6"
          >
            Puppy Yoga
          </h2>
          <ImageGrid images={financingdevImages} />
        </div>

        {/* Puppy Walking */}
        <div>
          <h2
            data-aos="fade-up"
            className="text-black text-2xl md:text-3xl font-bold mb-6"
          >
            Puppy Walking Session
          </h2>
          <ImageGrid images={unsocialdevImages} />
        </div>

        {/* Puppy Boarding */}
        <div>
          <h2
            data-aos="fade-up"
            className="text-black text-2xl md:text-3xl font-bold mb-6"
          >
            Puppy Boarding
          </h2>
          <ImageGrid images={unwomencommImages} />
        </div>

        {/* ================= MODAL ================= */}
        {selectedImage && (
          <div
            className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setSelectedImage(null);
              }
            }}
          >
            {/* Close */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 text-white text-3xl z-50"
            >
              ×
            </button>

            {/* Prev */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="absolute left-6 text-white text-4xl px-3 py-1 bg-black/50 rounded-full hover:scale-110 transition"
            >
              ‹
            </button>

            {/* Image */}
            <img
              src={selectedImage}
              alt=""
              onClick={(e) => e.stopPropagation()}
              className="max-w-[90%] max-h-[85%] rounded-xl shadow-lg"
            />

            {/* Next */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="absolute right-6 text-white text-4xl px-3 py-1 bg-black/50 rounded-full hover:scale-110 transition"
            >
              ›
            </button>
          </div>
        )}
      </div>
    </section>
  );
}