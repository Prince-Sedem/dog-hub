import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(
    function () {
      function onScroll() {
        const scrollY = window.scrollY;
        const offset = 140;
        const scrollPosition = scrollY + offset;

        setScrolled(scrollY > 20);

        if (scrollY < 100) {
          setActive("home");
          return;
        }

        const sections = ["home", "services", "about", "contact"];

        for (let i = sections.length - 1; i >= 0; i--) {
          const section = document.getElementById(sections[i]);

          if (!section) continue;

          if (scrollPosition >= section.offsetTop) {
            setActive(sections[i]);
            break;
          }
        }
      }

      window.addEventListener("scroll", onScroll);
      onScroll();

      return function () {
        window.removeEventListener("scroll", onScroll);
      };
    },
    []
  );

  function handleNavigation(sectionId) {
    // Already on homepage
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

    setIsOpen(false);
  }

  const links = [
    { label: "Home", id: "home" },
    { label: "Services", id: "services" },
    { label: "About", id: "about" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300
        ${
          scrolled
            ? "bg-white shadow-md backdrop-blur"
            : "bg-white/60 backdrop-blur-lg"
        }
      `}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 h-20">
        
        {/* Logo */}
        <button onClick={() => handleNavigation("home")}>
          <img
            src="/images/dog1.png"
            alt="Fedostar Logo"
            className="w-13 object-contain rounded-full"
          />
        </button>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 font-medium items-center">
          {links.map(function (item) {
            const isActive = active === item.id;

            return (
              <li key={item.id} className="relative">
                <button
                  onClick={() => handleNavigation(item.id)}
                  className={`relative transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400
                    ${
                      isActive
                        ? "text-orange-500"
                        : "text-gray-700 hover:text-orange-400"
                    }
                  `}
                >
                  {item.label}

                  <span
                    className={`absolute left-0 -bottom-1 h-0.5 bg-orange-400 transition-all duration-300
                      ${isActive ? "w-full" : "w-0"}
                    `}
                  ></span>
                </button>
              </li>
            );
          })}

        </ul>

        {/* Mobile Button */}
        <button
          className="md:hidden p-2 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
          onClick={function () {
            setIsOpen(!isOpen);
          }}
          aria-label="Toggle Menu"
        >
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300
          ${isOpen ? "max-h-96" : "max-h-0"}
        `}
      >
        <ul className="bg-white px-6 py-8 space-y-6 font-medium">
          {links.map(function (item) {
            return (
              <li key={item.id}>
                <button
                  onClick={() => handleNavigation(item.id)}
                  className={`block text-lg transition
                    ${
                      active === item.id
                        ? "text-orange-500"
                        : "text-gray-700 hover:text-orange-400"
                    }
                  `}
                >
                  {item.label}
                </button>
              </li>
            );
          })}

          {/* Mobile Separate Page Link */}
          <li>
            <Link
              to="/available-dogs"
              className="block text-lg text-gray-700 hover:text-orange-400 transition"
              onClick={() => setIsOpen(false)}
            >
              Available Dogs
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;