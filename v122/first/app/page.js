// 'use client'
// import { useState, useEffect} from "react";

import fs from "fs/promises"
import Navbar from "@/Componenet/Navbar";

export default function Home() {
  // const [Count, setCount] = useState(0)
  console.log("Hey I am vinay");
  let a = fs.readFile(".gitignore");
  a.then(e=>{console.log(e.toString())})
  
  return (
   <div>
    <Navbar/>
    I am compmonent
     {/* {Count} */}
    {/* <button onClick={()=>setCount(Count+1)}>click me</button> */}
    
   </div>
  );
}
