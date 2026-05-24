import React from "react";

export default function About() {
  return (
    <div className="bg-gray-50">

      {/* 🔥 HERO SECTION */}
      <div className="relative h-[350px] md:h-[450px]">
        <img
          src="https://images.unsplash.com/photo-1586201375761-83865001e31c"
          alt="expiry concept"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-center px-4">
          <h1 className="text-3xl md:text-5xl font-bold text-white leading-snug max-w-3xl">
            Understanding Expiry Dates & What They Mean for Manufacturers
          </h1>
        </div>
      </div>

      {/* 🔥 MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-6 py-16 space-y-20">

        {/* Section 1 - Image + Text */}
        <div className="grid md:grid-cols-2 gap-12 items-center">

          <img
            src="https://media.istockphoto.com/id/1305346806/photo/young-woman-with-the-cart-shopping-in-hypermarket.jpg?s=612x612&w=0&k=20&c=f1GNaPonlUrF3CcvDUCh_tZILBWV4CKOHHlXkC4_YDU="
            alt="product label"
            className="rounded-3xl shadow-xl"
          />

          <div>
            <h2 className="text-3xl font-bold mb-6 text-gray-800">
              What is an Expiry Date?
            </h2>
            <p className="text-gray-600 text-lg leading-8 mb-6">
              There are many different dates printed on product labels, each
              serving a specific purpose. However, these dates are often
              misunderstood by consumers.
            </p>
            <p className="text-gray-600 text-lg leading-8">
              Manufacturers use expiry-related dates to indicate product
              quality, safety, and shelf life under proper storage conditions.
              Understanding these terms helps reduce waste and improve safety.
            </p>
          </div>
        </div>

        {/* 🔥 Date Types Section */}
        <div>
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            Types of Product Dates
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            {/* Sell By */}
            <div className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-2xl transition duration-500">
              <img
                src="https://static.vecteezy.com/system/resources/thumbnails/070/627/531/small/fresh-groceries-in-red-shopping-basket-at-supermarket-healthy-eating-and-lifestyle-concept-photo.jpeg"
                alt="sell by"
                className="h-40 w-full object-cover rounded-xl mb-6"
              />
              <h3 className="text-xl font-semibold mb-4 text-indigo-600">
                Sell By
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Tells the retailer how long the product should remain on store
                shelves. Consumers should purchase before this date for best
                freshness.
              </p>
            </div>

            {/* Best Before */}
            <div className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-2xl transition duration-500">
              <img
                src="https://media.istockphoto.com/id/1152073336/photo/handsome-man-showing-partner-something-on-cookie-box-at-the-bakery-section-in-supermarket.jpg?s=612x612&w=0&k=20&c=2-_TAnrChFrqd82RrNdVeZ_IftDN05KTM8nP6OC4JzE="
                alt="best before"
                className="h-40 w-full object-cover rounded-xl mb-6"
              />
              <h3 className="text-xl font-semibold mb-4 text-indigo-600">
                Best Before / Expiry
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Indicates how long the product will remain at peak quality.
                After this date, the product may still be usable but quality
                could decline.
              </p>
            </div>

            {/* Use By */}
            <div className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-2xl transition duration-500">
              <img
                src="https://img.freepik.com/premium-photo/vegetable-market-plant-food_53876-660242.jpg?semt=ais_user_personalization&w=740&q=80"
                alt="use by"
                className="h-40 w-full object-cover rounded-xl mb-6"
              />
              <h3 className="text-xl font-semibold mb-4 text-indigo-600">
                Use By
              </h3>
              <p className="text-gray-600 leading-relaxed">
                The final expiration date. Products should not be consumed after
                this date as safety and freshness may be compromised.
              </p>
            </div>

          </div>
        </div>

        {/* 🔥 Manufacturing Insight Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div>
            <h2 className="text-3xl font-bold mb-6 text-gray-800">
              How Manufacturers Decide Expiry Dates
            </h2>
            <p className="text-gray-600 text-lg leading-8 mb-6">
              Manufacturers conduct shelf-life testing under controlled storage
              conditions. For example, dairy products are pasteurized to kill
              bacteria and tested to determine how long they remain safe and
              fresh.
            </p>
            <p className="text-gray-600 text-lg leading-8">
              These scientific evaluations help determine appropriate expiry,
              sell-by, and use-by dates, ensuring consumer safety and product
              quality.
            </p>
          </div>

          <img
            src="https://static.vecteezy.com/system/resources/previews/070/208/736/non_2x/food-manufacturing-of-vegetables-with-large-scale-factory-equipment-photo.jpg"
            alt="manufacturing process"
            className="rounded-3xl shadow-xl"
          />
        </div>

      </div>

      {/* 🔥 Bottom CTA Section */}
      <div className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white text-center py-12 px-6">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          Smart Inventory Management Starts with Understanding Expiry
        </h2>
        <p className="text-lg opacity-90 max-w-3xl mx-auto">
          Reduce waste, improve safety, and optimize stock control with
          intelligent inventory tracking.
        </p>
      </div>

    </div>
  );
}