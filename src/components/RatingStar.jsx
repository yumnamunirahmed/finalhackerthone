import { useParams } from "react-router-dom";
import { hijabs } from "../api/hijabs";
import { useState } from "react";
import RatingStar from "./components/RatingStar";

export default function HijabDetail() {
  const { id } = useParams();
  const hijab = hijabs.find(h => h.id === parseInt(id));
  const [rating, setRating] = useState(hijab.rating);

  return (
    <div className="p-6">
      <img src={hijab.image} alt={hijab.name} className="w-64 h-64 object-cover rounded" />
      <h2 className="text-2xl mt-4">{hijab.name}</h2>
      <p className="mt-2">{hijab.description}</p>

      <h3 className="mt-4">Rating: ⭐ {rating.toFixed(1)}</h3>
      <RatingStar initialRating={rating} onRatingChange={setRating} />
    </div>
  );
}