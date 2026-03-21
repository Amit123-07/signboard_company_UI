// import React, { useState } from 'react';
// import "../Components/SignUp/SignUp.css"; // Importing CSS file for styling
// import logo from "../Components/Assets/logo.png"; // Importing logo image
// import axios from "axios";
// import {Link, useNavigate } from 'react-router-dom';


// const Login = () => {

//     const [userEmail, setEmail] = useState('');
//     const [userPassword, setPassword] = useState('');

//     const navigate = useNavigate();


//     const handleSubmit = (e) => {
//         e.preventDefault()
//         axios.post("http://localhost:8080/login", { userEmail, userPassword})
//             .then(result => {
//             console.log(result) 
//             if(result.data === "Success"){
//                 navigate('/home')
//             }
//          })
//          .catch(err => console.log( err))
//     }
//     return (
//         <div className='loginsignup'> {/* Parent container */}
//             <div className='loginsignup-container'> {/* Container for login/signup content */}
//                 <form action="POST" onSubmit={handleSubmit}>
//                     <h1>Login to <img src={logo} alt="logo" className='logo' /></h1>
//                     <div className='loginsignup-fields'> {/* Container for input fields */}
                         
//                         <input type="email" placeholder="Email Address" onChange={(e) => {
//                             setEmail(e.target.value)
//                         }} /> {/* Email input */}
//                         <input type="password" placeholder="Password" onChange={(e) => {
//                             setPassword(e.target.value)
//                         }} /> {/* Password input */}
//                     </div>
//                     <button type="submit">Login</button>
//                     {/* Toggle between login and signup links */}
//                     <p className='loginsignup-login'>Don't have an account?"
//                         <span className="login-link"><Link to="/">Sign Up</Link></span>
//                     </p>
                   
//                 </form>
//             </div>
//         </div>
//     )
// }

// export default Login; // Exporting the Login component