import { useParams } from "react-router-dom";
import { hijabs } from "../api/hijab.js";
import { useState } from "react";
import React from "react";

export default function HijabDetail() {
  const { id } = useParams();
  const hijab = hijabs.find(h => h.id.toString() === id); 

  if (!hijab) {
    return <h2 className="text-center text-red-500 mt-10 text-2xl font-semibold">Hijab not found ❌</h2>;
  }

  const [rating, setRating] = useState(hijab.rating);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-purple-50 via-pink-50 to-indigo-50 p-6">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden relative">
        {/* Decorative floating gradients */}
        <div className="absolute top-[-60px] right-[-60px] w-40 h-40 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse"></div>
        <div className="absolute bottom-[-80px] left-[-80px] w-56 h-56 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse"></div>

        <img
          src={hijab.image}
          alt={hijab.name}
          className="w-full h-96 object-cover rounded-b-none rounded-t-3xl shadow-lg hover:scale-105 transition-transform duration-500"
        />

        <div className="p-8">
          <h2 className="text-3xl font-extrabold text-indigo-700">{hijab.name}</h2>
          <p className="mt-4 text-gray-600 leading-relaxed">{hijab.description}</p>

          <div className="mt-6">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Rating: ⭐ {rating.toFixed(1)}</h3>
            <div className="flex gap-3 mt-2 justify-center sm:justify-start">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className={`cursor-pointer text-3xl transition-transform duration-200 ${
                    star <= rating ? "text-yellow-400" : "text-gray-300"
                  } hover:scale-125`}
                  onClick={() => setRating(star)}
                >
                  ★
                </span>
              ))}
            </div>
          </div>

          <button className="mt-8 w-full bg-gradient-to-r from-indigo-500 to-pink-500 text-white font-bold py-4 rounded-xl shadow-lg hover:from-pink-500 hover:to-indigo-500 hover:scale-105 transition-all">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
