import React, { useState, useEffect } from "react";
import hotelIcon from "../assets/hotel.png"; 
import { FaSearch } from "react-icons/fa";
import {
  ChevronsLeft,
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
} from "lucide-react";

const Hotels = () => {
  const [activeTab, setActiveTab] = useState("All");
  const [searchText, setSearchText] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    setShowContent(true);
  }, []);

  const hotels = [
    { id: 1, name: "Palace", category: "5-star", status: "PUBLISHED", createdAt: "10/11/2025" },
    { id: 2, name: "Ocean View", category: "4-star", status: "PAUSED", createdAt: "09/11/2025" },
  ];

  const count = {
    All: hotels.length,
    Published: hotels.filter((h) => h.status === "PUBLISHED").length,
    Paused: hotels.filter((h) => h.status === "PAUSED").length,
    Draft: hotels.filter((h) => h.status === "DRAFT").length,
  };

  const filteredHotels = hotels
    .filter((hotel) => (activeTab === "All" ? true : hotel.status === activeTab.toUpperCase()))
    .filter((hotel) => hotel.name.toLowerCase().includes(searchText.toLowerCase()))
    .filter((hotel) => categoryFilter === "" || hotel.category === categoryFilter);

  const tabs = [
    { name: "All", color: "text-blue-600 bg-blue-100" },
    { name: "Published", color: "text-green-600 bg-green-100" },
    { name: "Paused", color: "text-orange-500 bg-orange-100" },
    { name: "Draft", color: "text-gray-600 bg-gray-100" },
  ];

  return (
    <div
      className={`min-h-screen font-sans p-6 bg-gradient-to-b from-blue-50 to-white transition-all duration-700 ease-in-out ${
        showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
      style={{ overflowX: "hidden" }} // horizontal scroll hide
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-6 mt-16">
        <div className="flex items-center space-x-3">
          <img src={hotelIcon} alt="Hotel Icon" className="w-12 h-12" />
          <h2 className="text-5xl font-extrabold text-sky-600 tracking-tight">Hotels</h2>
        </div>
        <button
          className="bg-sky-600 hover:bg-blue-700 text-white rounded-lg px-5 py-2 font-semibold shadow-md hover:shadow-xl transform transition hover:scale-105"
          onClick={() => setShowModal(true)}
        >
          + New Hotel
        </button>
      </div>

      {/* Breadcrumb */}
      <h4 className="text-gray-500 text-sm mb-4">
        <a href="#" className="text-blue-600 hover:underline">Dashboard</a> • Hotels
      </h4>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow flex space-x-6 text-sm font-medium text-gray-700 px-6 py-3 mb-4 border border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab.name}
            onClick={() => setActiveTab(tab.name)}
            className={`relative pb-2 focus:outline-none transition-colors ${
              activeTab === tab.name
                ? "text-blue-600 border-b-2 border-blue-600 font-semibold"
                : "hover:text-blue-600"
            }`}
          >
            <span>{tab.name}</span>
            <span className={`${tab.color} ml-2 inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold`}>
              {count[tab.name]}
            </span>
          </button>
        ))}
      </div>

     {/* Search & Filter */}
<div className="bg-white rounded-lg shadow flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-4 p-4 mb-4 border border-gray-200">
  <div className="relative flex-grow">
    <input
      type="text"
      placeholder="Search hotels by name..."
      value={searchText}
      onChange={(e) => setSearchText(e.target.value)}
      className="w-full border border-gray-300 rounded-lg px-10 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition shadow-sm"
    />
    <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
  </div>

  <select
    value={categoryFilter}
    onChange={(e) => setCategoryFilter(e.target.value)}
    className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition shadow-sm"
  >
    <option value="">Category</option>
    <option value="5-star">5-star</option>
    <option value="4-star">4-star</option>
    <option value="3-star">3-star</option>
  </select>
</div>

      {/* Hotels Table */}
      <div className="bg-white rounded-lg shadow border border-gray-200 overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2 text-left"><input type="checkbox" className="accent-blue-500" /></th>
              <th className="px-4 py-2 text-left font-semibold">Name</th>
              <th className="px-4 py-2 text-left font-semibold">Category</th>
              <th className="px-4 py-2 text-left font-semibold">Status</th>
              <th className="px-4 py-2 text-left font-semibold">Created At</th>
              <th className="px-4 py-2 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredHotels.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-2 text-center text-gray-400">
                  No hotels found.
                </td>
              </tr>
            ) : (
              filteredHotels.map((hotel) => (
                <tr key={hotel.id} className="bg-gray-50 font-medium transition hover:bg-gray-100 hover:shadow-sm">
                  <td className="px-4 py-2"><input type="checkbox" className="accent-blue-500" /></td>
                  <td className="px-4 py-2">{hotel.name}</td>
                  <td className="px-4 py-2">{hotel.category}</td>
                  <td className="px-4 py-2">
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full transition ${
                      hotel.status === "PUBLISHED"
                        ? "bg-green-100 text-green-700"
                        : hotel.status === "PAUSED"
                        ? "bg-orange-100 text-orange-600"
                        : "bg-gray-100 text-gray-600"
                    }`}>{hotel.status}</span>
                  </td>
                  <td className="px-4 py-2">{hotel.createdAt}</td>
                  <td className="px-4 py-2 text-right cursor-pointer hover:text-blue-600 transition">⋮</td>
                </tr>
              ))
            )}
          </tbody>

          {/* Table Footer */}
          <tfoot className="bg-gray-50 border-t border-gray-200">
            <tr>
              <td colSpan={6} className="px-6 py-2 text-sm text-gray-500 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <label htmlFor="rows" className="text-gray-600">Rows per page:</label>
                  <select
                    id="rows"
                    value={rowsPerPage}
                    onChange={(e) => setRowsPerPage(Number(e.target.value))}
                    className="border border-gray-300 rounded-md px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                  >
                    {[5, 10, 20, 50].map((num) => (
                      <option key={num} value={num}>{num}</option>
                    ))}
                  </select>
                </div>

                <div>
                  1-{filteredHotels.length} of {filteredHotels.length}
                </div>

                <div className="flex items-center space-x-4 text-gray-800">
                  <button disabled className="disabled:text-gray-400 hover:text-blue-600 transition" title="First Page">
                    <ChevronsLeft className="w-4 h-4" />
                  </button>
                  <button disabled className="disabled:text-gray-400 hover:text-blue-600 transition" title="Previous Page">
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button disabled className="disabled:text-gray-400 hover:text-blue-600 transition" title="Next Page">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button disabled className="disabled:text-gray-400 hover:text-blue-600 transition" title="Last Page">
                    <ChevronsRight className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 transition-opacity">
          <div className="bg-white p-6 rounded-xl w-96 shadow-xl transform transition-all duration-300 scale-95 opacity-100">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Add New Hotel</h2>
            <p className="mb-6 text-gray-600">This is a frontend-only modal. Backend not connected.</p>
            <button
              className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 shadow transition"
              onClick={() => setShowModal(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Hotels;
