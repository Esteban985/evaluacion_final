import React, { useContext } from 'react'

const CardMascota = ({ nombre, tipo, edad, tamano, estado, onCambiarEstado, onEliminar }) => {
    return (
        <tr>
            <td>{nombre}</td>
            <td>{tipo}</td>
            <td>{edad}</td>
            <td>{tamano}</td>
            <td>{estado ? 'Disponible' : 'Adoptado'}</td>
            <td>
                <button
                    className='btn btn-info'
                    onClick={onCambiarEstado}
                >
                    {estado ? 'Marcar Como Adoptado' : 'Marcar Como Disponible'}
                </button>
                <button
                    className=' btn btn-danger'
                    onClick={onEliminar}
                >Eliminar Mascota</button>
            </td>
        </tr>
    );
}

export { CardMascota };