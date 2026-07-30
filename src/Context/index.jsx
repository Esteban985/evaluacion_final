import React, { createContext, useReducer } from 'react'
import { reducer } from '../useReducer';
import { initialState } from '../useReducer/initialState';
import { actionTypes } from '../useReducer/actionTypes';

const SistemaContext = createContext();

const SistemaProvider = ({ children }) => {
    const [state, dispatch] = useReducer(reducer, initialState)

    const onAgregar = (nombre, tipo, edad, tamano) => {
        dispatch({ type: actionTypes.agregarMascota, payload: { nombre, tipo, edad, tamano } })
    }

    const onCambiarEstado = (id) => {
        let copia = [...state.mascotas]
        copia = copia.map(item => {
            if (item.id == id) {
                item.estado = !item.estado
                return item;
            } else {
                return item
            }
        })
        let cambiado = state.mascotas.find(item => item.id == id)
        cambiado = cambiado.estado

        dispatch({ type: (!cambiado ? actionTypes.marcarAdoptado : actionTypes.marcarDisponible), payload: { copia } })
    }

    const onEliminar = (id) => {
        let copia = state.mascotas.filter(item => item.id != id)

        let eliminado = state.mascotas.find(item => item.id == id)
        eliminado = eliminado.estado

        dispatch({ type: actionTypes.eliminarMascota, payload: { copia, eliminado } })
    }

    return (
        <SistemaContext.Provider value={{
            state,
            onAgregar,
            onCambiarEstado,
            onEliminar,
        }}>
            {children}
        </SistemaContext.Provider>
    );
}

export { SistemaContext, SistemaProvider };