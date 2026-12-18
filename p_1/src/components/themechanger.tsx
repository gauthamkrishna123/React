import { useState } from "react";

function Themechanger(){
    const [dark,setDark] = useState(false);

    return(
        <div style={{backgroundColor:dark ?"orange" : "black",height:"400px",width:"400px",alignItems:"center",justifyContent:"center",display:"flex",textAlign:'center',borderRadius:"10px"}}>
            <button onClick={()=>setDark(!dark)}>click</button>
        </div>
    )
}
export default Themechanger