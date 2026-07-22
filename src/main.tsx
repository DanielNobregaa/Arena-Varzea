 import { StrictMode } from 'react'             //Essa linha importa a biblioteca React.
import { createRoot } from 'react-dom/client'   //Aqui você importa o ReactDOM.
import App from './App.tsx'                     //Essa linha importa o componente principal.

import { ThemeProvider } from 'styled-components'  //Essa linha vem da biblioteca Styled Components.
                                                   //Ela permite compartilhar um tema para toda a aplicação.

import { theme } from './style/theme.ts'           //Aqui você está importando um objeto chamado theme.
import { GlobalStyles } from './GlobalStyle.ts'    //Esse arquivo cria estilos globais.

createRoot(document.getElementById('root')!).render(
  <StrictMode>                       //Esse componente serve apenas durante o desenvolvimento.    
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <App />
    </ThemeProvider>
  </StrictMode>,
)
