import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Log } from "./utils/logger";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import { NotificationsPage } from "./pages/NotificationsPage";
import { Statistics } from "./pages/Statistics";
import "./App.css";

function App() {
  useEffect(() => {
    Log("frontend", "info", "component", "Application Started");
  }, []);

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/statistics" element={<Statistics />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;