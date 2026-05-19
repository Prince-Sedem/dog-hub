import { useState } from "react";

const dogs = [
  {
    id: 1,
    name: "Golden Retriever",
    breed: "Retriever",
    size: "Large",
    age: 3,
    gender: "Male",
    price: "₵850",
    vaccinated: true,
    image:
      "https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Pomeranian",
    breed: "Pomeranian",
    size: "Small",
    age: 2,
    gender: "Female",
    price: "₵650",
    vaccinated: true,
    image:
      "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "German Shepherd",
    breed: "Shepherd",
    size: "Large",
    age: 5,
    gender: "Male",
    price: "₵950",
    vaccinated: true,
    image:
      "https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Beagle",
    breed: "Beagle",
    size: "Medium",
    age: 4,
    gender: "Female",
    price: "₵720",
    vaccinated: false,
    image:
      "https://images.unsplash.com/photo-1507146426996-ef05306b995a?q=80&w=1200&auto=format&fit=crop",
  },
];

function AvailableDogs() {
  const [breedFilter, setBreedFilter] = useState("All");
  const [sizeFilter, setSizeFilter] = useState("All");
  const [ageFilter, setAgeFilter] = useState("All");

  const filteredDogs = dogs.filter((dog) => {
    const breedMatch =
      breedFilter === "All" || dog.breed === breedFilter;

    const sizeMatch =
      sizeFilter === "All" || dog.size === sizeFilter;

    const ageMatch =
      ageFilter === "All" ||
      (ageFilter === "0-3" && dog.age <= 3) ||
      (ageFilter === "4-6" && dog.age >= 4 && dog.age <= 6);

    return breedMatch && sizeMatch && ageMatch;
  });

  return (
    <section className="py-20 bg-orange-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <div className="text-center mb-12">
          <p className="text-orange-600 font-semibold uppercase tracking-widest mb-2">
            Find Your Perfect Dog
          </p>

          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            Available Puppies
          </h2>
        </div>

        {/* FILTERS */}
        <div className="grid md:grid-cols-3 gap-5 mb-14">

          {/* BREED */}
          <select
            value={breedFilter}
            onChange={(e) => setBreedFilter(e.target.value)}
            className="p-4 rounded-2xl border border-gray-300 text-base md:text-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            <option value="All">All Breeds</option>
            <option value="Retriever">Retriever</option>
            <option value="Pomeranian">Pomeranian</option>
            <option value="Shepherd">Shepherd</option>
            <option value="Beagle">Beagle</option>
          </select>

          {/* SIZE */}
          <select
            value={sizeFilter}
            onChange={(e) => setSizeFilter(e.target.value)}
            className="p-4 rounded-2xl border border-gray-300 text-base md:text-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            <option value="All">All Sizes</option>
            <option value="Small">Small</option>
            <option value="Medium">Medium</option>
            <option value="Large">Large</option>
          </select>

          {/* AGE */}
          <select
            value={ageFilter}
            onChange={(e) => setAgeFilter(e.target.value)}
            className="p-4 rounded-2xl border border-gray-300 text-base md:text-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            <option value="All">All Ages</option>
            <option value="0-3">0 - 3 Months</option>
            <option value="4-6">4 - 6 Months</option>
          </select>
        </div>

        {/* DOG GRID */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredDogs.map((dog) => (
            <div
              key={dog.id}
              className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition duration-500 group"
            >
              
              {/* IMAGE */}
              <div className="overflow-hidden">
                <img
                  src={dog.image}
                  alt={dog.name}
                  className="h-72 w-full object-cover group-hover:scale-110 transition duration-700"
                />
              </div>

              {/* CONTENT */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-2xl font-bold text-gray-800">
                    {dog.name}
                  </h3>

                  <span className="bg-orange-100 text-orange-600 text-sm px-3 py-1 rounded-full font-semibold">
                    {dog.gender}
                  </span>
                </div>

                <div className="space-y-2 text-sm text-gray-600">
                  <p>
                    <span className="font-semibold text-gray-800">
                      Breed:
                    </span>{" "}
                    {dog.breed}
                  </p>

                  <p>
                    <span className="font-semibold text-gray-800">
                      Size:
                    </span>{" "}
                    {dog.size}
                  </p>

                  <p>
                    <span className="font-semibold text-gray-800">
                      Age:
                    </span>{" "}
                    {dog.age} Months
                  </p>

                  <p>
                    <span className="font-semibold text-gray-800">
                      Vaccinated:
                    </span>{" "}
                    {dog.vaccinated ? "Yes" : "No"}
                  </p>
                </div>

                {/* PRICE */}
                <div className="mt-6 flex items-center justify-between">
                  <h4 className="text-2xl font-extrabold text-orange-600">
                    {dog.price}
                  </h4>

                  <button className="bg-orange-600 hover:bg-orange-700 text-white px-5 py-2 rounded-full font-semibold transition">
                    View
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default AvailableDogs;