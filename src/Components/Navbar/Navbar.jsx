import React from 'react';
import "./Navbar.css"; // Importing CSS file for styling
import logo from "../Assets/logo.png"; // Importing logo image
import { Link, NavLink } from 'react-router-dom'; // Importing Link from react-router-dom for navigation

const Navbar = () => {
    return (
        <div className='navbar'> {/* Navbar container */}
            <div className='nav-logo'>
                <Link to="/">
                    <img src={logo} alt="logo" className='logo'/> {/* Logo */}
                </Link>
            </div>

            <ul className='nav-menu'> {/* Navigation menu */}
                <li>
                    <NavLink className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} to="/">Home</NavLink>
                </li>
                <li>
                    <NavLink className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} to="/about">About Us</NavLink>
                </li>
                <li>
                    <NavLink className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} to="/services">Services</NavLink>
                </li>
                <li>
                    <NavLink className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} to="/portfolio">Portfolio</NavLink>
                </li>
                <li>
                    <NavLink className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} to="/contact">Contact Us</NavLink>
                </li>
                <li> <button>Let's Connect</button></li> {/* Button for connection */}
                <li><Link to="/"><button>Logout</button></Link></li> {/* Logout button */}
            </ul>
        </div>
    )
}

export default Navbar; // Exporting the Navbar component