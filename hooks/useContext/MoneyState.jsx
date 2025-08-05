import React, { useState } from "react";
import MyContext from "./MyContext";

const MoneyState = (props) => {
  const money = 1000;

  const [counter, setCounter] = useState(10);

  const person = {
    name: "ahmed",
    age: 200,
    email: "ahmed@gmail.com",
  };

  return (
    <MyContext.Provider value={{ money, person, counter, setCounter }}>
      {props.children}
    </MyContext.Provider>
  );
};

export default MoneyState;
