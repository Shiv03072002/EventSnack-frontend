import {
    ArrowLeft,
    User,
    ChevronDown,
    CreditCard,
    Wallet,
    MapPin,
    Clock,
  } from "lucide-react";
  
  export default function CheckoutPage() {
    return (
      <div className="min-h-screen bg-[#0F0F0F] px-4">
        <div className="max-w-[360px] mx-auto min-h-screen text-white pt-6 pb-28">
  
          {/* HEADER */}
          <div className="flex items-center justify-between mb-6">
            <button className="w-9 h-9 rounded-full bg-[#82CD36] flex items-center justify-center">
              <ArrowLeft size={18} className="text-black" />
            </button>
  
            <h2 className="font-semibold text-[16px]">Checkout</h2>
  
            <button className="w-9 h-9 rounded-full bg-[#82CD36] flex items-center justify-center">
              <User size={18} className="text-black" />
            </button>
          </div>
  
          {/* YOUR ORDER */}
          <div className="bg-[#1A1A1A] border border-[#1f1f1f] rounded-xl p-4 mb-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[14px] font-medium">Your order</h3>
              <ChevronDown size={16} className="text-gray-400" />
            </div>
  
            <div className="space-y-2 text-[13px] text-gray-300">
              <div className="flex justify-between">
                <span>Classic Cheeseburger ×1</span>
                <span>€6.50</span>
              </div>
              <div className="flex justify-between">
                <span>Margherita Pizza ×2</span>
                <span>€16.00</span>
              </div>
              <div className="flex justify-between">
                <span>Refreshing Lemonade ×2</span>
                <span>€6.00</span>
              </div>
            </div>
  
            <div className="border-t border-[#1f1f1f] mt-4 pt-4 space-y-2 text-[13px] text-gray-400">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>€28.50</span>
              </div>
              <div className="flex justify-between">
                <span>Fees & taxes</span>
                <span>€2.00</span>
              </div>
            </div>
  
            <div className="flex justify-between font-medium mt-4 pt-4 border-t border-[#1f1f1f]">
              <span>Total</span>
              <span>€30.50</span>
            </div>
          </div>
  
          {/* PICKUP DETAILS */}
          <div className="bg-[#1A1A1A] border border-[#1f1f1f] rounded-xl p-4 mb-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[14px] font-medium">Pickup details</h3>
              <ChevronDown size={16} className="text-gray-400" />
            </div>
  
            <div className="space-y-3 text-[13px] text-gray-300">
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-gray-400" />
                <span className="flex-1">Pickup location</span>
                <span className="text-gray-400">Gate C</span>
              </div>
  
              <div className="flex items-center gap-2">
                <Clock size={14} className="text-gray-400" />
                <span className="flex-1">Time for pickup</span>
                <span className="text-gray-400">11:30 – 12:00</span>
              </div>
  
              <div className="text-[12px] text-gray-500 bg-[#121212] rounded-lg px-3 py-2">
                You’ll be notified when your order is ready.
              </div>
            </div>
          </div>
  
          {/* PAYMENT METHOD */}
          <div className="bg-[#1A1A1A] border border-[#1f1f1f] rounded-xl p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[14px] font-medium">Payment method</h3>
              <ChevronDown size={16} className="text-gray-400" />
            </div>
  
            <div className="space-y-3 text-[13px]">
              <label className="flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-2">
                  <CreditCard size={16} className="text-gray-400" />
                  <span>Card</span>
                </div>
                <input type="radio" name="payment" defaultChecked />
              </label>
  
              <label className="flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-2">
                  <Wallet size={16} className="text-gray-400" />
                  <span>Cash (pay at pickup)</span>
                </div>
                <input type="radio" name="payment" />
              </label>
            </div>
          </div>
  
          {/* PLACE ORDER */}
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-[360px]">
            <button className="w-full bg-[#82CD36] text-black rounded-full py-4 px-5 flex items-center justify-center font-medium hover:bg-lime-500 transition-colors">
              Place order | €30.50
            </button>
          </div>
        </div>
      </div>
    );
  }
  