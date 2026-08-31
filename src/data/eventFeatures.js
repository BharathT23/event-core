const eventFields = [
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
    label: "Event Date",
    type: "date"
  },
  {
    id: 8,
    label: "Number of Attendees",
    type: "number"
  },
  {
    id: 9,
    label: "Dietary Preference",
    type: "select",
    options: [
      "Vegetarian",
      "Non-Vegetarian",
      "Vegan"
    ]
  },
  {
    id: 10,
    label: "Special Requirements",
    type: "textarea"
  },
  {
    id: 11,
    label: "Emergency Contact",
    type: "tel"
  },
  {
    id: 12,
    label: "How did you hear about this Event?",
    type: "select",
    options: [
      "Social Media",
      "Website",
      "Friend",
      "Email",
      "Other"
    ]
  },
  {
    id: 13,
    label: "Terms & Conditions",
    type: "checkbox"
  },
  {
    id: 14,
    label: "Register",
    type: "button"
  }
];

export default eventFields;