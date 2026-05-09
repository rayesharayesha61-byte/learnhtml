import React from "react";
import FirstFile from "./component/FirstFile";
import Counter from "./component/Counter";
import Oneway from "./component/Oneway";
import Parent from "./component/Parent";
import Welcome from "./component/Welcome";
import Mui from "./component/Mui";
function App(){
//  const element = (
//             <div className="greeting">
//                 <h1>Hello</h1>
//                 <p>This is without JSX</p>
//             </div>
//         );
  // const msg="learn react";
  return(
    <div>
  {/* <FirstFile text={msg} />
  <Counter /> */}
 {/* <Oneway text={msg} />
 <Parent message="welcome" /> */}
 {/* <Welcome /> */}
 {/* {element} */}
 {/* <Mui /> */}

 <FirstFile />
    </div>
  )
}
export default App;