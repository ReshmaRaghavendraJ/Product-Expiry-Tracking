import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

function Home() {
  const slides = [
    "https://m.media-amazon.com/images/G/31/img24/thomsoja/Grocery/BreakfastFest/Feb25/PC_Ingress_1500x300._CB550180724_.jpg",
    "https://m.media-amazon.com/images/G/31/img24/Conumables/Events/Holi/Brandlogo/Holi_PC_1Header_02ing._CB550116105_.jpg",
    "https://m.media-amazon.com/images/G/31/img24/Consumables/SVD/March25/PC_ingress._CB548620591_.jpg",
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const categories = [
    {
      title: "Food Products",
      description: "Fresh groceries & daily essentials",
      images: [
        "https://m.media-amazon.com/images/G/31/img24/Grocery/Tile_03.jpg",
        "https://m.media-amazon.com/images/G/31/img21/Grocery/GroceryNewLook/grocery_sbc_coffee_440x460.jpg",
        "https://m.media-amazon.com/images/G/31/img23/Grocery/Chocolates_SBC1_1.jpg",
        "https://m.media-amazon.com/images/G/31/img21/Grocery/GroceryNewLook/Dry_fruits.jpg",
      ],
    },
    {
      title: "Cosmetic Products",
      description: "Beauty & skincare essentials",
      images: [
        "https://m.media-amazon.com/images/G/31/img24/Beauty/revamp/makeup/bundleup/Blue_Heaven_Bridal_Kit._SS1000_QL85_.jpg",
        "https://m.media-amazon.com/images/G/31/img24/Beauty/revamp/makeup/bundleup/Biotique_Natural_Kit._SS1000_QL85_.jpg",
        "https://m.media-amazon.com/images/G/31/img24/Beauty/Jupiter/v5/Insight__Red_Lip_Kit._SS1000_QL85_FMpng_.png",
        "https://m.media-amazon.com/images/G/31/img24/Beauty/revamp/makeup/bundleup/Faces_Canada_All-In-One_Kit._SS1000_QL85_.jpg",
      ],
    },
    {
      title: "Health & Personal Care",
      description: "Stay healthy & confident",
      images: [
        "https://m.media-amazon.com/images/G/31/img24/HPC/CatPage/SBC_PC_3.png",
        "https://m.media-amazon.com/images/G/31/img24/HPC/CatPage/SBC_PC_2.png",
        "https://m.media-amazon.com/images/G/31/img24/HPC/CatPage/SBC_CH_1.png",
        "https://m.media-amazon.com/images/G/31/img24/HPC/CatPage/SBC_CH_2.png",
      ],
    },
  ];

  return (
    <div className="bg-gray-50">

      {/* 🔥 HERO SECTION */}
      <div className="relative w-full h-[400px] md:h-[550px] overflow-hidden">

        <img
          src={slides[index]}
          alt="banner"
          className="w-full h-full object-cover transition-all duration-1000"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/20 flex flex-col justify-center px-8 md:px-20 text-white">
          <h1 className="text-3xl md:text-6xl font-bold mb-6 leading-tight">
            Smart Inventory <br /> Smarter Business
          </h1>
          <p className="text-lg md:text-xl max-w-xl mb-6">
            Manage stock, track expiry, and optimize restocking with ease.
          </p>
        </div>

        {/* Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-5 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 p-3 rounded-full backdrop-blur"
        >
          <ChevronLeft className="text-white" />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-5 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 p-3 rounded-full backdrop-blur"
        >
          <ChevronRight className="text-white" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
          {slides.map((_, i) => (
            <div
              key={i}
              onClick={() => setIndex(i)}
              className={`h-3 w-3 rounded-full cursor-pointer transition ${
                i === index ? "bg-white scale-125" : "bg-gray-400"
              }`}
            ></div>
          ))}
        </div>
      </div>

      {/* 🔥 CATEGORY SECTION */}
      <div className="max-w-7xl mx-auto px-6 py-20 space-y-24">

        {categories.map((category, idx) => (
          <div key={idx}>

            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">
                {category.title}
              </h2>
              <p className="text-gray-500 text-lg">
                {category.description}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
              {category.images.map((img, i) => (
                <div
                  key={i}
                  className="group relative bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-500"
                >
                  <img
                    src={img}
                    alt="product"
                    className="w-full h-72 object-cover transform group-hover:scale-110 transition duration-700"
                  />

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition duration-500 flex items-center justify-center">
                    <span className="text-white opacity-0 group-hover:opacity-100 text-lg font-semibold transition duration-500">
                      View Products
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>



    </div>
  );
}

export default Home;