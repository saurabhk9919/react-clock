import { useState } from "react";
import Clock from "./clock";

function App() {
  const [color,setColor]=useState("red");
  return (
    <div>
      <h1>Clock Made using React</h1>
      <select onChange={(event)=>setColor(event.target.value)}>
        <option value={"red"}>Red</option>
        <option value={"blue"}>Blue</option>
        <option value={"green"}>Green</option>
        <option value={"yellow"}>Yellow</option>
        <option value={"black"}>Black</option>
        </select>
   <Clock color={color}/>
    </div>
  );
}
export default App;