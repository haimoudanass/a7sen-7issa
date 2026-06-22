import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useAuth } from '../hooks/useAuth'
import { isProfessor } from '../constants/roles'
import RoleBadge from '../components/common/RoleBadge'
import { updateProfile } from '../services/authService'
import Input from '../components/common/Input'
import Button from '../components/common/Button'
import Card from '../components/common/Card'
import PageHeader from '../components/common/PageHeader'
import { toast } from 'react-hot-toast'
import { FiMail } from 'react-icons/fi'

export default function ProfilePage() {
  const { user } = useAuth()
  const { register, handleSubmit, formState: { errors }, reset } = useForm()
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (user) {
      reset({
        first_name: user.first_name || '',
        last_name: user.last_name || '',
        phone: user.phone || '',
      })
    }
  }, [user, reset])

  const onSubmit = async (data) => {
    setLoading(true)
    try {
      await updateProfile(data)
      toast.success('Profil mis à jour')
    } catch {
      toast.error('Erreur de mise à jour')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <PageHeader
        label="Compte"
        title="Mon profil"
        description={
          isProfessor(user)
            ? 'Gérez vos informations et votre profil enseignant.'
            : 'Gérez vos informations personnelles.'
        }
      />

      <Card>
        <div className="flex items-center gap-5 mb-8 pb-6 border-b border-line">
          {user?.avatar ? (
            <img src={user.avatar} alt="" className="w-16 h-16 rounded-2xl object-cover ring-2 ring-brand-100" />
          ) : (
            <div className="w-16 h-16 rounded-2xl bg-brand-600 text-white flex items-center justify-center text-2xl font-extrabold">
              {user?.first_name?.charAt(0) || 'U'}
            </div>
          )}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-bold text-lg text-ink">{user?.first_name} {user?.last_name}</p>
              <RoleBadge user={user} size="lg" />
            </div>
            <p className="text-sm text-ink-muted flex items-center gap-1.5 mt-0.5">
              <FiMail size={14} /> {user?.email}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Prénom" {...register('first_name')} error={errors.first_name?.message} />
            <Input label="Nom" {...register('last_name')} error={errors.last_name?.message} />
          </div>
          <Input label="Téléphone" {...register('phone')} error={errors.phone?.message} />
          <Button type="submit" variant="primary" className="w-full !py-3" disabled={loading}>
            {loading ? 'Enregistrement...' : 'Enregistrer les modifications'}
          </Button>
        </form>
      </Card>
    </div>
  )
}
