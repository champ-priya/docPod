import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ButtonComponent } from '../shared/button.component';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  template: `
    <div class="not-found-page">
      <div class="not-found-content">
        <div class="illustration">
          <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
            <circle cx="100" cy="100" r="80" fill="var(--color-primary-light)" opacity="0.3"/>
            <text x="100" y="120" text-anchor="middle" font-size="80" font-weight="700" fill="var(--color-primary)" font-family="var(--font-display)">404</text>
          </svg>
        </div>
        <h1>Page Not Found</h1>
        <p>The page you're looking for doesn't exist or has been moved.</p>
        <div class="actions">
          <app-button variant="primary" size="lg" (click)="goHome()">
            Back to Home
          </app-button>
          <app-button variant="outline" size="lg" (click)="goBack()">
            Go Back
          </app-button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .not-found-page {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: var(--space-6);
      background: linear-gradient(135deg, var(--color-primary-light) 0%, var(--color-accent-light) 100%);
    }

    .not-found-content {
      text-align: center;
      max-width: 600px;
      animation: fadeInUp 0.6s ease-out;
    }

    .illustration {
      margin-bottom: var(--space-8);
      animation: float 3s ease-in-out infinite;
    }

    h1 {
      margin-bottom: var(--space-4);
    }

    p {
      font-size: 1.125rem;
      color: var(--color-text-secondary);
      margin-bottom: var(--space-8);
    }

    .actions {
      display: flex;
      gap: var(--space-4);
      justify-content: center;
      flex-wrap: wrap;
    }

    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes float {
      0%, 100% {
        transform: translateY(0);
      }
      50% {
        transform: translateY(-20px);
      }
    }
  `]
})
export class NotFoundComponent {
  constructor(private router: Router) {}

  goHome(): void {
    this.router.navigate(['/']);
  }

  goBack(): void {
    window.history.back();
  }
}
