import { useNavigate } from "react-router-dom";
import { Camera } from "lucide-react";

export default function IndividualProductTryOn({ product, className = "" }) {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      onClick={() => navigate(`/try-on?product=${encodeURIComponent(product.id)}`)}
      className={className}
    >
      <Camera size={16} /> Try on virtually
    </button>
  );
}
