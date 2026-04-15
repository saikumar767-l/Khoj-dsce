import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Home from "./pages/Home";
import LostItems from "./pages/LostItems";
import FoundItems from "./pages/FoundItems";
import PostItem from "./pages/PostItem";
import MyItems from "./pages/MyItems";
import Map from "./pages/Map";


function App() {

return (

<Router>

<Routes>

<Route path="/" element={<Login />} />

<Route path="/home" element={<Home />} />

<Route path="/lost" element={<LostItems />} />

<Route path="/found" element={<FoundItems />} />

<Route path="/post" element={<PostItem />} />

<Route path="/myitems" element={<MyItems />} />

<Route path="/map" element={<Map />} />

</Routes>

</Router>

);

}

export default App;