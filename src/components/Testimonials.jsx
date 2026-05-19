import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    name: "Ama Mensah",
    role: "Dog Owner",
    dog: "Max (Golden Retriever)",
    image:
      "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?q=80&w=1200&auto=format&fit=crop",
    review:
      "The boarding service was amazing. My dog Max was well taken care of and looked so happy when I returned.",
    rating: 5,
  },
  {
    id: 2,
    name: "Kofi Appiah",
    role: "Pet Parent",
    dog: "Bella (Pomeranian)",
    image:
      "https://images.unsplash.com/photo-1546527868-ccb7ee7dfa6a?q=80&w=1200&auto=format&fit=crop",
    review:
      "Very professional team. The consultation helped me understand my dog’s behavior better.",
    rating: 4,
  },
  {
    id: 3,
    name: "Sarah Johnson",
    role: "Dog Lover",
    dog: "Rocky (Husky)",
    image:
      "https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?q=80&w=1200&auto=format&fit=crop",
    review:
      "Dog yoga was such a unique experience! I bonded so well with my dog during the session.",
    rating: 5,
  },
];

function Testimonials() {
  return (
    <section className="py-16 bg-orange-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <div className="text-center mb-12">
          <p className="text-orange-600 text-base md:text-lg font-semibold uppercase tracking-[3px] mb-2">
            Testimonials
          </p>

          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            What Dog Owners Say
          </h2>

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-base md:text-lg">
            Real experiences from happy dog owners who trust our services.
          </p>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-3xl shadow-md hover:shadow-2xl transition p-6"
            >
              {/* USER */}
              <div className="flex items-center gap-4 mb-5">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-14 h-14 rounded-full object-cover"
                />

                <div>
                  <h3 className="font-bold text-gray-900">{t.name}</h3>
                  <p className="text-sm text-gray-500">{t.role}</p>
                  <p className="text-xs text-orange-600">
                    Dog: {t.dog}
                  </p>
                </div>
              </div>

              {/* REVIEW */}
              <p className="text-sm md:text-base text-gray-600 leading-relaxed mb-5">
                “{t.review}”
              </p>

              {/* STARS */}
              <div className="flex gap-1 text-orange-500">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;