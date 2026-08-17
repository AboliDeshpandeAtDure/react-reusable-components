import React,{useEffect} from "react"
interface CardProps{
    children: React.ReactNode; // can put any content inside 
}

export function Card(card:CardProps)
{
    useEffect(() => {
    console.log("Card Mounted");
}, []);
    return(
       <div className="card">{card.children}</div>
    );
}