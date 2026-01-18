"use client";

import { useState } from "react";
import {
  FiMenu,
  FiX,
  FiShoppingCart,
  FiUser,
} from "react-icons/fi";

export default function Home() {
  const [open, setOpen] = useState(false);

  return (
    <main className="min-h-screen bg-gray-50">

      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">

            {/* Logo */}
            <h1 className="text-2xl font-extrabold text-indigo-600 tracking-tight">
              Deepu <span className="text-gray-800">TrendHub</span>
            </h1>

            {/* Desktop Icons */}
            <div className="hidden md:flex items-center space-x-6">
              <button className="flex items-center space-x-1 text-gray-700 hover:text-indigo-600">
                <FiUser size={22} />
                <span className="font-medium">Login</span>
              </button>

              <button className="flex items-center space-x-1 text-gray-700 hover:text-indigo-600">
                <FiShoppingCart size={22} />
                <span className="font-medium">Cart</span>
              </button>
            </div>

            {/* Mobile Menu */}
            <button
              className="md:hidden text-gray-800"
              onClick={() => setOpen(true)}
            >
              <FiMenu size={28} />
            </button>

          </div>
        </div>
      </header>

      {/* Mobile Sidebar */}
      <div
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-50 transition ${
          open ? "block" : "hidden"
        }`}
      >
        <div className="fixed top-0 left-0 h-full w-72 bg-white shadow-xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-indigo-600">
              Deepu TrendHub
            </h2>
            <FiX
              size={28}
              className="text-gray-800 cursor-pointer"
              onClick={() => setOpen(false)}
            />
          </div>

          <nav className="space-y-4">
            <button className="w-full text-left font-medium text-gray-700 hover:text-indigo-600">
              Login
            </button>
            <button className="w-full text-left font-medium text-gray-700 hover:text-indigo-600">
              Cart
            </button>
            <button className="w-full text-left font-medium text-gray-700 hover:text-indigo-600">
              Categories
            </button>
          </nav>
        </div>
      </div>

      {/* Coming Soon Section */}
      <section className="flex flex-col items-center justify-center text-center py-16 px-6">
        <h1 className="text-5xl font-extrabold text-gray-800">
          Deepu <span className="text-indigo-600">TrendHub</span>
        </h1>

        <p className="text-xl text-gray-600 mt-4">
          Your stylish shopping experience is almost here!
        </p>

        <div className="mt-10 bg-white shadow-md rounded-xl px-8 py-4">
          <p className="text-lg text-gray-700 font-medium">
            🚀 Launching Soon — Stay Tuned!
          </p>
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Preview Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8">

          {/* Product 1 */}
          <div className="bg-white shadow rounded-xl p-5 hover:shadow-lg transition">
            <img
              src="https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=800"
              alt="Wireless Earbuds"
              className="h-40 w-full object-cover rounded-lg"
            />
            <h3 className="text-xl font-semibold text-gray-800 mt-3">
              Wireless Earbuds
            </h3>
            <p className="text-gray-600">₹1,299</p>
          </div>

          {/* Product 2 */}
          <div className="bg-white shadow rounded-xl p-5 hover:shadow-lg transition">
            <img
              src="https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?w=800"
              alt="Smart Watch"
              className="h-40 w-full object-cover rounded-lg"
            />
            <h3 className="text-xl font-semibold text-gray-800 mt-3">
              Smart Watch
            </h3>
            <p className="text-gray-600">₹1,999</p>
          </div>

          {/* Product 3 */}
          <div className="bg-white shadow rounded-xl p-5 hover:shadow-lg transition">
            <img
              src="https://images.pexels.com/photos/63703/pexels-photo-63703.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Bluetooth Speaker"
              className="h-40 w-full object-cover rounded-lg"
            />
            <h3 className="text-xl font-semibold text-gray-800 mt-3">
              Bluetooth Speaker
            </h3>
            <p className="text-gray-600">₹999</p>
          </div>

          {/* Product 4 */}
          <div className="bg-white shadow rounded-xl p-5 hover:shadow-lg transition">
            <img
              src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800"
              alt="Backpack"
              className="h-40 w-full object-cover rounded-lg"
            />
            <h3 className="text-xl font-semibold text-gray-800 mt-3">
              Travel Backpack
            </h3>
            <p className="text-gray-600">₹799</p>
          </div>

          {/* Product 5 */}
          <div className="bg-white shadow rounded-xl p-5 hover:shadow-lg transition">
            <img
              src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800"
              alt="T-Shirt"
              className="h-40 w-full object-cover rounded-lg"
            />
            <h3 className="text-xl font-semibold text-gray-800 mt-3">
              Premium T-Shirt
            </h3>
            <p className="text-gray-600">₹499</p>
          </div>

          {/* Product 6 */}
          <div className="bg-white shadow rounded-xl p-5 hover:shadow-lg transition">
            <img
              src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800"
              alt="Sunglasses"
              className="h-40 w-full object-cover rounded-lg"
            />
            <h3 className="text-xl font-semibold text-gray-800 mt-3">
              Sunglasses
            </h3>
            <p className="text-gray-600">₹399</p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 bg-gray-900 text-center text-gray-300">
        <p>
          © {new Date().getFullYear()} Deepu TrendHub —  
          A Deepu Techworks Project
        </p>
      </footer>

    </main>
  );
}
