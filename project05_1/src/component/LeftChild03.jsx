import React from 'react'
import { useContext } from 'react'
import { AppNum } from '../App'

const LeftChild03 = () => {

    const share = useContext(AppNum)


    const plus = ()=>{
       share.setData(share.data+1)
    }

  return (
    <div>
        <h1>Left03</h1>
        <button onClick={plus}>PLUS</button>
    </div>
  )
}

export default LeftChild03