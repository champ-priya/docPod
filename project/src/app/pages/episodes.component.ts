import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonComponent } from '../shared/button.component';
import { CardComponent } from '../shared/card.component';

interface Episode {
  id: string;
  title: string;
  duration: string;
  createdAt: Date;
  audioUrl: string;
}

@Component({
  selector: 'app-episodes',
  standalone: true,
  imports: [CommonModule, ButtonComponent, CardComponent],
  template: `
    <div class="episodes-page">
      <nav class="episodes-nav">
        <div class="nav-content">
          <div class="nav-left">
            <button class="back-button" (click)="goBack()">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 4l-6 6 6 6"/>
              </svg>
              Back to Dashboard
            </button>
          </div>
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
        </div>
      </nav>

      <div class="episodes-content">
        <div class="container">
          <div class="episodes-header">
            <div class="doc-info">
              <div class="doc-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <rect width="48" height="48" rx="12" fill="#E8D0F5"/>
                  <path d="M18 15h12v18h-12z" fill="#B87FCE"/>
                </svg>
              </div>
              <div>
                <h1>Q4_2024_Financial_Report.pdf</h1>
                <p>3 episodes • 45 minutes total</p>
              </div>
            </div>
            <div class="header-actions">
              <app-button variant="outline" size="sm">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M8 2v12M2 8h12"/>
                </svg>
                Regenerate
              </app-button>
              <app-button variant="primary" size="sm">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M8 2v12M12 6l-4-4-4 4"/>
                </svg>
                Download All
              </app-button>
            </div>
          </div>

          <div class="player-card" *ngIf="currentEpisode">
            <app-card [hoverable]="false">
              <div class="player-header">
                <h3>Now Playing</h3>
                <div class="player-actions">
                  <button class="icon-button" title="Share">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2">
                      <circle cx="15" cy="5" r="2"/>
                      <circle cx="5" cy="10" r="2"/>
                      <circle cx="15" cy="15" r="2"/>
                      <line x1="7" y1="9" x2="13" y2="6"/>
                      <line x1="7" y1="11" x2="13" y2="14"/>
                    </svg>
                  </button>
                  <button class="icon-button" title="Download">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M10 2v12M6 10l4 4 4-4M2 16h16"/>
                    </svg>
                  </button>
                </div>
              </div>

              <div class="episode-title">
                <h2>{{ currentEpisode.title }}</h2>
                <span class="episode-duration">{{ currentEpisode.duration }}</span>
              </div>

              <div class="waveform">
                <div class="wave-bar" *ngFor="let height of waveformHeights" [style.height.%]="height"></div>
              </div>

              <div class="progress-bar">
                <div class="progress-fill" [style.width.%]="progress"></div>
                <div class="progress-handle" [style.left.%]="progress"></div>
              </div>

              <div class="time-labels">
                <span>{{ currentTime }}</span>
                <span>{{ currentEpisode.duration }}</span>
              </div>

              <div class="player-controls">
                <button class="icon-button">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M11 5L6 9H2v6h4l5 4V5z"/>
                    <path d="M15.54 8.46a5 5 0 010 7.07"/>
                  </svg>
                </button>

                <button class="control-button" (click)="skipBackward()">
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="currentColor">
                    <path d="M14 7l-7 7 7 7V7z"/>
                    <path d="M21 7l-7 7 7 7V7z"/>
                  </svg>
                </button>

                <button class="play-button" (click)="togglePlay()">
                  <svg *ngIf="!isPlaying" width="32" height="32" viewBox="0 0 32 32" fill="currentColor">
                    <path d="M10 8l16 8-16 8V8z"/>
                  </svg>
                  <svg *ngIf="isPlaying" width="32" height="32" viewBox="0 0 32 32" fill="currentColor">
                    <rect x="10" y="8" width="4" height="16"/>
                    <rect x="18" y="8" width="4" height="16"/>
                  </svg>
                </button>

                <button class="control-button" (click)="skipForward()">
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="currentColor">
                    <path d="M14 7l7 7-7 7V7z"/>
                    <path d="M7 7l7 7-7 7V7z"/>
                  </svg>
                </button>

                <div class="speed-control">
                  <button class="icon-button speed-button" (click)="toggleSpeed()">
                    {{ playbackSpeed }}x
                  </button>
                </div>
              </div>
            </app-card>
          </div>

          <div class="episodes-list">
            <h3>All Episodes</h3>
            <div class="episodes-grid">
              <app-card *ngFor="let episode of episodes; let i = index" class="episode-card"
                        [class.active]="currentEpisode?.id === episode.id"
                        (click)="selectEpisode(episode)">
                <div class="episode-number">{{ i + 1 }}</div>
                <div class="episode-info">
                  <h4>{{ episode.title }}</h4>
                  <div class="episode-meta">
                    <span class="meta-item">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5">
                        <circle cx="7" cy="7" r="5"/>
                        <path d="M7 3v4l3 2"/>
                      </svg>
                      {{ episode.duration }}
                    </span>
                    <span class="meta-item">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5">
                        <rect x="2" y="3" width="10" height="8" rx="1"/>
                        <path d="M2 6h10"/>
                      </svg>
                      {{ formatDate(episode.createdAt) }}
                    </span>
                  </div>
                </div>
                <div class="episode-actions">
                  <button class="icon-button" (click)="downloadEpisode(episode); $event.stopPropagation()">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M9 2v10M5 8l4 4 4-4M2 14h14"/>
                    </svg>
                  </button>
                </div>
              </app-card>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .episodes-page {
      min-height: 100vh;
      background: var(--color-bg-light);
    }

    .episodes-nav {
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

    .back-button {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      background: transparent;
      border: none;
      color: var(--color-text-secondary);
      font-weight: 500;
      cursor: pointer;
      padding: var(--space-2) var(--space-3);
      border-radius: var(--radius-md);
      transition: all var(--transition-fast);
    }

    .back-button:hover {
      background: var(--color-bg);
      color: var(--color-text-primary);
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

    .episodes-content {
      padding: var(--space-12) 0;
    }

    .episodes-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: var(--space-12);
      gap: var(--space-6);
      flex-wrap: wrap;
    }

    .doc-info {
      display: flex;
      align-items: center;
      gap: var(--space-4);
    }

    .doc-info h1 {
      font-size: 1.75rem;
      margin-bottom: var(--space-2);
    }

    .doc-info p {
      color: var(--color-text-secondary);
      margin: 0;
    }

    .header-actions {
      display: flex;
      gap: var(--space-3);
    }

    .player-card {
      margin-bottom: var(--space-12);
    }

    .player-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: var(--space-6);
    }

    .player-header h3 {
      font-family: var(--font-body);
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--color-text-tertiary);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin: 0;
    }

    .player-actions {
      display: flex;
      gap: var(--space-2);
    }

    .icon-button {
      background: transparent;
      border: none;
      color: var(--color-text-tertiary);
      cursor: pointer;
      padding: var(--space-2);
      border-radius: var(--radius-md);
      transition: all var(--transition-fast);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .icon-button:hover {
      background: var(--color-bg);
      color: var(--color-text-primary);
    }

    .episode-title {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: var(--space-4);
      margin-bottom: var(--space-8);
    }

    .episode-title h2 {
      font-size: 1.5rem;
      margin: 0;
    }

    .episode-duration {
      color: var(--color-text-tertiary);
      font-size: 0.875rem;
      white-space: nowrap;
    }

    .waveform {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 80px;
      gap: 2px;
      margin-bottom: var(--space-6);
    }

    .wave-bar {
      flex: 1;
      background: var(--color-primary-light);
      border-radius: 2px;
      min-height: 20%;
      transition: all var(--transition-fast);
    }

    .wave-bar:hover {
      background: var(--color-primary);
    }

    .progress-bar {
      position: relative;
      height: 6px;
      background: var(--color-border-light);
      border-radius: var(--radius-full);
      margin-bottom: var(--space-3);
      cursor: pointer;
    }

    .progress-fill {
      position: absolute;
      top: 0;
      left: 0;
      height: 100%;
      background: linear-gradient(90deg, var(--color-primary), var(--color-accent));
      border-radius: var(--radius-full);
      transition: width 0.1s linear;
    }

    .progress-handle {
      position: absolute;
      top: 50%;
      transform: translate(-50%, -50%);
      width: 16px;
      height: 16px;
      background: var(--color-surface);
      border: 2px solid var(--color-primary);
      border-radius: 50%;
      box-shadow: var(--shadow-sm);
      transition: left 0.1s linear;
    }

    .time-labels {
      display: flex;
      justify-content: space-between;
      font-size: 0.875rem;
      color: var(--color-text-tertiary);
      margin-bottom: var(--space-8);
    }

    .player-controls {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: var(--space-6);
    }

    .control-button {
      background: transparent;
      border: none;
      color: var(--color-text-primary);
      cursor: pointer;
      padding: var(--space-2);
      border-radius: var(--radius-md);
      transition: all var(--transition-fast);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .control-button:hover {
      background: var(--color-bg);
      transform: scale(1.1);
    }

    .play-button {
      width: 72px;
      height: 72px;
      background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
      border: none;
      border-radius: 50%;
      color: white;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: var(--shadow-md);
      transition: all var(--transition-base);
    }

    .play-button:hover {
      box-shadow: var(--shadow-lg);
      transform: scale(1.05);
    }

    .speed-button {
      font-weight: 600;
      min-width: 48px;
    }

    .episodes-list {
      margin-top: var(--space-12);
    }

    .episodes-list > h3 {
      font-family: var(--font-body);
      font-weight: 600;
      margin-bottom: var(--space-6);
    }

    .episodes-grid {
      display: flex;
      flex-direction: column;
      gap: var(--space-4);
    }

    .episode-card {
      display: flex;
      align-items: center;
      gap: var(--space-4);
      cursor: pointer;
      transition: all var(--transition-base);
      padding: var(--space-6);
    }

    .episode-card:hover {
      transform: translateX(4px);
    }

    .episode-card.active {
      background: var(--color-primary-light);
      border-color: var(--color-primary);
    }

    .episode-number {
      width: 40px;
      height: 40px;
      background: var(--color-bg);
      border-radius: var(--radius-md);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      color: var(--color-text-secondary);
      flex-shrink: 0;
    }

    .episode-card.active .episode-number {
      background: var(--color-primary);
      color: white;
    }

    .episode-info {
      flex: 1;
      min-width: 0;
    }

    .episode-info h4 {
      font-family: var(--font-body);
      font-weight: 600;
      font-size: 1rem;
      margin-bottom: var(--space-2);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .episode-meta {
      display: flex;
      gap: var(--space-4);
    }

    .meta-item {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      font-size: 0.875rem;
      color: var(--color-text-tertiary);
    }

    .episode-actions {
      display: flex;
      gap: var(--space-2);
    }

    @media (max-width: 768px) {
      .episodes-header {
        flex-direction: column;
        align-items: stretch;
      }

      .doc-info {
        flex-direction: column;
        align-items: flex-start;
      }

      .header-actions {
        width: 100%;
      }

      .header-actions button {
        flex: 1;
      }

      .player-controls {
        gap: var(--space-4);
      }

      .play-button {
        width: 64px;
        height: 64px;
      }

      .episode-title {
        flex-direction: column;
        align-items: flex-start;
      }
    }
  `]
})
export class EpisodesComponent implements OnInit {
  documentId: string = '';
  isPlaying: boolean = false;
  progress: number = 35;
  currentTime: string = '5:12';
  playbackSpeed: number = 1.0;

  waveformHeights: number[] = Array.from({ length: 60 }, () => Math.random() * 80 + 20);

  episodes: Episode[] = [
    {
      id: '1',
      title: 'Introduction and Executive Summary',
      duration: '12:34',
      createdAt: new Date('2024-01-15'),
      audioUrl: ''
    },
    {
      id: '2',
      title: 'Q4 Financial Performance Overview',
      duration: '18:45',
      createdAt: new Date('2024-01-15'),
      audioUrl: ''
    },
    {
      id: '3',
      title: 'Strategic Initiatives and Future Outlook',
      duration: '14:22',
      createdAt: new Date('2024-01-15'),
      audioUrl: ''
    }
  ];

  currentEpisode: Episode | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.documentId = this.route.snapshot.params['id'];
    if (this.episodes.length > 0) {
      this.currentEpisode = this.episodes[0];
    }
  }

  togglePlay(): void {
    this.isPlaying = !this.isPlaying;
  }

  skipBackward(): void {
    this.progress = Math.max(0, this.progress - 5);
  }

  skipForward(): void {
    this.progress = Math.min(100, this.progress + 5);
  }

  toggleSpeed(): void {
    const speeds = [1.0, 1.25, 1.5, 2.0];
    const currentIndex = speeds.indexOf(this.playbackSpeed);
    this.playbackSpeed = speeds[(currentIndex + 1) % speeds.length];
  }

  selectEpisode(episode: Episode): void {
    this.currentEpisode = episode;
    this.progress = 0;
    this.currentTime = '0:00';
    this.isPlaying = false;
  }

  downloadEpisode(episode: Episode): void {
    console.log('Downloading episode:', episode.title);
  }

  formatDate(date: Date): string {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  goBack(): void {
    this.router.navigate(['/dashboard']);
  }

  navigateTo(route: string): void {
    this.router.navigate([route]);
  }
}
