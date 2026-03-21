// import React, { useState } from 'react';
// import "../Components/SignUp/SignUp.css"; // Importing CSS file for styling
// import logo from "../Components/Assets/logo.png"; // Importing logo image
// import axios from "axios";
// import {Link, useNavigate } from 'react-router-dom';


// const LoginSignup = () => {

//     const [userName, setName] = useState('');
//     const [userEmail, setEmail] = useState('');
//     const [userPassword, setPassword] = useState('');
//     const [userType, setUserType]  = useState("");
//     const [secretKey, setSecretKey]  = useState("");

//     const navigate = useNavigate();


//     const handleSubmit = (e) => {

//       if(userType == "Admin" && secretKey != "Twinkle"){
//         e.preventDefault();
//         alert("Invalid Admin")
//       }
//       else{

//         e.preventDefault()
//         axios.post("http://localhost:8080/", {
//             userName,
//             userEmail,
//             userPassword,
//             userType
//         }).then(result => {
//               console.log(result)
//               navigate('/login')
//         }).catch(err => 
//             console.log(err))

//       }

//     }

//     return (
//         <div className='loginsignup'> {/* Parent container */}
//             <div className='loginsignup-container'> {/* Container for login/signup content */}
//                 <form  onSubmit={handleSubmit}>
//                     <h1>Sign Up to <img src={logo} alt="logo" className='logo' /></h1>

//                     <div> Register as
//                           <input
//                               type="radio"
//                               name="UserType"
//                               value="User"
//                               onChange={(e)=>setUserType(e.target.value)}
//                           /> 
//                           User
//                           <input
//                               type="radio"
//                               name="UserType"
//                               value="Admin"
//                               onChange={(e)=>setUserType(e.target.value)}
//                           /> 
//                           Admin
                               
                          
//                     </div>


//                     <div className='loginsignup-fields'> {/* Container for input fields */}
//                         {userType == "Admin" ? <input type="text" placeholder="Secret Key" onChange={(e) => {
//                             setSecretKey(e.target.value)}} />: null}
                        
//                          <input type="text" placeholder="Your Name" onChange={(e) => {
//                             setName(e.target.value)}} />
//                         <input type="email" placeholder="Email Address" onChange={(e) => {
//                             setEmail(e.target.value)
//                         }} /> {/* Email input */}
//                         <input type="password" placeholder="Password" onChange={(e) => {
//                             setPassword(e.target.value)
//                         }} /> {/* Password input */}
//                     </div>
//                     <button type="submit">SignUp</button>
//                     {/* Toggle between login and signup links */}
                                      
//                 </form>
//                 <p className='loginsignup-login'>Already have an account?"
//                         <span className="login-link"><Link to="/login">Login Here</Link></span>
//                     </p>   
//             </div>
//         </div>
//     )
// }

// export default LoginSignup; // Exporting the Login component