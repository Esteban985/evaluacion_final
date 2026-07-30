import React, { useContext } from 'react'
import { SistemaContext } from '../Context';

const Estadisticas = () => {
    const { state } = useContext(SistemaContext)
    return (
        <table className=' table table-bordered'>
            <thead>
                <tr>
                    <th>Total de Mascotas Registradas: {state.totalMascotas}</th>
                    <th>Total de Mascotas Disponibles: {state.totalDisponibles}</th>
                    <th>Total de Mascotas Adoptadas: {state.totalAdoptados}</th>
                </tr>
            </thead>
        </table>
    );
}

export { Estadisticas };