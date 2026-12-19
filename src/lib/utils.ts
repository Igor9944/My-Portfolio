import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString: string): string {
  const trimmed = dateString.trim();
  if (/^\d{4}$/.test(trimmed)) {
    return trimmed;
  }
  if (/^\d{4}-\d{2}$/.test(trimmed)) {
    const date = new Date(`${trimmed}-01T00:00:00`);
    if (!Number.isNaN(date.getTime())) {
      return new Intl.DateTimeFormat('fr-FR', {
        month: 'long',
        year: 'numeric',
      }).format(date);
    }
  }
  const parsed = new Date(trimmed);
  if (!Number.isNaN(parsed.getTime())) {
    return new Intl.DateTimeFormat('fr-FR', {
      month: 'long',
      year: 'numeric',
    }).format(parsed);
  }
  return trimmed;
}

export function formatDateRange(startDate?: string, endDate?: string, current = false): string {
  const start = startDate ? formatDate(startDate) : '';
  const end = current ? 'Présent' : endDate ? formatDate(endDate) : '';
  if (!start && !end) {
    return current ? 'En cours' : 'Période non précisée';
  }
  if (start && end && start !== end) {
    return `${start} — ${end}`;
  }
  return start || end;
}

export function getLevelColor(level: string): string {
  switch (level) {
    case 'pratique':
      return 'var(--accent-primary)';
    case 'intermédiaire':
      return 'var(--accent-secondary)';
    case 'notions':
      return '#f59e0b';
    default:
      return 'var(--text-secondary)';
  }
}

export function getLevelLabel(level: string): string {
  switch (level) {
    case 'pratique':
      return 'Pratique sur projets';
    case 'intermédiaire':
      return 'Niveau intermédiaire';
    case 'notions':
      return 'Notions & apprentissage';
    default:
      return level;
  }
}

export function getStatusColor(status: string): string {
  switch (status) {
    case 'production':
      return 'var(--accent-primary)';
    case 'development':
      return 'var(--accent-secondary)';
    case 'design':
      return '#f59e0b';
    case 'concept':
      return '#8b5cf6';
    default:
      return 'var(--text-secondary)';
  }
}

export function getStatusLabel(status: string): string {
  switch (status) {
    case 'production':
      return 'Production';
    case 'development':
      return 'Développement';
    case 'design':
      return 'Conception';
    case 'concept':
      return 'Concept';
    default:
      return status;
  }
}

export function getCategoryLabel(category: string): string {
  switch (category) {
    case 'cybersecurity':
      return 'Cybersécurité';
    case 'outils':
    case 'tools':
      return 'Outils';
    case 'awareness':
      return 'Sensibilisation';
    case 'développement':
    case 'development':
      return 'Développement';
    default:
      return category;
  }
}

export function getCategoryIcon(category: string): string {
  switch (category) {
    case 'cybersecurity':
      return 'shield';
    case 'outils':
    case 'tools':
      return 'tool';
    case 'awareness':
      return 'users';
    case 'développement':
    case 'development':
      return 'code';
    default:
      return 'folder';
  }
}

export function debounce<T extends (...args: unknown[]) => unknown>(
  fn: T,
  delay: number,
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}

export function throttle<T extends (...args: unknown[]) => unknown>(
  fn: T,
  limit: number,
): (...args: Parameters<T>) => void {
  let inThrottle = false;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 11);
}

export function scrollToSection(href: string): void {
  const element = document.querySelector(href);
  if (element) {
    const headerOffset = 80;
    const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
    const offsetPosition = elementPosition - headerOffset;
    const prefersReduced =
      typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: offsetPosition,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  }
}

export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length).trim() + '...';
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
