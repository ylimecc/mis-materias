// Firebase Cloud Messaging: pide permiso, obtiene el token y muestra un toast con cada notificación que llega
import { ApplicationSettings } from '@nativescript/core'
import { firebase } from '@nativescript/firebase-core'
import '@nativescript/firebase-messaging'
import { toast } from './toast'

export async function iniciarNotificaciones(): Promise<void> {
  try {
    await firebase().initializeApp()
    const messaging = firebase().messaging()
    await messaging.requestPermission()

    const token = await messaging.getToken()
    // El token sirve para enviar una notificación de prueba desde la consola de Firebase
    console.log(`FIREBASE TOKEN: ${token}`)
    ApplicationSettings.setString('fcmToken', token)

    messaging.onMessage((mensaje) => {
      const n = mensaje.notification
      toast(n ? `${n.title ?? ''}: ${n.body ?? ''}` : 'Llegó una notificación')
    })
  } catch (error) {
    console.log(`Firebase no se pudo iniciar: ${error}`)
  }
}
