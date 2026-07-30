import React, { useContext } from 'react'
import { SistemaContext } from '../Context';

const tamanosDisponibles = ['pequeño', 'mediano', 'grande']

const FormularioRegistro = () => {
    const { onAgregar } = useContext(SistemaContext)
    return (
        <form
            className=' form-control d-flex flex-column gap-4 bg-light p-5'
            onSubmit={(event) => {
                event.preventDefault()
                let nombre = event.target.nombre.value;
                let tipo = event.target.tipo.value;
                let edad = parseInt(event.target.edad.value)
                let tamano = event.target.tamano.value;

                if (edad < 0) {
                    alert('No se permite la edad menor a 0')
                    event.target.edad.value = ''
                } else {
                    onAgregar(nombre, tipo, edad, tamano)
                    event.target.nombre.value = ''
                    event.target.tipo.value = 'gato'
                    event.target.edad.value = ''
                    event.target.tamano.value = 'pequeno'
                }
            }}
        >
            <div className=' d-flex flex-column'>
                <label htmlFor="nombre" className=' text-center font-monospace'>Ingrese el nombre de su mascota</label>
                <input
                    required
                    type="text"
                    placeholder='Ingrese el nombre de su mascota'
                    className=' form-control'
                    id='nombre'
                />
            </div>

            <div className=' d-flex flex-column'>
                <label htmlFor="tipo" className=' text-center font-monospace'>Seleccione el tipo de mascota</label>
                <select name="" id="tipo" className=' form-select'>
                    <option value="gato">Gato</option>
                    <option value="perro">Perro</option>
                    <option value="otro">Otro</option>
                </select>
            </div>

            <div className=' d-flex flex-column'>
                <label htmlFor="edad" className=' text-center font-monospace'>Ingrese la edad de su mascota</label>
                <input className=' form-control' required type="number" placeholder='Ingrese la edad de su mascota' id='edad' />
            </div>


            <div className=' d-flex flex-column'>
                <label htmlFor="tamano" className=' text-center font-monospace'>Seleccione el tamaño de su mascota</label>
                <select name="" id="tamano" className=' form-select'>
                    <option value="pequeno">Pequeño</option>
                    <option value="mediano">Mediano</option>
                    <option value="grande">Grande</option>
                </select>
            </div>


            <button type='submit' className=' btn btn-info w-25 align-self-center mt-3'>Registrar Mascota</button>
        </form>
    );
}

export { FormularioRegistro };