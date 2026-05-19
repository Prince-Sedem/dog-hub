import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="py-20 bg-orange-50 from-blue-50 to-white"
    >
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold text-gray-900">Get In Touch</h2>
          <p className="text-gray-500 mt-3">
            We’d love to hear from you. Send us a message and we’ll respond
            shortly.
          </p>
        </div>

        {/* Contact Info */}
        <div className="bg-white/70 backdrop-blur-lg border border-gray-100 rounded-2xl p-6 mb-10 shadow-sm">
          <div className="grid gap-4 text-sm md:text-base">
            {/* Phone (Green) */}
            <p className="flex items-center gap-2 text-gray-700">
              <FaPhoneAlt className="text-green-700" />
              Phone:{" "}
              <a
                href="tel:+233247552111"
                className="text-gray-800 font-medium hover:underline"
              >
                +233 247 552 111
              </a>
            </p>

            {/* Email (Blue) */}
            <p className="flex items-center gap-2 text-gray-700">
              <FaEnvelope className="text-blue-900" />
              Email:{" "}
              <a
                href="mailto:info@puppy.org"
                className="text-gray-800 font-medium hover:underline"
              >
                info@puppy.org
              </a>
            </p>

            {/* Address (Blue) */}
            <p className="flex items-center gap-2 text-gray-700">
              <FaMapMarkerAlt className="text-blue-900" />
              140 Westhills 26E,
              Weija, NY 10475{" "}
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Contact;
