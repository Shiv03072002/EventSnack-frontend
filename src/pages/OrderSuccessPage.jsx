import { Check, MapPin, Clock4 } from "lucide-react";
import { Link } from "react-router-dom";
import { MousePointer2 } from "lucide-react";

export default function OrderSuccessPage() {
  return (
    <div className="min-h-screen bg-[#0F0F0F] px-4 flex items-center justify-center">
      <div className="max-w-[380px] w-full text-white text-center">
        {/* SUCCESS ICON */}
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 rounded-full bg-[#82CD36] flex items-center justify-center">
            <Check size={40} className="text-white" strokeWidth={3} />
          </div>
        </div>

        {/* TITLE */}
        <h2 className="text-[18px] font-semibold mb-2">Order confirmed</h2>
        <p className="text-[13px] text-gray-400 mb-6">
          Your order has been placed successfully.
        </p>

        {/* PICKUP DETAILS CARD */}
        <div className="bg-[#1A1A1A] border border-[#1f1f1f] rounded-xl p-4 text-left mb-6">
          <h3 className="text-[14px] font-medium mb-4">Pickup details</h3>

          {/* Full-width divider */}
          <div className="-mx-4 h-px bg-[#222] mb-2" />

          <div className="text-[13px] text-gray-300">
            {/* Location */}
            <div className="flex items-center gap-2 py-2">
              <MousePointer2
                size={16}
                strokeWidth={2.5}
                className="text-white scale-x-[-1] fill-white drop-shadow-[0_0_4px_rgba(130,205,54,0.6)]"
              />
              <span className="flex-1">Pickup location</span>
              <span className="text-gray-400">Gate C</span>
            </div>

            {/* Time */}
            <div className="flex items-center gap-2 py-2">
              <Clock4 size={14} className="text-gray-400 " />
              <span className="flex-1">Time for pickup</span>
              <span className="text-gray-400">11:30 – 12:00</span>
            </div>

            {/* Info box */}
            <div className="mt-3 inline-flex text-[12px] text-white bg-[#262626] border border-gray-800 rounded-full px-8 py-1">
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
