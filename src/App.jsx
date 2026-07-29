import { Routes, Route } from "react-router-dom";
import LoginScreen from "./pages/Login";
import Home from "./pages/Home";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<LoginScreen />} />
    </Routes>
  );
}

export default App;
