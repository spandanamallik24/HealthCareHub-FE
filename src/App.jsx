import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      <Navbar />

      <div style={{ padding: "40px" }}>
        <Routes>
          <Route path="/" element={<h1>Home Page</h1>} />
          <Route path="/hospitals" element={<h1>Hospitals Page</h1>} />
          <Route path="/dashboard" element={<h1>Dashboard Page</h1>} />
          <Route path="/doctor-signup" element={<h1>Doctor Signup Page</h1>} />
        </Routes>
      </div>
    </>
  );
}

export default App;