import { useState } from "react";
function Counter(){
    const[count,setCount]=useState(0)
    const[rcount,setRcount]=useState(22)
    return(
        <div>
            <h1>Counter:{count}</h1>
            <h1>Reverse Counter{rcount}</h1>
            <button onClick={()=>setCount(count+1)}>inc count</button>
            <button onClick={()=>setRcount(rcount-1)}>decc count</button>
        </div>
    )
}
export default Counter;