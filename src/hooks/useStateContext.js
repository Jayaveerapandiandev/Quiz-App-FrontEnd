import React, { createContext, useState, useContext , useEffect } from "react";

const freshContext = () => {
  if(localStorage.getItem('context') === null)
  localStorage.setItem('context' , JSON.stringify(
    {
        participantId: 0,
        timeTaken: 0,
        selectedOptions: []
    }
))
return JSON.parse(localStorage.getItem('context'));
};

export const stateContext = createContext();

export default function useStateContext() {
  const { context, setContext } = useContext(stateContext);
  return {
    context,
    setContext: obj => {
      setContext(prev => ({ ...prev, ...obj })); // ✅ functional update
    },
    resetContext : ()=> {
          localStorage.removeItem('context');
          setContext(freshContext())
    }
  };
}


export function ContextProvider({ children }) {
  const [context, setContext] = useState(freshContext());

   useEffect(() => {
      localStorage.setItem('context' , JSON.stringify(context));
    }, [context]);
  
  return (
    <stateContext.Provider value={{ context, setContext }}>
      {children}
    </stateContext.Provider>
  );
}
