import React from "react";

const SplashScreen = () => {
  return (
    <div className="min-h-screen relative flex flex-col justify-between overflow-hidden">
      {/* BACKGROUND IMAGE WITH BLACK OVERLAY */}
      <div className="absolute inset-0">
        <img
          src="https://plus.unsplash.com/premium_photo-1661377118520-287ec60a32f3?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Event background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/90" />
      </div>

      {/* MAIN CONTENT - Positioned relative for z-index */}
      <div className="relative z-10 flex flex-col justify-between h-screen px-6">
        {/* CENTER CONTENT */}
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <div
            className="max-w-[360px] mx-auto w-full h-[1px] mb-4 bg-[linear-gradient(to_right,transparent_0%,transparent_25%,#a3e635_50%,transparent_75%,transparent_100%)]"
          ></div>
          <h1 className="text-white text-[20px]  leading-tight">
            Skip the queue.Grab your food.
          </h1>

          <p className="text-white/80 text-[12px] max-w-[300px] font-light">
            Order food at events and skip the waiting lines.
          </p>
        </div>

        {/* BOTTOM SECTION - Loader & Footer */}
        <div className="pb-8 flex flex-col items-center gap-4">
          {/* Loader */}
          <div className="flex flex-col items-center gap-3">
            <div className="w-8 h-8 border-3 border-white/30 border-t-white rounded-full animate-spin" />
            <p className="text-white/70 text-[14px] font-medium">
              Finding events near you...
            </p>
          </div>

          {/* Footer */}
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
