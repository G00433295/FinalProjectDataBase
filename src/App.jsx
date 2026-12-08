import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/NavBar";
import HomePage from "./components/HomePage";
import Login from "./components/Login";
import "./App.css";
import JerseyCatalogue from "./components/JerseyCatalogue";

function App() {
  return (
    <BrowserRouter>
      <Routes>
  <Route path="/" element={<Login />} />

  <Route path="/home" element={
    <>
      <Navbar />
      <HomePage />
    </>
  } />

  <Route path="/jerseys" element={
    <>
      <Navbar />
      <JerseyCatalogue />
    </>
  } />
</Routes>
    </BrowserRouter>
  );
}

export default App;