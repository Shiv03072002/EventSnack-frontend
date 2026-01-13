import React from "react";
import { ChevronLeft, User } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Header = ({
  title = "Title",
  subtitle = null,
}) => {
  const navigate = useNavigate();

  return (
    <div className="sticky top-0 z-50 py-4 bg-[#0F0F0F]">
      <div className="flex items-center justify-between mb-5 ">
        
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="w-9 h-9 rounded-full bg-[#82CD36] flex items-center justify-center hover:bg-[#93e044] transition-colors"
        >
          <ChevronLeft size={22} className="text-white" />
        </button>

        {/* Title + Optional Subtitle */}
        <div className="text-center flex-1 mx-3">
          <h2 className="text-[18px] font-semibold text-white leading-tight">
            {title}
          </h2>

          {subtitle && (
            <p className="text-[12px] text-gray-400 truncate">
              {subtitle}
            </p>
          )}
        </div>

        {/* User Icon */}
        <button className="w-9 h-9 rounded-full bg-[#82CD36] flex items-center justify-center hover:bg-[#93e044] transition-colors">
          <User size={18} className="text-white fill-white" />
        </button>
      </div>
    </div>
  );
};

export default Header;
