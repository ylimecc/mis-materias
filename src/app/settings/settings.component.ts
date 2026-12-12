import { Component } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application, ApplicationSettings } from '@nativescript/core'
import { RouterExtensions } from '@nativescript/angular'

@Component({
  standalone: false,
  selector: 'Settings',
  templateUrl: './settings.component.html',
  styles: [
    '.etiqueta { color: #757575; font-size: 14; }',
    '.valor { font-size: 24; font-weight: bold; margin: 5 0 20 0; }',
    '.token { font-size: 12; color: #424242; }',
  ],
})
export class SettingsComponent {
  usuario = ''
  token = ''

  constructor(private routerExtensions: RouterExtensions) {}

  // (loaded) también se dispara al volver de la pantalla de edición
  cargar(): void {
    this.usuario = ApplicationSettings.getString('usuario', 'Invitado')
    this.token = ApplicationSettings.getString('fcmToken', 'Todavía no hay token')
  }

  editar(): void {
    this.routerExtensions.navigate(['/settings/editar'])
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
