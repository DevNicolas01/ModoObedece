import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Root from './Root.tsx'
import { bootstrapPixel } from './lib/pixel'

// Precisa rodar antes do primeiro render: depois que o script do Pixel
// carrega, o PageView automático já disparou e não tem como cancelar.
bootstrapPixel()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
