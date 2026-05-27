  import { useEffect, useState } from 'react'
  import './App.css'
  import { useForm } from 'react-hook-form'


  function App() {
    const { register, handleSubmit, watch, setError, clearErrors, formState: { errors, isSubmitting } } = useForm();

    const watchedName = watch('name'); 

    const delay = (d) => {
      return new Promise((res, rej) => {
        setTimeout(()=> {
          res();
        }, d*1000)
      })
    }

    const onSubmit = async (data) => {
      await delay(5)
      console.log(data)
      if(data.name !== 'Rameez'){
        setError('myForm', {message: 'Invalid User'})
      }
    }

    useEffect(() => {
      if (watchedName) {
        clearErrors('myForm');
      }
    }, [watchedName, clearErrors]);

    return (
      <>
        <div className="container">
          <form action="" onSubmit={handleSubmit(onSubmit)}>
            <input placeholder='Name' type="text" {...register('name', {required: true, maxLength:50})}/>
            {errors.name && errors.name.message}
            <input placeholder='Age' type="number" {...register('age', {required: true, min: {value:18, message:'Underage'}, max: {value:50, message:'Overage'}})}/>
            {errors.age && <div className='error'>{errors.age.message}</div>}
            <input placeholder='Phone No.' type="tel" {...register('phone', {required:true, minLength:{value:10, message:'Less Digits'}, maxLength:{value:10, message:'Over Digits'}})}/>
            {errors.phone && <div className='error'>{errors.phone.message}</div>}
            <input placeholder='Email' type="email" {...register('email')}/>
            <input placeholder='Password' type="password" {...register('password', {minLength:{value:8, message:'Password is too short'}})}/>
            {errors.password && <div className='error'>{errors.password.message}</div>}

            {/* prevents user to click the submit button multiple times while the form is getting submitted */}
            <input type="submit" disabled={isSubmitting}/>  

            {/* Showing a message while the form is submitting */}
            {isSubmitting && <div>Submitting....</div>}


            {errors.myForm && <div className='error'>{errors.myForm.message}</div>}
          </form>
        </div>
      </>
    )
  }

  export default App
