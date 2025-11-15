import React from "react";
import ReactDom from "react-dom/client"

//components

function App(){
    return (
        <div>
        <Header></Header>
       <Main></Main>
       <Footer></Footer>
        </div>
    )
}

function Header(){
    return (
        <h1 style={{color:"red" , textAlign:"center", fontSize:"48px"}}>Fast React Pizza Co.</h1>
    )
}

function Main(){
    return (
        <div>
         <h2>Our menu</h2>
         <Pizza></Pizza>
        <Pizza></Pizza>
        <Pizza></Pizza>
        <Pizza></Pizza>
        <Pizza></Pizza>
        <Pizza></Pizza>
        </div>
        
        
    )
}
function Footer(){
    const hour=new Date() .getHours;
    const openHour=12;
    const closeHour=22;
    if(hour >=openHour && hour <=closeHour) alert("We 're currently open");
    else alert("We 're currently closed");
    <footer>{new Date().toLocaleTimeString()}Always we 're open</footer>
}

function Pizza() {
  return (
    <div 
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "10px"
      }}
    >
      <img 
        style={{ width: "100%" }} 
        src="https://assets.surlatable.com/m/15a89c2d9c6c1345/72_dpi_webp-REC-283110_Pizza.jpg"
        alt="pizza"
      />
    </div>
  );
}



const root=ReactDom.createRoot(document.getElementById("root"));
root.render(
<React.StrictMode>
<App></App>
</React.StrictMode>
)


