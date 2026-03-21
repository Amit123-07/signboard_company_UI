import React from 'react'
import "./Paragraph.css";


const Paragraph = (props) => {
  return (
    <div className='about-para'>  
          <h5>{props.Heading}</h5>
          <p>{props.value}</p>
    </div>
  )
}

export default Paragraph;