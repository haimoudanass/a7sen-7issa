import AIChat from '../components/ai/AIChat'
import PageHeader from '../components/common/PageHeader'

export default function AIPage() {
  return (
    <div>
      <PageHeader
        label="Intelligence artificielle"
        title="Assistant de révision"
        description="Posez vos questions de cours et obtenez des explications adaptées à votre niveau."
      />
      <AIChat />
    </div>
  )
}
