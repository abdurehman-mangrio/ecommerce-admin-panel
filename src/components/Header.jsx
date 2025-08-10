import React, { useState } from "react";
import { User, Search, Bell, Mail, Settings, LogOut, LayoutDashboard } from "lucide-react";

/**
 * Admin Panel Header
 * This component has been updated to include a central search bar,
 * a notification icon with a dropdown, a mail icon with a dropdown,
 * and a profile icon with a dropdown.
 */
function Header() {
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isMailOpen, setIsMailOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  return (
    <header className="bg-gray-900 text-white shadow-lg p-4 flex flex-col md:flex-row justify-between items-center transition-all duration-300 ease-in-out z-10 rounded-b-xl md:rounded-b-2xl">
      {/* Top section: Logo, Search, and Icons */}
      <div className="flex justify-between items-center w-full md:w-auto">
        {/* Left side: Logo & Title */}
        <div className="flex items-center space-x-2">
          <LayoutDashboard className="h-8 w-8 text-indigo-500" />
          <h1 className="text-2xl font-bold text-gray-200">ADMIN PANEL</h1>
        </div>

        {/* Search Bar (Mobile View) */}
        <div className="relative md:hidden">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="bg-gray-800 border border-gray-700 text-white text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 p-2.5 transition-all duration-300 ease-in-out placeholder-gray-500"
            placeholder="Search..."
          />
        </div>

        {/* Right side icons (Mobile view) */}
        <div className="flex items-center space-x-4 md:hidden">
          <button
            onClick={() => setIsMailOpen(!isMailOpen)}
            className="p-2 text-gray-300 hover:bg-gray-700 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500"
          >
            <Mail className="h-6 w-6" />
          </button>
          <button
            onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
            className="p-2 text-gray-300 hover:bg-gray-700 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500"
          >
            <Bell className="h-6 w-6" />
          </button>
          <div className="relative">
            <div
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center font-semibold overflow-hidden border-2 border-indigo-400 cursor-pointer"
            >
              <img
                className="w-full h-full object-cover"
                src="https://placehold.co/40x40/4338ca/d1d5db?text=U"
                alt="User Avatar"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Center: Search Bar (Desktop View) */}
      <div className="relative flex-1 max-w-lg mx-4 mt-4 md:mt-0 hidden md:block">
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          className="bg-gray-800 border border-gray-700 text-white text-sm rounded-full focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 p-2.5 transition-all duration-300 ease-in-out placeholder-gray-500"
          placeholder="Search..."
        />
      </div>

      {/* Right side: Actions (Desktop View) */}
      <div className="flex items-center space-x-4 md:space-x-6 mt-4 md:mt-0 hidden md:flex">
        {/* Mail Icon with Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsMailOpen(!isMailOpen)}
            className="relative p-2 text-gray-300 hover:bg-gray-700 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500"
          >
            <Mail className="h-6 w-6" />
          </button>

          {isMailOpen && (
            <div className="absolute right-0 mt-2 w-72 bg-gray-800 rounded-lg shadow-xl py-2 z-20">
              <h3 className="px-4 py-2 text-sm font-semibold text-gray-200 border-b border-gray-700">Messages</h3>
              <div className="max-h-64 overflow-y-auto">
                {/* Mock mail messages */}
                <a href="#" className="flex items-center px-4 py-3 border-b border-gray-700 hover:bg-gray-700 transition-colors duration-200">
                  <div className="flex-shrink-0">
                    <User className="h-8 w-8 rounded-full text-indigo-400 bg-gray-900 p-1" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-white">Sir Fahad sent you a message.</p>
                    <p className="text-xs text-gray-400">10 minutes ago</p>
                  </div>
                </a>
                <a href="#" className="flex items-center px-4 py-3 border-b border-gray-700 hover:bg-gray-700 transition-colors duration-200">
                  <div className="flex-shrink-0">
                    <Mail className="h-8 w-8 rounded-full text-blue-400 bg-gray-900 p-1" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-white">Your order has been shipped.</p>
                    <p className="text-xs text-gray-400">1 hour ago</p>
                  </div>
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Notifications Icon with Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
            className="relative p-2 text-gray-300 hover:bg-gray-700 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500"
          >
            <Bell className="h-6 w-6" />
            <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500 ring-2 ring-gray-800"></span>
          </button>

          {isNotificationsOpen && (
            <div className="absolute right-0 mt-2 w-72 bg-gray-800 rounded-lg shadow-xl py-2 z-20">
              <h3 className="px-4 py-2 text-sm font-semibold text-gray-200 border-b border-gray-700">Notifications</h3>
              <div className="max-h-64 overflow-y-auto">
                {/* Mock notifications */}
                <a href="#" className="flex items-center px-4 py-3 border-b border-gray-700 hover:bg-gray-700 transition-colors duration-200">
                  <div className="flex-shrink-0">
                    <User className="h-8 w-8 rounded-full text-indigo-400 bg-gray-900 p-1" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-white">New user registered!</p>
                    <p className="text-xs text-gray-400">Just now</p>
                  </div>
                </a>
                <a href="#" className="flex items-center px-4 py-3 border-b border-gray-700 hover:bg-gray-700 transition-colors duration-200">
                  <div className="flex-shrink-0">
                    <Mail className="h-8 w-8 rounded-full text-blue-400 bg-gray-900 p-1" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-white">New message from support.</p>
                    <p className="text-xs text-gray-400">5 minutes ago</p>
                  </div>
                </a>
                <a href="#" className="flex items-center px-4 py-3 hover:bg-gray-700 transition-colors duration-200">
                  <div className="flex-shrink-0">
                    <Search className="h-8 w-8 rounded-full text-green-400 bg-gray-900 p-1" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-white">Product "Awesome Widget" is low on stock.</p>
                    <p className="text-xs text-gray-400">1 hour ago</p>
                  </div>
                </a>
              </div>
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className="relative">
          <div
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center font-semibold overflow-hidden border-2 border-indigo-400 cursor-pointer"
          >
            <img
              className="w-full h-full object-cover"
              src="https://placehold.co/40x40/4338ca/d1d5db?text=U"
              alt="User Avatar"
            />
          </div>
          {isProfileOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-lg shadow-xl py-2 z-20">
              <a href="#" className="flex items-center px-4 py-3 border-b border-gray-700 hover:bg-gray-700 transition-colors duration-200">
                <User className="h-5 w-5 mr-3" />
                <span className="text-sm font-medium text-white">Profile</span>
              </a>
              <a href="#" className="flex items-center px-4 py-3 border-b border-gray-700 hover:bg-gray-700 transition-colors duration-200">
                <Settings className="h-5 w-5 mr-3" />
                <span className="text-sm font-medium text-white">Settings</span>
              </a>
              <a href="#" className="flex items-center px-4 py-3 hover:bg-gray-700 transition-colors duration-200">
                <LogOut className="h-5 w-5 mr-3" />
                <span className="text-sm font-medium text-white">Logout</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
