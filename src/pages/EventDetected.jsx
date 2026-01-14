import { ArrowLeft, MapPin, User, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { MousePointer2 } from "lucide-react";

const EventDetected = () => {
  return (
    <div className="min-h-screen bg-black px-4">
      <div className="max-w-95 mx-auto min-h-screen flex flex-col text-white pt-6 pb-6">
        {/* HEADER */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <MousePointer2
                  size={16}
                  strokeWidth={2.5}
                  className="text-[#82CD36] scale-x-[-1] fill-[#82CD36] drop-shadow-[0_0_4px_rgba(130,205,54,0.6)]"
                />
                <p className="text-[16px] font-medium">Location</p>
                <ChevronDown size={16} className="text-gray-400" />
              </div>
              <p className="text-[14px] text-gray-400 pl-6">
                Near Wacken Stadium, Germany
              </p>
            </div>

            <button className="w-10 h-10 rounded-full bg-[#82CD36] flex items-center justify-center hover:bg-[#93e044] transition-colors">
              <User size={18} className="text-white fill-white" />
            </button>
          </div>

          {/* Divider below header */}
          <div className="h-px bg-[#1f1f1f] mt-4"></div>
        </div>

        {/* TITLE */}
        <h2 className="text-[20px] font-semibold mb-6">
          Event detected near you
        </h2>

        {/* EVENT CARD */}
        <div className="bg-[#1A1A1A] border border-[#1f1f1f] rounded-xl overflow-hidden mb-6">
          <img
            src="https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2"
            alt="event"
            className="w-full h-75 object-cover"
          />

          <div className="p-4 flex gap-5 items-center">
            {/* DATE BOX */}
            <div className="shrink-0">
              <div className="w-22 bg-[#1A1A1A] border border-[#82CD36]/10 rounded-lg text-center py-3 shadow-[0_0_0_1px_rgba(130,205,54,0.6),0_0_14px_rgba(130,205,54,0.35)]">
                <p className="text-[14px] text-[#82CD36] font-medium">Dec</p>
                <p className="text-[32px] font-bold leading-tight mt-1">19</p>
                <p className="text-[14px] text-gray-400 mt-1">2025</p>
              </div>
            </div>

            {/* INFO */}
            <div className="flex-1 flex flex-col justify-center">
              <h3 className="text-[18px] font-semibold mb-2">Wacken 2025</h3>
              <p className="text-[14px] text-gray-400 mb-3">Music Festival</p>
              <div className="flex items-center gap-2 text-gray-500">
                <p className="text-[14px]">Wacken Stadium, Germany</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA BUTTON */}
        <div className="mb-6">
          <Link to="/food-list">
            <button className="w-full bg-[#82CD36] text-black py-4 rounded-full text-[16px] font-medium hover:bg-[#93e044] transition-colors">
              Order food at this event
            </button>
          </Link>
        </div>

        {/* FOOTER - Pushed to bottom with flex-1 above */}
        <div className="mt-auto pt-4">
          {/* Divider above footer */}
          <div className="h-px bg-[#1f1f1f] mb-4"></div>

          <p className="text-[14px] text-gray-400 text-center">
            Looking for a different event?{" "}
            <Link
              to="/events"
              className="text-[#82CD36] hover:underline font-medium"
            >
              All Events
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default EventDetected;
