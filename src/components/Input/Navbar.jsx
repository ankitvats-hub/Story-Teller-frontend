import React, { useState, useCallback } from 'react';
import ProfileInfo from "./Cards/ProfileInfo";
import { useNavigate } from 'react-router-dom';

const Navbar = ({ userInfo, setSearchQuery, onSearchNote, handleClearSearch }) => {
  const isToken = localStorage.getItem("token");
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState('');

  const onLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const handleInputChange = useCallback((e) => {
    setInputValue(e.target.value);
  }, []);

  const handleSearch = useCallback(() => {
    const trimmedValue = inputValue.trim();
    if (trimmedValue) {
      setSearchQuery(trimmedValue);
      onSearchNote(trimmedValue);
    }
  }, [inputValue, setSearchQuery, onSearchNote]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSearch();
    }
  }, [handleSearch]);

  const onClearSearch = useCallback(() => {
    setInputValue('');
    handleClearSearch();
  }, [handleClearSearch]);

  return (
    <div className="w-full bg-white shadow-md px-6 py-3 flex items-center justify-between">
      {/* Left: Logo and Search */}
      <div className="flex items-center gap-6">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-10 w-auto text-blak-600"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M21 16.5a8.38 8.38 0 01-1.43 4.67A9.36 9.36 0 0112 23a9.36 9.36 0 01-7.57-1.83A8.38 8.38 0 013 16.5c0-2.19 1.07-4.16 2.67-5.5A10.44 10.44 0 0112 8a10.44 10.44 0 016.33 3c1.6 1.34 2.67 3.31 2.67 5.5z" />
            <path d="M12 0C10.07 0 8.39.78 7.09 2.05a7.36 7.36 0 00-2.08 4.62c0 1.54.58 3.06 1.61 4.21C7.78 12.8 9.78 14 12 14s4.22-1.2 5.38-3.12a6.87 6.87 0 001.61-4.21 7.36 7.36 0 00-2.08-4.62A7.49 7.49 0 0012 0z" />
          </svg>
          <span className="text-xl font-semibold text-green-300">Travel Story</span>
        </div>

        {/* Search */}
        {isToken && (
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              placeholder="Search stories..."
              className="border border-gray-300 px-4 py-2 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              onClick={handleSearch}
              className="bg-cyan-500 text-white px-4 py-2 rounded-md hover:bg-cyan-600 transition"
            >
              Search
            </button>
            <button
              onClick={onClearSearch}
              className="text-sm text-red-500 px-3 py-2 rounded-md border border-red-300 hover:bg-red-100 transition"
            >
              Clear
            </button>
          </div>
        )}
      </div>

      {/* Right: Profile & Logout */}
      {isToken && (
        <div className="flex items-center gap-4">
          <ProfileInfo userInfo={userInfo} />
          <button
            onClick={onLogout}
            className="p-2 rounded-full hover:bg-red-100 transition"
            title="Logout"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-red-500 hover:text-red-600 transition"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v1"
              />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
};

export default Navbar;
