import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Signup from "./Pages/Signup";
import Home from "./Pages/Home";
import Profile from "./Pages/Profile";

const App = () => {
  const [user, setUser] = useState(null);

  return (
    <Routes>
      <Route path="/" element={<Signup setUser={setUser} />} />
      <Route path="/home" element={<Home />} />
      <Route path="/profile" element={<Profile user={user} />} />
    </Routes>
  );
};

export default App;
