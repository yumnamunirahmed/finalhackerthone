import { Link } from "react-router-dom";
import { hijabs } from "../api/hijab";
import React from "react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-tr from-purple-50 via-pink-50 to-indigo-50 p-8">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-center text-indigo-700 mb-12 tracking-wide">
        ✨ Explore Our Hijab Collection ✨
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {hijabs.map((hijab) => (
          <Link
            key={hijab.id}
            to={`/hijab/${hijab.id}`}
            className="group relative transform hover:scale-105 transition duration-300"
          >
            <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
              <img
                src={hijab.image}
                alt={hijab.name}
                className="w-full h-64 sm:h-56 object-cover group-hover:opacity-90 transition duration-300"
              />
              <div className="p-5 text-center">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-800 group-hover:text-indigo-600 transition-colors duration-300">
                  {hijab.name}
                </h3>
              </div>
            </div>
            {/* Floating decorative circle */}
            <div className="absolute top-[-20px] right-[-20px] w-12 h-12 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-pulse hidden sm:block"></div>
          </Link>
        ))}
      </div>
    </div>
  );
}
