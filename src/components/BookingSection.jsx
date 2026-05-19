import { useState } from "react";
import {  FaPhoneAlt, FaCalendarAlt } from "react-icons/fa";

function BookingSection() {
  const [form, setForm] = useState({
    ownerName: "",
    phone: "",
    dogName: "",
    breed: "",
    service: "Boarding",
    date: "",
    timeSlot: "Morning",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleWhatsApp = () => {
    const message = `🐶 DOG BOOKING REQUEST

Owner Name: ${form.ownerName}
Phone: ${form.phone}

Dog Name: ${form.dogName}
Breed: ${form.breed}

Service: ${form.service}
Date: ${form.date}
Time Slot: ${form.timeSlot}

Please confirm availability.`;

    const url = `https://wa.me/233247552111?text=${encodeURIComponent(
      message
    )}`;

    window.open(url, "_blank");
  };

  const handleCall = () => {
    window.location.href = "tel:+233247552111";
  };

  return (
    <section
        id="booking-section"
     className="py-16 bg-orange-50">
      <div className="max-w-6xl mx-auto px-6">

        {/* HEADER */}
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Book Your Dog Service
          </h2>

          <p className="text-base md:text-lg text-gray-600 mt-2">
            Call or WhatsApp:{" "}
            <span className="text-orange-600 font-semibold">
              +233 247 552 111
            </span>
          </p>
        </div>

        {/* FORM */}
        <div className="bg-white rounded-3xl shadow-lg p-6 md:p-10 grid md:grid-cols-2 gap-6">

          <input
            name="ownerName"
            placeholder="Owner Name"
            onChange={handleChange}
            className="p-4 border rounded-xl"
          />

          <input
            name="phone"
            placeholder="Phone Number"
            onChange={handleChange}
            className="p-4 border rounded-xl"
          />

          <input
            name="dogName"
            placeholder="Dog Name"
            onChange={handleChange}
            className="p-4 border rounded-xl"
          />

          <input
            name="breed"
            placeholder="Dog Breed"
            onChange={handleChange}
            className="p-4 border rounded-xl"
          />

          <select
            name="service"
            onChange={handleChange}
            className="p-4 border rounded-xl"
          >
            <option value="Boarding">Boarding</option>
            <option value="Consultation">Consultation</option>
            <option value="Dog Yoga">Dog Yoga</option>
          </select>

          <input
            type="date"
            name="date"
            onChange={handleChange}
            className="p-4 border rounded-xl"
          />

          {/* TIME SLOTS */}
          <select
            name="timeSlot"
            onChange={handleChange}
            className="p-4 border rounded-xl md:col-span-2"
          >
            <option value="Morning">Morning (8AM - 12PM)</option>
            <option value="Afternoon">Afternoon (12PM - 4PM)</option>
            <option value="Evening">Evening (4PM - 8PM)</option>
          </select>

          {/* BUTTONS */}
          <div className="md:col-span-2 flex flex-col md:flex-row gap-4 mt-4">

            <button
              onClick={handleWhatsApp}
              className="flex-1 flex items-center justify-center gap-2 text-sm md:text-base bg-orange-500 hover:bg-orange-600 text-white font-semibold py-4 rounded-xl"
            >
              <FaCalendarAlt />
              Book
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BookingSection;