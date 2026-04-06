import { createContext, useState } from "react";
import { transactions as initialData } from "../data/mockData";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [data, setData] = useState(initialData);
  const [role, setRole] = useState("viewer");

  return (
    <AppContext.Provider value={{ data, setData, role, setRole }}>
      {children}
    </AppContext.Provider>
  );
};