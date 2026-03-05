import { useState } from "react"

export const Counter = () =>{
  const[count,setCount] = useState(0);

  const inc = ()=>{
    setCount(count+1);
  }
  const dec = ()=>{
    setCount(count-1);
  }


  return(
    <>
    <div>
      <h1>Counter App</h1>
      <h3>Count: {count}</h3>
    </div>
    <div>
      <button onClick={inc}>Increment</button>
      <button onClick={dec}>Decrement</button>
    </div>
    </>
  )

}