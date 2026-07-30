import { actionTypes } from "./actionTypes";

const reducer = (state, action) => {
    let restar;
    switch (action.type) {
        case actionTypes.agregarMascota:
            return {
                ...state,
                mascotas: [...state.mascotas, {
                    id: (Date.now() * Math.random()),
                    nombre: action.payload.nombre,
                    tipo: action.payload.tipo,
                    edad: action.payload.edad,
                    tamano: action.payload.tamano,
                    estado: true,
                }],
                totalMascotas: state.totalMascotas + 1,
                totalDisponibles: state.totalDisponibles + 1,
            }

        case actionTypes.marcarAdoptado:
            return {
                ...state,
                mascotas: [...action.payload.copia],
                totalAdoptados: state.totalAdoptados + 1,
                totalDisponibles: (state.totalDisponibles == 0 ? 0 : state.totalDisponibles - 1)
            }

        case actionTypes.marcarDisponible:
            return {
                ...state,
                mascotas: [...action.payload.copia],
                totalDisponibles: state.totalDisponibles + 1,
                totalAdoptados: (state.totalAdoptados == 0 ? 0 : state.totalAdoptados - 1)
            }

        case actionTypes.eliminarMascota:
            restar = action.payload.eliminado
            return {
                ...state,
                mascotas: [...action.payload.copia],
                totalMascotas: state.totalMascotas - 1,
                totalDisponibles: (restar ? state.totalDisponibles - 1 : state.totalDisponibles),
                totalAdoptados: (restar ? state.totalAdoptados : state.totalAdoptados - 1)
            }

        default:
            return {
                ...state
            };
    }
}

export { reducer }