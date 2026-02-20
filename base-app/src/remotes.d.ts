declare module 'frontend1/App' {
  import type { ComponentType } from 'react'
  import type { MicroFrontendProps } from './types'

  const App: ComponentType<MicroFrontendProps>
  export default App
}

declare module 'frontend2/App' {
  import type { ComponentType } from 'react'
  import type { MicroFrontendProps } from './types'

  const App: ComponentType<MicroFrontendProps>
  export default App
}
