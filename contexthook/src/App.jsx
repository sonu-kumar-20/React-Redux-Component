import { useState } from 'react'
import {Routes,Route,Link, NavLink} from 'react-router-dom'
import './App.css'
import About from '../src/pages/About'
import Home from '../src/pages/Home'
import Contact from '../src/pages/Contact'
function App() {
  const getStyles = ({isActive}) =>{
    return{
      color: isActive ? 'red' : ''
    }
  }


  return (

    <>
    <h1>app page h</h1> 

    {/* <Link to='/'>Home</Link> <br />
    <Link to='/about'>about</Link> <br />
    <Link to='/contact'>Contact</Link> */}
  

    <NavLink to='/' style={getStyles}>Home</NavLink> || 
       <NavLink to='/about' style={getStyles}>About</NavLink> || 
         <NavLink to='/contact' style={getStyles}>Contact</NavLink>


         
    <Routes>
      <Route path='/' element = {<Home/>}></Route>
      <Route path='/about' element = {<About/>}></Route>
       <Route path='/contact' element = {<Contact/>}></Route>
      </Routes> 
    </>
  )
}

export default App
