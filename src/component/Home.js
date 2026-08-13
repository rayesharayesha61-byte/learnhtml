import React from "react";
function Home(props){
    return(
     <h1>Hi,{props.name}</h1>
     <p>welcome{props.name}</p>
    )
}
export default Home;