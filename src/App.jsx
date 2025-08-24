import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Listing from "./pages/Listing";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Listing />} />
    </Routes>
  );
}
