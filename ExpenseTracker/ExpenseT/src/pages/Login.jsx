import React from 'react'
import Input from '../Components/UI/Input'
import Button from '../Components/UI/Button'
import {useForm} from "react-hook-form"

const Login = () => {
  const {register,handleSubmit} =  useForm()

  function handleData(data){
    console.log(data)
  }

  return (
    <div className='max-w-sm h-screen mx-auto flex flex-col justify-center gap-2'>
      <h1 className='text-2xl font-bold'>Login page</h1>

      <p>Welcome to Login</p>
      <form onSubmit={handleSubmit(handleData)}>
        <Input type = 'email' label = 'email' placeholder = 'Enter your email' register ={register}/>
        <Input type = 'password' label = 'password' placeholder = 'Enter your password'
        register={register}
        />

        <Button/>
      </form>
    </div>
  )
}

export default Login
