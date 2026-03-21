import React from 'react';
import "./ServiceProcessSection.css"; // Importing CSS file for styling

// Importing icons from Material-UI
import ForumIcon from '@mui/icons-material/Forum';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import PrecisionManufacturingIcon from '@mui/icons-material/PrecisionManufacturing';
import SystemUpdateIcon from '@mui/icons-material/SystemUpdate';

const ServiceProcessSection = () => {
  return (
    <div className='process'> {/* Process section container */}
            <div className='ser-first-div'>
            <p className='first-div-para process1'>Work Process</p> {/* Process title */}
            <h1>Our Work Process</h1> {/* Main title */}
            <p className='choose-para first-div-para1'> {/* Description */}
              We are a dynamic signboard designing company dedicated to transforming your vision into impactful signboard solutions.
              Our work process is a testament to our commitment to excellence and customer satisfaction.
            </p>
            </div>

            <div className='process-list'> {/* Container for process items */}
                 <div className='process-item'> {/* Process item */}
                       
                 <button type="button" class="btn btn-primary position-relative">
                  <ForumIcon  style={{fontSize: "2.7rem"}}/><span class="position-absolute top-100 start-100 translate-middle badge rounded-pill text-bg-secondary">1</span>
                  </button> 
                       <h3>Communication</h3> {/* Process step title */}

                       <p  className='first-div-para1'> {/* Process step description */}
                         We take the time to understand your communication needs and develop customized solutions.
                       </p>
                 </div>

                 {/* Similar process items for other steps */}
                 <div className='process-item'>
                       
                 <button type="button" class="btn btn-primary position-relative">
                  <ManageAccountsIcon  style={{fontSize: "2.7rem"}}/><span class="position-absolute top-100 start-100 translate-middle badge rounded-pill text-bg-secondary">2</span>
                  </button> 
                       <h3>Branding</h3>

                       <p  className='first-div-para1'>
                         We focus on branding strategies to ensure your signage aligns with your brand identity.
                       </p>
                 </div>

                 <div className='process-item'>
                       
                 <button type="button" class="btn btn-primary position-relative">
                  <PrecisionManufacturingIcon  style={{fontSize: "2.7rem"}}/> <span class="position-absolute top-100 start-100 translate-middle badge rounded-pill text-bg-secondary">3</span>
                  </button> 
                       <h3>Manufacturing</h3>

                       <p  className='first-div-para1'>
                         We use top-notch materials and technology for precision manufacturing.
                       </p>
                 </div>

                 <div className='process-item'>
                       
                 <button type="button" class="btn btn-primary position-relative">
                  <SystemUpdateIcon  style={{fontSize: "2.7rem"}}/><span class="position-absolute top-100 start-100 translate-middle badge rounded-pill text-bg-secondary">4</span>
                  </button> 
                       <h3>Installation</h3>

                       <p className='first-div-para1'>
                         Our experienced team ensures seamless installation at your location.
                       </p>
                 </div>
            </div>
    </div>
  )
}

export default ServiceProcessSection;
