import { Routes, Route, Navigate } from "react-router-dom";
import LoginScreen from "./pages/Login";
import Home from "./pages/Home";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<LoginScreen />} />
      <Route path="/home" element={<Home />} />
    </Routes>
  );
}

export default App;
