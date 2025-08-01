import React from 'react'
import { useForm, type SubmitHandler } from 'react-hook-form';


interface FormData{
  firstName : string;
  lastName : string;
  email : string;
  city: string;
  state : string;
  pincode : string;
  country :string;
  completeLocation : string;
}

const AdvancedForm = () => {

  
  const{register,
    handleSubmit,
    formState : {errors,isSubmitting}
  } = useForm<FormData>();

  const onSubmit: SubmitHandler<FormData> = (data)=> {
  console.log(data);
}
  return (
    <div >
      <h2>Registration Form</h2>
      <form onSubmit={handleSubmit(onsubmit)}>
        <div>
          <label htmlFor="firstName">First Name : </label>
          <input type="text" id='firstName'
          {...register('firstName',
            {
              required : "First Name is required"
            }
          )}
          />
          {errors.firstName && 
          <p style={{color : 'red'}}>{errors.firstName.message}</p>
          }
        </div>

        <div>
          <label htmlFor="lastName">Last Name : </label>
          <input type="text" id='lastName' 
          {...register('lastName' ,
            {
              required: 'Please Enter yout last name'
            }
          )}/>

          {errors.lastName &&
          <p style={{color : 'red'}}>{errors.lastName.message}</p>
          }
        </div>

        <div>
          <label htmlFor="email">Email : </label>
          <input type="text" id='email' 
          {...register('email',
            {
              required: 'Please Enter Your Email',
              pattern : {
                value : /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message : 'Please enter valid email !!'
              }
            }
          )}
          />

          {errors.email && 
          <p style={{color : 'red'}}>{errors.email.message}</p>
          }
        </div>

        <div>
          <label htmlFor="city">City : </label>
          <input type="text" id='city' 
            {...register('city',
              {
                required: 'Please Enter the City !!'
              }
            )}
          />
          {errors.city && 
          <p style={{color : 'red'}}>{errors.city.message}</p>
          }
        </div>

        <div>
          <label htmlFor="state">State : </label>
          <input type="text" id='state' 
          {...register('state', 
            {
              required : "Please enter you state !!"
            }
          )} />
          {errors.state && 
          <p style={{color: 'red'}}>{errors.state.message}</p>
          }
        </div>

        <div>
          <label htmlFor="pincode">Pincode : </label>
          <input type="number" id='pincode' 
          {...register('pincode',
            {
              required : 'Please enter the pincode !!',
              minLength : {
                value : 6,
                message : 'Please enter a valid Pincode'
              }
            }
          )} />

          {errors.pincode && 
          <p style={{color : 'red'}}>{errors.pincode.message}</p>
          }
        </div>

        <div>
          <label htmlFor="country">Country : </label>
          <input type="text" id='country' 
          {...register('country',
            {
              required : 'Please enter country !!'
            }
          )} />
          {errors.country && 
          <p style={{color : 'red'}}>{errors.country.message}</p>
          }
        </div>

        <div>
          <label htmlFor="completeLocation">Location : </label>
          <input type="text" id='completeLocation' 
          {...register('completeLocation',
            {
              required : 'Please enter your Location !!'
            }
          )} />

          {
          errors.completeLocation && 
          <p style={{color : 'red'}}>{errors.completeLocation.message}</p>
          }
        </div>
        <button type='submit'>Submit</button>
      </form>
    </div>
  )
}

export default AdvancedForm