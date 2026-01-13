import { useState, useEffect } from "react";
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
import Header from "../components/Header";

const categories = ["All", "Burger", "Pizza", "Drinks"];

const initialItems = [
  {
    id: 1,
    name: "Classic Cheeseburger",
    desc: "Chicken patty, cheddar, lettuce",
    price: 6.50,
    qty: 0, // Changed from 1 to 0
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Savory Taco Delight",
    desc: "Spicy chicken, melted cheese, fresh cilantro",
    price: 5.00,
    qty: 0,
    image:
      "https://images.unsplash.com/photo-1601924582975-7d3f7c7e0c2d?w=400&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Margherita Pizza",
    desc: "Fresh mozzarella, basil, tomato sauce",
    price: 8.00,
    qty: 0,
    image:
      "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&auto=format&fit=crop",
  },
];

export default function FoodMenu() {
  // Load cart from localStorage on component mount
  const [items, setItems] = useState(() => {
    const savedCart = localStorage.getItem("foodCart");
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        if (Array.isArray(parsedCart)) {
          // Merge initial items with saved cart
          return initialItems.map(item => {
            const savedItem = parsedCart.find(saved => saved.id === item.id);
            return savedItem ? { ...item, qty: savedItem.qty || 0 } : { ...item, qty: 0 };
          });
        }
      } catch (error) {
        console.error("Error loading cart from localStorage:", error);
      }
    }
    // Return all items with qty: 0 if no saved cart
    return initialItems.map(item => ({ ...item, qty: 0 }));
  });

  // Calculate cart totals
  const [cartSummary, setCartSummary] = useState({
    totalItems: 0,
    totalPrice: 0,
  });

  // Update cart summary whenever items change
  useEffect(() => {
    const totalItems = items.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = items.reduce((sum, item) => sum + (item.price * item.qty), 0);
    
    setCartSummary({
      totalItems,
      totalPrice: parseFloat(totalPrice.toFixed(2)),
    });

    // Save cart to localStorage - only items with qty > 0
    const cartToSave = items.filter(item => item.qty > 0);
    if (cartToSave.length > 0) {
      localStorage.setItem("foodCart", JSON.stringify(cartToSave));
    } else {
      localStorage.removeItem("foodCart");
    }
  }, [items]);

  // Handle quantity changes
  const handleQuantityChange = (id, change) => {
    setItems(prevItems =>
      prevItems.map(item => {
        if (item.id === id) {
          const newQty = item.qty + change;
          return {
            ...item,
            qty: newQty >= 0 ? newQty : 0,
          };
        }
        return item;
      })
    );
  };

  // Handle add button click
  const handleAddItem = (id) => {
    handleQuantityChange(id, 1);
  };

  return (
    <div className="min-h-screen bg-[#0F0F0F] px-4">
      <div className="max-w-[360px] mx-auto min-h-screen flex flex-col text-white">
        {/* 🔒 STICKY TOP SECTION */}
        <div className="sticky top-0 z-50 bg-[#0F0F0F] pb-4 pt-6">
          {/* NAVBAR */}
          <Header title="Wacken 2025" subtitle="Rock Bottom Stadium, Germany" />

          {/* SEARCH */}
          <div className="mt-4">
            <div className="flex items-center bg-[#1A1A1A] border border-[#1f1f1f] rounded-sm px-3 py-3 hover:border-lime-400/50 transition-colors">
              <Search size={16} className="text-gray-500 mr-2" />
              <input
                placeholder="Search food..."
                className="bg-transparent w-full text-sm outline-none placeholder:text-gray-500"
              />
            </div>
          </div>

          {/* FILTER CHIPS */}
          <div className="mt-4">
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

          {/* SECTION TITLE */}
          <div className="mt-6">
            <h3 className="text-[15px] font-semibold">All Items</h3>
          </div>
        </div>

        {/* 🧾 SCROLLABLE FOOD LIST */}
        <div className="flex-1 overflow-y-auto pb-24">
          <div className="bg-[#1A1A1A] border border-[#1f1f1f] rounded-xl hover:border-lime-400/30 transition-colors">
            {items.map((item, index) => (
              <div key={item.id}>
                <div className="p-5">
                  <div className="flex gap-5">
                    {/* Text Content */}
                    <div className="flex-1">
                      <h4 className="font-medium text-[15px] mb-1">
                        {item.name}
                      </h4>
                      <p className="text-[13px] text-gray-400 mb-3">
                        {item.desc}
                      </p>
                      <p className="text-[16px] font-medium mb-4">
                        €{item.price.toFixed(2)}
                      </p>

                      {/* Quantity Controls / Add Button */}
                      {item.qty > 0 ? (
                        <div className="flex items-center bg-[#242F18] justify-between w-32 border border-[#82CD36] rounded-full px-4 py-2">
                          <button 
                            onClick={() => handleQuantityChange(item.id, -1)}
                            className="w-6 h-6 flex items-center justify-center hover:bg-[#82CD36]/20 rounded-full transition-colors"
                          >
                            <Minus size={14} className="text-[#82CD36]" />
                          </button>
                          <span className="text-sm font-medium">
                            {item.qty}
                          </span>
                          <button 
                            onClick={() => handleQuantityChange(item.id, 1)}
                            className="w-6 h-6 flex items-center justify-center hover:bg-[#82CD36]/20 rounded-full transition-colors"
                          >
                            <Plus size={14} className="text-[#82CD36]" />
                          </button>
                        </div>
                      ) : (
                        <button 
                          onClick={() => handleAddItem(item.id)}
                          className="border border-[#82CD36] bg-[#242F18] text-[#82CD36] px-5 py-2 rounded-full text-sm font-medium hover:bg-[#82CD36]/10 transition-colors"
                        >
                          Add +
                        </button>
                      )}
                    </div>

                    {/* Image */}
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-28 h-28 rounded-xl object-cover border border-[#1f1f1f]"
                    />
                  </div>
                </div>

                {/* Divider between items (except last) */}
                {index < items.length - 1 && (
                  <div className="mx-5 border-b border-dashed border-[#2f2f2f]" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 🟢 STICKY BOTTOM CART - Only shows if items are in cart */}
        {cartSummary.totalItems > 0 && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-[360px] z-40">
            <Link to="/cart">
              <button className="w-full bg-[#82CD36] text-black rounded-full py-4 px-5 flex items-center justify-between font-medium hover:bg-lime-500 transition-colors shadow-lg">
                <span className="text-[14px]">
                  {cartSummary.totalItems} {cartSummary.totalItems === 1 ? 'item' : 'items'} added | €{cartSummary.totalPrice.toFixed(2)}
                </span>
                <span className="flex items-center gap-1 text-[14px]">
                  View cart <ChevronRight size={16} />
                </span>
              </button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}