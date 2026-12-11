import { Component } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application } from '@nativescript/core'
import { Store } from '@ngrx/store'
import { Materia } from '../materias.service'
import { FavoritosService } from '../favoritos.service'
import { AppState, leerAhora } from '../leidos.store'
import { toast } from '../toast'

@Component({
  standalone: false,
  selector: 'Featured',
  templateUrl: './featured.component.html',
  styles: [
    '.vacio { color: #757575; text-align: center; margin-top: 40; }',
    '.favorito-item { padding: 12 5; border-bottom-width: 1; border-bottom-color: #e0e0e0; }',
    '.favorito-nombre { font-weight: bold; }',
  ],
})
export class FeaturedComponent {
  favoritos: Materia[] = []

  constructor(
    private favoritosService: FavoritosService,
    private store: Store<AppState>,
  ) {}

  // Se recarga cada vez que la pantalla se muestra
  cargar(): void {
    this.favoritos = this.favoritosService.getAll()
  }

  leerAhora(materia: Materia): void {
    this.store.dispatch(leerAhora({ materia }))
    toast('Agregada a "Leídas" en Inicio')
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
