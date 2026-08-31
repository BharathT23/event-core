const webinarFields = [
  {
    id: 1,
    label: "First Name",
    type: "text"
  },
  {
    id: 2,
    label: "Last Name",
    type: "text"
  },
  {
    id: 3,
    label: "Email Address",
    type: "email"
  },
  {
    id: 4,
    label: "Mobile Number",
    type: "tel"
  },
  {
    id: 5,
    label: "Company / Organization",
    type: "text"
  },
  {
    id: 6,
    label: "Job Title",
    type: "text"
  },
  {
    id: 7,
    label: "Country",
    type: "text"
  },
  {
    id: 8,
    label: "Webinar Date",
    type: "date"
  },
  {
    id: 9,
    label: "Preferred Shift",
    type: "select",
    options: [
      "09:00 AM",
      "10:00 AM",
      "02:00 PM",
      "04:00 PM",
      "06:00 PM"
    ]
  },
  {
    id: 10,
    label: "Experience Level",
    type: "range",
    min: 0,
    max: 10
    
  },
  {
    id: 11,
    label: "Area of Interest",
    type: "textarea"
  },
  {
    id: 12,
    label: "Participation Certificate",
    type: "checkbox"
  },
  {
    id: 13,
    label: "Newsletter Subscription",
    type: "checkbox"
  },
  {
    id: 14,
    label: "Join Webinar",
    type: "button"
  }
];

export default webinarFields;