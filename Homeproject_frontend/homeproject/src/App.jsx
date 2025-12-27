import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from './Pages/Home';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import './App.css';
import ScrollToTop from './Components/ScrollTop';
import ProtectedRoute from './Pages/ProtectedRoute';
import Login from './Pages/Login'
import Register from './Pages/Register'
import About from './Components/About'
import CategoryService from "./Components/CategoryService";
import Profile from "./Pages/Profile";
import Service from "./Pages/Service";
import Category from "./Pages/Category";
import Admin from "./Pages/Admin";
import Home1 from "./Pages/Home1";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Contact from "./Pages/Contact";

function App() {


  return (


    <Router>
      <ScrollToTop />
      <ToastContainer position="top-right" autoClose={4000} />


      <div className="overflow-y-hidden">

        {/* Main content grows to push footer down */}
        <main >
          <Routes>


            <Route path="/" element={<Home1 />} />


            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/users" element={<Profile />} />
            <Route path="/categories" element={<Category />} />
            <Route path="/admin/home" element={<Admin />} />
            <Route path="/contact" element={<Contact />} />







            <Route path="/about" element={<About />} />
            <Route path="/services/:categoryId" element={<CategoryService />} />




          </Routes>

        </main>

        {/* Footer will naturally stay at bottom */}

      </div>
    </Router >
  );
}


export default App;
