import { FaPhoneAlt, FaClinicMedical, FaMapMarkerAlt } from "react-icons/fa";
import { MdEmergency } from "react-icons/md";

function EmergencySupport() {
  return (
    <section
      id="emergency-support"
      className="py-16 bg-orange-50 to-white"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* HEADER */}
        <div className="text-center mb-12">
          <p className="text-orange-600 text-base md:text-lg font-semibold uppercase tracking-[3px] mb-2">
            Emergency Assistance
          </p>

          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            24/7 Dog Emergency Support
          </h2>

          <p className="mt-4 max-w-xl mx-auto text-sm md:text-base text-gray-600 leading-relaxed">
            Fast and reliable support for urgent dog care, medical concerns,
            and emergency assistance.
          </p>
        </div>

        {/* CARDS */}
        <div className="grid md:grid-cols-3 gap-6">

          {/* CARD 1 */}
          <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition duration-300 border border-red-100">
            
            <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center mb-4">
              <MdEmergency className="text-2xl text-red-600" />
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Emergency Hotline
            </h3>

            <p className="text-sm text-gray-600 leading-relaxed mb-5">
              Reach our support team anytime for urgent dog care assistance.
            </p>

            <a
              href="tel:+233000000000"
              className="inline-flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white text-sm px-5 py-2.5 rounded-full font-semibold transition"
            >
              <FaPhoneAlt />
              Call Now
            </a>
          </div>

          {/* CARD 2 */}
          <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition duration-300 border border-yellow-100">
            
            <div className="w-12 h-12 rounded-xl bg-yellow-100 flex items-center justify-center mb-4">
              <FaClinicMedical className="text-2xl text-yellow-500" />
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Vet Partnerships
            </h3>

            <p className="text-sm text-gray-600 leading-relaxed mb-5">
              Connected with trusted veterinary clinics for quick medical care.
            </p>

            <button className="bg-yellow-500 hover:bg-yellow-600 text-white text-sm px-5 py-2.5 rounded-full font-semibold transition">
              Find a Vet
            </button>
          </div>

          {/* CARD 3 */}
          <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition duration-300 border border-green-100">
            
            <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center mb-4">
              <FaMapMarkerAlt className="text-2xl text-green-500" />
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Locate Our Center
            </h3>

            <p className="text-sm text-gray-600 leading-relaxed mb-5">
              Visit our care center for emergency boarding and support services.
            </p>

            <button className="bg-green-500 hover:bg-green-600 text-white text-sm px-5 py-2.5 rounded-full font-semibold transition">
              Directions
            </button>
          </div>
        </div>

  {/* BOTTOM CTA */}
        <div className="mt-12 bg-orange-600 rounded-2xl p-6 md:p-8 text-white flex flex-col md:flex-row items-center justify-between gap-5 shadow-lg">
          
          <div>
            <h3 className="text-2xl font-extrabold mb-2">
              Need Immediate Help?
            </h3>

            <p className="text-sm text-orange-100 max-w-xl leading-relaxed">
              Contact our emergency support team immediately for urgent dog care assistance.
            </p>
          </div>

          <a
            href="tel:+233000000000"
            className="bg-white text-orange-600 hover:bg-gray-100 text-sm px-6 py-3 rounded-full font-bold transition whitespace-nowrap"
          >
            Emergency Contact
          </a>
        </div>
      </div>
    </section>
  );
}

export default EmergencySupport;