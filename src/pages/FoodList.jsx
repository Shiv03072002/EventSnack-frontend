import {
  ArrowLeft,
  Search,
  User,
  Clock,
  Star,
  Utensils,
  Filter,
  Coffee,
  Pizza,
  Beef,
  Salad,
  ChevronRight,
} from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { Link } from "react-router-dom";
const FoodList = () => {
  // Filter chips data
  const filterChips = [
    { id: 1, label: "Popular", icon: Star, iconSize: 12 },
    { id: 2, label: "Fast Pickup", icon: Clock, iconSize: 12 },
    { id: 3, label: "Snacks", icon: Utensils, iconSize: 12 },
    { id: 4, label: "Drinks", icon: Coffee, iconSize: 12 },
    { id: 5, label: "Pizza", icon: Pizza, iconSize: 12 },
    { id: 6, label: "Burger", icon: Beef, iconSize: 12 },
    { id: 7, label: "Healthy", icon: Salad, iconSize: 12 },
  ];

  // Food vendors data
  const foodVendors = [
    {
      id: 1,
      name: "Burger Forge",
      description: "Fresh burgers, wood-fired pizzas, sides & loaded fries.",
      rating: 4.6,
      deliveryTime: "10-15 min",
      category: "Snacks",
      tags: ["Dairy free", "Veg options", "Gluten free", "Spicy"],
      status: "Open",
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=100&h=100&fit=crop",
      icon: Beef,
      distance: "0.3 km",
    },
    {
      id: 2,
      name: "Pasta Paradise",
      description: "Homemade pasta, authentic sauces & Italian flavors.",
      rating: 4.8,
      deliveryTime: "15-20 min",
      category: "Italian",
      tags: ["Vegetarian", "Gluten free", "Organic", "Fresh"],
      status: "Open",
      image:
        "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=100&h=100&fit=crop",
      icon: Utensils,
      distance: "0.5 km",
    },
    {
      id: 3,
      name: "Sushi Zen",
      description: "Fresh sushi, sashimi, and Japanese delicacies.",
      rating: 4.9,
      deliveryTime: "20-25 min",
      category: "Japanese",
      tags: ["Fresh fish", "Low calorie", "Vegan options", "Premium"],
      status: "Open",
      image:
        "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=100&h=100&fit=crop",
      icon: Filter,
      distance: "0.7 km",
    },
    {
      id: 4,
      name: "Taco Fiesta",
      description: "Authentic Mexican tacos with homemade tortillas.",
      rating: 4.5,
      deliveryTime: "8-12 min",
      category: "Mexican",
      tags: ["Spicy", "Vegetarian", "Gluten free", "Quick"],
      status: "Open",
      image:
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=100&h=100&fit=crop",
      icon: Pizza,
      distance: "0.4 km",
    },
    {
      id: 5,
      name: "Green Bowl",
      description: "Healthy bowls, salads, and smoothies.",
      rating: 4.7,
      deliveryTime: "10-15 min",
      category: "Healthy",
      tags: ["Vegan", "Organic", "Low carb", "Fresh"],
      status: "Closing soon",
      image:
        "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=100&h=100&fit=crop",
      icon: Salad,
      distance: "0.6 km",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0F0F0F] px-4">
      <div className="max-w-[360px] mx-auto min-h-screen flex flex-col text-white pt-6 pb-6">
        {/* HEADER */}
        <div className="flex items-center justify-between mb-5">
          <button className="w-9 h-9 rounded-full bg-[#82CD36] flex items-center justify-center hover:bg-lime-500 transition-colors">
            <ArrowLeft size={18} className="text-black" />
          </button>

          <div className="text-center">
            <p className="text-[14px] font-medium">Wacken 2025</p>
            <p className="text-[12px] text-gray-500">
              Near Wacken Stadium, Germany
            </p>
          </div>

          <button className="w-9 h-9 rounded-full bg-[#82CD36] flex items-center justify-center hover:bg-lime-500 transition-colors">
            <User size={18} className="text-black" />
          </button>
        </div>

        {/* SEARCH */}
        <div className="flex items-center bg-[#1A1A1A] border border-[#1f1f1f] rounded-sm px-3 py-4 mb-4 hover:border-lime-400/50 transition-colors">
          <Search size={16} className="text-gray-500 mr-2" />
          <input
            placeholder="Search foodies..."
            className="bg-transparent w-full text-sm outline-none placeholder:text-gray-500"
          />
        </div>

        {/* FILTER CHIPS - Swiper */}
        <div className="mb-6">
          <Swiper
            slidesPerView="auto"
            spaceBetween={8}
            modules={[Navigation]}
            className="filter-swiper"
          >
            {filterChips.map((chip) => {
              const Icon = chip.icon;
              return (
                <SwiperSlide key={chip.id} className="!w-auto">
                  <button className="flex items-center gap-2 px-4 py-2 bg-[#1A1A1A] border border-[#1f1f1f] rounded-full text-[12px] text-gray-300 hover:border-lime-400 hover:text-lime-400 transition-colors whitespace-nowrap">
                    <Icon size={chip.iconSize} />
                    {chip.label}
                  </button>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>

        {/* TITLE SECTION */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-[16px] font-semibold">Available Foodies</h3>
          </div>
        </div>

        {/* FOOD CARDS */}
        <div className="flex-1 overflow-y-auto space-y-6 pb-4">
          {foodVendors.map((vendor) => (
            <div
              key={vendor.id}
              className="bg-[#1A1A1A] border border-[#1f1f1f] rounded-xl"
            >
              {/* Vendor Header */}
              <div className="px-4 pt-4 ">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <img
                        src={vendor.image}
                        alt={vendor.name}
                        className="w-14 h-14 rounded-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-medium text-[15px]">{vendor.name}</p>
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 ${
                      vendor.status === "Open" ? "bg-[#82CD36]" : "bg-amber-400"
                    } text-black text-[11px] rounded-full font-medium`}
                  >
                    {vendor.status}
                  </span>
                </div>
              </div>

              {/* Divider - Now touches edges */}
              <div className="h-px bg-[#1f1f1f]"></div>

              {/* Description and Content */}
              <div className="px-4  py-2">
                <p className="text-[13px] text-gray-400 mb-4">
                  {vendor.description}
                </p>

                {/* META INFO */}
                <div className="flex items-center gap-3 mb-4">
                  {/* Rating */}
                  <div className="flex items-center gap-1 px-3 py-1 bg-[#262626] border border-gray-700 rounded-full">
                    <Star size={14} className="text-lime-400" />
                    <span className="text-[13px] font-medium text-white">
                      {vendor.rating}
                    </span>
                  </div>

                  {/* Delivery Time */}
                  <div className="flex items-center gap-1 px-3 py-1 bg-[#262626] border border-gray-700 rounded-full">
                    <Clock size={14} className="text-lime-400" />
                    <span className="text-[13px] font-medium text-white">
                      {vendor.deliveryTime}
                    </span>
                  </div>

                  {/* Distance */}
                  <div className="flex items-center gap-1 px-3 py-1 bg-[#262626] border border-gray-700 rounded-full">
                    <vendor.icon size={14} className="text-lime-400" />
                    <span className="text-[13px] font-medium text-white">
                      {vendor.distance}
                    </span>
                  </div>
                </div>

                {/* TAGS */}
                <div className="flex flex-wrap gap-3 mb-2">
                  {vendor.tags.map((tag, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-1 text-[11px] text-white"
                    >
                      {/* Lime dot */}
                      <div className="w-1 h-1 rounded-full bg-[#82CD36]" />
                      {/* Tag text */}
                      <span>{tag}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Divider - Now touches edges */}
              <div className="h-px bg-[#1f1f1f]"></div>

              {/* Action Button */}
              <div className="p-4">
                <Link to="/food-menu">
                  <button className="w-full flex items-center justify-center gap-2 bg-[#82CD36] text-black py-3 rounded-full text-[14px] font-medium transition-colors">
                    View Menu
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Swiper CSS overrides */}
      <style jsx>{`
        .filter-swiper .swiper-slide:first-child {
          margin-left: 0 !important;
        }
        .filter-swiper .swiper-slide:last-child {
          margin-right: 0 !important;
        }
      `}</style>
    </div>
  );
};

export default FoodList;
