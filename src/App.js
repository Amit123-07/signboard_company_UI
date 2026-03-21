import './App.css';
import Navbar from './Components/Navbar/Navbar';
import {BrowserRouter, Routes, Route} from "react-router-dom";

import Home from './Pages/Home';
import About from './Pages/About';
import Services from './Pages/Services';
import Contact from './Pages/Contact';
import Portfolio from './Pages/Portfolio';
// import LoginSignup from './Pages/LoginSignup';
// import Login from './Pages/Login';

function App() {

  return (
    <div>
        <BrowserRouter>
        <Routes>
          {/* Route without Navbar for LoginSignup page */}
          {/* <Route path="/" element={<LoginSignup />} /> */}

          {/* Routes with Navbar for other pages */}
          <Route
            path="/"
            element={
              <>
                <Navbar />
                <Home />
              </>
            }
          />
          <Route
            path="/about"
            element={
              <>
                <Navbar />
                <About />
              </>
            }
          />
          <Route
            path="/services"
            element={
              <>
                <Navbar />
                <Services />
              </>
            }
          />
          <Route
            path="/portfolio"
            element={
              <>
                <Navbar />
                <Portfolio />
              </>
            }
          />
          <Route
            path="/contact"
            element={
              <>
                <Navbar />
                <Contact />
              </>
            }
          />
          {/* <Route
            path="/login"
            element={
              <>
                <Login/>
              </>
            }
          /> */}
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;