import { useState } from "react";

function Counter(){
    const [count,setCount] = useState(0)
    const [clr,setColor]= useState(" ")
    
    function UpdateColor(value:number){
        setColor(value >0 ? "green": value <0? "red" :"black")
    }
    function Increase() {
        setCount(count+1)
        UpdateColor(count+1)
        
    }
    function Decrease() {
        setCount(count-1)
        UpdateColor(count-1)   
    }
    function Reset() {
        setCount(0)
        UpdateColor(0)

    }    
    return(
        <>
        <h1 style={{color:clr}}>{count}</h1>
        <button onClick={Increase}>Increase</button>
        <button onClick={Decrease}>Decrease</button>
        <button onClick={Reset}>RESET</button>
        </>
    )
}
export default Counter