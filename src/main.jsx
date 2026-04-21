import './index.css'
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { StyledEngineProvider } from '@mui/material'
const queryClient = new QueryClient()

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
        <StyledEngineProvider injectFirst>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
    </StyledEngineProvider>
  </React.StrictMode>
)