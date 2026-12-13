 "use client";

import { createContext, useState } from "react";

export const GlobalContext = createContext(null);


export default function GlobalState({ children }) {
  const [openSidebar, setOpenSidebar] = useState(false);


  return (
    <GlobalContext.Provider
      value={{
        openSidebar,
        setOpenSidebar,
       
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}