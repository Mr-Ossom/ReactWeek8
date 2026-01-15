import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="p-6">
      <button
        onClick={() => navigate("/profile")}
        className="bg-green-600 text-white px-4 py-2"
      >
        Go to Profile
      </button>
    </div>
  );
};

export default Home;
