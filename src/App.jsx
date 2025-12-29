import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Card from "./components/card";
import Navbar from "./components/navbar";
import Name from "./components/name";
import Home from "./components/home";
import About from "./components/about";
import Contact from "./components/contact";


import './App.css'

function Header() {
    return <h1>Welcome to My Site</h1>;
}

function Footer() {
    return <p>© 2024 My Company</p>;
}

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Click
      </button>
    </>
  );
}

function App() {
  return(
    <div>
       <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Header />
      <h1>Helloo!!!</h1>
       <div className="container mt-5">
      <Name />
      <Card />
      <Counter />
      </div>
      <Footer />
    </div>
  );
}

export default App
