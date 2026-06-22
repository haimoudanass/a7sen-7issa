import { memo } from 'react'

const PageHeader = memo(function PageHeader({ label, title, description, action }) {
  return (
    <header className="mb-8 animate-fade-up">
      {label && <p className="section-label">{label}</p>}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="!text-3xl md:!text-[2rem]">{title}</h1>
          {description && (
            <p className="mt-2 text-ink-muted text-base max-w-2xl">{description}</p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </header>
  )
})

export default PageHeader
