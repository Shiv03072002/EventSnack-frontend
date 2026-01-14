import { useState, useMemo } from "react";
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
import Header from "../components/Header";

const FoodList = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Filter chips data
  const filterChips = [
    { id: 1, label: "All", icon: Filter, iconSize: 12 },
    { id: 2, label: "Popular", icon: Star, iconSize: 12 },
    { id: 3, label: "Fast Pickup", icon: Clock, iconSize: 12 },
    { id: 4, label: "Snacks", icon: Utensils, iconSize: 12 },
    { id: 5, label: "Drinks", icon: Coffee, iconSize: 12 },
    { id: 6, label: "Pizza", icon: Pizza, iconSize: 12 },
    { id: 7, label: "Burger", icon: Beef, iconSize: 12 },
    { id: 8, label: "Healthy", icon: Salad, iconSize: 12 },
  ];

  // Food vendors data
  const foodVendors = [
    {
      id: 1,
      name: "Burger Forge",
      description: "Fresh burgers, wood-fired pizzas, sides & loaded fries.",
      rating: 4.6,
      deliveryTime: "10-15 min",
      category: "Burger",
      tags: ["Dairy free", "Veg options", "Gluten free", "Spicy"],
      status: "Open",
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=100&h=100&fit=crop",
      icon: Beef,
      distance: "0.3 km",
      isPopular: true,
      isFastPickup: true,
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
      isPopular: true,
      isFastPickup: false,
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
      isPopular: false,
      isFastPickup: false,
    },
    {
      id: 4,
      name: "Taco Fiesta",
      description: "Authentic Mexican tacos with homemade tortillas.",
      rating: 4.5,
      deliveryTime: "8-12 min",
      category: "Snacks",
      tags: ["Spicy", "Vegetarian", "Gluten free", "Quick"],
      status: "Open",
      image:
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=100&h=100&fit=crop",
      icon: Pizza,
      distance: "0.4 km",
      isPopular: false,
      isFastPickup: true,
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
      isPopular: true,
      isFastPickup: true,
    },
    {
      id: 6,
      name: "Coffee Haven",
      description: "Specialty coffee, teas, and pastries.",
      rating: 4.4,
      deliveryTime: "5-10 min",
      category: "Drinks",
      tags: ["Caffeine", "Dairy free", "Sweet", "Bakery"],
      status: "Open",
      image:
        "https://images.unsplash.com/photo-1498804103079-a6351b050096?w=100&h=100&fit=crop",
      icon: Coffee,
      distance: "0.2 km",
      isPopular: false,
      isFastPickup: true,
    },
    {
      id: 7,
      name: "Pizza Palace",
      description: "Wood-fired pizzas with fresh ingredients.",
      rating: 4.7,
      deliveryTime: "12-18 min",
      category: "Pizza",
      tags: ["Cheesy", "Thin crust", "Veg options", "Family"],
      status: "Open",
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=100&h=100&fit=crop",
      icon: Pizza,
      distance: "0.5 km",
      isPopular: true,
      isFastPickup: false,
    },
  ];

  // Filter vendors based on active filter and search query
  const filteredVendors = useMemo(() => {
    return foodVendors.filter((vendor) => {
      // Filter by category
      const matchesFilter = 
        activeFilter === "All" ||
        (activeFilter === "Popular" && vendor.isPopular) ||
        (activeFilter === "Fast Pickup" && vendor.isFastPickup) ||
        (activeFilter === "Snacks" && vendor.category === "Snacks") ||
        (activeFilter === "Drinks" && vendor.category === "Drinks") ||
        (activeFilter === "Pizza" && vendor.category === "Pizza") ||
        (activeFilter === "Burger" && vendor.category === "Burger") ||
        (activeFilter === "Healthy" && vendor.category === "Healthy");

      // Filter by search query
      const matchesSearch = 
        searchQuery === "" ||
        vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vendor.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vendor.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleFilterClick = (label) => {
    setActiveFilter(label);
  };

  return (
    <div className="min-h-screen bg-[#0F0F0F] px-4">
      <div className="max-w-[380px] mx-auto min-h-screen flex flex-col text-white">
        {/* STICKY HEADER SECTION */}
        <div className="sticky top-0 z-10 bg-[#0F0F0F] pt-6 pb-4">
          {/* HEADER */}
          <Header title="Wacken 2025" subtitle="Rock Bottom Stadium, Germany" />

          {/* SEARCH */}
          <div className="mt-4">
            <div className="flex items-center bg-[#1A1A1A] border border-[#1f1f1f] rounded-sm px-3 py-4 hover:border-lime-400/50 transition-colors">
              <Search size={16} className="text-gray-500 mr-2" />
              <input
                placeholder="Search foodies..."
                className="bg-transparent w-full text-sm outline-none placeholder:text-gray-500"
                value={searchQuery}
                onChange={handleSearchChange}
              />
            </div>
          </div>

          {/* FILTER CHIPS - Swiper */}
          <div className="mt-4">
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
                    <button 
                      onClick={() => handleFilterClick(chip.label)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-full text-[12px] whitespace-nowrap border transition-colors
                        ${activeFilter === chip.label 
                          ? "border-[#82CD36] bg-[#82CD36] text-black font-medium" 
                          : "bg-[#1A1A1A] border-[#1f1f1f] text-gray-300 hover:border-lime-400 hover:text-lime-400"
                        }`}
                    >
                      <Icon size={chip.iconSize} />
                      {chip.label}
                    </button>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>

          {/* TITLE SECTION */}
          <div className="flex items-center justify-between mt-6">
            <div>
              <h3 className="text-[16px] font-semibold">Available Foodies</h3>
            </div>
          </div>
        </div>

        {/* FOOD CARDS - Scrollable content */}
        <div className="flex-1 overflow-y-auto space-y-6 pb-6">
          {filteredVendors.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-16 h-16 bg-[#1A1A1A] rounded-full flex items-center justify-center mb-4">
                <Search size={24} className="text-gray-500" />
              </div>
              <h3 className="text-lg font-medium text-gray-300 mb-2">No vendors found</h3>
              <p className="text-sm text-gray-500 text-center max-w-[250px]">
                Try adjusting your search or filter to find what you're looking for
              </p>
            </div>
          ) : (
            filteredVendors.map((vendor) => (
              <div
                key={vendor.id}
                className="bg-[#1A1A1A] border border-[#1f1f1f] rounded-xl hover:border-lime-400/30 transition-colors"
              >
                {/* Vendor Header */}
                <div className="px-5 pt-5">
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

                {/* Divider */}
                <div className="h-px bg-[#1f1f1f]"></div>

                {/* Description and Content */}
                <div className="px-5 py-4">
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

                {/* Divider */}
                <div className="h-px bg-[#1f1f1f]"></div>

                {/* Action Button */}
                <div className="p-5">
                  <Link to="/food-menu">
                    <button className="w-full flex items-center justify-center gap-2 bg-[#82CD36] text-black py-3 rounded-full text-[14px] font-medium transition-colors hover:bg-lime-500">
                      View Menu
                     
                    </button>
                  </Link>
                </div>
              </div>
            ))
          )}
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
    </div>
  );
};

export default FoodList;