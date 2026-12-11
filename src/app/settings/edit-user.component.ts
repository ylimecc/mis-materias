import { Component } from '@angular/core'
import { ApplicationSettings } from '@nativescript/core'
import { RouterExtensions } from '@nativescript/angular'
import { toast } from '../toast'

@Component({
  standalone: false,
  selector: 'EditUser',
  templateUrl: './edit-user.component.html',
  styles: ['.etiqueta { color: #757575; font-size: 14; }'],
})
export class EditUserComponent {
  usuario = ApplicationSettings.getString('usuario', '')

  constructor(private routerExtensions: RouterExtensions) {}

  // Persiste el nombre con ApplicationSettings
  guardar(): void {
    ApplicationSettings.setString('usuario', this.usuario.trim())
    toast('Nombre guardado')
    this.routerExtensions.back()
  }
}
