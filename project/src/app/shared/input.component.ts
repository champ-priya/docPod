import { Component, Input, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, FormsModule } from '@angular/forms';

@Component({
  selector: 'app-input',
  standalone: true,
  imports: [CommonModule, FormsModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputComponent),
      multi: true
    }
  ],
  template: `
    <div class="input-group">
      <label *ngIf="label" [for]="id" class="input-label">{{ label }}</label>
      <input
        [id]="id"
        [type]="type"
        [placeholder]="placeholder"
        [disabled]="disabled"
        [class]="inputClasses"
        [(ngModel)]="value"
        (blur)="onTouched()"
        [attr.aria-label]="ariaLabel || label"
      />
      <div *ngIf="error" class="error-message">{{ error }}</div>
    </div>
  `,
  styles: []
})
export class InputComponent implements ControlValueAccessor {
  @Input() label?: string;
  @Input() id: string = `input-${Math.random().toString(36).substr(2, 9)}`;
  @Input() type: string = 'text';
  @Input() placeholder: string = '';
  @Input() error?: string;
  @Input() disabled: boolean = false;
  @Input() ariaLabel?: string;

  private _value: string = '';

  onChange: any = () => {};
  onTouched: any = () => {};

  get value(): string {
    return this._value;
  }

  set value(val: string) {
    this._value = val;
    this.onChange(val);
  }

  get inputClasses(): string {
    return this.error ? 'input input-error' : 'input';
  }

  writeValue(value: string): void {
    this._value = value;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }
}
