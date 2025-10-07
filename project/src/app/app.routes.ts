import { Routes } from '@angular/router';
import { LandingComponent } from './pages/landing.component';
import { LoginComponent } from './pages/auth/login.component';
import { SignupComponent } from './pages/auth/signup.component';
import { ForgotPasswordComponent } from './pages/auth/forgot-password.component';
import { DashboardComponent } from './pages/dashboard.component';
import { EpisodesComponent } from './pages/episodes.component';
import { SettingsComponent } from './pages/settings.component';
import { NotFoundComponent } from './pages/not-found.component';

export const routes: Routes = [
  {
    path: '',
    component: LandingComponent,
    title: 'DocCast - Transform Documents into Podcasts'
  },
  {
    path: 'login',
    component: LoginComponent,
    title: 'Login - DocCast'
  },
  {
    path: 'signup',
    component: SignupComponent,
    title: 'Sign Up - DocCast'
  },
  {
    path: 'forgot-password',
    component: ForgotPasswordComponent,
    title: 'Reset Password - DocCast'
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
    title: 'Dashboard - DocCast'
  },
  {
    path: 'episodes/:id',
    component: EpisodesComponent,
    title: 'Episodes - DocCast'
  },
  {
    path: 'settings',
    component: SettingsComponent,
    title: 'Settings - DocCast'
  },
  {
    path: '**',
    component: NotFoundComponent,
    title: '404 - Page Not Found'
  }
];
