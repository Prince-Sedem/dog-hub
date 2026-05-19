function Services() {
  return (
    <section
      id="services"
      className="bg-orange-50 py-20 px-6 md:px-16"
    >
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-5xl font-bold text-black">
          Our <span className="text-orange-600">Services</span>
        </h2>

        <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
          Premium dog care services designed for your furry friend’s happiness,
          comfort, and wellbeing.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Card 1 */}
        <div className="bg-white rounded-[30px] overflow-hidden shadow-lg max-w-sm mx-auto hover:-translate-y-2 transition duration-300">
          
          <div className="relative">
            <img
              src="/images/dog7.jpg"
              alt="Dog Boarding"
              className="w-full h-65 object-cover"
            />

            <div className="absolute top-4 left-4 bg-red-500 text-white px-4 py-2 rounded-full text-xs md:text-md font-semibold shadow-md">
              Dog Boarding
            </div>
          </div>

          <div className="p-6">
            <h3 className="text-xl font-bold text-black">
              Dog Boarding
            </h3>

            <p className="mt-3 text-gray-600 leading-relaxed text-sm md:text-base">
              Safe and comfortable boarding services where your pets receive
              love and attention.
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-[30px] overflow-hidden shadow-lg max-w-sm mx-auto hover:-translate-y-2 transition duration-300">
          
          <div className="relative">
            <img
              src="/images/dog5.jpg"
              alt="Puppy Yoga"
              className="w-full h-65 object-cover"
            />

            <div className="absolute top-4 left-4 bg-yellow-500 text-white px-4 py-2 rounded-full text-xs md:text-md font-semibold shadow-md">
              Puppy Yoga
            </div>
          </div>

          <div className="p-6">
            <h3 className="text-xl font-bold text-black">
              Puppy Yoga
            </h3>

            <p className="mt-3 text-gray-600 leading-relaxed text-sm md:text-base">
              Relax and enjoy yoga sessions surrounded by adorable playful
              puppies.
            </p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-[30px] overflow-hidden shadow-lg max-w-sm mx-auto hover:-translate-y-2 transition duration-300">
          
          <div className="relative">
            <img
              src="/images/dog6.jpg"
              alt="Dog Walking"
              className="w-full h-65 object-cover"
            />

            <div className="absolute top-4 left-4 bg-green-500 text-white px-4 py-2 rounded-full text-xs md:text-md font-semibold shadow-md">
              Dog Walking
            </div>
          </div>

          <div className="p-6">
            <h3 className="text-xl font-bold text-black">
              Dog Walking
            </h3>

            <p className="mt-3 text-gray-600 leading-relaxed text-sm md:text-base">
              Professional walking services to keep your pets active and
              healthy.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Services;