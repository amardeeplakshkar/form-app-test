import DynamicForm from '@/components/dynamicForm'
import React from 'react'

const schema = [
  { type: "header", label: "User Registration Form", className: "text-2xl font-bold" },

  { type: "text", label: "Full Name", name: "fullName" },
  { type: "email", label: "Email Address", name: "email" },
  { type: "password", label: "Password", name: "password" },
  { type: "number", label: "Age", name: "age" },
  { type: "date", label: "Date of Birth", name: "dob" },
  { type: "time", label: "Preferred Time", name: "preferredTime" },

  { type: "switch", label: "Subscribe to newsletter", name: "newsletter" },

  { type: "slider", label: "Satisfaction Level", name: "satisfaction" },

  { type: "color", label: "Favorite Color", name: "favoriteColor" },

  { type: "rating", label: "Rate our Service", name: "rating" },

  {
    type: "radio-group",
    label: "Gender",
    name: "gender",
    values: [
      { label: "Male", value: "male" },
      { label: "Female", value: "female" },
      { label: "Other", value: "other" },
    ],
  },

  {
    type: "checkbox-group",
    label: "Hobbies",
    name: "hobbies",
    values: [
      { label: "Reading", value: "reading" },
      { label: "Traveling", value: "traveling" },
      { label: "Gaming", value: "gaming" },
      { label: "Cooking", value: "cooking" },
    ],
  },

  {
    type: "select",
    label: "Country",
    name: "country",
    values: [
      { label: "India", value: "india", selected: true },
      { label: "USA", value: "usa" },
      { label: "Germany", value: "germany" },
    ],
  },

  { type: "textarea", label: "About Yourself", name: "about" },

  { type: "file", label: "Upload Resume", name: "resume" },

  { type: "button", label: "Custom Action", className: "bg-green-500 text-white" },
]

const Page = () => {
  return (
    <>
    <DynamicForm schema={schema}/>
    <pre className='whitespace-pre-wrap break-words'>
      {JSON.stringify(schema, null, 2)}
    </pre>
    </>
  )
}

export default Page