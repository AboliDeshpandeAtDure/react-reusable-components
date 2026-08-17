import LandingPage from "./Pages/LandingPage";
import images from "./assets/download.jpg";
// import image from "./assets/images.jpg";
 
function App()
{
    //for english
     const formTitleEnglish = "Registartion";

        const buttonTextEnglish = "Save";
        const buttonMessageEnglish = "Saved successfully";

        const avatarName = "Joe";
        const avatarImage = images;
        const avatarSize = 120;

        // const avatars = [
        //     {
        //         name:"Alice",
        //         imageUrl:image,
        //         size:120
        //     },

        //     {
        //         name:"Joe",
        //         imageUrl:images,
        //         size:120
        //     },

        // ]

        const listItemsEnglish = [
            "React",
            "Typescript",
            "Vite"
        ];

    //for french
    const formTitleFrench = "Inscription";

    const buttonTextFrench = "Enregistrer";
    const buttonMessageFrench = "Enregistré avec succès";

    const listItemsFrench = [
    "React",
    "TypeScript",
    "Vite"
    ];

    return(
        <>
       <LandingPage
      formTitleEnglish={formTitleEnglish}
  formTitleFrench={formTitleFrench}

  buttonTextEnglish={buttonTextEnglish}
  buttonTextFrench={buttonTextFrench}

  buttonMessageEnglish={buttonMessageEnglish}
  buttonMessageFrench={buttonMessageFrench}

  avatarName={avatarName}
  avatarImage={avatarImage}
  avatarSize={avatarSize}

// avatars = {avatars}

  listItemsEnglish={listItemsEnglish}
  listItemsFrench={listItemsFrench}
        />
        </>
    )
}

export default App;