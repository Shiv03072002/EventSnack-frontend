import { useState, useEffect } from "react";
import { ArrowLeft, User, Plus, Minus, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/Header";

const pickupSlots = [
  "11:00 - 11:30",
  "12:00 - 12:30",
  "13:00 - 13:30",
  "14:00 - 14:30",
  "15:00 - 15:30",
];

export default function CartPage() {
  const [cartItems, setCartItems] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(2); // Default to 13:00 - 13:30
  const [priceSummary, setPriceSummary] = useState({
    itemTotal: 0,
    platformFee: 1.0,
    taxes: 1.0,
    total: 0,
  });

  // Load cart items from localStorage on component mount
  useEffect(() => {
    const loadCart = () => {
      try {
        const savedCart = localStorage.getItem("foodCart");
        if (savedCart) {
          const parsedCart = JSON.parse(savedCart);
          if (Array.isArray(parsedCart) && parsedCart.length > 0) {
            setCartItems(parsedCart);
          }
        }
      } catch (error) {
        console.error("Error loading cart from localStorage:", error);
      }
    };

    loadCart();
  }, []);

  // Calculate price summary when cart items change
  useEffect(() => {
    const itemTotal = cartItems.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const total = itemTotal + priceSummary.platformFee + priceSummary.taxes;
    
    setPriceSummary(prev => ({
      ...prev,
      itemTotal: parseFloat(itemTotal.toFixed(2)),
      total: parseFloat(total.toFixed(2)),
    }));
  }, [cartItems]);

  // Handle quantity changes
  const handleQuantityChange = (id, change) => {
    setCartItems(prevItems => {
      const updatedItems = prevItems.map(item => {
        if (item.id === id) {
          const newQty = item.qty + change;
          return {
            ...item,
            qty: newQty >= 1 ? newQty : 1, // Minimum 1 in cart page
          };
        }
        return item;
      }).filter(item => item.qty > 0); // Remove items with quantity 0

      // Update localStorage
      if (updatedItems.length > 0) {
        localStorage.setItem("foodCart", JSON.stringify(updatedItems));
      } else {
        localStorage.removeItem("foodCart");
      }

      return updatedItems;
    });
  };

  // Handle remove item
  const handleRemoveItem = (id) => {
    setCartItems(prevItems => {
      const updatedItems = prevItems.filter(item => item.id !== id);
      
      // Update localStorage
      if (updatedItems.length > 0) {
        localStorage.setItem("foodCart", JSON.stringify(updatedItems));
      } else {
        localStorage.removeItem("foodCart");
      }

      return updatedItems;
    });
  };

  // If cart is empty, show empty state
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#0F0F0F] px-4">
        <div className="max-w-[380px] mx-auto min-h-screen text-white pt-6 pb-6 flex flex-col">
          {/* HEADER */}
          <Header title="Your Cart" />

          {/* EMPTY CART STATE */}
          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="text-center mb-8">
              <div className="w-24 h-24 rounded-full bg-[#1A1A1A] border border-[#1f1f1f] flex items-center justify-center mb-4 mx-auto">
                <div className="text-gray-500 text-4xl">🛒</div>
              </div>
              <h3 className="text-[16px] font-medium mb-2">Your cart is empty</h3>
              <p className="text-[13px] text-gray-400 mb-6">
                Add some delicious items to get started
              </p>
            </div>

            <Link
              to="/food-menu"
              className="w-full bg-[#82CD36] text-black rounded-full py-4 px-5 flex items-center justify-center font-medium hover:bg-lime-500 transition-colors"
            >
              Browse Menu
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F0F0F] px-4">
      <div className="max-w-[360px] mx-auto min-h-screen text-white pt-6 pb-28">
        {/* HEADER */}
        <Header title="Your Cart" />

        {/* CART ITEMS */}
        <div className="bg-[#1A1A1A] border border-[#1f1f1f] rounded-xl mb-5">
          {cartItems.map((item, index) => (
            <div key={item.id}>
              <div className="p-5 flex gap-4">
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-xl object-cover border border-[#1f1f1f]"
                />

                {/* Content */}
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-3">
                    <p className="text-[14px] font-medium">{item.name}</p>
                    <button 
                      onClick={() => handleRemoveItem(item.id)}
                      className="text-gray-500 hover:text-red-400 text-[12px]"
                    >
                      Remove
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 bg-[#242F18] border border-[#82CD36] rounded-full px-4 py-1.5">
                      <button 
                        onClick={() => handleQuantityChange(item.id, -1)}
                        className="w-6 h-6 flex items-center justify-center hover:bg-[#82CD36]/20 rounded-full transition-colors"
                      >
                        <Minus size={14} className="text-[#82CD36]" />
                      </button>
                      <span className="text-sm font-medium">{item.qty}</span>
                      <button 
                        onClick={() => handleQuantityChange(item.id, 1)}
                        className="w-6 h-6 flex items-center justify-center hover:bg-[#82CD36]/20 rounded-full transition-colors"
                      >
                        <Plus size={14} className="text-[#82CD36]" />
                      </button>
                    </div>

                    <span className="text-[14px] font-medium">
                      €{(item.price * item.qty).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Dotted divider (except last) */}
              {index < cartItems.length - 1 && (
                <div className="border-b border-dashed border-[#2A2A2A] mx-5"></div>
              )}
            </div>
          ))}
        </div>

        {/* ADD MORE */}
        <Link to="/food-menu">
          <button className="text-[#82CD36] text-[13px] mb-6 hover:text-lime-400 transition-colors">
            + Add more items
          </button>
        </Link>

        {/* PICKUP TIME */}
        <div className="mb-6">
          <h3 className="text-[14px] font-medium mb-3">
            Choose time for pickup
          </h3>
          <p className="text-[12px] text-gray-500 mb-3">
            Available pickup slots
          </p>

          <div className="flex flex-wrap gap-2">
            {pickupSlots.map((slot, index) => (
              <button
                key={index}
                onClick={() => setSelectedSlot(index)}
                className={`px-4 py-2 rounded-full text-[12px] border transition-colors
                  ${
                    index === selectedSlot
                      ? "bg-[#82CD36]/10 border-[#82CD36] text-white"
                      : "border-[#1f1f1f] text-gray-400 hover:border-lime-400/50 hover:text-lime-400"
                  }`}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>

        {/* PRICE SUMMARY */}
        <h3 className="text-[14px] font-medium mb-4">Price Summary</h3>
        <div className="bg-[#1A1A1A] border border-[#1f1f1f] rounded-xl p-5">
          <div className="space-y-3 text-[13px] text-gray-400">
            <div className="flex justify-between">
              <span>Item total</span>
              <span>€{priceSummary.itemTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Platform fee</span>
              <span>€{priceSummary.platformFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Taxes</span>
              <span>€{priceSummary.taxes.toFixed(2)}</span>
            </div>
          </div>

          {/* Dotted divider before total */}
          <div className="border-t border-dashed border-[#2A2A2A] my-4"></div>

          <div className="flex justify-between font-medium text-white text-[15px]">
            <span>Total</span>
            <span>€{priceSummary.total.toFixed(2)}</span>
          </div>
        </div>

        {/* CHECKOUT */}
        <Link
          to="/checkout"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-[360px]"
        >
          <div className="w-full bg-[#82CD36] text-black rounded-full py-4 px-5 flex items-center justify-between font-medium hover:bg-lime-500 transition-colors shadow-lg">
            <span className="text-[14px]">
              Order total | €{priceSummary.total.toFixed(2)}
            </span>
            <span className="flex items-center gap-1 text-[14px]">
              Checkout <ChevronRight size={16} />
            </span>
          </div>
        </Link>
      </div>
    </div>
  );
}