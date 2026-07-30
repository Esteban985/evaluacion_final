import React, { useEffect, useState } from 'react'
import { useContext } from 'react';
import { CardMascota } from '../CardMascota';
import { SistemaContext } from '../Context';
import { Estadisticas } from '../Estadisticas';

const TablaMascotas = () => {
    const {
        state,
        onCambiarEstado,
        onEliminar
    } = useContext(SistemaContext)

    const [filtro, seFiltro] = useState('todas')
    const [mascotas, setMascotas] = useState([...state.mascotas])

    const filtrar = (evaluar) => {
        if (evaluar == 'todas') {
            setMascotas([...state.mascotas])
        } else if (evaluar == 'disponibles') {
            setMascotas([...state.mascotas.filter(item => item.estado == true)])
        } else if (evaluar == 'adoptadas') {
            setMascotas([...state.mascotas.filter(item => item.estado == false)])
        }
    }

    useEffect(() => {
        filtrar('todas')
    }, [state.mascotas])

    return (
        <>
            <table className=' table table-bordered'>
                <thead className=' table-active'>
                    <tr>
                        <th>Nombre</th>
                        <th>Tipo</th>
                        <th>Edad</th>
                        <th>Tamaño</th>
                        <th>Estado de Adopción</th>
                        <th>Acciones:
                            Filtrar:
                            <select name="" id="filtro" onChange={(event) => filtrar(event.target.value)}>
                                <option value="todas">Todas</option>
                                <option value="disponibles">Disponibles</option>
                                <option value="adoptadas">Adoptadas</option>
                            </select>
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {
                        mascotas.map(mascota => {
                            return (
                                <CardMascota
                                    key={mascota.id}
                                    nombre={mascota.nombre}
                                    tipo={mascota.tipo}
                                    edad={mascota.edad}
                                    tamano={mascota.tamano}
                                    estado={mascota.estado}
                                    onCambiarEstado={() => onCambiarEstado(mascota.id)}
                                    onEliminar={() => onEliminar(mascota.id)}
                                />
                            )
                        })
                    }
                </tbody>
            </table>

            <div>
                <Estadisticas />
            </div>
        </>
    );
}

export { TablaMascotas };