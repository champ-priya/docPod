import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ButtonComponent } from '../../shared/button.component';
import { InputComponent } from '../../shared/input.component';
import { CardComponent } from '../../shared/card.component';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonComponent, InputComponent, CardComponent],
  template: `
    <div class="auth-page">
      <div class="auth-container">
        <div class="auth-header">
          <div class="logo" (click)="navigateTo('/')">
            <svg width="40" height="40" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="14" fill="url(#gradient)" />
              <path d="M12 10h8v12h-8z" fill="white" opacity="0.9" />
              <defs>
                <linearGradient id="gradient" x1="0" y1="0" x2="32" y2="32">
                  <stop offset="0%" stop-color="#D4A5E8" />
                  <stop offset="100%" stop-color="#A5D8E8" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <h1>Reset your password</h1>
          <p>Enter your email and we'll send you a reset link</p>
        </div>

        <app-card [hoverable]="false">
          <div *ngIf="!submitted">
            <form (ngSubmit)="onSubmit()" class="auth-form">
              <app-input
                label="Email"
                type="email"
                placeholder="your@email.com"
                [(ngModel)]="email"
                name="email"
                [error]="errors.email"
              ></app-input>

              <app-button
                type="submit"
                variant="primary"
                size="lg"
                [loading]="loading"
                [disabled]="loading"
                style="width: 100%;"
              >
                Send Reset Link
              </app-button>
            </form>

            <div class="auth-alternative">
              <p>Remember your password?
                <a (click)="navigateTo('/login')" class="link-primary">Sign in</a>
              </p>
            </div>
          </div>

          <div *ngIf="submitted" class="success-message">
            <div class="success-icon">✓</div>
            <h3>Check your email</h3>
            <p>We've sent a password reset link to <strong>{{ email }}</strong></p>
            <app-button variant="outline" (click)="navigateTo('/login')" style="width: 100%; margin-top: var(--space-6);">
              Back to Login
            </app-button>
          </div>
        </app-card>
      </div>
    </div>
  `,
  styles: [`
    .auth-page {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: var(--space-6);
      background: linear-gradient(135deg, var(--color-accent-light) 0%, var(--color-primary-light) 100%);
    }

    .auth-container {
      width: 100%;
      max-width: 440px;
      animation: fadeInUp 0.5s ease-out;
    }

    .auth-header {
      text-align: center;
      margin-bottom: var(--space-8);
    }

    .logo {
      display: inline-flex;
      margin-bottom: var(--space-6);
      cursor: pointer;
      transition: transform var(--transition-base);
    }

    .logo:hover {
      transform: scale(1.05);
    }

    .auth-header h1 {
      font-size: 2rem;
      margin-bottom: var(--space-3);
    }

    .auth-header p {
      color: var(--color-text-secondary);
      margin-bottom: 0;
    }

    .auth-form {
      display: flex;
      flex-direction: column;
    }

    .auth-alternative {
      text-align: center;
      margin-top: var(--space-6);
    }

    .auth-alternative p {
      color: var(--color-text-secondary);
      margin: 0;
    }

    .link-primary {
      color: var(--color-primary);
      font-weight: 500;
      cursor: pointer;
      transition: color var(--transition-fast);
    }

    .link-primary:hover {
      color: var(--color-primary-dark);
    }

    .success-message {
      text-align: center;
      padding: var(--space-6) 0;
    }

    .success-icon {
      width: 64px;
      height: 64px;
      margin: 0 auto var(--space-6);
      background: linear-gradient(135deg, var(--color-mint), var(--color-mint-dark));
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 2rem;
      font-weight: bold;
    }

    .success-message h3 {
      font-family: var(--font-body);
      font-weight: 600;
      margin-bottom: var(--space-3);
    }

    .success-message p {
      color: var(--color-text-secondary);
      line-height: 1.6;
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

    @media (max-width: 480px) {
      .auth-page {
        padding: var(--space-4);
      }
    }
  `]
})
export class ForgotPasswordComponent {
  email: string = '';
  loading: boolean = false;
  submitted: boolean = false;
  errors: { email?: string } = {};

  constructor(private router: Router) {}

  onSubmit(): void {
    this.errors = {};

    if (!this.email) {
      this.errors.email = 'Email is required';
      return;
    }

    this.loading = true;

    setTimeout(() => {
      this.loading = false;
      this.submitted = true;
    }, 1500);
  }

  navigateTo(route: string): void {
    this.router.navigate([route]);
  }
}
