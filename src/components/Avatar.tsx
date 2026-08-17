import {useEffect} from "react"
//defining the shape of the prop
interface AvatarProps{
  imageUrl:string;
  name:string;
  size?:number;   // optional prop

}

export function Avatar(avatar : AvatarProps)
{
  useEffect(() => {
    console.log("Avatar Mounted");
}, []);

return(
<>
<img 
 src={avatar.imageUrl}
            alt={avatar.name}
            width={avatar.size}
            height={avatar.size}
            style={{ borderRadius: "50%" }}
/>
<p>{avatar.name}</p>
</>
);
}