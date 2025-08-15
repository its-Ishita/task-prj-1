import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import FirstHead from "./components/firstHead";
import BtnFirst from "./components/btnFirst";
import Taskform from "./components/formCompo";

function App() {
    const [active, setActive] = useState(false);
    // const [data, setData] = useState([]);
  return (
    <>
      <FirstHead />
      <BtnFirst active={active} setActive={setActive}/>
      <Taskform active={active} setActive={setActive}  />
     
      
    </>
  );
}

export default App;
