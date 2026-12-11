import { Dialogs, isAndroid, Utils } from '@nativescript/core'

// Toast nativo de Android; en iOS (no tiene toast) se usa un alert simple.
export function toast(mensaje: string): void {
  if (isAndroid) {
    android.widget.Toast.makeText(Utils.android.getApplicationContext(), mensaje, android.widget.Toast.LENGTH_SHORT).show()
  } else {
    Dialogs.alert(mensaje)
  }
}
