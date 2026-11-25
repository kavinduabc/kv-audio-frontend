import React from "react";
import { Route, Routes } from "react-router-dom";
import Header from "../../components/Header";
import HomeC from "./HomeControlle";
import Items from "./Items";
import Gallery from "./Gallary";
import Contact from "./Contact";
import ProductOverView from "./ProductOverView";
import BookingPage from "./Booking";
import Login from "../login/Login";
import SignUp from "../Signup/Signup";
import UserProfile from "../../components/UserProfile";
import ListInquery from "../../components/ListInquery";
import Error from "./Error";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 flex flex-col">
      <Header />

      <div className="flex-1 w-full">
        <Routes>
          <Route path="/" element={<HomeC />} />
          <Route path="/items" element={<Items />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/userprofile" element={<UserProfile />} />
          <Route path="/userprofile/:email" element={<UserProfile />} />
          <Route path="/inquery" element={<ListInquery />} />
          <Route path="/product/:key" element={<ProductOverView />} />
          <Route path="*" element={<Error />} />
        </Routes>
      </div>
    </div>
  );
}
