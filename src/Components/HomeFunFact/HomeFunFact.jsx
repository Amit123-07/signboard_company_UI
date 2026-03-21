import React from 'react';
import "./HomeFunFact.css";
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import LayersOutlinedIcon from '@mui/icons-material/LayersOutlined';
import LanguageOutlinedIcon from '@mui/icons-material/LanguageOutlined';
import StarBorderOutlinedIcon from '@mui/icons-material/StarBorderOutlined';

// HomeFunFact component function
const HomeFunFact = () => {
  return (
    <div className='fun' >
      {/* Fun facts section */}
      <div className='funfact'>
        <div>
          <button id="Button">Fun Facts</button>
          <h1 id="Head">Discover Fun Facts</h1>
          <p>
            These numbers tell the story of our journey, a
            story built on trust, competence, and an
            unwavering pursuit of excellence. As we
            celebrate these milestones, we eagerly
            anticipate the future, where new challenges
            await, and new triumphs are yet to be written.
          </p>
        </div>

        {/* Cards section */}
        <div className='funCard'>

          {/* First Card */}
          <div className="Card" style={{width: "70em", height:"15em"}}>
            <div className='icon'>
              <PersonOutlinedIcon sx={{ fontSize: 90 }}/>
            </div>
            <div className="Card-body text-center">
              <h5 className="Card-title">350+</h5>
              <p className="Card-text">Happy Clients</p>
            </div>
          </div>

          {/* Second Card */}
          <div className="Card" style={{width: "70em", height:"15em"}}>
            <div className='icon'>
              <LayersOutlinedIcon sx={{ fontSize: 90 }}/>
            </div>                 
            <div className="Card-body text-center">
              <h5 className="Card-title">1000+</h5>
              <p className="Card-text">Projects Done</p>
            </div>
          </div>

          {/* Third Card */}
          <div className="Card" style={{width: "70em", height:"15em"}}>
            <div className='icon'>
              <LanguageOutlinedIcon sx={{ fontSize: 90 }}/>
            </div>                 
            <div className="Card-body text-center">
              <h5 className="Card-title">294+</h5>
              <p className="Card-text">Worldwide Partners</p>
            </div>
          </div>

          {/* Fourth Card */}
          <div className="Card" style={{width: "70em", height:"15em"}}>
            <div className='icon'>
              <StarBorderOutlinedIcon sx={{ fontSize: 90 }}/>
            </div>                 
            <div className="Card-body text-center">
              <h5 className="Card-title">250+</h5>
              <p className="Card-text">Positive Reviews</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default HomeFunFact;