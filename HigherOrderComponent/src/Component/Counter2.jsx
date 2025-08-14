import React from 'react'
import { useState } from 'react'
import { higherOrderCompo } from './HigherOrderCompo'
const Counter2 = ({count,increCount}) => {
 
  return (
       <button onClick={increCount} >Counter2 : {count}</button>
  )
}

export default higherOrderCompo(Counter2)