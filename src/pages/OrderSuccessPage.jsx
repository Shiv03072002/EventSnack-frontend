import { Check, MapPin, Clock } from "lucide-react";
import { Link } from "react-router-dom";

export default function OrderSuccessPage() {
  return (
    <div className="min-h-screen bg-[#0F0F0F] px-4 flex items-center justify-center">
      <div className="max-w-[380px] w-full text-white text-center">

        {/* SUCCESS ICON */}
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 rounded-full bg-[#82CD36] flex items-center justify-center">
            <Check size={40} className="text-black" strokeWidth={3} />
          </div>
        </div>

        {/* TITLE */}
        <h2 className="text-[18px] font-semibold mb-2">
          Order confirmed
        </h2>
        <p className="text-[13px] text-gray-400 mb-6">
          Your order has been placed successfully.
        </p>

        {/* PICKUP DETAILS CARD */}
        <div className="bg-[#1A1A1A] border border-[#1f1f1f] rounded-xl p-4 text-left mb-6">
          <h3 className="text-[14px] font-medium mb-4">
            Pickup details
          </h3>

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
              We’ll notify you when your order is ready.
            </div>
          </div>
        </div>

        {/* ACTION BUTTON */}
        <Link to="/food-menu">
          <button className="w-full bg-[#82CD36] text-black rounded-full py-4 font-medium text-[14px] hover:bg-lime-500 transition-colors mb-3">
            Back to foodies
          </button>
        </Link>

        {/* SECONDARY ACTION */}
        <Link
          to="/orders"
          className="text-[13px] text-gray-400 hover:text-white transition-colors"
        >
          View order status
        </Link>
      </div>
    </div>
  );
}
