import "./LandingPage.css";

import { Card } from "../components/Card";
import { Button } from "../components/Button";
import { Avatar } from "../components/Avatar";
import { Form } from "../components/Form";
import { ListItems } from "../components/ListItems";

import useSessionStorage from "../hooks/useSessionStorage";

interface LandingPageProps {
  formTitleEnglish: string;
  formTitleFrench: string;

  buttonTextEnglish: string;
  buttonTextFrench: string;

  buttonMessageEnglish: string;
  buttonMessageFrench: string;

  avatarName: string;
  avatarImage: string;
  avatarSize: number;

  listItemsEnglish: string[];
  listItemsFrench: string[];
}

export default function LandingPage({
  formTitleEnglish,
  formTitleFrench,

  buttonTextEnglish,
  buttonTextFrench,

  buttonMessageEnglish,
  buttonMessageFrench,

  avatarName,
  avatarImage,
  avatarSize,

  listItemsEnglish,
  listItemsFrench,
}: LandingPageProps) {
  const [theme, setTheme] = useSessionStorage("theme", "Light");
  const [language, setLanguage] = useSessionStorage("language", "English");

  function toggleTheme() {
    setTheme(theme === "Light" ? "Dark" : "Light");
  }

  function toggleLanguage() {
    setLanguage(language === "English" ? "French" : "English");
  }

  let themeClass = "";

  if (theme === "Light") {
    themeClass = "light";
  } else {
    themeClass = "dark";
  }

  return (
    <div className={themeClass}>
      <header>
        <h1>
          {language === "English"
            ? "My React Project"
            : "Mon Projet React"}
        </h1>

        <button onClick={toggleTheme}>
          {theme === "Light" ? "Dark Theme" : "Light Theme"}
        </button>

        <button onClick={toggleLanguage}>
          {language === "English" ? "French" : "English"}
        </button>
      </header>

      <nav>
        <ul>
          <li>
            <a href="#card">
              {language === "English" ? "Card" : "Carte"}
            </a>
          </li>

          <li>
            <a href="#button">
              {language === "English" ? "Button" : "Bouton"}
            </a>
          </li>

          <li>
            <a href="#avatar">
              {language === "English" ? "Avatar" : "Avatar"}
            </a>
          </li>

          <li>
            <a href="#form">
              {language === "English" ? "Form" : "Formulaire"}
            </a>
          </li>

          <li>
            <a href="#list">
              {language === "English" ? "List" : "Liste"}
            </a>
          </li>
        </ul>
      </nav>

      <main>
        <section id="card">
          <h2>
            {language === "English"
              ? "Card Component"
              : "Carte"}
          </h2>

          <Card>
            <p>
              {language === "English"
                ? "Welcome to my reusable Card."
                : "Bienvenue dans ma carte réutilisable."}
            </p>
          </Card>
        </section>

        <section id="button">
          <h2>
            {language === "English"
              ? "Button Component"
              : "Bouton"}
          </h2>

          <Button
                text={
                    language === "English"
                    ? buttonTextEnglish
                    : buttonTextFrench
                }
                message={
                    language === "English"
                    ? buttonMessageEnglish
                    : buttonMessageFrench
                }
                />
        </section>

        <section id="avatar">
          <h2>
            {language === "English"
              ? "Avatar Component"
              : "Avatar"}
          </h2>

          <Avatar
            imageUrl={avatarImage}
            name={avatarName}
            size={avatarSize}
          />
        </section>

        <section id="form">
          <h2>
            {language === "English"
              ? "Form Component"
              : "Formulaire"}
          </h2>

          <Form 
          title={
            language=="English"? formTitleEnglish :formTitleFrench
          }
          />
        </section>

        <section id="list">
          <h2>
            {language === "English"
              ? "List Component"
              : "Liste"}
          </h2>

          <ul>
           <ul>
                {(language === "English"
                    ? listItemsEnglish
                    : listItemsFrench
                ).map((item, index) => (
                    <ListItems key={index} text={item} />
                ))}
                </ul>
          </ul>
        </section>
      </main>
    </div>
  );
}