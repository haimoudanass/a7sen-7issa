import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import Button from '../common/Button'
import Input from '../common/Input'
import Select from '../common/Select'
import { FiUser, FiMail, FiLock, FiPhone } from 'react-icons/fi'
import Spinner from '../common/Spinner'

export default function RegisterForm({ onSubmit }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()
  const [errorMsg, setErrorMsg] = useState('')
  const [filieres, setFilieres] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Charger les filières depuis l'API
    const fetchFilieres = async () => {
      try {
        const res = await fetch('/api/academique/filieres/')
        if (!res.ok) throw new Error('Erreur de chargement')
        const data = await res.json()
        // Gérer le format de la réponse (DRF peut renvoyer { results: [...] })
        const filieresData = Array.isArray(data) ? data : data.results || []
        setFilieres(filieresData)
      } catch (err) {
        console.error('Erreur chargement filières', err)
        toast.error('Impossible de charger les filières. Veuillez actualiser.')
      } finally {
        setLoading(false)
      }
    }
    fetchFilieres()
  }, [])

  const onFormSubmit = async (data) => {
    try {
      setErrorMsg('')
      // Vérifier que filiere_id est bien présent
      if (!data.filiere_id) {
        toast.error('Veuillez sélectionner une filière')
        return
      }
      await onSubmit(data)
      toast.success('Inscription réussie !')
    } catch (error) {
      // Afficher le message d'erreur du backend s'il existe
      const msg = error.response?.data?.error || error.response?.data?.message || "Erreur d'inscription"
      setErrorMsg(msg)
      toast.error(msg)
      console.error('Erreur inscription:', error.response?.data)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center py-8">
        <Spinner size="lg" />
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4 max-h-[80vh] overflow-y-auto pr-2">
      <div className="relative">
        <FiUser className="absolute left-3 top-3.5 text-gray-400" />
        <Input label="Prénom" className="pl-10" {...register('first_name', { required: 'Prénom requis' })} error={errors.first_name?.message} />
      </div>
      <div className="relative">
        <FiUser className="absolute left-3 top-3.5 text-gray-400" />
        <Input label="Nom" className="pl-10" {...register('last_name', { required: 'Nom requis' })} error={errors.last_name?.message} />
      </div>
      <div className="relative">
        <FiPhone className="absolute left-3 top-3.5 text-gray-400" />
        <Input label="Téléphone" className="pl-10" {...register('phone')} error={errors.phone?.message} />
      </div>
      <div className="relative">
        <FiMail className="absolute left-3 top-3.5 text-gray-400" />
        <Input label="Email" type="email" className="pl-10" {...register('email', { required: 'Email requis' })} error={errors.email?.message} />
      </div>
      <div className="relative">
        <FiLock className="absolute left-3 top-3.5 text-gray-400" />
        <Input label="Mot de passe" type="password" className="pl-10" {...register('password', { required: 'Mot de passe requis', minLength: 8 })} error={errors.password?.message} />
      </div>
      <div className="relative">
        <FiLock className="absolute left-3 top-3.5 text-gray-400" />
        <Input label="Confirmer" type="password" className="pl-10" {...register('confirm_password', { required: 'Confirmation requise' })} error={errors.confirm_password?.message} />
      </div>
      
      <Select
        label="Filière"
        options={filieres.map(f => ({ value: f.id, label: f.name }))}
        {...register('filiere_id', { required: 'Filière requise' })}
        error={errors.filiere_id?.message}
      />

      {errorMsg && <p className="text-red-500 text-sm">{errorMsg}</p>}
      
      <Button type="submit" variant="primary" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? 'Inscription...' : "S'inscrire"}
      </Button>
    </form>
  )
}