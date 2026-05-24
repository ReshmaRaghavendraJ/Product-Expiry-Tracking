import React from "react";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <div className="bg-gray-50">

      {/* 🔥 HERO SECTION */}
      <div className="relative h-[350px] md:h-[450px]">
        <img
          src="https://images.unsplash.com/photo-1521791136064-7986c2920216"
          alt="contact banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40 flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white">
            Contact Smart Inventory
          </h1>
        </div>
      </div>

      {/* 🔥 CONTACT INFO CARDS */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-10">

        <div className="bg-gradient-to-r from-blue-200 to-cyan-200 p-10 rounded-3xl shadow-lg hover:shadow-2xl transition text-center">
          <MapPin className="mx-auto text-indigo-600 mb-4" size={36} />
          <h3 className="text-xl font-semibold mb-3">Our Address</h3>
          <p className="text-gray-600 leading-7">
            #548, 5th Cross, 1st Stage <br />
            Kuvempu Nagar <br />
            Bangalore - 570006
          </p>
        </div>

        <div className="bg-gradient-to-r from-blue-200 to-cyan-200 p-10 rounded-3xl shadow-lg hover:shadow-2xl transition text-center">
          <Phone className="mx-auto text-indigo-600 mb-4" size={36} />
          <h3 className="text-xl font-semibold mb-3">Call Us</h3>
          <p className="text-gray-600 leading-7">
            0821-43534645 <br />
            +91 5645656563
          </p>
        </div>

        <div className="bg-gradient-to-r from-blue-200 to-cyan-200 p-10 rounded-3xl shadow-lg hover:shadow-2xl transition text-center">
          <Mail className="mx-auto text-indigo-600 mb-4" size={36} />
          <h3 className="text-xl font-semibold mb-3">Email Us</h3>
          <p className="text-gray-600 leading-7">
            support@smartinventory.com <br />
            info@smartinventory.com
          </p>
        </div>
      </div>

      {/* 🔥 HEADQUARTERS SECTION */}
      <div className="bg-white py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
          Our Headquarters
        </h2>

        <div className="flex flex-wrap justify-center gap-10 text-lg font-medium text-indigo-600">
          <div className="bg-gradient-to-r from-blue-800 to-indigo-900 text-white px-8 py-4 rounded-full shadow">
            Mysore
          </div>
          <div className="bg-gradient-to-r from-blue-800 to-indigo-900 text-white px-8 py-4 rounded-full shadow">
            Bangalore
          </div>
          <div className="bg-gradient-to-r from-blue-800 to-indigo-900 text-white px-8 py-4 rounded-full shadow">
            Udupi
          </div>
        </div>
      </div>

      {/* 🔥 BRANDS SECTION (Colored Logos) */}
      <div className="bg-gray-100 py-20 px-6">
        <h2 className="text-3xl font-bold text-center mb-14 text-gray-800">
          You Can Buy Top Products from Top Brands
        </h2>

        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">

          {[
            "https://m.media-amazon.com/images/G/31/img24/Beauty/makeup/revised/1._SS600_QL85_FMpng_.png",
            "https://m.media-amazon.com/images/G/31/img24/Beauty/makeup/revised/2._SS600_QL85_FMpng_.png",
            "https://m.media-amazon.com/images/G/31/img24/Beauty/makeup/revised/3._SS600_QL85_FMpng_.png",
            "https://m.media-amazon.com/images/G/31/img24/Beauty/makeup/revised/4._SS600_QL85_FMpng_.png",
            "https://m.media-amazon.com/images/G/31/img24/Beauty/makeup/revised/5._SS600_QL85_FMpng_.png",
            "https://m.media-amazon.com/images/G/31/img24/thomsoja/Grocery/COOP/Aug/Brandfarm_TataSampann.jpg",
            "https://m.media-amazon.com/images/G/31/img24/thomsoja/Grocery/Brandfarm_Sunfeast.jpg",
            "https://m.media-amazon.com/images/G/31/img21/Grocery/PD21/BrandFarm/440x200-Brandfarm-6.jpg",
            "https://m.media-amazon.com/images/G/31/img21/Grocery/PD21/BrandFarm/440x200-Brandfarm-2.jpg",
            "https://m.media-amazon.com/images/G/31/img21/Grocery/PD21/BrandFarm/440x200-Brandfarm-14.jpg",
          ].map((img, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 flex items-center justify-center shadow-md hover:shadow-xl hover:scale-105 transition duration-300"
            >
              <img
                src={img}
                alt="brand"
                className="max-h-20 object-contain"
              />
            </div>
          ))}

        </div>
      </div>

      {/* 🔥 CTA SECTION */}
      <div className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white text-center py-14 px-6">
        <h2 className="text-3xl font-bold mb-4">
          Let’s Build Smarter Inventory Together
        </h2>
        <p className="text-lg opacity-90">
          We’re here to support your business growth.
        </p>
      </div>

    </div>
  );
}