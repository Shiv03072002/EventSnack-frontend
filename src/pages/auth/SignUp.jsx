import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Mail, Lock, Eye, ChevronLeft } from "lucide-react";
import { Link } from "react-router-dom";
const SignUp = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="min-h-screen bg-black px-4 flex flex-col">
      <div className="max-w-[380px] mx-auto text-white pt-6 flex-1 w-full">
        {/* Back Arrow */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 rounded-full bg-lime-400 p-2"
        >
          <ChevronLeft size={22} />
        </button>

        {/* Title */}
        <h2 className="text-[24px] font-semibold mb-1">Create your account</h2>

        <p className="text-[14px] text-gray-400 mb-6">
          Sign up to order your favorite food
        </p>

        {/* Email Input with Icon */}
        <div className="mb-4">
          <label className="block text-[14px] text-white mb-2">
            Email address
          </label>
          <div className="relative">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
              <Mail size={16} className="text-gray-400" />
            </div>
            <input
              type="email"
              placeholder="Enter your email address"
              className="w-full bg-[#1A1A1A] border border-[#1f1f1f] text-white rounded-md pl-10 pr-3 py-4 text-sm outline-none placeholder:text-gray-400"
            />
          </div>
        </div>

        {/* Password Input with Icon */}
        <div className="mb-4">
          <label className="block text-[14px] text-white mb-2">Password</label>
          <div className="relative">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
              <Lock size={16} className="text-gray-400" />
            </div>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              className="w-full bg-[#1A1A1A] border border-[#1f1f1f] text-white rounded-md pl-10 pr-10 py-4 text-sm outline-none placeholder:text-gray-400"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* Confirm Password Input with Icon */}
        <div className="mb-6">
          <label className="block text-[14px] text-white mb-2">
            Confirm Password
          </label>
          <div className="relative">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
              <Lock size={16} className="text-gray-400" />
            </div>
            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Re-enter your password"
              className="w-full bg-[#1A1A1A] border border-[#1f1f1f] text-white rounded-md pl-10 pr-10 py-4 text-sm outline-none placeholder:text-gray-400"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white"
            >
              {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* Sign Up Button */}
        <button
          onClick={() => navigate("/signup/otp")}
          className="w-full bg-lime-400 text-black py-4 rounded-full text-[14px] font-medium mb-6"
        >
          Sign Up
        </button>

        <div className="flex items-center my-6 max-w-[160px] mx-auto">
          <div className="flex-1 h-[1px] bg-[#1f1f1f]" />
          <span className="px-3 text-[12px] text-gray-500">Or</span>
          <div className="flex-1 h-[1px] bg-[#1f1f1f]" />
        </div>

        {/* Sign In Option */}
        <p
          onClick={() => navigate("/mobile")}
          className="text-[14px] text-white  text-center mt-5 cursor-pointer mb-8"
        >
          Sign In using <span className=" text-lime-400 ">Mobile Number</span>
        </p>
      </div>

      {/* Divider above footer */}
      <div
        className="max-w-[360px] mx-auto w-full h-[1px] mb-4
  bg-[linear-gradient(to_right,transparent_0%,transparent_25%,#a3e635_50%,transparent_75%,transparent_100%)]"
      ></div>

      {/* Footer */}
      <div className="max-w-[360px] mx-auto w-full pb-6">
        <p className="text-[16px] text-white text-center">
          Already have an account?{" "}
          <Link
            to="/mobile"
            className="text-lime-400 cursor-pointer hover:underline"
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
