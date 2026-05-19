import { FaArrowRight, FaCalendarAlt, FaUser } from "react-icons/fa";

const blogs = [
  {
    id: 1,
    title: "5 Essential Tips for First-Time Dog Owners",
    date: "May 10, 2026",
    author: "Dr. Michael Brown",
    link: "https://www.akc.org/expert-advice/training/first-time-dog-owner-tips/",
    image:
      "https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=1200&auto=format&fit=crop",
    description:
      "Learn the most important things every new dog owner should know for a happy and healthy pet.",
  },
  {
    id: 2,
    title: "How Dog Boarding Keeps Your Pet Comfortable",
    date: "May 08, 2026",
    author: "Sarah Johnson",
    link: "https://www.petmd.com/dog/care/what-look-dog-boarding-facility",
    image:
      "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=1200&auto=format&fit=crop",
    description:
      "Discover how professional dog boarding provides safety, care, and social interaction for dogs.",
  },
  {
    id: 3,
    title: "The Benefits of Dog Yoga and Wellness",
    date: "May 05, 2026",
    author: "Emma Wilson",
    link: "https://www.dogingtonpost.com/doga-yoga-with-your-dog/",
    image:
      "https://images.unsplash.com/photo-1507146426996-ef05306b995a?q=80&w=1200&auto=format&fit=crop",
    description:
      "Dog yoga helps improve relaxation, bonding, flexibility, and overall emotional wellness.",
  },
];

function BlogSection() {
  return (
    <section
      id="blog"
      className="py-16 bg-orange-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <div className="text-center mb-12">
          <p className="text-orange-600 text-base md:text-lg font-semibold uppercase tracking-[3px] mb-2">
            Latest Articles
          </p>

          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            Dog Care & Wellness Blog
          </h2>

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            Helpful tips, wellness advice, training guidance,
            and expert insights for dog owners.
          </p>
        </div>

        {/* BLOG GRID */}
        <div className="grid md:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition duration-500 group"
            >

              {/* IMAGE */}
              <div className="overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition duration-700"
                />
              </div>

              {/* CONTENT */}
              <div className="p-6">

                {/* TOP INFO */}
                <div className="flex items-center justify-between text-sm mb-4">

                  {/* DATE */}
                  <div className="flex items-center gap-2 text-orange-600">
                    <FaCalendarAlt />
                    <span>{blog.date}</span>
                  </div>

                  {/* AUTHOR */}
                  <div className="flex items-center gap-2 text-gray-600">
                    <FaUser />
                    <span>{blog.author}</span>
                  </div>
                </div>

                {/* TITLE */}
                <h3 className="text-xl font-bold text-gray-900 leading-snug mb-4">
                  {blog.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="text-sm md:text-base text-gray-600 leading-relaxed mb-6">
                  {blog.description}
                </p>

                {/* LINK BUTTON */}
                <a
                  href={blog.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-orange-600 font-semibold hover:gap-3 transition-all duration-300"
                >
                  Read More
                  <FaArrowRight />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default BlogSection;