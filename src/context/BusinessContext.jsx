import { createContext, useState } from "react";

export const BusinessContext = createContext();

function BusinessProvider({ children }) {

  const [businessData, setBusinessData] = useState({

    // Basic Business Information
    businessName: "",
    description: "",
    category: "",
    whoCanUse: [],

    // Professional Highlight Section 1
    highlight1Title: "Powerful Business Solutions",
    highlight1Description:
      "Create flexible digital experiences designed for your business.",

    // Professional Highlight Section 2
    highlight2Title: "Built for Your Team",
    highlight2Description:
      "Deliver simple, reliable and customizable experiences for your users.",

    // Dynamic Statistics
    stats: [
      {
        id: 1,
        value: "350+",
        label: "Businesses"
      },
      {
        id: 2,
        value: "800+",
        label: "Forms"
      },
      {
        id: 3,
        value: "99%",
        label: "Success"
      }
    ]

  });

  return (

    <BusinessContext.Provider
      value={{
        businessData,
        setBusinessData
      }}
    >

      {children}

    </BusinessContext.Provider>

  );

}

export default BusinessProvider;