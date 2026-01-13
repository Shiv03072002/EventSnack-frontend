import { ArrowLeft, User, Plus, Minus, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const cartItems = [
  {
    id: 1,
    name: "Classic Cheeseburger",
    price: 6.5,
    qty: 1,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300",
  },
  {
    id: 2,
    name: "Margherita Pizza",
    price: 8.0,
    qty: 2,
    image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=300",
  },
  {
    id: 3,
    name: "Refreshing Lemonade",
    price: 3.0,
    qty: 2,
    image: "https://images.unsplash.com/photo-1558640479-823b4d7b5d9b?w=300",
  },
];

const pickupSlots = [
  "11:00 - 11:30",
  "12:00 - 12:30",
  "13:00 - 13:30",
  "14:00 - 14:30",
  "15:00 - 15:30",
];

const priceItems = [
  { label: "Item total", amount: "€28.50" },
  { label: "Platform fee", amount: "€1.00" },
  { label: "Taxes", amount: "€1.00" },
];

export default function CartPage() {
  return (
    <div className="min-h-screen bg-[#0F0F0F] px-4">
      <div className="max-w-[360px] mx-auto min-h-screen text-white pt-6 pb-28">
        {/* HEADER */}
        <div className="flex items-center justify-between mb-6">
          <button className="w-9 h-9 rounded-full bg-[#82CD36] flex items-center justify-center">
            <ArrowLeft size={18} className="text-black" />
          </button>

          <h2 className="font-semibold text-[16px]">Your cart</h2>

          <button className="w-9 h-9 rounded-full bg-[#82CD36] flex items-center justify-center">
            <User size={18} className="text-black" />
          </button>
        </div>

        {/* CART ITEMS */}
        <div className="bg-[#1A1A1A] border border-[#1f1f1f] rounded-xl mb-5 p-1">
          {cartItems.map((item, index) => (
            <div key={item.id}>
              <div className="p-4 flex gap-4">
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-xl object-cover border border-[#1f1f1f]"
                />

                {/* Content */}
                <div className="flex-1">
                  <p className="text-[14px] font-medium mb-2">{item.name}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 border border-[#82CD36] rounded-full px-3 py-1.5">
                      <button>
                        <Minus size={14} className="text-[#82CD36]" />
                      </button>
                      <span className="text-sm">{item.qty}</span>
                      <button>
                        <Plus size={14} className="text-[#82CD36]" />
                      </button>
                    </div>

                    <span className="text-[14px] font-medium">
                      €{item.price.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Dotted divider (except last) */}
              {index < cartItems.length - 1 && (
                <div className="border-b border-dashed border-[#2A2A2A] mx-4"></div>
              )}
            </div>
          ))}
        </div>

        {/* ADD MORE */}
        <button className="text-[#82CD36] text-[13px] mb-6">
          + Add more items
        </button>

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
                className={`px-4 py-2 rounded-full text-[12px] border
                  ${
                    index === 2
                      ? "bg-[#82CD36]/10 border-[#82CD36] text-white"
                      : "border-[#1f1f1f] text-gray-400"
                  }`}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>

        {/* PRICE SUMMARY */}
        <h3 className="text-[14px] font-medium mb-4">Price Summary</h3>
        <div className="bg-[#1A1A1A] border border-[#1f1f1f] rounded-xl p-4">
          <div className="space-y-2 text-[13px] text-gray-400">
            {priceItems.map((item, index) => (
              <div key={index} className="flex justify-between">
                <span>{item.label}</span>
                <span>{item.amount}</span>
              </div>
            ))}
          </div>

          {/* Dotted divider before total */}
          <div className="border-t border-dashed border-[#2A2A2A] my-4"></div>

          <div className="flex justify-between font-medium text-white">
            <span>Total</span>
            <span>€30.50</span>
          </div>
        </div>

        {/* CHECKOUT */}
        <Link
          to="/checkout"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-[360px]"
        >
          <div className="w-full bg-[#82CD36] text-black rounded-full py-4 px-5 flex items-center justify-between font-medium hover:bg-lime-500 transition-colors">
            <span className="text-[14px]">Order total | €30.50</span>
            <span className="flex items-center gap-1 text-[14px]">
              Checkout <ChevronRight size={16} />
            </span>
          </div>
        </Link>
      </div>
    </div>
  );
}
