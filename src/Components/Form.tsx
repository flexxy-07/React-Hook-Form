import React from 'react'
import {useForm, type SubmitHandler } from "react-hook-form"

interface FormData {
  name : string,
  email : string,
  password : string,
}

const Form = () => {
  // registers: is used to connect input fields to the form;
  // HandleSubmit : is a function to handle form submission
  // Errors : contains validation errors for the form.

  const{register,
    handleSubmit,
    formState : {errors, isSubmitting},
   } = useForm<FormData>();

   const onSubmit : SubmitHandler<FormData> = (data) => {
      console.log(data);
   }
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label htmlFor="name">Name : </label>
          <input type="text" id='name' {...register('name', {required : 'Name is mandatory u bitch'})}
          placeholder='name' />

          {errors.name && <p style={{color : 'red'}}>{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="email">Email :</label>
          <input type="text" id='email' {...register('email',
            {required : "Who the hell will enter the email bitch ??", pattern : {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message : 'Invalid email address bruh..'
            }}
          )} placeholder='email'/>

          {errors.email && <p style={{color : "teal"}}>{errors.email.message}</p>}
          
        </div>

        <div>
          <label htmlFor="password">Password : </label>
          <input type="text" id='password' {...register('password',
          {required : "Password is Required",
            
              minLength : {
                value : 6,
                message: "Enter the full pass bitch",
              }
            
})} placeholder='Password'/>

          {errors.password && <p style={{color : 'purple'}}>
            {errors.password.message}
            </p>}

          <button disabled={isSubmitting}>Submit</button>
        </div>
    </form>
  )
}

export default Form