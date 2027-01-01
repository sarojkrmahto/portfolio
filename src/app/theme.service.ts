import { DOCUMENT } from '@angular/common';
import { Inject, Injectable } from '@angular/core';

type Theme = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {
    private readonly storageKey = 'portfolio-theme';
    theme: Theme = 'dark';

    constructor(@Inject(DOCUMENT) private document: Document) {
        const browser = this.document.defaultView;
        let saved: string | null = null;
        try {
            saved = browser?.localStorage.getItem(this.storageKey) ?? null;
        } catch { /* Storage may be unavailable. */ }

        this.theme = saved === 'light' || saved === 'dark'
            ? saved
            : browser?.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
        this.applyTheme();
    }

    toggle(): void {
        this.theme = this.theme === 'dark' ? 'light' : 'dark';
        this.applyTheme();
        try {
            this.document.defaultView?.localStorage.setItem(this.storageKey, this.theme);
        } catch { /* The toggle still works without storage. */ }
    }

    private applyTheme(): void {
        this.document.documentElement.setAttribute('data-bs-theme', this.theme);
    }
}
