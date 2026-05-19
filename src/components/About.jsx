import { motion } from "framer-motion";

function About() {
  return (
    <section
      id="about"
      className="bg-orange-50 "
    >
              <h2 className="text-center text-3xl md:text-5xl font-bold text-black">
          About <span className="text-orange-600">Us</span>
        </h2>
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 items-center">




        {/* Left - Text Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="space-y-6 mb-40"
        >


          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mt-5">
            Passionate About Dogs & Their Happiness
          </h2>

          <p className="text-gray-700 text-base md:text-lg leading-relaxed">
            We are dedicated to creating a safe, loving, and enjoyable
            environment for dogs of all breeds and sizes. From grooming and
            daycare to training and wellness support, our mission is to ensure
            every dog receives the care and attention they deserve.
          </p>



          {/* Stats */}
          <div className="grid grid-cols-2 gap-6 pt-4 text-sm md:text-base">

            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h3 className="text-md font-bold text-orange-500">500+</h3>
              <p className="text-gray-600 mt-1">Happy Dogs</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h3 className="text-md font-bold text-orange-500">10+</h3>
              <p className="text-gray-600 mt-1">Years Experience</p>
            </div>

          </div>
        </motion.div>


       {/* Right - PAW IMAGE LAYOUT */}
<motion.div
  initial={{ opacity: 0, x: -50 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ amount: 0.3 }}
  transition={{ duration: 0.8 }}
  className="relative 
    w-full 
    h-105 
    sm:h-125
    md:h-162.5 
    flex 
    justify-center 
    items-center
    scale-[0.72]
    xs:scale-[0.82]
    sm:scale-[0.9]
    md:scale-100
    origin-center
  "
>

  {/* Top Left Pad */}
  <div className="absolute top-32 md:top-37 left-[8%] md:left-30 rotate-[-30deg]">
    <div className="w-20 h-32 md:w-25 md:h-38 rounded-[50%] overflow-hidden border-3 md:border-4 border-orange-600 shadow-2xl">
      <img
        src="/images/dog7.jpg"
        alt="Dog"
        className="w-full h-full object-cover"
      />
    </div>
  </div>

  {/* Top Center Pad */}
  <div className="absolute top-10 md:top-20 left-1/2 -translate-x-1/2 rotate-[-10deg]">
    <div className="w-24 h-36 md:w-28 md:h-42 rounded-[50%] overflow-hidden border-3 md:border-4 border-orange-600 shadow-2xl">
      <img
        src="/images/dog6.jpg"
        alt="Dog"
        className="w-full h-full object-cover"
      />
    </div>
  </div>

  {/* Top Right Pad */}
  <div className="absolute top-20 md:top-24 right-[1%] md:right-10 rotate-15">
    <div className="w-24 h-36 md:w-28 md:h-42 rounded-[50%] overflow-hidden border-3 md:border-4 border-orange-600 shadow-2xl">
      <img
        src="/images/dog5.jpg"
        alt="Dog"
        className="w-full h-full object-cover"
      />
    </div>
  </div>

  {/* Bottom Left Small Pad */}
  <div className="absolute bottom-20 md:bottom-50 left-[-10%] md:left-25 rotate-[-30deg]">
    <div className="w-18 h-24 md:w-23 md:h-30 rounded-[50%] overflow-hidden border-3 md:border-4 border-orange-600 shadow-2xl">
      <img
        src="/images/dog2.png"
        alt="Dog"
        className="w-full h-full object-cover"
      />
    </div>
  </div>

  {/* Main Paw Pad */}
  <div className="absolute bottom-12 md:bottom-45 left-1/2 md:left-[63%] -translate-x-1/2 rotate-[-25deg] md:rotate-[-20deg]">
    
    <div className="relative">

      {/* Main Shape */}
      <div
        className="w-52 h-36 md:w-60 md:h-40 overflow-hidden border-3 md:border-4 border-orange-600 shadow-2xl bg-white"
        style={{
          borderRadius: "45% 55% 38% 38% / 38% 38% 55% 55%",
        }}
      >
        <img
          src="/images/dog4.png"
          alt="Main Dog"
          className="w-full h-full object-cover"
        />
      </div>

    </div>

  </div>

</motion.div>

        
      </div>
    </section>
  );
}

export default About;