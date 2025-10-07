import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ButtonComponent } from '../shared/button.component';
import { CardComponent } from '../shared/card.component';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, ButtonComponent, CardComponent],
  template: `
    <div class="landing">
      <nav class="navbar">
        <div class="container navbar-content">
          <div class="logo">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="14" fill="url(#gradient1)" />
              <path d="M12 10h8v12h-8z" fill="white" opacity="0.9" />
              <defs>
                <linearGradient id="gradient1" x1="0" y1="0" x2="32" y2="32">
                  <stop offset="0%" stop-color="#D4A5E8" />
                  <stop offset="100%" stop-color="#A5D8E8" />
                </linearGradient>
              </defs>
            </svg>
            <span class="logo-text">DocCast</span>
          </div>
          <div class="nav-links">
            <a (click)="navigateTo('/login')" class="nav-link">Login</a>
            <app-button variant="primary" size="sm" (click)="navigateTo('/signup')">
              Get Started
            </app-button>
          </div>
        </div>
      </nav>

      <section class="hero">
        <div class="container">
          <div class="hero-content">
            <div class="hero-badge">
              <span class="badge badge-primary">Trusted by 10,000+ Professionals</span>
            </div>
            <h1 class="hero-title">
              Turn documents into dialogue.
              <span class="gradient-text">Your knowledge, reimagined as podcasts.</span>
            </h1>
            <p class="hero-description">
              Transform PDFs, Word documents, CSVs, and long-form text into polished,
              episodic podcasts with AI narration. Perfect for executives, thought leaders,
              and senior professionals.
            </p>
            <div class="hero-cta">
              <app-button variant="primary" size="lg" (click)="navigateTo('/signup')">
                Start Creating Free
              </app-button>
              <app-button variant="outline" size="lg" (click)="scrollTo('features')">
                See How It Works
              </app-button>
            </div>
          </div>
          <div class="hero-visual">
            <div class="visual-card card-glass">
              <div class="visual-mockup">
                <div class="mockup-header">
                  <div class="mockup-dots">
                    <span></span><span></span><span></span>
                  </div>
                </div>
                <div class="mockup-content">
                  <div class="mockup-file">
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                      <rect width="40" height="40" rx="8" fill="#E8D0F5"/>
                      <path d="M15 12h10v16h-10z" fill="#B87FCE"/>
                    </svg>
                    <span>Annual_Report.pdf</span>
                  </div>
                  <div class="mockup-arrow">→</div>
                  <div class="mockup-podcast">
                    <div class="podcast-waves">
                      <span style="height: 60%"></span>
                      <span style="height: 80%"></span>
                      <span style="height: 100%"></span>
                      <span style="height: 70%"></span>
                      <span style="height: 90%"></span>
                    </div>
                    <span>Episode 1: Q4 Results</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" class="features">
        <div class="container">
          <div class="section-header">
            <h2>Everything you need to create premium podcasts</h2>
            <p>Professional-grade features designed for executives and thought leaders</p>
          </div>
          <div class="features-grid">
            <app-card *ngFor="let feature of features">
              <div class="feature-icon">{{ feature.icon }}</div>
              <h3>{{ feature.title }}</h3>
              <p>{{ feature.description }}</p>
            </app-card>
          </div>
        </div>
      </section>

      <section class="use-cases">
        <div class="container">
          <div class="section-header">
            <h2>Trusted by industry leaders</h2>
            <p>See how professionals transform their documents into engaging audio content</p>
          </div>
          <div class="use-cases-grid">
            <app-card *ngFor="let useCase of useCases" variant="glass">
              <div class="use-case-content">
                <h4>{{ useCase.title }}</h4>
                <p>{{ useCase.description }}</p>
                <div class="use-case-meta">
                  <span class="badge badge-success">{{ useCase.category }}</span>
                </div>
              </div>
            </app-card>
          </div>
        </div>
      </section>

      <section class="testimonials">
        <div class="container">
          <div class="section-header">
            <h2>What our users say</h2>
          </div>
          <div class="testimonials-grid">
            <app-card *ngFor="let testimonial of testimonials" variant="glass">
              <div class="testimonial-content">
                <div class="testimonial-stars">★★★★★</div>
                <p class="testimonial-text">"{{ testimonial.text }}"</p>
                <div class="testimonial-author">
                  <div class="author-avatar">{{ testimonial.initials }}</div>
                  <div>
                    <div class="author-name">{{ testimonial.name }}</div>
                    <div class="author-role">{{ testimonial.role }}</div>
                  </div>
                </div>
              </div>
            </app-card>
          </div>
        </div>
      </section>

      <section class="cta-section">
        <div class="container">
          <div class="cta-content">
            <h2>Ready to transform your documents?</h2>
            <p>Join thousands of professionals creating premium podcast content</p>
            <app-button variant="primary" size="lg" (click)="navigateTo('/signup')">
              Get Started Today
            </app-button>
          </div>
        </div>
      </section>

      <footer class="footer">
        <div class="container">
          <div class="footer-content">
            <div class="footer-brand">
              <div class="logo">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <circle cx="16" cy="16" r="14" fill="url(#gradient2)" />
                  <path d="M12 10h8v12h-8z" fill="white" opacity="0.9" />
                  <defs>
                    <linearGradient id="gradient2" x1="0" y1="0" x2="32" y2="32">
                      <stop offset="0%" stop-color="#D4A5E8" />
                      <stop offset="100%" stop-color="#A5D8E8" />
                    </linearGradient>
                  </defs>
                </svg>
                <span class="logo-text">DocCast</span>
              </div>
              <p>Transform documents into dialogue</p>
            </div>
            <div class="footer-links">
              <div class="footer-column">
                <h4>Product</h4>
                <a href="#">Features</a>
                <a href="#">Pricing</a>
                <a href="#">Use Cases</a>
              </div>
              <div class="footer-column">
                <h4>Company</h4>
                <a href="#">About</a>
                <a href="#">Blog</a>
                <a href="#">Careers</a>
              </div>
              <div class="footer-column">
                <h4>Support</h4>
                <a href="#">Help Center</a>
                <a href="#">Contact</a>
                <a href="#">Privacy</a>
              </div>
            </div>
          </div>
          <div class="footer-bottom">
            <p>&copy; 2025 DocCast. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  `,
  styles: [`
    .landing {
      min-height: 100vh;
    }

    .navbar {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      background: rgba(255, 255, 255, 0.9);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid var(--color-border-light);
      z-index: 100;
      padding: var(--space-4) 0;
    }

    .navbar-content {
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

    .nav-links {
      display: flex;
      align-items: center;
      gap: var(--space-6);
    }

    .nav-link {
      color: var(--color-text-secondary);
      font-weight: 500;
      cursor: pointer;
      transition: color var(--transition-fast);
    }

    .nav-link:hover {
      color: var(--color-text-primary);
    }

    .hero {
      padding: calc(80px + var(--space-24)) 0 var(--space-24);
      position: relative;
      overflow: hidden;
    }

    .hero::before {
      content: '';
      position: absolute;
      top: -50%;
      right: -20%;
      width: 80%;
      height: 150%;
      background: radial-gradient(circle, rgba(212, 165, 232, 0.1) 0%, transparent 70%);
      pointer-events: none;
    }

    .hero-content {
      max-width: 720px;
      position: relative;
      z-index: 1;
    }

    .hero-badge {
      margin-bottom: var(--space-6);
      animation: fadeInUp 0.6s ease-out;
    }

    .hero-title {
      animation: fadeInUp 0.6s ease-out 0.1s backwards;
    }

    .gradient-text {
      background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
      display: block;
    }

    .hero-description {
      font-size: 1.125rem;
      line-height: 1.75;
      max-width: 600px;
      animation: fadeInUp 0.6s ease-out 0.2s backwards;
    }

    .hero-cta {
      display: flex;
      gap: var(--space-4);
      flex-wrap: wrap;
      animation: fadeInUp 0.6s ease-out 0.3s backwards;
    }

    .hero-visual {
      margin-top: var(--space-16);
      animation: fadeInUp 0.6s ease-out 0.4s backwards;
    }

    .visual-card {
      padding: 0;
      overflow: hidden;
    }

    .visual-mockup {
      padding: var(--space-6);
    }

    .mockup-header {
      display: flex;
      align-items: center;
      margin-bottom: var(--space-6);
    }

    .mockup-dots {
      display: flex;
      gap: var(--space-2);
    }

    .mockup-dots span {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: var(--color-border);
    }

    .mockup-content {
      display: flex;
      align-items: center;
      justify-content: space-around;
      gap: var(--space-4);
      flex-wrap: wrap;
    }

    .mockup-file,
    .mockup-podcast {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--space-3);
      padding: var(--space-4);
      background: var(--color-surface);
      border-radius: var(--radius-lg);
      border: 1px solid var(--color-border-light);
    }

    .mockup-arrow {
      font-size: 2rem;
      color: var(--color-primary);
    }

    .podcast-waves {
      display: flex;
      align-items: center;
      gap: 4px;
      height: 40px;
    }

    .podcast-waves span {
      width: 4px;
      background: var(--color-accent);
      border-radius: 2px;
      animation: wave 1s ease-in-out infinite;
    }

    .podcast-waves span:nth-child(2) { animation-delay: 0.1s; }
    .podcast-waves span:nth-child(3) { animation-delay: 0.2s; }
    .podcast-waves span:nth-child(4) { animation-delay: 0.3s; }
    .podcast-waves span:nth-child(5) { animation-delay: 0.4s; }

    @keyframes wave {
      0%, 100% { transform: scaleY(0.5); }
      50% { transform: scaleY(1); }
    }

    .features,
    .use-cases,
    .testimonials {
      padding: var(--space-24) 0;
    }

    .section-header {
      text-align: center;
      max-width: 720px;
      margin: 0 auto var(--space-16);
    }

    .section-header h2 {
      margin-bottom: var(--space-4);
    }

    .section-header p {
      font-size: 1.125rem;
      color: var(--color-text-secondary);
    }

    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: var(--space-8);
    }

    .feature-icon {
      font-size: 2.5rem;
      margin-bottom: var(--space-4);
    }

    .use-cases-grid,
    .testimonials-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: var(--space-6);
    }

    .use-case-content h4 {
      font-family: var(--font-body);
      font-weight: 600;
      margin-bottom: var(--space-3);
    }

    .use-case-meta {
      margin-top: var(--space-4);
    }

    .testimonial-stars {
      color: #FFD700;
      font-size: 1.25rem;
      margin-bottom: var(--space-3);
    }

    .testimonial-text {
      font-style: italic;
      margin-bottom: var(--space-6);
      line-height: 1.75;
    }

    .testimonial-author {
      display: flex;
      align-items: center;
      gap: var(--space-3);
    }

    .author-avatar {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: 600;
    }

    .author-name {
      font-weight: 600;
      color: var(--color-text-primary);
    }

    .author-role {
      font-size: 0.875rem;
      color: var(--color-text-tertiary);
    }

    .cta-section {
      padding: var(--space-24) 0;
      background: linear-gradient(135deg, var(--color-primary-light), var(--color-accent-light));
    }

    .cta-content {
      text-align: center;
      max-width: 720px;
      margin: 0 auto;
    }

    .cta-content h2 {
      margin-bottom: var(--space-4);
    }

    .cta-content p {
      font-size: 1.125rem;
      margin-bottom: var(--space-8);
    }

    .footer {
      background: var(--color-surface);
      border-top: 1px solid var(--color-border-light);
      padding: var(--space-16) 0 var(--space-8);
    }

    .footer-content {
      display: grid;
      grid-template-columns: 2fr 3fr;
      gap: var(--space-12);
      margin-bottom: var(--space-12);
    }

    .footer-brand p {
      color: var(--color-text-secondary);
      margin-top: var(--space-4);
    }

    .footer-links {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: var(--space-8);
    }

    .footer-column h4 {
      font-family: var(--font-body);
      font-weight: 600;
      font-size: 0.875rem;
      margin-bottom: var(--space-4);
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .footer-column a {
      display: block;
      color: var(--color-text-secondary);
      margin-bottom: var(--space-3);
      transition: color var(--transition-fast);
    }

    .footer-column a:hover {
      color: var(--color-text-primary);
    }

    .footer-bottom {
      text-align: center;
      padding-top: var(--space-8);
      border-top: 1px solid var(--color-border-light);
    }

    .footer-bottom p {
      color: var(--color-text-tertiary);
      font-size: 0.875rem;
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

    @media (max-width: 768px) {
      .hero-cta {
        flex-direction: column;
      }

      .features-grid,
      .use-cases-grid,
      .testimonials-grid {
        grid-template-columns: 1fr;
      }

      .footer-content {
        grid-template-columns: 1fr;
        gap: var(--space-8);
      }

      .footer-links {
        grid-template-columns: 1fr;
      }

      .nav-links {
        gap: var(--space-4);
      }
    }
  `]
})
export class LandingComponent {
  constructor(private router: Router) {}

  features = [
    {
      icon: '📄',
      title: 'Multi-Format Support',
      description: 'Upload PDFs, Word documents, CSVs, and text files. We handle all the conversion automatically.'
    },
    {
      icon: '🎙️',
      title: 'AI Narration',
      description: 'Choose from premium AI voices that sound natural and professional. Multiple languages supported.'
    },
    {
      icon: '🎵',
      title: 'Episodic Structure',
      description: 'Automatically break long documents into digestible episodes with smart chapter detection.'
    },
    {
      icon: '⚡',
      title: 'Lightning Fast',
      description: 'Generate professional podcasts in minutes, not hours. Optimized for large documents.'
    },
    {
      icon: '🎨',
      title: 'Customization',
      description: 'Adjust voice, speed, tone, and pacing. Add intro/outro music and custom branding.'
    },
    {
      icon: '📊',
      title: 'Analytics',
      description: 'Track engagement, listening time, and audience insights for your podcast content.'
    }
  ];

  useCases = [
    {
      title: 'Annual Reports to Audio Briefings',
      description: 'Transform lengthy annual reports into executive briefings your team can listen to on the go.',
      category: 'Corporate'
    },
    {
      title: 'Research Papers Made Accessible',
      description: 'Convert academic research into podcast episodes for broader audience reach.',
      category: 'Education'
    },
    {
      title: 'Newsletter to Podcast Pipeline',
      description: 'Repurpose written newsletters into audio format for multi-channel content distribution.',
      category: 'Marketing'
    }
  ];

  testimonials = [
    {
      text: 'DocCast transformed how our executive team consumes information. We now turn board reports into audio briefings.',
      name: 'Sarah Chen',
      role: 'CEO, TechVentures',
      initials: 'SC'
    },
    {
      text: 'As a researcher, this tool helps me reach audiences who prefer audio. The quality is exceptional.',
      name: 'Dr. Michael Ross',
      role: 'Professor, MIT',
      initials: 'MR'
    },
    {
      text: 'Our content team uses DocCast to repurpose blog posts into podcast episodes. It\'s a game changer.',
      name: 'Emily Watson',
      role: 'Content Director, MediaCo',
      initials: 'EW'
    }
  ];

  navigateTo(route: string): void {
    this.router.navigate([route]);
  }

  scrollTo(sectionId: string): void {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  }
}
