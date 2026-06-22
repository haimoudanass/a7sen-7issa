import { useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import Button from '../common/Button'
import Input from '../common/Input'
import DemoAccountsPanel from './DemoAccountsPanel'
import { FiMail, FiLock } from 'react-icons/fi'

export default function LoginForm({ onSubmit }) {
  const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm()
  const [errorMsg, setErrorMsg] = useState('')

  const onFormSubmit = async (data) => {
    try {
      setErrorMsg('')
      await onSubmit(data)
      toast.success('Connexion réussie !')
    } catch (error) {
      const msg = error.response?.data?.error || 'Erreur de connexion'
      setErrorMsg(msg)
      toast.error(msg)
    }
  }

  const fillDemo = (account) => {
    setValue('email', account.email)
    setValue('password', account.password)
    setErrorMsg('')
  }

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
      <div className="relative">
        <FiMail className="absolute left-3 top-3.5 text-gray-400" />
        <Input
          label="Email"
          type="email"
          placeholder="votre@email.com"
          className="pl-10"
          {...register('email', { required: 'Email requis' })}
          error={errors.email?.message}
        />
      </div>
      <div className="relative">
        <FiLock className="absolute left-3 top-3.5 text-gray-400" />
        <Input
          label="Mot de passe"
          type="password"
          placeholder="••••••••"
          className="pl-10"
          {...register('password', { required: 'Mot de passe requis' })}
          error={errors.password?.message}
        />
      </div>
      {errorMsg && <p className="text-red-500 text-sm">{errorMsg}</p>}
      <Button type="submit" variant="primary" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? 'Connexion...' : 'Se connecter'}
      </Button>
      <DemoAccountsPanel onSelect={fillDemo} />
    </form>
  )
}
