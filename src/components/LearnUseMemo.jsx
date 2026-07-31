import { useState,useMemo } from "react"

import records from "./data"

const LearnUseMemo = ()=>{
    const [count,setCount] = useState(0)
    const [items] = useState(records)
    // console.log(records)

    const select = useMemo(()=>{
        items.find((item)=>item.id==999999);
    },[items])

    return(
        <>
        <h1>Count is : {count}</h1>
        <p>selecte is : {select}</p>
        <button onClick={()=>setCount(count+1)}>Increment the Button</button>
        </>
    )
}

export default LearnUseMemo