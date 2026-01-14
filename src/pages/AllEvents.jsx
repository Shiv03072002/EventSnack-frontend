import { useState, useMemo } from "react";
import {
  ArrowLeft,
  User,
  Search,
  Music,
  MapPin,
  Calendar,
  ChevronDown,
  Music2,
} from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/Header";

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
    category: "Music",
  },
  {
    id: 2,
    date: "Dec",
    day: "22",
    month: "2025",
    title: "Jazz on the River",
    type: "Music Festival",
    location: "Riverside Park",
    image: "https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2?w=600",
    time: "6:30 PM",
    artist: "Various Artists",
    category: "Music",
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
    category: "Food",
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
    category: "Conference",
  },
  {
    id: 5,
    date: "Dec",
    day: "30",
    month: "2025",
    title: "Basketball Championship",
    type: "Sports Event",
    location: "City Arena",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600",
    time: "8:00 PM",
    artist: "City Team vs State Team",
    category: "Sports",
  },
];

export default function AllEvents() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Filter events based on active filter and search query
  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      // Filter by category (if not "All")
      const matchesFilter = 
        activeFilter === "All" || 
        (activeFilter === "Music" && event.category === "Music") ||
        (activeFilter === "Sports" && event.category === "Sports") ||
        (activeFilter === "Food" && event.category === "Food") ||
        (activeFilter === "Nearby" && event.location.toLowerCase().includes("park")) || // Example: Nearby events are those with "park" in location
        (activeFilter === "Today" && event.day === "20") || // Example: Today is Dec 20
        (activeFilter === "This week" && ["20", "22", "25"].includes(event.day)); // Example: Events from Dec 20-25

      // Filter by search query
      const matchesSearch = 
        searchQuery === "" ||
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.type.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  return (
    <div className="min-h-screen bg-[#0F0F0F] px-4">
      <div className="max-w-[380px] mx-auto min-h-screen flex flex-col text-white">
        {/* STICKY TOP SECTION */}
        <div className="sticky top-0 z-50 bg-[#0F0F0F] pb-4 pt-6">
          {/* HEADER */}
          <Header title="All Events" />

          {/* SEARCH */}
          <div className="">
            <div className="flex items-center bg-[#1A1A1A] border border-[#1f1f1f] rounded-sm px-3 py-4 hover:border-[#82CD36]/50 transition-colors">
              <Search size={16} className="text-gray-500 mr-2" />
              <input
                placeholder="Search events"
                className="bg-transparent w-full text-sm outline-none placeholder:text-gray-500"
                value={searchQuery}
                onChange={handleSearchChange}
              />
            </div>
          </div>

          {/* FILTERS - Horizontal Scroll */}
          <div className="mt-4 overflow-x-auto pb-2 no-scrollbar">
            <div className="flex gap-2 min-w-max">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 rounded-full text-[12px] whitespace-nowrap transition-colors border
                    ${
                      activeFilter === filter
                        ? "bg-[#82CD36] border-[#82CD36] text-black font-medium"
                        : "bg-[#1A1A1A] border-[#1f1f1f] text-gray-400 hover:border-[#82CD36] hover:text-white"
                    }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* TITLE & COUNT */}
          <div className="flex items-center justify-between mt-6">
            <div>
              <h3 className="text-[16px] font-semibold">Event List</h3>
              
            </div>
          </div>
        </div>

        {/* EVENT LIST - Scrollable Content */}
        <div className="flex-1 overflow-y-auto pb-6 pl-1 pt-2">
          {filteredEvents.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full py-12">
              <div className="w-16 h-16 bg-[#1A1A1A] rounded-full flex items-center justify-center mb-4">
                <Search size={24} className="text-gray-500" />
              </div>
              <h3 className="text-lg font-medium text-gray-300 mb-2">No events found</h3>
              <p className="text-sm text-gray-500 text-center max-w-[250px]">
                Try adjusting your search or filter to find what you're looking for
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {filteredEvents.map((event) => (
                <div key={event.id} className="flex gap-4">
                  {/* LEFT COLUMN - Date & Timeline */}
                  <div className="w-[30%] max-w-[80px] flex flex-col items-center">
                    {/* Date Box */}
                    <div className="w-full bg-[#1A1A1A] border border-[#82CD36]/20 rounded-lg text-center py-4  shadow-[0_0_0_1px_rgba(130,205,54,0.6),0_0_14px_rgba(130,205,54,0.35)]">
                      <p className="text-[12px] text-[#82CD36] font-medium mb-1">
                        {event.date}
                      </p>
                      <p className="text-[28px] font-bold leading-tight">
                        {event.day}
                      </p>
                    </div>

                    {/* Timeline Line */}
                    <div className="flex-1 w-px my-3 border-l border-dashed border-gray-800" />

                    {/* Time */}
                    <div className="text-center">
                      <div className="w-3 h-3 rounded-full border border-[#82CD36] shadow-[0_0_6px_rgba(130,205,54,0.6)] mb-2" />
                    </div>
                  </div>

                  {/* RIGHT COLUMN - Event Card */}
                  <div className="flex-1">
                    <div className="overflow-hidden hover:border-[#82CD36]/30 transition-colors">
                      {/* IMAGE SECTION */}
                      <div className="relative h-60 overflow-hidden rounded-xl">
                        <img
                          src={event.image}
                          alt={event.title}
                          className="w-full h-full object-cover"
                        />

                        {/* Gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
                        {/* Text on image */}
                        <div className="absolute bottom-0 left-0 right-0 p-4 space-y-2">
                          {/* Event Title */}
                          <div className="flex items-center gap-2">
                            <Calendar size={14} className="text-white" />
                            <h3 className="text-[15px] font-semibold text-white">
                              {event.title}
                            </h3>
                          </div>

                          {/* Artist / Category */}
                          <div className="flex items-center gap-2">
                            <Music2 size={13} className="text-gray-400" />
                            <p className="text-[13px] text-gray-300">
                              {event.artist}
                            </p>
                          </div>

                          {/* Location */}
                          <div className="flex items-center gap-2">
                            <MapPin size={13} className="text-gray-400" />
                            <span className="text-[12px] text-gray-400">
                              {event.location}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* BUTTON SECTION */}
                      <div className="p-4">
                        <Link to={`/events/${event.id}`}>
                          <button className="w-full bg-[#82CD36] text-black rounded-full py-3 text-[14px] font-medium hover:bg-[#93e044] transition-colors">
                            View Details
                          </button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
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
        `}</style>
      </div>
    </div>
  );
}