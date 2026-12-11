import { Injectable } from '@angular/core'
import { ApplicationSettings } from '@nativescript/core'
import { Materia } from './materias.service'

const CLAVE = 'favoritos'

// Favoritos guardados con ApplicationSettings: siguen ahí aunque se cierre la app
@Injectable({ providedIn: 'root' })
export class FavoritosService {
  getAll(): Materia[] {
    return JSON.parse(ApplicationSettings.getString(CLAVE, '[]'))
  }

  esFavorita(id: number): boolean {
    return this.getAll().some((m) => m.id === id)
  }

  // Agrega o quita la materia; devuelve true si quedó como favorita
  toggle(materia: Materia): boolean {
    const favoritos = this.getAll()
    const existe = favoritos.some((m) => m.id === materia.id)
    const nuevos = existe ? favoritos.filter((m) => m.id !== materia.id) : [...favoritos, materia]
    ApplicationSettings.setString(CLAVE, JSON.stringify(nuevos))
    return !existe
  }
}
