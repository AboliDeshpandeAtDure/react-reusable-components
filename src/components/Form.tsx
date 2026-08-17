 import React,{useState,useEffect} from "react";
 interface FormProps{
     title:string;
    
 }

 interface FormData{
     name:string;
     username:string;
     password:string;
 }
 export function Form(form:FormProps)
 {

    //using the useState here
    const[formData, setFormData] = useState<FormData>({
        name:"",
        username:"",
        password:""
    })

    //using useEffect here
    useEffect(()=>{
       console.log(formData)
    },[formData])

    //handling the form submission
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

    return(
        <>
        <div className="form-container">
        <p>{form.title}</p>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
         />

        <input
         type="text"
          name="username"
          placeholder="Enter Username"
          value={formData.username}
          onChange={handleChange}
         />

         <input
         type="password"
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
         />
         </div>
        </>
    )
 }