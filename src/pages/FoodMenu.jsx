import { useState, useEffect, useMemo } from "react";
import {
  ArrowLeft,
  User,
  Search,
  Plus,
  Minus,
  ChevronRight,
  Filter,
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
    qty: 0,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&auto=format&fit=crop",
    category: "Burger",
  },
  {
    id: 2,
    name: "Savory Taco Delight",
    desc: "Spicy chicken, melted cheese, fresh cilantro",
    price: 5.00,
    qty: 0,
    image: 
       "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=400&q=80",

    category: "Burger",
  },
  {
    id: 3,
    name: "Margherita Pizza",
    desc: "Fresh mozzarella, basil, tomato sauce",
    price: 8.00,
    qty: 0,
    image:
      "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&auto=format&fit=crop",
    category: "Pizza",
  },
  {
    id: 4,
    name: "Pepperoni Pizza",
    desc: "Pepperoni, mozzarella, tomato sauce",
    price: 9.00,
    qty: 0,
    image:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&auto=format&fit=crop",
    category: "Pizza",
  },
  {
    id: 5,
    name: "Coca-Cola",
    desc: "330ml can",
    price: 2.50,
    qty: 0,
    image:
      "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&auto=format&fit=crop",
    category: "Drinks",
  },
  {
    id: 6,
    name: "Orange Juice",
    desc: "Freshly squeezed, 250ml",
    price: 3.00,
    qty: 0,
    image:
      "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&auto=format&fit=crop",
    category: "Drinks",
  },
  {
    id: 7,
    name: "BBQ Burger",
    desc: "Beef patty, BBQ sauce, onion rings",
    price: 7.50,
    qty: 0,
    image: 
       "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80",

    category: "Burger",
  },
  {
    id: 8,
    name: "Veggie Pizza",
    desc: "Bell peppers, mushrooms, olives, onions",
    price: 8.50,
    qty: 0,
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&auto=format&fit=crop",
    category: "Pizza",
  },
];

export default function FoodMenu() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  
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

  // Filter items based on active category and search query
  const filteredItems = useMemo(() => {
    return items.filter(item => {
      // Filter by category
      const matchesCategory = 
        activeCategory === "All" || 
        item.category === activeCategory;
      
      // Filter by search query
      const matchesSearch = 
        searchQuery === "" ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.desc.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesCategory && matchesSearch;
    });
  }, [items, activeCategory, searchQuery]);

  // Calculate cart totals from ALL items (not just filtered)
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

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  return (
    <div className="min-h-screen bg-[#0F0F0F] px-4">
      <div className="max-w-[380px] mx-auto min-h-screen flex flex-col text-white">
        {/* 🔒 STICKY TOP SECTION */}
        <div className="sticky top-0 z-50 bg-[#0F0F0F] pb-4 pt-6">
          {/* NAVBAR */}
          <Header title="Wacken 2025" subtitle="Rock Bottom Stadium, Germany" />

          {/* SEARCH AND FILTER ROW */}
          <div className="flex gap-3 mt-4">
            {/* SEARCH - Takes 2/3 width */}
            <div className="flex-1">
              <div className="flex items-center bg-[#1A1A1A] border border-[#1f1f1f] rounded-sm px-3 py-4 hover:border-lime-400/50 transition-colors">
                <Search size={16} className="text-gray-500 mr-2" />
                <input
                  placeholder="Search food..."
                  className="bg-transparent w-full text-sm outline-none placeholder:text-gray-500"
                  value={searchQuery}
                  onChange={handleSearchChange}
                />
              </div>
            </div>
          </div>

          {/* FILTER CHIPS */}
          <div className="mt-4">
            <Swiper slidesPerView="auto" spaceBetween={8}>
              {categories.map((cat) => (
                <SwiperSlide key={cat} className="!w-auto">
                  <button
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-full text-[12px] whitespace-nowrap border transition-colors flex items-center gap-2
                      ${
                        activeCategory === cat
                          ? "border-[#82CD36] bg-[#82CD36] text-black font-medium"
                          : "border-[#1f1f1f] text-gray-400 hover:border-lime-400 hover:text-white bg-[#1A1A1A]"
                      }`}
                  >
                    {cat === "All" && <Filter size={12} />}
                    {cat === "Burger" && (
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M5 22h14c1.103 0 2-.897 2-2v-8c0-1.103-.897-2-2-2h-4V8c0-2.757-2.243-5-5-5S5 5.243 5 8v2H4c-1.103 0-2 .897-2 2v8c0 1.103.897 2 2 2h1zM7 8c0-1.654 1.346-3 3-3s3 1.346 3 3v2H7V8zm-3 4h16v8H4v-8z"/>
                      </svg>
                    )}
                    {cat === "Pizza" && (
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5c-1.4 0-2.5-1.1-2.5-2.5s1.1-2.5 2.5-2.5 2.5 1.1 2.5 2.5-1.1 2.5-2.5 2.5z"/>
                      </svg>
                    )}
                    {cat === "Drinks" && (
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M18 6h-2V4c0-1.1-.9-2-2-2H8c-1.1 0-2 .9-2 2v2H4c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zM8 4h8v2H8V4zm10 15H4V8h14v11z"/>
                      </svg>
                    )}
                    {cat}
                  </button>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* SECTION TITLE */}
          <div className="mt-6 flex justify-between items-center">
            <div>
              <h3 className="text-[15px] font-semibold">All Items</h3>
              {searchQuery && (
                <span className="text-[12px] text-gray-400 mt-1">
                  {filteredItems.length} items found for "{searchQuery}"
                </span>
              )}
            </div>
            
          </div>
        </div>

        {/* 🧾 SCROLLABLE FOOD LIST */}
        <div className="flex-1 overflow-y-auto pb-24">
          {filteredItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-16 h-16 bg-[#1A1A1A] rounded-full flex items-center justify-center mb-4">
                <Search size={24} className="text-gray-500" />
              </div>
              <h3 className="text-lg font-medium text-gray-300 mb-2">No items found</h3>
              <p className="text-sm text-gray-500 text-center max-w-[250px]">
                {searchQuery 
                  ? "Try a different search term or category"
                  : "No items in this category"
                }
              </p>
            </div>
          ) : (
            <div className="bg-[#1A1A1A] border border-[#1f1f1f] rounded-xl hover:border-lime-400/30 transition-colors">
              {filteredItems.map((item, index) => (
                <div key={item.id}>
                  <div className="p-5">
                    <div className="flex gap-5">
                      {/* Text Content */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium text-[15px]">
                              {item.name}
                            </h4>
                           
                          </div>
                        </div>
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
                  {index < filteredItems.length - 1 && (
                    <div className="mx-5 border-b border-dashed border-[#2f2f2f]" />
                  )}
                </div>
              ))}
            </div>
          )}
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