import React from 'react';
import "./ParaHead.css";

const ParaHead = (props) => {
  return (
    <div className='para-Head'>
         <p className="para-para">{props.para}</p>
        <h1 className='head-head'>{props.head}</h1>
    </div>
  )
}

export default ParaHead;