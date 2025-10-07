import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ButtonComponent } from '../shared/button.component';
import { InputComponent } from '../shared/input.component';
import { CardComponent } from '../shared/card.component';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonComponent, InputComponent, CardComponent],
  template: `
    <div class="settings-page">
      <nav class="settings-nav">
        <div class="nav-content">
          <div class="logo" (click)="navigateTo('/dashboard')">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="14" fill="url(#gradient)" />
              <path d="M12 10h8v12h-8z" fill="white" opacity="0.9" />
              <defs>
                <linearGradient id="gradient" x1="0" y1="0" x2="32" y2="32">
                  <stop offset="0%" stop-color="#D4A5E8" />
                  <stop offset="100%" stop-color="#A5D8E8" />
                </linearGradient>
              </defs>
            </svg>
            <span class="logo-text">DocCast</span>
          </div>
          <app-button variant="ghost" size="sm" (click)="navigateTo('/dashboard')">
            Back to Dashboard
          </app-button>
        </div>
      </nav>

      <div class="settings-content">
        <div class="container">
          <div class="settings-header">
            <h1>Settings</h1>
            <p>Manage your account and preferences</p>
          </div>

          <div class="settings-layout">
            <div class="settings-sidebar">
              <nav class="settings-menu">
                <button
                  *ngFor="let tab of tabs"
                  [class.active]="activeTab === tab.id"
                  (click)="activeTab = tab.id"
                  class="menu-item"
                >
                  <span class="menu-icon">{{ tab.icon }}</span>
                  <span>{{ tab.label }}</span>
                </button>
              </nav>
            </div>

            <div class="settings-main">
              <div *ngIf="activeTab === 'profile'" class="settings-section">
                <app-card [hoverable]="false">
                  <h2>Profile Information</h2>
                  <p class="section-description">Update your personal details and how others see you</p>

                  <div class="avatar-section">
                    <div class="current-avatar">JD</div>
                    <div>
                      <h4>Profile Picture</h4>
                      <p>JPG, PNG or GIF. Max size 2MB</p>
                      <app-button variant="outline" size="sm">
                        Change Avatar
                      </app-button>
                    </div>
                  </div>

                  <form class="settings-form">
                    <app-input
                      label="Full Name"
                      type="text"
                      [(ngModel)]="profile.name"
                      name="name"
                      placeholder="John Doe"
                    ></app-input>

                    <app-input
                      label="Email"
                      type="email"
                      [(ngModel)]="profile.email"
                      name="email"
                      placeholder="john@example.com"
                    ></app-input>

                    <app-input
                      label="Company"
                      type="text"
                      [(ngModel)]="profile.company"
                      name="company"
                      placeholder="Your Company"
                    ></app-input>

                    <div class="form-actions">
                      <app-button variant="primary" (click)="saveProfile()">
                        Save Changes
                      </app-button>
                    </div>
                  </form>
                </app-card>
              </div>

              <div *ngIf="activeTab === 'audio'" class="settings-section">
                <app-card [hoverable]="false">
                  <h2>Audio Preferences</h2>
                  <p class="section-description">Customize your podcast generation settings</p>

                  <form class="settings-form">
                    <div class="input-group">
                      <label class="input-label">AI Voice</label>
                      <select class="input" [(ngModel)]="audioSettings.voice" name="voice">
                        <option value="emma">Emma - Professional Female</option>
                        <option value="james">James - Professional Male</option>
                        <option value="sophia">Sophia - Warm Female</option>
                        <option value="oliver">Oliver - Authoritative Male</option>
                        <option value="ava">Ava - Energetic Female</option>
                      </select>
                    </div>

                    <div class="input-group">
                      <label class="input-label">Speaking Speed</label>
                      <div class="slider-container">
                        <input
                          type="range"
                          class="slider"
                          min="0.5"
                          max="2"
                          step="0.1"
                          [(ngModel)]="audioSettings.speed"
                          name="speed"
                        />
                        <span class="slider-value">{{ audioSettings.speed }}x</span>
                      </div>
                    </div>

                    <div class="input-group">
                      <label class="input-label">Default Language</label>
                      <select class="input" [(ngModel)]="audioSettings.language" name="language">
                        <option value="en-US">English (US)</option>
                        <option value="en-GB">English (UK)</option>
                        <option value="es-ES">Spanish</option>
                        <option value="fr-FR">French</option>
                        <option value="de-DE">German</option>
                        <option value="ja-JP">Japanese</option>
                      </select>
                    </div>

                    <div class="checkbox-group">
                      <label class="checkbox-label">
                        <input type="checkbox" [(ngModel)]="audioSettings.addIntro" name="addIntro" />
                        <span>Add intro music to episodes</span>
                      </label>
                      <label class="checkbox-label">
                        <input type="checkbox" [(ngModel)]="audioSettings.addOutro" name="addOutro" />
                        <span>Add outro music to episodes</span>
                      </label>
                    </div>

                    <div class="form-actions">
                      <app-button variant="primary" (click)="saveAudioSettings()">
                        Save Audio Settings
                      </app-button>
                    </div>
                  </form>
                </app-card>

                <app-card [hoverable]="false" class="preview-card">
                  <h3>Voice Preview</h3>
                  <p>Listen to a sample of your selected voice and settings</p>
                  <app-button variant="outline">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                      <path d="M5 3l8 5-8 5V3z"/>
                    </svg>
                    Play Sample
                  </app-button>
                </app-card>
              </div>

              <div *ngIf="activeTab === 'notifications'" class="settings-section">
                <app-card [hoverable]="false">
                  <h2>Notification Preferences</h2>
                  <p class="section-description">Choose what updates you want to receive</p>

                  <div class="notification-groups">
                    <div class="notification-group">
                      <h4>Email Notifications</h4>
                      <label class="checkbox-label">
                        <input type="checkbox" [(ngModel)]="notifications.episodeComplete" name="episodeComplete" />
                        <div>
                          <span>Episode Generation Complete</span>
                          <p>Get notified when your podcast episodes are ready</p>
                        </div>
                      </label>
                      <label class="checkbox-label">
                        <input type="checkbox" [(ngModel)]="notifications.weeklyDigest" name="weeklyDigest" />
                        <div>
                          <span>Weekly Activity Digest</span>
                          <p>Summary of your podcast generation activity</p>
                        </div>
                      </label>
                      <label class="checkbox-label">
                        <input type="checkbox" [(ngModel)]="notifications.productUpdates" name="productUpdates" />
                        <div>
                          <span>Product Updates</span>
                          <p>News about new features and improvements</p>
                        </div>
                      </label>
                    </div>

                    <div class="notification-group">
                      <h4>Marketing</h4>
                      <label class="checkbox-label">
                        <input type="checkbox" [(ngModel)]="notifications.tips" name="tips" />
                        <div>
                          <span>Tips and Best Practices</span>
                          <p>Learn how to get the most out of DocCast</p>
                        </div>
                      </label>
                    </div>
                  </div>

                  <div class="form-actions">
                    <app-button variant="primary" (click)="saveNotifications()">
                      Save Preferences
                    </app-button>
                  </div>
                </app-card>
              </div>

              <div *ngIf="activeTab === 'billing'" class="settings-section">
                <app-card [hoverable]="false">
                  <h2>Billing & Subscription</h2>
                  <p class="section-description">Manage your subscription and payment details</p>

                  <div class="current-plan">
                    <div class="plan-badge">
                      <span class="badge badge-primary">Pro Plan</span>
                    </div>
                    <h3>Professional Plan</h3>
                    <p class="plan-price">$29<span>/month</span></p>
                    <ul class="plan-features">
                      <li>Unlimited document uploads</li>
                      <li>Premium AI voices</li>
                      <li>Priority processing</li>
                      <li>Advanced analytics</li>
                      <li>24/7 support</li>
                    </ul>
                    <div class="plan-actions">
                      <app-button variant="outline">
                        Change Plan
                      </app-button>
                      <app-button variant="ghost">
                        Cancel Subscription
                      </app-button>
                    </div>
                  </div>
                </app-card>

                <app-card [hoverable]="false">
                  <h3>Payment Method</h3>
                  <div class="payment-method">
                    <svg width="48" height="32" viewBox="0 0 48 32" fill="none">
                      <rect width="48" height="32" rx="4" fill="var(--color-primary-light)"/>
                      <rect x="4" y="8" width="16" height="12" rx="2" fill="var(--color-primary)"/>
                    </svg>
                    <div>
                      <div class="card-info">•••• •••• •••• 4242</div>
                      <div class="card-expiry">Expires 12/25</div>
                    </div>
                    <app-button variant="ghost" size="sm">
                      Update
                    </app-button>
                  </div>
                </app-card>
              </div>

              <div *ngIf="activeTab === 'security'" class="settings-section">
                <app-card [hoverable]="false">
                  <h2>Security Settings</h2>
                  <p class="section-description">Keep your account secure</p>

                  <form class="settings-form">
                    <app-input
                      label="Current Password"
                      type="password"
                      [(ngModel)]="security.currentPassword"
                      name="currentPassword"
                      placeholder="Enter current password"
                    ></app-input>

                    <app-input
                      label="New Password"
                      type="password"
                      [(ngModel)]="security.newPassword"
                      name="newPassword"
                      placeholder="Enter new password"
                    ></app-input>

                    <app-input
                      label="Confirm New Password"
                      type="password"
                      [(ngModel)]="security.confirmPassword"
                      name="confirmPassword"
                      placeholder="Confirm new password"
                    ></app-input>

                    <div class="form-actions">
                      <app-button variant="primary" (click)="updatePassword()">
                        Update Password
                      </app-button>
                    </div>
                  </form>
                </app-card>

                <app-card [hoverable]="false">
                  <h3>Two-Factor Authentication</h3>
                  <p>Add an extra layer of security to your account</p>
                  <div style="margin-top: var(--space-6);">
                    <span class="badge badge-warning">Not Enabled</span>
                    <app-button variant="outline" size="sm" style="margin-left: var(--space-4);">
                      Enable 2FA
                    </app-button>
                  </div>
                </app-card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .settings-page {
      min-height: 100vh;
      background: var(--color-bg-light);
    }

    .settings-nav {
      background: var(--color-surface);
      border-bottom: 1px solid var(--color-border-light);
      padding: var(--space-4) 0;
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .nav-content {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 var(--space-6);
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .logo {
      display: flex;
      align-items: center;
      gap: var(--space-3);
      cursor: pointer;
    }

    .logo-text {
      font-family: var(--font-display);
      font-size: 1.5rem;
      color: var(--color-text-primary);
    }

    .settings-content {
      padding: var(--space-12) 0;
    }

    .settings-header {
      margin-bottom: var(--space-12);
    }

    .settings-header h1 {
      margin-bottom: var(--space-2);
    }

    .settings-header p {
      color: var(--color-text-secondary);
      margin: 0;
    }

    .settings-layout {
      display: grid;
      grid-template-columns: 240px 1fr;
      gap: var(--space-8);
    }

    .settings-sidebar {
      position: sticky;
      top: calc(80px + var(--space-4));
      align-self: start;
    }

    .settings-menu {
      display: flex;
      flex-direction: column;
      gap: var(--space-2);
    }

    .menu-item {
      display: flex;
      align-items: center;
      gap: var(--space-3);
      padding: var(--space-3) var(--space-4);
      background: transparent;
      border: none;
      border-radius: var(--radius-lg);
      color: var(--color-text-secondary);
      font-weight: 500;
      cursor: pointer;
      transition: all var(--transition-fast);
      text-align: left;
      width: 100%;
    }

    .menu-item:hover {
      background: var(--color-bg);
      color: var(--color-text-primary);
    }

    .menu-item.active {
      background: var(--color-primary-light);
      color: var(--color-primary-dark);
    }

    .menu-icon {
      font-size: 1.25rem;
    }

    .settings-section {
      display: flex;
      flex-direction: column;
      gap: var(--space-6);
    }

    .settings-section h2 {
      font-size: 1.5rem;
      margin-bottom: var(--space-2);
    }

    .section-description {
      color: var(--color-text-secondary);
      margin-bottom: var(--space-8);
    }

    .settings-form {
      display: flex;
      flex-direction: column;
      gap: var(--space-6);
    }

    .avatar-section {
      display: flex;
      align-items: center;
      gap: var(--space-6);
      padding: var(--space-6);
      background: var(--color-bg);
      border-radius: var(--radius-lg);
      margin-bottom: var(--space-6);
    }

    .current-avatar {
      width: 80px;
      height: 80px;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 1.75rem;
      font-weight: 600;
    }

    .avatar-section h4 {
      font-family: var(--font-body);
      font-weight: 600;
      font-size: 1rem;
      margin-bottom: var(--space-2);
    }

    .avatar-section p {
      font-size: 0.875rem;
      color: var(--color-text-tertiary);
      margin-bottom: var(--space-3);
    }

    .slider-container {
      display: flex;
      align-items: center;
      gap: var(--space-4);
    }

    .slider {
      flex: 1;
      height: 6px;
      border-radius: var(--radius-full);
      background: var(--color-border-light);
      outline: none;
      appearance: none;
    }

    .slider::-webkit-slider-thumb {
      appearance: none;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      background: var(--color-primary);
      cursor: pointer;
      box-shadow: var(--shadow-sm);
    }

    .slider::-moz-range-thumb {
      width: 18px;
      height: 18px;
      border-radius: 50%;
      background: var(--color-primary);
      cursor: pointer;
      border: none;
      box-shadow: var(--shadow-sm);
    }

    .slider-value {
      min-width: 48px;
      font-weight: 600;
      color: var(--color-text-primary);
    }

    .checkbox-group {
      display: flex;
      flex-direction: column;
      gap: var(--space-4);
    }

    .checkbox-label {
      display: flex;
      align-items: flex-start;
      gap: var(--space-3);
      cursor: pointer;
    }

    .checkbox-label input[type="checkbox"] {
      margin-top: 2px;
      cursor: pointer;
    }

    .checkbox-label span {
      font-weight: 500;
    }

    .checkbox-label p {
      font-size: 0.875rem;
      color: var(--color-text-tertiary);
      margin: var(--space-1) 0 0 0;
    }

    .form-actions {
      display: flex;
      justify-content: flex-start;
      gap: var(--space-3);
      padding-top: var(--space-6);
      border-top: 1px solid var(--color-border-light);
    }

    .preview-card {
      background: var(--color-bg);
    }

    .preview-card h3 {
      font-family: var(--font-body);
      font-weight: 600;
      margin-bottom: var(--space-2);
    }

    .preview-card p {
      margin-bottom: var(--space-6);
    }

    .notification-groups {
      display: flex;
      flex-direction: column;
      gap: var(--space-8);
    }

    .notification-group h4 {
      font-family: var(--font-body);
      font-weight: 600;
      margin-bottom: var(--space-4);
      padding-bottom: var(--space-3);
      border-bottom: 1px solid var(--color-border-light);
    }

    .notification-group .checkbox-label {
      padding: var(--space-4);
      border-radius: var(--radius-lg);
      transition: background var(--transition-fast);
    }

    .notification-group .checkbox-label:hover {
      background: var(--color-bg);
    }

    .current-plan {
      padding: var(--space-6);
      background: linear-gradient(135deg, var(--color-primary-light), var(--color-accent-light));
      border-radius: var(--radius-lg);
      margin-bottom: var(--space-6);
    }

    .plan-badge {
      margin-bottom: var(--space-4);
    }

    .current-plan h3 {
      font-family: var(--font-body);
      font-weight: 600;
      margin-bottom: var(--space-3);
    }

    .plan-price {
      font-size: 2.5rem;
      font-family: var(--font-display);
      margin-bottom: var(--space-6);
    }

    .plan-price span {
      font-size: 1rem;
      color: var(--color-text-secondary);
      font-family: var(--font-body);
    }

    .plan-features {
      list-style: none;
      margin-bottom: var(--space-6);
    }

    .plan-features li {
      padding: var(--space-2) 0;
      color: var(--color-text-secondary);
    }

    .plan-features li::before {
      content: '✓';
      color: var(--color-primary);
      font-weight: bold;
      margin-right: var(--space-3);
    }

    .plan-actions {
      display: flex;
      gap: var(--space-3);
    }

    .payment-method {
      display: flex;
      align-items: center;
      gap: var(--space-4);
      padding: var(--space-6);
      background: var(--color-bg);
      border-radius: var(--radius-lg);
      margin-top: var(--space-6);
    }

    .payment-method > div:nth-child(2) {
      flex: 1;
    }

    .card-info {
      font-weight: 600;
      margin-bottom: var(--space-1);
    }

    .card-expiry {
      font-size: 0.875rem;
      color: var(--color-text-tertiary);
    }

    @media (max-width: 1024px) {
      .settings-layout {
        grid-template-columns: 1fr;
      }

      .settings-sidebar {
        position: static;
      }

      .settings-menu {
        flex-direction: row;
        overflow-x: auto;
      }

      .menu-item {
        white-space: nowrap;
      }
    }

    @media (max-width: 768px) {
      .avatar-section {
        flex-direction: column;
        text-align: center;
      }

      .plan-actions {
        flex-direction: column;
      }

      .payment-method {
        flex-wrap: wrap;
      }
    }
  `]
})
export class SettingsComponent {
  activeTab: string = 'profile';

  tabs = [
    { id: 'profile', label: 'Profile', icon: '👤' },
    { id: 'audio', label: 'Audio', icon: '🎙️' },
    { id: 'notifications', label: 'Notifications', icon: '🔔' },
    { id: 'billing', label: 'Billing', icon: '💳' },
    { id: 'security', label: 'Security', icon: '🔒' }
  ];

  profile = {
    name: 'John Doe',
    email: 'john@example.com',
    company: 'Acme Inc'
  };

  audioSettings = {
    voice: 'emma',
    speed: 1.0,
    language: 'en-US',
    addIntro: true,
    addOutro: true
  };

  notifications = {
    episodeComplete: true,
    weeklyDigest: true,
    productUpdates: false,
    tips: true
  };

  security = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  };

  constructor(private router: Router) {}

  saveProfile(): void {
    console.log('Saving profile:', this.profile);
  }

  saveAudioSettings(): void {
    console.log('Saving audio settings:', this.audioSettings);
  }

  saveNotifications(): void {
    console.log('Saving notifications:', this.notifications);
  }

  updatePassword(): void {
    console.log('Updating password');
  }

  navigateTo(route: string): void {
    this.router.navigate([route]);
  }
}
