declare module 'base-app/SharedBadge' {
  import type { ComponentType } from 'react'

  type SharedBadgeProps = {
    title: string
    detail?: string
  }

  const SharedBadge: ComponentType<SharedBadgeProps>
  export default SharedBadge
}
