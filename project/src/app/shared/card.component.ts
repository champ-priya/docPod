import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="cardClasses">
      <ng-content></ng-content>
    </div>
  `,
  styles: []
})
export class CardComponent {
  @Input() variant: 'default' | 'glass' = 'default';
  @Input() hoverable: boolean = true;

  get cardClasses(): string {
    const baseClass = 'card';
    const variantClass = this.variant === 'glass' ? 'card-glass' : '';
    const hoverClass = this.hoverable ? '' : 'no-hover';
    return [baseClass, variantClass, hoverClass].filter(Boolean).join(' ');
  }
}
