import React, { createContext, useContext, useState } from "react";

const AssessmentResultContext = createContext();

export const useAssessmentResult = () => useContext(AssessmentResultContext);

export const AssessmentResultProvider = ({ children }) => {
  const [mentalGameResult, setMentalGameResult] = useState(null);
  const [emotionalAssessmentResult, setEmotionalAssessmentResult] = useState(null);

  return (
    <AssessmentResultContext.Provider
      value={{
        mentalGameResult,
        setMentalGameResult,
        emotionalAssessmentResult,
        setEmotionalAssessmentResult
      }}
    >
      {children}
    </AssessmentResultContext.Provider>
  );
};
