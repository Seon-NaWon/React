import React from 'react'

const Myteam = (props) => {
let myStyle ={
    border :'1px solid'
}
  return (
    <div style={myStyle}>
        <p>{props.tName}</p>
        <p>{props.name}</p>
    </div>
  )
}

export default Myteam
