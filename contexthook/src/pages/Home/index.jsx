import React from 'react'
import { useNavigate } from 'react-router'
const Home = () => {
 const navigate  = useNavigate();
  const moveToCart = ()=>{
    navigate('/contact')
  }
  return (
    <>
        <div>This si home page</div>
      <button onClick={moveToCart}>Move me to Contact page</button>
    </>
  )
}

export default Home