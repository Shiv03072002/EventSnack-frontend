import { ArrowLeft, MapPin, User } from "lucide-react";
import { Link } from "react-router-dom";

const EventDetected = () => {
  return (
    <div className="min-h-screen bg-black px-4 flex flex-col">
      <div className="max-w-[360px] mx-auto text-white pt-6 flex-1 flex flex-col">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[16px] text-white flex items-center gap-1">
                <MapPin size={14} className="text-[#82CD36]" />
                Location
              </p>
              <p className="text-[14px] text-gray-400">
                Near Wacken Stadium, Germany
              </p>
            </div>

            <div className="w-9 h-9 rounded-full bg-[#82CD36] flex items-center justify-center">
              <User size={18} className="text-white" />
            </div>
          </div>

          {/* Divider below header */}
          <div className="h-px bg-[#1f1f1f] mt-4"></div>
        </div>

        {/* Title */}
        <h2 className="text-[20px] text-gray-200 font-semibold mb-4">
          Event detected near you
        </h2>

        {/* Event Card */}
        <div className="bg-[#1A1A1A] border border-[#1f1f1f] rounded-xl overflow-hidden mb-6">
          <img
            src="https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2"
            alt="event"
            className="w-full h-[400px] object-cover"
          />

          <div className="p-4 flex gap-4">
            {/* Date */}
            <div
              className="w-[80px] border border-[#82CD36] rounded-lg text-center py-2
              shadow-[0_0_12px_rgba(163,230,53,0.35)]"
            >
              <p className="text-[18px] text-[#82CD36]">Dec</p>
              <p className="text-[32px] font-semibold">19</p>
              <p className="text-[18px] text-gray-400">2025</p>
            </div>

            {/* Info */}
            <div className="flex flex-col gap-2 justify-center">
              <h3 className="text-[18px] font-semibold mt-1">Wacken 2025</h3>
              <p className="text-[16px] text-gray-400 mt-1">Music Festival</p>
              <p className="text-[16px] text-gray-500 mt-1">
                Wacken Stadium, Germany
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <Link to="/food-list">
          <button className="w-full bg-[#82CD36] text-black py-5 rounded-full text-[16px] font-medium mb-6">
            Order food at this event
          </button>
        </Link>

        {/* Spacer to push footer to bottom */}
        <div className="flex-1"></div>

        {/* Footer */}
        <div className="pt-4 pb-6">
          {/* Divider above footer */}
          <div className="h-px bg-[#1f1f1f] mb-4"></div>

          <p className="text-[16px] text-gray-400 text-center">
            Looking for a different event?{" "}
            <span className="text-[#82CD36] cursor-pointer">All Events</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default EventDetected;
