import {
  ArrowLeft,
  User,
  Search,
  Plus,
  Minus,
  ChevronRight,
} from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Link } from "react-router-dom";
const categories = ["All", "Burger", "Pizza", "Drinks"];

const items = [
  {
    id: 1,
    name: "Classic Cheeseburger",
    desc: "Chicken patty, cheddar, lettuce",
    price: "€6.50",
    qty: 1,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Savory Taco Delight",
    desc: "Spicy chicken, melted cheese, fresh cilantro",
    price: "€5.00",
    qty: 0,
    image:
      "https://images.unsplash.com/photo-1601924582975-7d3f7c7e0c2d?w=400&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Margherita Pizza",
    desc: "Fresh mozzarella, basil, tomato sauce",
    price: "€8.00",
    qty: 0,
    image:
      "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&auto=format&fit=crop",
  },
];

export default function FoodMenu() {
  return (
    <div className="min-h-screen bg-[#0F0F0F] px-4">
      <div className="max-w-[360px] mx-auto min-h-screen flex flex-col text-white pt-6 pb-6">
        {/* 🔒 STICKY TOP SECTION */}
        <div className="sticky top-0 z-50 bg-[#0F0F0F] pb-2">
          {/* NAVBAR */}
          <div className="flex items-center justify-between mb-5">
            <button className="w-9 h-9 rounded-full bg-[#82CD36] flex items-center justify-center hover:bg-lime-500 transition-colors">
              <ArrowLeft size={18} className="text-black" />
            </button>

            <div className="text-center">
              <h2 className="font-semibold text-[16px]">Burger Forge</h2>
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
              placeholder="Search food..."
              className="bg-transparent w-full text-sm outline-none placeholder:text-gray-500"
            />
          </div>

          {/* FILTER CHIPS */}

          <div className="mb-3">
            <Swiper slidesPerView="auto" spaceBetween={8}>
              {categories.map((cat) => (
                <SwiperSlide key={cat} className="!w-auto">
                  <button
                    className={`px-4 py-2 rounded-full text-[12px] whitespace-nowrap border transition-colors
            ${
              cat === "All"
                ? "border-[#82CD36] bg-[#82CD36]/10 text-white"
                : "border-[#1f1f1f] text-gray-400 hover:border-lime-400 hover:text-lime-400 bg-[#1A1A1A]"
            }`}
                  >
                    {cat}
                  </button>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>

        {/* SECTION TITLE */}
        <h3 className="text-[15px] font-semibold mb-3">All Items</h3>

        {/* 🧾 SCROLLABLE FOOD LIST - Single Container */}
        <div className="flex-1 overflow-y-auto  pb-10">
          <div className="bg-[#1A1A1A] border border-[#1f1f1f] rounded-xl hover:border-lime-400/30 transition-colors">
            {/* All items in one container */}
            {items.map((item, index) => (
              <div key={item.id}>
                {/* Individual item row */}
                <div className="p-4">
                  <div className="flex gap-4">
                    {/* Text Content */}
                    <div className="flex-1">
                      <h4 className="font-medium text-[15px] mb-1">
                        {item.name}
                      </h4>
                      <p className="text-[13px] text-gray-400 mb-3">
                        {item.desc}
                      </p>
                      <p className="text-[16px] font-medium mb-4">
                        {item.price}
                      </p>

                      {/* Quantity Controls / Add Button */}
                      {item.qty > 0 ? (
                        <div className="flex items-center bg-[#242F18] justify-between w-32 border border-[#82CD36] rounded-full px-4 py-2">
                          <button className="w-6 h-6 flex items-center justify-center hover:bg-[#82CD36]/20 rounded-full transition-colors">
                            <Minus size={14} className="text-[#82CD36]" />
                          </button>
                          <span className="text-sm font-medium">
                            {item.qty}
                          </span>
                          <button className="w-6 h-6 flex items-center  justify-center hover:bg-[#82CD36]/20 rounded-full transition-colors">
                            <Plus size={14} className="text-[#82CD36]" />
                          </button>
                        </div>
                      ) : (
                        <button className="border border-[#82CD36] bg-[#242F18] text-[#82CD36] px-5 py-2 rounded-full text-sm font-medium hover:bg-[#82CD36]/10 transition-colors">
                          Add +
                        </button>
                      )}
                    </div>

                    {/* Image Placeholder */}
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-28 h-28 rounded-xl object-cover border border-[#1f1f1f] bg-[#2A2A2A]"
                    />
                  </div>
                </div>

                {/* Divider between items (except last) */}
                {index < items.length - 1 && (
                  <div className="mx-4 border-b border-dashed border-[#2f2f2f]" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 🟢 STICKY BOTTOM CART */}
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-[360px]">
          <Link to="/cart">
            <button className="w-full bg-[#82CD36] text-black rounded-full py-4 px-5 flex items-center justify-between font-medium hover:bg-lime-500 transition-colors">
              <span className="text-[14px]">5 items added | €28.50</span>
              <span className="flex items-center gap-1 text-[14px]">
                View cart <ChevronRight size={16} />
              </span>
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
