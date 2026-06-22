import { useState, useEffect, memo } from 'react'
import Select from '../common/Select'
import Input from '../common/Input'
import api from '../../services/api'
import { FiSearch, FiFilter } from 'react-icons/fi'

const DocumentFilters = memo(function DocumentFilters({ filters, setFilters }) {
  const [filieres, setFilieres] = useState([])
  const [subjects, setSubjects] = useState([])
  const [years, setYears] = useState([])
  const [loadingSubjects, setLoadingSubjects] = useState(false)

  useEffect(() => {
    api.get('/academique/filieres/')
      .then(res => {
        const data = Array.isArray(res.data) ? res.data : res.data.results || []
        setFilieres(data)
      })
      .catch(console.error)
  }, [])

  useEffect(() => {
    api.get('/academique/years/')
      .then(res => {
        const data = Array.isArray(res.data) ? res.data : res.data.results || []
        setYears(data)
      })
      .catch(console.error)
  }, [])

  useEffect(() => {
    if (!filters.filiere) {
      setSubjects([])
      return
    }
    setLoadingSubjects(true)
    api.get(`/academique/subjects/?filiere=${filters.filiere}`)
      .then(res => {
        const data = Array.isArray(res.data) ? res.data : res.data.results || []
        const uniqueNames = [...new Set(data.map(item => item.name))]
        setSubjects(uniqueNames.map(name => ({ value: name, label: name })))
      })
      .catch(() => setSubjects([]))
      .finally(() => setLoadingSubjects(false))
  }, [filters.filiere])

  const handleChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
      ...(key === 'filiere' && { 'subject__name': '' }),
    }))
  }

  return (
    <div className="card mb-6 !p-5">
      <div className="flex items-center gap-2 mb-4">
        <FiFilter className="text-brand-600" size={18} />
        <h3 className="text-sm font-bold text-ink">Filtrer les examens</h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Select
          label="Filière"
          options={filieres.map(f => ({ value: f.id, label: f.name }))}
          value={filters.filiere || ''}
          onChange={(e) => handleChange('filiere', e.target.value)}
        />
        <Select
          label="Matière"
          options={subjects}
          value={filters['subject__name'] || ''}
          onChange={(e) => handleChange('subject__name', e.target.value)}
          disabled={!filters.filiere || loadingSubjects}
        />
        <Select
          label="Année"
          options={years.map(y => ({ value: y.id, label: y.label }))}
          value={filters.year || ''}
          onChange={(e) => handleChange('year', e.target.value)}
        />
        <Select
          label="Type d'examen"
          options={[
            { value: '', label: 'Tous' },
            { value: 'national', label: 'National' },
            { value: 'rattrapage', label: 'Rattrapage' },
          ]}
          value={filters.document_type || ''}
          onChange={(e) => handleChange('document_type', e.target.value)}
        />
      </div>
      <div className="mt-4 relative">
        <Input
          label="Recherche"
          placeholder="Titre de l'examen..."
          value={filters.search || ''}
          onChange={(e) => handleChange('search', e.target.value)}
          className="!pl-10"
        />
        <FiSearch className="absolute left-3.5 bottom-[0.85rem] text-ink-faint pointer-events-none" size={16} />
      </div>
    </div>
  )
})

DocumentFilters.displayName = 'DocumentFilters'
export default DocumentFilters
