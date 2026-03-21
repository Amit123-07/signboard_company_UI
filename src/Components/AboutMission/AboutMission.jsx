import React from 'react';
import "./AboutMission.css"; // Importing CSS file for styling
import rocket from "../Assets/rocket.gif"; // Importing rocket image asset
import ParaHead from '../ParaHead/ParaHead'; // Importing ParaHead component
import firework from "../Assets/firework.gif"; // Importing firework image asset

// Component for the About Mission section
const AboutMission = () => {
  return (
    <div className='mission'>
         {/* Left section with rocket image */}
         <div className='mission1'>
            <img src={rocket} alt=""/>
         </div>

         {/* Right section with mission information */}
         <div className='mission2'>
            {/* Heading for mission */}
            <ParaHead para="Mission" head="Our Mission"/>

            {/* Paragraph and images related to the mission */}
            <div className='mission3'>
                <img src={firework} alt=""/>
                {/* Mission statement */}
                <p className='choose-para'>
                 Our mission at KNKSignage is to deliver high-quality, 
                 custom signage solutions that speak volumes about our 
                 clients' brands. We are dedicated to combining artistic
                  excellence with cutting-edge technology, offering a diverse
                   range of signage options tailored to suit individual needs.
                    With a commitment to precision and customer satisfaction,
                     we aim to empower businesses by enhancing their visibility 
                     and brand presence through our signage expertise.
                </p>
                <img src={firework} alt=""/>
            </div>
         </div>
    </div>
  );
}

export default AboutMission;