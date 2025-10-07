import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ButtonComponent } from '../shared/button.component';
import { CardComponent } from '../shared/card.component';
import { ModalComponent } from '../shared/modal.component';

interface Document {
  id: string;
  name: string;
  type: string;
  size: string;
  uploadedAt: Date;
  status: 'processing' | 'ready' | 'error';
  episodesCount: number;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, ButtonComponent, CardComponent, ModalComponent],
  template: `
    <div class="dashboard">
      <nav class="dashboard-nav">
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
          <div class="nav-actions">
            <app-button variant="ghost" size="sm" (click)="navigateTo('/settings')">
              Settings
            </app-button>
            <div class="user-menu" (click)="toggleUserMenu()">
              <div class="avatar">JD</div>
              <div *ngIf="showUserMenu" class="user-dropdown">
                <a (click)="navigateTo('/settings')">Account Settings</a>
                <a (click)="logout()">Logout</a>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div class="dashboard-content">
        <div class="container">
          <div class="dashboard-header">
            <div>
              <h1>Your Documents</h1>
              <p>Upload documents and transform them into podcasts</p>
            </div>
            <app-button variant="primary" size="lg" (click)="openUploadModal()">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M10 4v12M4 10h12" />
              </svg>
              Upload Document
            </app-button>
          </div>

          <div *ngIf="documents.length === 0" class="empty-state">
            <div class="empty-illustration">
              <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
                <circle cx="60" cy="60" r="50" fill="var(--color-primary-light)" opacity="0.3"/>
                <rect x="40" y="30" width="40" height="60" rx="4" fill="var(--color-primary)" opacity="0.6"/>
                <line x1="50" y1="45" x2="70" y2="45" stroke="white" stroke-width="2"/>
                <line x1="50" y1="55" x2="70" y2="55" stroke="white" stroke-width="2"/>
                <line x1="50" y1="65" x2="65" y2="65" stroke="white" stroke-width="2"/>
              </svg>
            </div>
            <h3>No documents yet</h3>
            <p>Upload your first document to get started with podcast generation</p>
            <app-button variant="primary" (click)="openUploadModal()">
              Upload Your First Document
            </app-button>
          </div>

          <div *ngIf="documents.length > 0" class="documents-grid">
            <app-card *ngFor="let doc of documents" class="document-card">
              <div class="document-header">
                <div class="document-icon">
                  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                    <rect width="40" height="40" rx="8" [attr.fill]="getDocColor(doc.type)"/>
                    <path d="M15 12h10v16h-10z" [attr.fill]="getDocIconColor(doc.type)"/>
                  </svg>
                </div>
                <div class="document-status">
                  <span [class]="'badge badge-' + getStatusClass(doc.status)">
                    {{ doc.status }}
                  </span>
                </div>
              </div>

              <h3 class="document-name">{{ doc.name }}</h3>

              <div class="document-meta">
                <span class="meta-item">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5">
                    <rect x="2" y="2" width="12" height="12" rx="2"/>
                  </svg>
                  {{ doc.type }}
                </span>
                <span class="meta-item">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5">
                    <circle cx="8" cy="8" r="6"/>
                  </svg>
                  {{ doc.size }}
                </span>
              </div>

              <div class="document-footer">
                <div class="episodes-info" *ngIf="doc.status === 'ready'">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5">
                    <circle cx="9" cy="9" r="7"/>
                    <polygon points="7,6 7,12 12,9" fill="currentColor"/>
                  </svg>
                  <span>{{ doc.episodesCount }} episodes</span>
                </div>
                <div class="document-actions">
                  <app-button
                    *ngIf="doc.status === 'ready'"
                    variant="accent"
                    size="sm"
                    (click)="viewEpisodes(doc.id)"
                  >
                    View Episodes
                  </app-button>
                  <app-button
                    *ngIf="doc.status === 'processing'"
                    variant="ghost"
                    size="sm"
                    [disabled]="true"
                  >
                    Processing...
                  </app-button>
                  <app-button
                    *ngIf="doc.status === 'error'"
                    variant="secondary"
                    size="sm"
                  >
                    Retry
                  </app-button>
                </div>
              </div>
            </app-card>
          </div>
        </div>
      </div>

      <app-modal [isOpen]="showUploadModal" (closeModal)="closeUploadModal()">
        <div class="modal-body">
          <h2>Upload Document</h2>
          <p>Upload PDFs, Word documents, CSVs, or text files to create podcasts</p>

          <div class="upload-zone"
               (click)="fileInput.click()"
               (dragover)="onDragOver($event)"
               (drop)="onDrop($event)">
            <input
              #fileInput
              type="file"
              hidden
              accept=".pdf,.doc,.docx,.csv,.txt"
              (change)="onFileSelect($event)"
            />
            <div class="upload-icon">
              <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="12" y="16" width="40" height="40" rx="4"/>
                <path d="M32 28v16M24 36h16"/>
              </svg>
            </div>
            <h3>Drop your file here</h3>
            <p>or click to browse</p>
            <div class="file-types">
              <span class="badge badge-primary">PDF</span>
              <span class="badge badge-primary">DOCX</span>
              <span class="badge badge-primary">CSV</span>
              <span class="badge badge-primary">TXT</span>
            </div>
          </div>

          <div *ngIf="selectedFile" class="selected-file">
            <div class="file-info">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <rect x="6" y="4" width="12" height="16" rx="2"/>
              </svg>
              <div>
                <div class="file-name">{{ selectedFile.name }}</div>
                <div class="file-size">{{ formatFileSize(selectedFile.size) }}</div>
              </div>
            </div>
            <button class="remove-file" (click)="removeFile()">×</button>
          </div>

          <div class="modal-actions">
            <app-button variant="ghost" (click)="closeUploadModal()">
              Cancel
            </app-button>
            <app-button
              variant="primary"
              [disabled]="!selectedFile || uploading"
              [loading]="uploading"
              (click)="uploadFile()"
            >
              Upload & Generate
            </app-button>
          </div>
        </div>
      </app-modal>
    </div>
  `,
  styles: [`
    .dashboard {
      min-height: 100vh;
      background: var(--color-bg-light);
    }

    .dashboard-nav {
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

    .nav-actions {
      display: flex;
      align-items: center;
      gap: var(--space-4);
    }

    .user-menu {
      position: relative;
      cursor: pointer;
    }

    .avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: 600;
      font-size: 0.875rem;
    }

    .user-dropdown {
      position: absolute;
      top: calc(100% + var(--space-2));
      right: 0;
      background: var(--color-surface);
      border: 1px solid var(--color-border-light);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-lg);
      min-width: 200px;
      padding: var(--space-2);
      animation: fadeIn 0.2s ease-out;
    }

    .user-dropdown a {
      display: block;
      padding: var(--space-3) var(--space-4);
      border-radius: var(--radius-md);
      color: var(--color-text-secondary);
      transition: all var(--transition-fast);
      cursor: pointer;
    }

    .user-dropdown a:hover {
      background: var(--color-bg);
      color: var(--color-text-primary);
    }

    .dashboard-content {
      padding: var(--space-12) 0;
    }

    .dashboard-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      margin-bottom: var(--space-12);
      gap: var(--space-6);
      flex-wrap: wrap;
    }

    .dashboard-header h1 {
      margin-bottom: var(--space-2);
    }

    .dashboard-header p {
      color: var(--color-text-secondary);
      margin: 0;
    }

    .empty-state {
      text-align: center;
      padding: var(--space-24) var(--space-6);
    }

    .empty-illustration {
      margin-bottom: var(--space-8);
    }

    .empty-state h3 {
      font-family: var(--font-body);
      font-weight: 600;
      margin-bottom: var(--space-3);
    }

    .empty-state p {
      color: var(--color-text-secondary);
      margin-bottom: var(--space-8);
    }

    .documents-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: var(--space-6);
    }

    .document-card {
      display: flex;
      flex-direction: column;
    }

    .document-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      margin-bottom: var(--space-4);
    }

    .document-name {
      font-family: var(--font-body);
      font-size: 1.125rem;
      font-weight: 600;
      margin-bottom: var(--space-4);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .document-meta {
      display: flex;
      gap: var(--space-4);
      margin-bottom: var(--space-6);
      padding-bottom: var(--space-6);
      border-bottom: 1px solid var(--color-border-light);
    }

    .meta-item {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      font-size: 0.875rem;
      color: var(--color-text-tertiary);
    }

    .document-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: auto;
    }

    .episodes-info {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      color: var(--color-text-secondary);
      font-size: 0.875rem;
      font-weight: 500;
    }

    .document-actions {
      display: flex;
      gap: var(--space-2);
    }

    .modal-body {
      padding: var(--space-8);
    }

    .modal-body h2 {
      margin-bottom: var(--space-2);
    }

    .modal-body > p {
      color: var(--color-text-secondary);
      margin-bottom: var(--space-8);
    }

    .upload-zone {
      border: 2px dashed var(--color-border);
      border-radius: var(--radius-xl);
      padding: var(--space-12) var(--space-6);
      text-align: center;
      cursor: pointer;
      transition: all var(--transition-base);
      margin-bottom: var(--space-6);
    }

    .upload-zone:hover {
      border-color: var(--color-primary);
      background: var(--color-primary-light);
    }

    .upload-icon {
      color: var(--color-primary);
      margin-bottom: var(--space-4);
    }

    .upload-zone h3 {
      font-family: var(--font-body);
      font-weight: 600;
      font-size: 1.125rem;
      margin-bottom: var(--space-2);
    }

    .upload-zone p {
      color: var(--color-text-secondary);
      font-size: 0.875rem;
      margin-bottom: var(--space-6);
    }

    .file-types {
      display: flex;
      gap: var(--space-2);
      justify-content: center;
      flex-wrap: wrap;
    }

    .selected-file {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: var(--space-4);
      background: var(--color-bg);
      border-radius: var(--radius-lg);
      margin-bottom: var(--space-6);
    }

    .file-info {
      display: flex;
      align-items: center;
      gap: var(--space-3);
      color: var(--color-primary);
    }

    .file-name {
      font-weight: 500;
      color: var(--color-text-primary);
    }

    .file-size {
      font-size: 0.875rem;
      color: var(--color-text-tertiary);
    }

    .remove-file {
      background: transparent;
      border: none;
      font-size: 1.5rem;
      color: var(--color-text-tertiary);
      cursor: pointer;
      padding: var(--space-2);
      transition: color var(--transition-fast);
    }

    .remove-file:hover {
      color: var(--color-text-primary);
    }

    .modal-actions {
      display: flex;
      justify-content: flex-end;
      gap: var(--space-3);
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(-10px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @media (max-width: 768px) {
      .dashboard-header {
        flex-direction: column;
        align-items: stretch;
      }

      .documents-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class DashboardComponent {
  showUserMenu = false;
  showUploadModal = false;
  selectedFile: File | null = null;
  uploading = false;

  documents: Document[] = [
    {
      id: '1',
      name: 'Q4_2024_Financial_Report.pdf',
      type: 'PDF',
      size: '2.4 MB',
      uploadedAt: new Date('2024-01-15'),
      status: 'ready',
      episodesCount: 3
    },
    {
      id: '2',
      name: 'Product_Strategy_2025.docx',
      type: 'DOCX',
      size: '1.8 MB',
      uploadedAt: new Date('2024-01-14'),
      status: 'ready',
      episodesCount: 5
    },
    {
      id: '3',
      name: 'Customer_Data_Analysis.csv',
      type: 'CSV',
      size: '856 KB',
      uploadedAt: new Date('2024-01-13'),
      status: 'processing',
      episodesCount: 0
    }
  ];

  constructor(private router: Router) {}

  toggleUserMenu(): void {
    this.showUserMenu = !this.showUserMenu;
  }

  openUploadModal(): void {
    this.showUploadModal = true;
  }

  closeUploadModal(): void {
    this.showUploadModal = false;
    this.selectedFile = null;
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    const files = event.dataTransfer?.files;
    if (files && files.length > 0) {
      this.selectedFile = files[0];
    }
  }

  onFileSelect(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
    }
  }

  removeFile(): void {
    this.selectedFile = null;
  }

  formatFileSize(bytes: number): string {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  }

  uploadFile(): void {
    if (!this.selectedFile) return;

    this.uploading = true;

    setTimeout(() => {
      this.uploading = false;
      this.closeUploadModal();
    }, 2000);
  }

  viewEpisodes(documentId: string): void {
    this.router.navigate(['/episodes', documentId]);
  }

  getDocColor(type: string): string {
    const colors: { [key: string]: string } = {
      'PDF': '#E8D0F5',
      'DOCX': '#D0EFF7',
      'CSV': '#DDF5ED',
      'TXT': '#FBE0E9'
    };
    return colors[type] || '#E8D0F5';
  }

  getDocIconColor(type: string): string {
    const colors: { [key: string]: string } = {
      'PDF': '#B87FCE',
      'DOCX': '#7BC5DC',
      'CSV': '#96D9C3',
      'TXT': '#F3A8C4'
    };
    return colors[type] || '#B87FCE';
  }

  getStatusClass(status: string): string {
    const classes: { [key: string]: string } = {
      'ready': 'success',
      'processing': 'warning',
      'error': 'warning'
    };
    return classes[status] || 'primary';
  }

  navigateTo(route: string): void {
    this.router.navigate([route]);
  }

  logout(): void {
    this.router.navigate(['/']);
  }
}
