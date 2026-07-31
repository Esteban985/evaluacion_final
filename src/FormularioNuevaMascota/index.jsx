import React, { useContext, useState } from 'react'
import { SistemaContext } from '../Context';

const tamanosDisponibles = ['pequeño', 'mediano', 'grande']

const FormularioRegistro = () => {
    const { onAgregar } = useContext(SistemaContext)

    const [nombre, setNombre] = useState('');
    const [tipo, setTipo] = useState('noSeleccionado');
    const [edad, setEdad] = useState(0);
    const [tamano, setTamano] = useState('noSeleccionado')

    const [alert, setAlert] = useState(false)
    const [message, setMessage] = useState('')

    const mandarDatos = (nombre, tipo, edad, tamano) => {
        if (nombre.trim() == '') {
            setMessage('Por favor ingrese el nombre de su mascota')
            setAlert(true)
        } else if (tipo == 'noSeleccionado') {
            setMessage('Por favor seleccione el tipo de su mascota')
            setAlert(true)
        } else if (edad < 0) {
            setMessage('Por favor ingrese una edad valida')
            setAlert(true)
        } else if (tamano == 'noSeleccionado') {
            setMessage('Por favor seleccione un tamaño')
            setAlert(true)
        } else {
            setAlert(false)
            onAgregar(nombre, tipo, edad, tamano)
            setNombre('')
            setTipo('noSeleccionado')
            setEdad(0)
            setTamano('noSeleccionado')
        }
    }

    return (
        <>
            <div className={`${alert ? '' : 'd-none'} alert alert-danger d-flex align-items-center`} role="alert">
                <div>
                    {message}
                </div>
            </div>
            <form
                className=' form-control d-flex flex-column gap-4 bg-light p-5'
                onSubmit={(event) => { event.preventDefault(), mandarDatos(nombre, tipo, edad, tamano) }}
            >
                <div className=' d-flex flex-column'>
                    <label htmlFor="nombre" className=' text-center font-monospace'>Ingrese el nombre de su mascota</label>
                    <input
                        type="text"
                        placeholder='Ingrese el nombre de su mascota'
                        className=' form-control'
                        id='nombre'
                        value={nombre}
                        onChange={(event) => setNombre(event.target.value)}
                    />
                </div>

                <div className=' d-flex flex-column'>
                    <label htmlFor="tipo" className=' text-center font-monospace'>Seleccione el tipo de mascota</label>
                    <select
                        name=""
                        id="tipo"
                        className=' form-select'
                        value={tipo}
                        onChange={(event) => setTipo(event.target.value)}>
                        <option value="noSeleccionado">Seleccione el tipo</option>
                        <option value="gato">Gato</option>
                        <option value="perro">Perro</option>
                        <option value="otro">Otro</option>
                    </select>
                </div>

                <div className=' d-flex flex-column'>
                    <label htmlFor="edad" className=' text-center font-monospace'>Ingrese la edad de su mascota</label>
                    <input
                        className=' form-control'
                        type="number"
                        placeholder='Ingrese la edad de su mascota'
                        id='edad'
                        value={edad}
                        onChange={(event) => setEdad(event.target.value)}
                    />
                </div>


                <div className=' d-flex flex-column'>
                    <label htmlFor="tamano" className=' text-center font-monospace'>Seleccione el tamaño de su mascota</label>
                    <select
                        name=""
                        id="tamano"
                        className=' form-select'
                        value={tamano}
                        onChange={(event) => setTamano(event.target.value)}
                    >
                        <option value="noSeleccionado">Seleccione el tamaño</option>
                        <option value="pequeno">Pequeño</option>
                        <option value="mediano">Mediano</option>
                        <option value="grande">Grande</option>
                    </select>
                </div>


                <button type='submit' className=' btn btn-info w-25 align-self-center mt-3'>Registrar Mascota</button>
            </form>
        </>
    );
}

export { FormularioRegistro };