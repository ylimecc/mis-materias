import { Component } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application, ApplicationSettings } from '@nativescript/core'
import { Store } from '@ngrx/store'
import { Observable } from 'rxjs'
import { Materia } from '../materias.service'
import { AppState, selectLeidos } from '../leidos.store'

@Component({
  standalone: false,
  selector: 'Home',
  templateUrl: './home.component.html',
  styles: [
    '.saludo { font-size: 22; font-weight: bold; margin-bottom: 10; }',
    '.subtitulo { font-size: 16; color: #2e7d32; margin-bottom: 5; }',
    '.leido-item { padding: 10 5; border-bottom-width: 1; border-bottom-color: #e0e0e0; }',
    '.leido-nombre { font-weight: bold; }',
    '.vacio { color: #757575; margin-top: 20; }',
  ],
})
export class HomeComponent {
  leidos$: Observable<Materia[]>
  usuario = ApplicationSettings.getString('usuario', 'Invitado')

  constructor(store: Store<AppState>) {
    this.leidos$ = store.select(selectLeidos)
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
