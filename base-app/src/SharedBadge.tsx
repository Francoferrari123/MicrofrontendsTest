import './SharedBadge.css'

export type SharedBadgeProps = {
  title: string
  detail?: string
}

function SharedBadge({ title, detail }: SharedBadgeProps) {
  return (
    <div className="base-shared-badge">
      <span className="base-shared-label">{title}</span>
      {detail ? <span className="base-shared-detail">A {detail}</span> : null}
    </div>
  )
}

export default SharedBadge
