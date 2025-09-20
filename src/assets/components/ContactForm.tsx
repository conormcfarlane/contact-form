import React, { type ReactEventHandler } from 'react'
import { useState } from 'react'
import { z } from 'zod'

const formSchema = z.object({
  firstName: z.string().min(1,"This field is required"),
  lastName: z.string().min(1,"This field is required"),
  email: z.string().email("Please enter a valid email address"),
  queryType: z.string().min(1,"Please select a query type"),
  message: z.string().min(1,"This field is required"),
  consent: z.boolean("To submit this form, please consent to being contacted "),
})

type FormData = z.infer<typeof formSchema>



export default function ContactForm() {
  const [FormData,setFormData] = useState<FormData>({
  firstName: "",
  lastName: "",
  email: "",
  queryType: "",
  message: "",
  consent: false,
})

const [errors,setErrors] = useState<Record<string,string[]>>({

})

const handleChange = (e : React.ChangeEvent<HTMLInputElement> ) => {
  const {name, value, type, checked} = e.target;
  setFormData((prev) => ({
    ...prev,  [name] : type === "checkbox" ? checked : value
  }));
};

const handleSubmit = (e : React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  const result = formSchema.safeParse(FormData)
  if(!result.success){
    const fieldErrors : Record<string,string[]> = {};
    result.error.issues.forEach((err) => {
      const field = String(err.path[0]);
      if(!fieldErrors[field]) fieldErrors[field] = [];
      fieldErrors[field].push(err.message);
    });
    setErrors(fieldErrors);
  }else{
    setErrors({})
  }
}
  return (
    <section className='bg-gray-200'>
      <h1>Contact Us</h1>
      <form onSubmit={handleSubmit}>
        {/* First Name */}
        <div>
          <label>First Name</label>
          <input type="text"
          name='firstName'
          value={FormData.firstName} 
          onChange={handleChange}/>
          {errors.firstName && errors.firstName.map((msg,index) => (
            <p key={index}>{msg}</p>
          ))}
        </div>
        {/* Last Name */}
        <div>
          <label>Last Name</label>
          <input type="text"
          name='lastName'
          value={FormData.lastName} 
          onChange={handleChange}/>
          {errors.lastName && errors.lastName.map((msg,index) => (
            <p key={index}>{msg}</p>
          ))}
        </div>

        {/* Email */}
        <div>
          <label>Email Address</label>
          <input type="text"
          name='email'
          value={FormData.email} 
          onChange={handleChange}/>
          {errors.email && errors.email.map((msg,index) => (
            <p key={index}>{msg}</p>
          ))}
        </div>
        {/* Query Type */}
        <div>
          <label> Query Type</label>
            <div>
              <input type="radio" 
              name='queryType'
              value="general"
              checked={FormData.queryType === "general"}
              onChange={handleChange}/>
              <label >General Enquiry</label>
            </div>
             <div>
              <input type="radio" 
              name='queryType'
              value="support"
              checked = {FormData.queryType === "support"}
              onChange={handleChange}/>
              <label >Support Request</label>
            </div>
            {errors.queryType && errors.queryType.map((msg,index) => (
              <p key={index}>{msg}</p>
            ))}
        </div>
        {/* Message */}
        <div>
          <label>Message</label>
          <input type="text"
          name='message'
          value={FormData.message}
          onChange={handleChange} />
          {errors.message && errors.message.map((msg,index) => (
              <p key={index}>{msg}</p>
            ))}
        </div>
        {/* Consent */}
        <div>
          <input type="checkbox"
          name='consent'
          checked={FormData.consent}
          onChange={handleChange} />
          <label>I consent to being contacted by the team</label>
          {errors.consent && errors.consent.map((msg,index) => (
              <p key={index}>{msg}</p>
            ))}
        </div>
        <button type='submit'>Submit</button>
      </form>
    </section>
  )
}
