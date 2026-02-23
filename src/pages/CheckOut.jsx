import { useState, useEffect } from "react";
import {
  ArrowLeft,
  User,
  ChevronDown,
  CreditCard,
  Wallet,
  MapPin,
  Clock,
  MousePointer2
} from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/Header";

export default function CheckoutPage() {
  const [cartItems, setCartItems] = useState([]);
  const [orderSummary, setOrderSummary] = useState({
    subtotal: 0,
    feesTaxes: 2.0,
    total: 0,
  });
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [pickupDetails, setPickupDetails] = useState({
    location: "Gate C",
    timeSlot: "13:00 – 13:30", // Default matches cart page default
  });
  const [sectionsOpen, setSectionsOpen] = useState({
    order: true,
    pickup: true,
    payment: true,
  });

  // Load cart items from localStorage on component mount
  useEffect(() => {
    const loadCart = () => {
      try {
        const savedCart = localStorage.getItem("foodCart");
        const savedPickupSlot = localStorage.getItem("pickupSlot");
        const savedPaymentMethod = localStorage.getItem("paymentMethod");

        if (savedCart) {
          const parsedCart = JSON.parse(savedCart);
          if (Array.isArray(parsedCart) && parsedCart.length > 0) {
            setCartItems(parsedCart);
          }
        }

        if (savedPickupSlot) {
          try {
            const slotIndex = parseInt(savedPickupSlot);
            const pickupSlots = [
              "11:00 – 11:30",
              "12:00 – 12:30",
              "13:00 – 13:30",
              "14:00 – 14:30",
              "15:00 – 15:30",
            ];
            if (slotIndex >= 0 && slotIndex < pickupSlots.length) {
              setPickupDetails((prev) => ({
                ...prev,
                timeSlot: pickupSlots[slotIndex],
              }));
            }
          } catch (error) {
            console.error("Error parsing pickup slot:", error);
          }
        }

        if (savedPaymentMethod) {
          setPaymentMethod(savedPaymentMethod);
        }
      } catch (error) {
        console.error("Error loading data from localStorage:", error);
      }
    };

    loadCart();
  }, []);

  // Calculate order summary when cart items change
  useEffect(() => {
    const subtotal = cartItems.reduce(
      (sum, item) => sum + item.price * item.qty,
      0
    );
    const total = subtotal + orderSummary.feesTaxes;

    setOrderSummary({
      subtotal: parseFloat(subtotal.toFixed(2)),
      feesTaxes: 2.0,
      total: parseFloat(total.toFixed(2)),
    });
  }, [cartItems]);

  // Handle payment method change
  const handlePaymentMethodChange = (method) => {
    setPaymentMethod(method);
    localStorage.setItem("paymentMethod", method);
  };

  // Toggle section visibility
  const toggleSection = (section) => {
    setSectionsOpen((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  // Clear cart after order is placed
  const handlePlaceOrder = () => {
    // Save order to localStorage before clearing cart
    const orderData = {
      items: cartItems,
      summary: orderSummary,
      pickup: pickupDetails,
      paymentMethod: paymentMethod,
      orderDate: new Date().toISOString(),
      orderId: `ORDER-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    };

    localStorage.setItem("lastOrder", JSON.stringify(orderData));

    // Clear cart and checkout data
    localStorage.removeItem("foodCart");
    localStorage.removeItem("pickupSlot");
    localStorage.removeItem("paymentMethod");
  };

  // If cart is empty, redirect to food menu
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#0F0F0F] px-4">
        <div className="max-w-[380px] mx-auto min-h-screen text-white pt-6 pb-6 flex flex-col">
          <Header title="Checkout" />

          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="text-center mb-8">
              <div className="w-24 h-24 rounded-full bg-[#1A1A1A] border border-[#1f1f1f] flex items-center justify-center mb-4 mx-auto">
                <div className="text-gray-500 text-4xl">🛒</div>
              </div>
              <h3 className="text-[16px] font-medium mb-2">
                Your cart is empty
              </h3>
              <p className="text-[13px] text-gray-400 mb-6">
                Add items to your cart before checkout
              </p>
            </div>

            <Link
              to="/food-menu"
              className="w-full bg-[#82CD36] text-black rounded-full py-4 px-5 flex items-center justify-center font-medium hover:bg-lime-500 transition-colors"
            >
              Browse Menu
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F0F0F] px-4">
      <div className="max-w-[360px] mx-auto min-h-screen text-white pt-6 pb-28">
        {/* HEADER */}
        <Header title="Checkout" />

        {/* YOUR ORDER */}
        <div className="bg-[#1A1A1A] border border-[#1f1f1f] rounded-xl p-5 mb-4">
          <button
            onClick={() => toggleSection("order")}
            className="flex items-center justify-between w-full mb-4 "
          >
            <h3 className="text-[14px] font-medium ">Your order</h3>
            
            <ChevronDown
              size={16}
              className={`text-gray-400 transition-transform duration-200 ${
                sectionsOpen.order ? "rotate-180" : ""
              }`}
            />
            
          </button>
  
          <div className="-mx-5 mt-4 border-t border-[#1f1f1f] mb-4" />
         

          {sectionsOpen.order && (
            <>
              <div className="space-y-2 text-[13px] text-gray-300">
                {cartItems.map((item, index) => (
                  <div key={index} className="flex justify-between">
                    <span>
                      {item.name} ×{item.qty}
                    </span>
                    <span>€{(item.price * item.qty).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-[#1f1f1f] border-dashed  mt-4 pt-4 space-y-2 text-[13px] text-gray-400">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>€{orderSummary.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Fees & taxes</span>
                  <span>€{orderSummary.feesTaxes.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex justify-between font-medium mt-4 pt-4 border-t border-[#1f1f1f] border-dashed ">
                <span>Total</span>
                <span>€{orderSummary.total.toFixed(2)}</span>
              </div>
            </>
          )}
        </div>

        {/* PICKUP DETAILS */}
        <div className="bg-[#1A1A1A] border border-[#1f1f1f] rounded-xl p-5 mb-4">
          <button
            onClick={() => toggleSection("pickup")}
            className="flex items-center justify-between w-full"
          >
            <h3 className="text-[14px] font-medium">Pickup details</h3>
            <ChevronDown
              size={16}
              className={`text-gray-400 transition-transform duration-200 ${
                sectionsOpen.pickup ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* FULL-WIDTH DIVIDER */}
          <div className="-mx-5 mt-4 border-t border-[#1f1f1f]" />

          {sectionsOpen.pickup && (
            <div className="space-y-4 text-[13px] text-gray-300 mt-4">
              <div className="flex items-center gap-3">
              <MousePointer2
                size={16}
                strokeWidth={2.5}
                className="text-gray-400 scale-x-[-1] "
              />
                <div className="flex-1">
                  <div className="text-gray-400 text-[12px]">
                    Pickup location
                  </div>
                  <div>{pickupDetails.location}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Clock size={16} className="text-gray-400" />
                <div className="flex-1">
                  <div className="text-gray-400 text-[12px]">
                    Time for pickup
                  </div>
                  <div>{pickupDetails.timeSlot}</div>
                </div>
              </div>

              <div className="mt-3 inline-flex text-[12px] text-white bg-[#262626] border border-gray-800 rounded-full px-8 py-1">
                You'll be notified when your order is ready.
              </div>
            </div>
          )}
        </div>

        {/* PAYMENT METHOD */}
        <div className="bg-[#1A1A1A] border border-[#1f1f1f] rounded-xl p-5">
          <button
            onClick={() => toggleSection("payment")}
            className="flex items-center justify-between w-full mb-4"
          >
            <h3 className="text-[14px] font-medium">Payment method</h3>
            <ChevronDown
              size={16}
              className={`text-gray-400 transition-transform duration-200 ${
                sectionsOpen.payment ? "rotate-180" : ""
              }`}
            />
          </button>

          <div className="-mx-5 mt-4 border-t border-[#1f1f1f]" />

          {sectionsOpen.payment && (
            <div className="space-y-4 text-[13px]">
              <label className="flex items-center justify-between cursor-pointer p-3 rounded-lg hover:bg-[#121212] transition-colors">
                <div className="flex items-center gap-3">
                  <CreditCard size={16} className="text-gray-400" />
                  <span>Card</span>
                </div>
                <input
                  type="radio"
                  name="payment"
                  value="card"
                  checked={paymentMethod === "card"}
                  onChange={() => handlePaymentMethodChange("card")}
                  className="w-4 h-4 accent-[#82CD36]"
                />
              </label>

              <label className="flex items-center justify-between cursor-pointer p-3 rounded-lg hover:bg-[#121212] transition-colors">
                <div className="flex items-center gap-3">
                  <Wallet size={16} className="text-gray-400" />
                  <span>Cash (pay at pickup)</span>
                </div>
                <input
                  type="radio"
                  name="payment"
                  value="cash"
                  checked={paymentMethod === "cash"}
                  onChange={() => handlePaymentMethodChange("cash")}
                  className="w-4 h-4 accent-[#82CD36]"
                />
              </label>
            </div>
          )}
        </div>

        {/* PLACE ORDER */}
        <Link
          to="/order-success"
          onClick={handlePlaceOrder}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-[360px]"
        >
          <div className="w-full bg-[#82CD36] text-black rounded-full py-4 px-5 flex items-center justify-center font-medium hover:bg-lime-500 transition-colors shadow-lg">
            Place order | €{orderSummary.total.toFixed(2)}
          </div>
        </Link>
      </div>
    </div>
  );
}
