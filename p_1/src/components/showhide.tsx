import { useState } from "react";

function Showhide(){
    const [show,setShow] = useState(true);

    function changeShow(){
        setShow(!show)
    }
    return(
        <>
        <button onClick={changeShow}>toggle</button>
        {
            show &&<h1> hello world</h1>
        }
         
        </>
    )
}
export default Showhide