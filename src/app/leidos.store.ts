import { createAction, createReducer, on, props } from '@ngrx/store'
import { Materia } from './materias.service'

// Estado global (Redux con NgRx): materias marcadas con "Leer ahora"
export interface AppState {
  leidos: Materia[]
}

export const leerAhora = createAction('[Favoritos] Leer ahora', props<{ materia: Materia }>())

// La más reciente queda arriba y no se repite
export const leidosReducer = createReducer<Materia[]>(
  [],
  on(leerAhora, (leidos, { materia }) => [materia, ...leidos.filter((m) => m.id !== materia.id)]),
)

export const selectLeidos = (state: AppState) => state.leidos
