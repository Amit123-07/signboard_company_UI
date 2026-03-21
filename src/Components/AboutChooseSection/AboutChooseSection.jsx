import React from 'react';
import "./AboutChooseSection.css";

// importing icons from material ui
import SmsRoundedIcon from '@mui/icons-material/SmsRounded';
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';

const AboutChooseSection = () => {
  return (
    <div className='choose'>
       {/* left choose section */}
          <div className='left-choose'>

          <div className='left-choose-circle'>
               <div className='circle1'>
                
               </div>
 
               
               <div className='circle2 cir'>
               <div>
               <SmsRoundedIcon style={{fontSize: "4rem", color:"orange"}}/>
                 <h1>World-class Team</h1>
               </div>
                
               </div>

               <div className='circle3 cir'>
               <div>
               <GroupsRoundedIcon style={{fontSize: "4rem", color:"pink"}}/>
                <h1>Quickly Response</h1>
               </div>
               
               </div>

               <div className='circle4 cir'>
               <div>
               <WorkspacePremiumIcon style={{fontSize: "4rem", color:"rgb(17, 192, 142)"}}/>
                <h1>Satisfaction<br/> Guarantee</h1>
               </div>
                
               </div>
          </div> 
          



        </div>


        {/* right choose section */}
          <div className='right-choose'>
               <p className='choose1'>Why Choose Us</p>
               <h1 className='choose-h'>Know About KNK Signage</h1>
               <p className='choose-para'>
               KNK Signage established in the year 2012 intends s
               to empower the current and next generation of branding 
               requirements. KNK Signage envisions being the premier 
               provider of branding solutions across PAN India. We 
               believe that great outcomes happen with great collaboration.
               Hence we are not about us but we are about you and your requirements.
               You need it and we get it done for you. We are a unit filled with 
               smart people who care about your business and strive toward your satisfaction.
               After all Client satisfaction is our biggest success.
               </p>
          </div>



           
    </div>
  )
}

export default AboutChooseSection