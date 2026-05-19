import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaFacebook,
} from "react-icons/fa";

import {
  FaInstagram,
  FaXTwitter,
} from "react-icons/fa6";

import { useLocation, useNavigate } from "react-router-dom";

function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  function handleNavigation(sectionId) {
    // If already on homepage
    if (location.pathname === "/") {
      const section = document.getElementById(sectionId);

      if (section) {
        section.scrollIntoView({
          behavior: "smooth",
        });
      }
    } else {
      // Navigate home first
      navigate("/");

      setTimeout(() => {
        const section = document.getElementById(sectionId);

        if (section) {
          section.scrollIntoView({
            behavior: "smooth",
          });
        }
      }, 100);
    }
  }

  const quickLinks = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Gallery", id: "gallery" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Logo + Brand */}
        <div>
          <div className="flex items-center gap-4">
            <img
              src="/images/gls-inc2.png"
              alt="Puppy Hub Logo"
              className="w-20 h-20 object-contain"
            />
          </div>

          <h2 className="text-2xl font-bold text-white mt-4">
            Puppy Hub
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-gray-400">
            Connecting loving families with healthy and adorable puppies.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">
            Quick Links
          </h3>

          <ul className="space-y-3">
            {quickLinks.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleNavigation(item.id)}
                  className="hover:text-white transition"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Socials */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">
            Our Socials
          </h3>

          <ul className="space-y-3">
            <li>
              <a
                href="https://www.instagram.com/globallifesavers.inc?igsh=b2pwMWxoYWc0dHh2&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-pink-500 transition"
              >
                <FaInstagram className="text-lg" />
                <span>Instagram</span>
              </a>
            </li>

            <li>
              <a
                href="https://www.facebook.com/share/1M69imack4/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-blue-500 transition"
              >
                <FaFacebook className="text-lg" />
                <span>Facebook</span>
              </a>
            </li>

            <li>
              <a
                href="https://x.com/globalsaversorg?s=11"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-white transition"
              >
                <FaXTwitter className="text-lg" />
                <span>Twitter (X)</span>
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">
            Contact Us
          </h3>

          <div className="space-y-4 text-gray-300">
            <p className="flex items-start gap-3">
              <FaMapMarkerAlt className="text-yellow-400 mt-1" />

              <span>
                140 Westhills 26E,
                <br />
                Weija, NY 10475
              </span>
            </p>

            <p className="flex items-start gap-3">
              <FaEnvelope className="text-yellow-400 mt-1" />

              <a
                href="mailto:info@puppy.org"
                className="hover:underline"
              >
                info@puppy.org
              </a>
            </p>

            <p className="flex items-start gap-3">
              <FaPhoneAlt className="text-green-400 mt-1" />

              <span>+233 247 552 111</span>
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center gap-3 text-gray-500 text-sm">
          
          <p>
            &copy; {new Date().getFullYear()} Puppy Hub.
            All rights reserved.
          </p>

          <p>
            <span className="font-semibold">
              Developed by
            </span>{" "}
            <a
              href="mailto:princesedem@yahoo.com"
              className="underline hover:text-white transition"
            >
              Prince Sedem
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;