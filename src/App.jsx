import { Routes, Route } from "react-router-dom";
import Home from "./pages/home/home.jsx";
import About from "./pages/about/about.jsx";
import Servise from "./pages/servise/servise.jsx";
import Footer from "./components/footer.jsx";
import Contact from "./pages/contact/contact.jsx";
import Header from "./components/header.jsx";
import Notfound from "./components/notfound.jsx";


function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/servise" element={<Servise />} />
        <Route path="*" element={<Notfound />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App
