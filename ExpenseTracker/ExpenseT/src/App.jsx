import React from 'react'
import { appRoutes } from './routes/approutes'
import { useRoutes } from 'react-router-dom'
function App() {
  const routes = useRoutes(appRoutes)
  return routes;
}

export default App
