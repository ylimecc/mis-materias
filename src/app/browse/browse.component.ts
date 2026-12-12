import { ChangeDetectorRef, Component } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application, ImageSource } from '@nativescript/core'
import { requestPermissions, takePicture } from '@nativescript/camera'
import { shareImage, shareText } from '@nativescript/social-share'
import { MateriasService } from '../materias.service'
import { toast } from '../toast'

@Component({
  standalone: false,
  selector: 'Browse',
  templateUrl: './browse.component.html',
  styles: ['.titulo { font-size: 18; font-weight: bold; margin: 20 0 8 0; }'],
})
export class BrowseComponent {
  foto: ImageSource | null = null

  constructor(
    private materias: MateriasService,
    private cd: ChangeDetectorRef,
  ) {}

  compartirTexto(): void {
    const horario = this.materias
      .getAll()
      .map((m) => `• ${m.nombre}: ${m.hora} (${m.modalidad})`)
      .join('\n')
    shareText(`Mis materias de este periodo:\n${horario}`, 'Mi horario')
  }

  async compartirLogo(): Promise<void> {
    shareImage(await ImageSource.fromResource('ic_materia'), 'Mis materias')
  }

  async tomarFoto(): Promise<void> {
    try {
      await requestPermissions()
      const asset = await takePicture({ width: 800, height: 800, keepAspectRatio: true, saveToGallery: false })
      this.foto = await ImageSource.fromAsset(asset)
      // el resultado de la cámara llega fuera de la detección de cambios de Angular
      this.cd.detectChanges()
    } catch {
      toast('No se tomó la foto')
    }
  }

  compartirFoto(): void {
    if (this.foto) shareImage(this.foto, 'Foto desde Mis materias')
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
