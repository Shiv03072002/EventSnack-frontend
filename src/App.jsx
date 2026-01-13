import { RouterProvider, createBrowserRouter } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import SignIn from "./pages/auth/SignIn";
import SignUp from "./pages/auth/SignUp";
import MobileOtp from "./pages/auth/Otp";
import EmailLogin from "./pages/auth/EmailLogin";
import EmailOtp from "./pages/auth/EmailOtp";
import EventDetected from "./pages/EventDetected";
import FoodList from "./pages/FoodList";
import FoodMenu from "./pages/FoodMenu";
import CartPage from "./pages/Cart";
import CheckOut from "./pages/CheckOut";
import OrderSuccessPage from "./pages/OrderSuccessPage";
import AllEvents from "./pages/AllEvents";
import SplashScreen from "./components/SplashScreen";
const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { path: "signup", element: <SignUp /> },
      { path: "mobile", element: <SignIn /> },
      { path: "mobile/otp", element: <MobileOtp/> },
      { path: "email", element: <EmailLogin /> },
      { path: "email/otp", element: <EmailOtp /> },
      { index: true, element: <EventDetected /> },
      { path: "events", element:<AllEvents/> },
      {path: "food-list", element: <FoodList/> },
      {path: "food-menu", element: <FoodMenu/> },
      {path: "cart", element:<CartPage/> },
      {path: "checkout", element:<CheckOut/> },
      {path: "order-success", element:<OrderSuccessPage/> },
      {path: "order", element:<SplashScreen/> }
    ],
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
