import './scss/styles.scss'
import 'bootstrap'

import { FormularioRegistro } from './FormularioNuevaMascota'
import { useContext } from 'react'
import { SistemaContext } from './Context'
import { TablaMascotas } from './TablaMascotas'

function App() {
  const {
    state,
  } = useContext(SistemaContext)

  return (
    <>
      <div className=' container d-flex justify-content-center mt-3 mb-3'>
        <h1 className=' text-uppercase'>Sistema de Registro de mascotas</h1>
      </div>

      <div className=' container'>
        <FormularioRegistro />
      </div>

      <div className=' container mt-3'>
        {state.mascotas.length > 0 ? <TablaMascotas /> : <h1 className=' text-center'>No hay mascotas registradas</h1>}
      </div>
    </>
  )
}

export default App
