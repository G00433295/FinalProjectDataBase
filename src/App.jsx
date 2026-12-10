import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import HomePage from "./components/HomePage";
import JerseyCatalogue from "./components/JerseyCatalogue";
import AddJersey from "./components/AddJersey";
import MysteryJersey from "./components/MysteryJersey";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/home" element={
          <><Navbar /><HomePage /></>
        } />

        <Route path="/jerseys" element={
          <><Navbar /><JerseyCatalogue /></>
        } />

        <Route path="/add" element={
          <><Navbar /><AddJersey /></>
        } />

        <Route path="/mystery" element={
          <><Navbar /><MysteryJersey /></>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;