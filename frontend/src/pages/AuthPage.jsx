import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { loginSchema, makeZodResolver, registerSchema } from '../config/authSchema'
import authService from '../services/authService'

const demoRows = [
  { title: 'Plan the week', note: 'Today', done: true },
  { title: 'Send the first draft', note: 'Before lunch', done: false },
  { title: 'Take a proper break', note: 'When you need it', done: false },
]

function AuthPage({ mode }) {
  const registering = mode === 'register'
  const [serverError, setServerError] = useState('')
  const [registered, setRegistered] = useState(new URLSearchParams(window.location.search).has('registered'))
  const [submitting, setSubmitting] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: makeZodResolver(registering ? registerSchema : loginSchema),
    mode: 'onBlur',
    defaultValues: { name: '', email: '', password: '', confirmPassword: '' },
  })

  const submit = async values => {
    setServerError('')
    setRegistered(false)
    setSubmitting(true)
    try {
      if (registering) {
        await authService.register(values)
        localStorage.removeItem('taskflow-token')
        localStorage.removeItem('taskflow-user')
        window.location.assign('/login?registered=1')
      } else {
        await authService.login(values)
        window.location.assign('/')
      }
    } catch (error) {
      setServerError(error.response?.data?.message || 'We could not connect. Try again in a moment.')
    } finally {
      setSubmitting(false)
    }
  }

  const field = (name, label, type = 'text', autocomplete = name) => (
    <label className="auth-field" htmlFor={name}>
      <span>{label}</span>
      <input id={name} type={type} autoComplete={autocomplete} aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `${name}-error` : undefined} {...register(name)} />
      {errors[name] && <small id={`${name}-error`} role="alert">{errors[name].message}</small>}
    </label>
  )

  return <main className="auth-page">
    <section className="auth-story" aria-label="About TaskFlow">
      <a className="auth-brand" href="/" aria-label="TaskFlow home"><span className="auth-brand-mark"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4.2 4.2L19 6.5" /></svg></span>TaskFlow</a>
      <div className="auth-intro">
        <p className="auth-kicker">A little more room to think</p>
        <h1>Make room for what matters.</h1>
        <p className="auth-description">A clear place for your plans, your pace, and the next thing worth doing.</p>
      </div>
      <div className="auth-preview" aria-label="Example task list">
        <div className="preview-heading"><span>This week</span><span className="preview-progress">1 of 3 done</span></div>
        {demoRows.map(row => <div className="preview-row" key={row.title}>
          <span className={`preview-check${row.done ? ' is-done' : ''}`}>{row.done ? '✓' : ''}</span>
          <span className={row.done ? 'preview-title is-done' : 'preview-title'}>{row.title}<small>{row.note}</small></span>
          <span className="preview-dash" />
        </div>)}
      </div>
      <p className="auth-footnote">Small steps count, too.</p>
    </section>

    <section className="auth-form-side">
      <div className="auth-form-wrap">
        <div className="auth-mobile-brand"><span className="auth-brand-mark"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4.2 4.2L19 6.5" /></svg></span>TaskFlow</div>
        <div className="auth-heading">
          <p>{registering ? 'Start with a clear page' : 'Welcome back'}</p>
          <h2>{registering ? 'Create your account' : 'Sign in to TaskFlow'}</h2>
          <span>{registering ? 'Your next good week starts here.' : 'Pick up right where you left off.'}</span>
        </div>
        {registered && <p className="auth-success" role="status">Your account is ready. Sign in to continue.</p>}
        <form className="auth-form" onSubmit={handleSubmit(submit)} noValidate>
          {registering && field('name', 'Your name', 'text', 'name')}
          {field('email', 'Email address', 'email', 'email')}
          {field('password', 'Password', 'password', registering ? 'new-password' : 'current-password')}
          {registering && field('confirmPassword', 'Confirm password', 'password', 'new-password')}
          {serverError && <p className="auth-server-error" role="alert">{serverError}</p>}
          <button className="auth-submit" type="submit" disabled={submitting}>{submitting ? 'Please wait…' : registering ? 'Create account' : 'Sign in'}</button>
        </form>
        <p className="auth-switch">{registering ? 'Already have an account?' : 'New to TaskFlow?'} <a href={registering ? '/login' : '/register'}>{registering ? 'Sign in' : 'Create an account'}</a></p>
        <p className="auth-note">By continuing, you agree to keep your plans yours.</p>
      </div>
    </section>
  </main>
}

export default AuthPage
