import React from "react";
import Cards from "./cards.jsx";
import httpTrafficImage from "../images/cards/cwe-319.svg";
import sqlInjectionImage from "../images/cards/cwe-089.svg";
import idorImage from "../images/cards/cwe-639.svg";
import passwordImage from "../images/cards/cwe-256.svg";

const ArrCards = [
  {
    title: "Передача данных по HTTP (CWE-319)",
    text: "Данные передаются без шифрования и могут быть прочитаны при перехвате трафика.",
    image: httpTrafficImage
  },
  {
    title: "SQL-инъекция (CWE-089)",
    text: "Небезопасная сборка SQL-запроса позволяет изменить его логику через вводимые данные.",
    image: sqlInjectionImage
  },
  {
    title: "Обход авторизации и IDOR (CWE-306, CWE-639)",
    text: "Недостаточная проверка аутентификации и прав доступа может открыть чужие данные.",
    image: idorImage
  },
  {
    title: "Открытое хранение пароля (CWE-256)",
    text: "Пароли необходимо хранить в виде стойких хешей, а не в открытом виде.",
    image: passwordImage
  }
];

export default function App() {
  return (
    <div className="cards">
      {ArrCards.map((ArrCards) => (
        <Cards
          key={ArrCards.title}
          Title={ArrCards.title}
          Text={ArrCards.text}
          Image={ArrCards.image}
        />
      ))}
    </div>
  );
}