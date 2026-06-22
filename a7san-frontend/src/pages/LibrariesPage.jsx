import LibraryMap from '../components/libraries/LibraryMap'
import PageHeader from '../components/common/PageHeader'

export default function LibrariesPage() {
  return (
    <div>
      <PageHeader
        label="Cartographie"
        title="Bibliothèques à proximité"
        description="Trouvez des lieux d'étude près de chez vous — dont la bibliothèque EMSI Roudani à Casablanca."
      />
      <div className="card !p-0 overflow-hidden">
        <LibraryMap />
      </div>
    </div>
  )
}
