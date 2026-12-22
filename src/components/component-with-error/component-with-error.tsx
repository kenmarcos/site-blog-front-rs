"use client";

import { useEffect } from "react";

export const ComponentWithError = () => {
  useEffect(() => {
    throw new Error("Error: Componente lançando um erro.");
  }, []);

  return <div>ComponentWithError</div>;
};
