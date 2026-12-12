// Pruebas Jasmine del reducer de Redux (NgRx) que guarda las materias de "Leer ahora"
// NgRx carga Angular; en pruebas fuera de la app hace falta su compilador JIT
import '@angular/compiler'
import { leerAhora, leidosReducer } from '../src/app/leidos.store'

const arquitectura = { id: 3, nombre: 'Arquitectura de Software II', hora: '18:00', modalidad: 'Teledocencia' }
const bases = { id: 5, nombre: 'Bases de Datos Avanzadas', hora: '08:00', modalidad: 'Presencial' }

describe('leidosReducer', () => {
  it('empieza con la lista vacía', () => {
    expect(leidosReducer(undefined, { type: '@@init' })).toEqual([])
  })

  it('agrega la materia al despachar leerAhora', () => {
    const estado = leidosReducer([], leerAhora({ materia: arquitectura }))
    expect(estado).toEqual([arquitectura])
  })

  it('pone la más reciente arriba', () => {
    let estado = leidosReducer([], leerAhora({ materia: arquitectura }))
    estado = leidosReducer(estado, leerAhora({ materia: bases }))
    expect(estado.map((m) => m.id)).toEqual([5, 3])
  })

  it('no repite una materia ya leída, solo la sube', () => {
    let estado = leidosReducer([arquitectura, bases], leerAhora({ materia: bases }))
    expect(estado.map((m) => m.id)).toEqual([5, 3])
    estado = leidosReducer(estado, leerAhora({ materia: arquitectura }))
    expect(estado.length).toBe(2)
  })

  it('ignora acciones que no son suyas', () => {
    const estado = [arquitectura]
    expect(leidosReducer(estado, { type: 'otra' })).toBe(estado)
  })
})
