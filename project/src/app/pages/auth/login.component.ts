import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ButtonComponent } from '../../shared/button.component';
import { InputComponent } from '../../shared/input.component';
import { CardComponent } from '../../shared/card.component';

@Component({
  selector: 'app-login',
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
          <h1>Welcome back</h1>
          <p>Sign in to your DocCast account</p>
        </div>

        <app-card [hoverable]="false">
          <form (ngSubmit)="onSubmit()" class="auth-form">
            <app-input
              label="Email"
              type="email"
              placeholder="your@email.com"
              [(ngModel)]="email"
              name="email"
              [error]="errors.email"
            ></app-input>

            <app-input
              label="Password"
              type="password"
              placeholder="Enter your password"
              [(ngModel)]="password"
              name="password"
              [error]="errors.password"
            ></app-input>

            <div class="form-footer">
              <a (click)="navigateTo('/forgot-password')" class="forgot-link">
                Forgot password?
              </a>
            </div>

            <app-button
              type="submit"
              variant="primary"
              size="lg"
              [loading]="loading"
              [disabled]="loading"
              style="width: 100%;"
            >
              Sign In
            </app-button>
          </form>

          <div class="auth-divider">
            <span>or</span>
          </div>

          <div class="auth-alternative">
            <p>Don't have an account?
              <a (click)="navigateTo('/signup')" class="link-primary">Sign up</a>
            </p>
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
      background: linear-gradient(135deg, var(--color-primary-light) 0%, var(--color-accent-light) 100%);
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

    .form-footer {
      display: flex;
      justify-content: flex-end;
      margin-bottom: var(--space-6);
    }

    .forgot-link {
      font-size: 0.875rem;
      color: var(--color-primary);
      cursor: pointer;
      transition: color var(--transition-fast);
    }

    .forgot-link:hover {
      color: var(--color-primary-dark);
    }

    .auth-divider {
      position: relative;
      text-align: center;
      margin: var(--space-8) 0;
    }

    .auth-divider::before {
      content: '';
      position: absolute;
      top: 50%;
      left: 0;
      right: 0;
      height: 1px;
      background: var(--color-border);
    }

    .auth-divider span {
      position: relative;
      background: var(--color-surface);
      padding: 0 var(--space-4);
      color: var(--color-text-tertiary);
      font-size: 0.875rem;
    }

    .auth-alternative {
      text-align: center;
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
export class LoginComponent {
  email: string = '';
  password: string = '';
  loading: boolean = false;
  errors: { email?: string; password?: string } = {};

  constructor(private router: Router) {}

  onSubmit(): void {
    this.errors = {};

    if (!this.email) {
      this.errors.email = 'Email is required';
      return;
    }

    if (!this.password) {
      this.errors.password = 'Password is required';
      return;
    }

    this.loading = true;

    setTimeout(() => {
      this.loading = false;
      this.router.navigate(['/dashboard']);
    }, 1500);
  }

  navigateTo(route: string): void {
    this.router.navigate([route]);
  }
}
