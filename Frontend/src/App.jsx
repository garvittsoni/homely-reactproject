import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home/Home";   // Folder Home ke andar Home.jsx
import Apartments from "./pages/Apartments.jsx";
import Blogpages from "./pages/Blogpages.jsx";
import Contact from "./pages/Contact.jsx";
import Docs from "./pages/Docs.jsx";
import Propertiespages from "./pages/Propertiespages.jsx";
import Signin from "./pages/Signin.jsx";
import Signup from "./pages/Signup.jsx";
import Villas from "./pages/Villas.jsx";
import Insights from "./pages/Insights.jsx";


import Navbar from "./Component/Navbar";
import Footer from "./Component/Footer";
// import Insights from "./pages/Insights.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/apartments" element={<Apartments />} />
        <Route path="/blog" element={<Blogpages />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/docs" element={<Docs />} />
        <Route path="/properties" element={<Propertiespages />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/villas" element={<Villas />} />
        <Route path="/insights" element={<Insights/>}/>
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}