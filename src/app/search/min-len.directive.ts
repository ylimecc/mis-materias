import { Directive, Input } from '@angular/core'
import { NG_VALIDATORS } from '@angular/forms'
import type { AbstractControl, ValidationErrors, Validator } from '@angular/forms'

// Validador personalizado: <TextField [(ngModel)]="x" minLen="3">
@Directive({
  standalone: false,
  selector: '[minLen]',
  providers: [{ provide: NG_VALIDATORS, useExisting: MinLenDirective, multi: true }],
})
export class MinLenDirective implements Validator {
  @Input() minLen: string | number

  validate(control: AbstractControl): ValidationErrors | null {
    const valor: string = control.value || ''
    const min = Number(this.minLen)
    // Vacío se permite (muestra todo); si hay texto, debe tener al menos "min" letras
    return valor.length === 0 || valor.length >= min ? null : { minLen: { requerido: min, actual: valor.length } }
  }
}
