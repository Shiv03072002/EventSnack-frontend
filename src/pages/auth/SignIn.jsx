import { useNavigate } from "react-router-dom";
import { ArrowLeft, Phone, ChevronLeft } from "lucide-react";
import { Link } from "react-router-dom";

const SignIn = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0F0F0F] px-4 flex flex-col">
      <div className="max-w-[380px] mx-auto text-white pt-6 flex-1 w-full">
        {/* Back Arrow */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 rounded-full bg-[#82CD36] p-2"
        >
          <ChevronLeft size={22} />
        </button>

        {/* Title */}
        <h2 className="text-[24px] font-semibold mb-1">
          Sign in to order food
        </h2>

        <p className="text-[14px] text-gray-400 mb-6">
          We'll send you order updates
        </p>

        {/* Mobile Input Group */}
        <div className="flex gap-2 mb-6">
          {/* Country Code Select Box */}
          <div className="relative w-[85px]">
            <select className="w-full bg-[#1A1A1A] border border-[#1f1f1f] text-white rounded-md px-2 py-4 text-sm outline-none appearance-none cursor-pointer">
              <option value="+91">+91</option>
              <option value="+1">+1</option>
              <option value="+44">+44</option>
              <option value="+61">+61</option>
              <option value="+971">+971</option>
              <option value="+65">+65</option>
            </select>
            {/* Custom dropdown arrow */}
            <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
              <svg
                className="w-4 h-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
          </div>

          {/* Mobile Number with Icon */}
          <div className="flex-1 relative">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
              <Phone size={16} className="text-gray-400" />
            </div>
            <input
              type="tel"
              placeholder="Mobile number"
              className="w-full bg-[#1A1A1A] border border-[#1f1f1f] text-white rounded-md pl-10 pr-3 py-4 text-sm outline-none"
            />
          </div>
        </div>

        {/* Continue Button */}
        <button
          onClick={() => navigate("/mobile/otp")}
          className="w-full bg-[#82CD36] text-black py-4 rounded-full text-[14px] font-medium"
        >
          Continue
        </button>

        {/* OR Divider */}
        <div className="flex items-center my-6 max-w-[160px] mx-auto">
          <div className="flex-1 h-[1px] bg-[#1f1f1f]" />
          <span className="px-3 text-[12px] text-gray-400">Or</span>
          <div className="flex-1 h-[1px] bg-[#1f1f1f]" />
        </div>

        {/* Email Login */}
        <p
          onClick={() => navigate("/email")}
          className="text-[16px] text-[#82CD36] text-center mt-5 cursor-pointer"
        >
          <span className="text-white"> Sign in </span> with Email and Password
        </p>
      </div>

      {/* Divider above footer */}
      <div
        className="max-w-[360px] mx-auto w-full h-[1px] mb-4
  bg-[linear-gradient(to_right,transparent_0%,transparent_25%,#a3e635_50%,transparent_75%,transparent_100%)]"
      ></div>

      {/* Footer - Now at the bottom */}
      <div className="max-w-[360px] mx-auto w-full pb-6">
        <p className="text-[16px] text-white text-center">
        Don’t have an account? {" "}
          <Link
            to="/signup"
            className="text-lime-400 cursor-pointer hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignIn;
