import { createContext, useContext } from "react";

export const ResumeContext = createContext(null);

export function useResume() {
  return useContext(ResumeContext);
}
