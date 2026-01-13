import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const MobileOtp = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black px-4 flex flex-col">
      <div className="max-w-[360px] mx-auto text-white pt-6 flex-1 w-full">
        {/* Back Arrow */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 rounded-full bg-lime-400 p-2"
        >
          <ArrowLeft size={22} />
        </button>

        {/* Title */}
        <h2 className="text-[24px] font-semibold mb-1">
          Enter OTP
        </h2>

        <p className="text-[14px] text-gray-400 mb-6">
          We've sent a 4-digit code to +91 98765 43210
        </p>

        {/* OTP Inputs */}
        <div className="flex justify-between gap-3 mb-8">
          {[1, 2, 3, 4].map((_, i) => (
            <input
              key={i}
              type="text"
              maxLength={1}
              className="w-16 h-16 text-center text-2xl font-semibold bg-[#1A1A1A] border border-[#1f1f1f] text-white rounded-md outline-none focus:border-lime-400"
            />
          ))}
        </div>

        {/* Verify Button */}
        <button className="w-full bg-lime-400 text-black py-4 rounded-full text-[14px] font-medium mb-6">
          Verify & Continue
        </button>

        {/* Resend OTP */}
        <p className="text-[14px] text-gray-400 text-center cursor-pointer mb-8">
          Resend OTP
        </p>
      </div>

     
    </div>
  );
};

export default MobileOtp;