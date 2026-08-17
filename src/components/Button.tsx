import {useEffect} from "react"
interface ButtonProps{
    text:string;
    message:string;
}

export function Button (button:ButtonProps)
{
    function handleClick(){
        alert(button.message);
    }

    useEffect(() => {
    console.log("Button Mounted");
}, []);

    return(
        <button onClick={handleClick}>
        {button.text}
       </button>


    );
}