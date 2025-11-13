import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { userSchema } from './validations/userschema'
import Confetti from 'react-confetti'
import { useState } from 'react'
import './App.css'

export default function App() {
  const [correct, setCorrect] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(userSchema)
  })

  const onSubmit = (data) => {
    console.log(data)
    setCorrect(true)
    setTimeout(() => setCorrect(false), 4000)
  }

  return (
    <>
      {correct && <Confetti />}
      <div className="container">
        <div className="left">
          <h1>Learn to code by watching others</h1>
          <p>
            See how experienced developers solve problems in real-time. Watching
            scripted tutorials is great, but understanding how developers think
            is invaluable.
          </p>
        </div>

        <div className="right">
          <div className="trial">
            <strong>Try it free 7 days</strong> then $20/mo. thereafter
          </div>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div>
              <input type="text" placeholder="First Name"  {...register('firstName')} />
              {errors.firstName && (
                <p className="error">{errors.firstName.message}</p>
              )}
            </div>

            <div>
              <input type="text" placeholder="Last Name" {...register('lastName')} />
              {errors.lastName && (
                <p className="error">{errors.lastName.message}</p>
              )}
            </div>

            <div>
              <input type="email" placeholder="Email Address" {...register('email')} />
              {errors.email && (
                <p className="error">{errors.email.message}</p>
              )}
            </div>

            <div>
              <input type="password" placeholder="Password" {...register('password')} />
              {errors.password && (
                <p className="error">{errors.password.message}</p>
              )}
            </div>

            <button type="submit">CLAIM YOUR FREE TRIAL</button>
            <p className="terms">
              By clicking the button, you are agreeing to our{''}
              <span>Terms and Services</span>
            </p>
          </form>
        </div>
      </div>
    </>
  )
}
