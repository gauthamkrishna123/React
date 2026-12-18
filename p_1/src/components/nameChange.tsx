import { useState } from "react";

function NameChange(){
    const [name, setName]= useState("safwan");
    const [clr,setColor] =useState("yellow")
    function handleChange(){
        setName("Ram")
    }
    function ChangeColor(){
        setColor("green")
    }
    return(
        <div>
            <h1>{name}</h1>
            <h2 style={{color:clr}}>yellow</h2>
            <button onClick={handleChange}>click</button>
            <button onClick={ChangeColor}>click</button>
            
        </div>
    )
}
export default NameChange