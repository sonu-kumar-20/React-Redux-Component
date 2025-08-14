import { Component } from "react";
import { useState } from "react";
export const higherOrderCompo= (Component) =>{
     return function UpdatedCompo (){
            const [count,setCount] = useState(0);
              const increCount =()=>{
                setCount(count+1)
              }

           return <Component count ={count} increCount ={increCount}/>
     }
}