import { Link } from "react-router-dom";


function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-orange-50 text-black overflow-hidden"
    >
      <div className="absolute inset-0"></div>

      <div className="relative z-10 w-full px-6 md:px-16 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-6xl  font-extrabold leading-tight">
              <span className="text-orange-600">
              Shop {" "}
              </span>
                Cute Dogs Online
            </h1>

            <p className="mt-6 text-base md:text-xl text-black leading-relaxed">
              Discover adorable dogs from trusted breeders and shelters.
              Healthy, happy and full of love. Find your
              perfect furry friend today!
            </p>

            <div className="mt-8 flex flex-wrap gap-4 text-sm md:text-base">

              <Link
                to="/available-dogs"
                className="px-8 py-3 bg-orange-600 hover:bg-orange-700 rounded-lg font-semibold transition"
              >
                Shop
              </Link>

              <a
                href="#booking-section"
                className="px-8 py-3 border border-black hover:bg-white hover:text-black rounded-lg font-semibold transition"
              >
                Book Now
              </a>
            </div>
          </div>

          <div className="flex justify-center">
            <img
              src="/images/dog-hero (1).png"
              alt="Fedostar Enterprise"
              className="w-175 md:w-225 lg:w-275 object-cover drop-shadow-[0_0_10px_rgba(255,165,0,0.8)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;