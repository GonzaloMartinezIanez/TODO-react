import Header from './components/Header'
import { lazy, Suspense } from 'react'
// Los componentes que pueden tardar más en cargar, se cargan en diferido
const TaskForm = lazy(() => import('./components/TaskForm'))
const TaskList = lazy(() => import('./components/TaskList'))
const FilterButton = lazy(() => import('./components/FilterButton'))
import { TaskProvider } from './context/TaskContext'
import './App.css'
import {OrbitProgress} from 'react-loading-indicators'

// El Header es el único componente que no hace uso del contexto
function App() {
  return (
    <>
      <Header/>
      <TaskProvider>
        <Suspense fallback={<OrbitProgress variant="split-disc" color="#1869d3" size="large" text="Cargando"/>}>
          <TaskForm/>
          <FilterButton/>
          <TaskList/>
        </Suspense>        
      </TaskProvider>
    </>
  )
}

export default App
