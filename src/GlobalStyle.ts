
import { createGlobalStyle } from 'styled-components'

export const GlobalStyles = createGlobalStyle`
  *{
    margin:0;
    padding:0;
    box-sizing:border-box;
  }

  body{
    background:#0e0e0e;
    color:white;
    font-family:'Manrope', sans-serif;
  }

  ::-webkit-scrollbar{
    display:none;
  }
`
