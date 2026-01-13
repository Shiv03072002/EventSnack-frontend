import { ArrowLeft, User, Search, Music, MapPin, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

const filters = [
  "All",
  "Today",
  "This week",
  "Nearby",
  "Music",
  "Sports",
  "Food",
];

const events = [
  {
    id: 1,
    date: "Dec",
    day: "20",
    month: "2025",
    title: "Motor City Rap",
    type: "Music Concert",
    location: "Rock Bottom Stadium",
    image: "https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2?w=600",
    time: "7:00 PM",
    artist: "Travis Scott",
  },
  {
    id: 2,
    date: "Dec",
    day: "22",
    month: "2025",
    title: "Jazz on the River",
    type: "Music Festival",
    location: "Riverside Park",
    image: "https://images.unsplash.com/photo-1518972559570-0cbea9f7c3c5?w=600",
    time: "6:30 PM",
    artist: "Various Artists",
  },
  {
    id: 3,
    date: "Dec",
    day: "25",
    month: "2025",
    title: "Food Truck Festival",
    type: "Food Event",
    location: "Downtown Square",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600",
    time: "12:00 PM",
    artist: "Local Vendors",
  },
  {
    id: 4,
    date: "Dec",
    day: "28",
    month: "2025",
    title: "Tech Conference 2025",
    type: "Conference",
    location: "Convention Center",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600",
    time: "9:00 AM",
    artist: "Tech Leaders",
  },
];

export default function AllEvents() {
  return (
    <div className="min-h-screen bg-[#0F0F0F] px-4">
      <div className="max-w-[360px] mx-auto min-h-screen text-white pt-6 pb-6">
        {/* HEADER */}
        <div className="flex items-center justify-between mb-5">
          <button className="w-9 h-9 rounded-full bg-[#82CD36] flex items-center justify-center hover:bg-[#93e044] transition-colors">
            <ArrowLeft size={18} className="text-black" />
          </button>

          <h2 className="text-[16px] font-semibold">All Events</h2>

          <button className="w-9 h-9 rounded-full bg-[#82CD36] flex items-center justify-center hover:bg-[#93e044] transition-colors">
            <User size={18} className="text-black" />
          </button>
        </div>

        {/* SEARCH */}
        <div className="flex items-center bg-[#1A1A1A] border border-[#1f1f1f] rounded-lg px-3 py-3 mb-4 hover:border-[#82CD36]/50 transition-colors">
          <Search size={16} className="text-gray-500 mr-2" />
          <input
            placeholder="Search events, artists, venues..."
            className="bg-transparent w-full text-sm outline-none placeholder:text-gray-500"
          />
        </div>

        {/* FILTERS - Horizontal Scroll */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-5 no-scrollbar">
          {filters.map((filter) => (
            <button
              key={filter}
              className={`px-4 py-2 rounded-full text-[12px] whitespace-nowrap transition-colors
                ${
                  filter === "All"
                    ? "bg-[#82CD36] text-black font-medium"
                    : "bg-[#1A1A1A] border border-[#1f1f1f] text-gray-400 hover:border-[#82CD36] hover:text-white"
                }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* TITLE & COUNT */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[16px] font-semibold">Event List</h3>
        </div>

        {/* EVENT LIST - 30% time, 70% card */}
        <div className="space-y-6">
          {events.map((event) => (
            <div key={event.id} className="flex gap-4">
              {/* LEFT COLUMN - 30% (Time/Date) */}
              <div className="w-[20%] flex flex-col items-center relative">
                {/* Date Box */}
                <div className="rounded-md w-full text-center py-4 bg-[#202020] shadow-[0_0_12px_rgba(130,205,54,0.35)]">
                  <p className="text-[11px] text-[#82CD36] font-medium">
                    {event.date}
                  </p>
                  <p className="text-[28px] font-bold leading-none mt-1">
                    {event.day}
                  </p>
                </div>

                {/* Timeline Line */}
                <div className="flex-1 w-px my-3 border-l border-dashed border-gray-800" />

                {/* Dot Indicator */}
                <div className="w-3 h-3 rounded-full border border-[#82CD36] shadow-[0_0_6px_rgba(130,205,54,0.6)]" />
              </div>

              {/* RIGHT COLUMN - 70% (Event Card) */}
              <div className="w-[70%]">
                <div className=" overflow-hidden hover:border-[#82CD36]/30 transition-colors">
                  {/* IMAGE + TEXT SECTION */}
                  <div className="relative h-56 overflow-hidden rounded-xl ">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover"
                    />

                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />

                    {/* Text on image */}
                    <div className="absolute bottom-0 left-0 right-0 p-5 space-y-2">
                      <div className="flex items-center gap-2">
                        <Music size={14} className="text-[#82CD36]" />
                        <span className="text-[12px] text-[#82CD36] font-medium uppercase tracking-wide">
                          {event.type}
                        </span>
                      </div>

                      <p className="text-[14px] text-gray-300">
                        {event.artist}
                      </p>

                      <div className="flex items-center gap-2">
                        <MapPin size={14} className="text-gray-400" />
                        <span className="text-[12px] text-gray-400">
                          {event.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* BUTTON SECTION (SEPARATE) */}
                  <div className="p-4 ]">
                    <Link to={`/events/${event.id}`}>
                      <button className="w-full bg-[#82CD36] text-black rounded-full py-3 text-[13px] font-semibold hover:bg-[#93e044] transition-colors">
                        View Details
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* FOOTER SPACER */}
        <div className="h-6"></div>
      </div>

      {/* Custom Scrollbar Hide */}
      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .line-clamp-1 {
          overflow: hidden;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 1;
        }
      `}</style>
    </div>
  );
}

// Add missing Clock component import
const Clock = ({ size, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12 6 12 12 16 14"></polyline>
  </svg>
);
