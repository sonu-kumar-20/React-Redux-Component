import React from 'react'
import { useState } from 'react'
import { higherOrderCompo } from './HigherOrderCompo'
const Counter1 = ({count,increCount}) => {

  return (
    <button onClick={increCount} >Counter1 : {count}</button>
  )
}

export default higherOrderCompo(Counter1)