import { provideRouter, Router } from '@angular/router';
import { TestBed } from '@angular/core/testing';
import { routes } from './app.routes';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render links and activate the matching seminar in main', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    fixture.detectChanges();
    await router.navigateByUrl('/');
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const links = [
      ...compiled.querySelectorAll<HTMLAnchorElement>('header nav[aria-label="Konwersatoria"] a'),
    ];
    expect(links).toHaveLength(10);
    expect(router.url).toBe('/konw-1/wprowadzenie');

    for (const [index, link] of links.entries()) {
      const number = index + 1;
      expect(link.textContent?.trim()).toBe(`Konw ${number}`);
      expect(link.getAttribute('href')).toBe(`/konw-${number}`);

      await router.navigateByUrl(link.pathname);
      await fixture.whenStable();

      expect(link.getAttribute('aria-current')).toBe('page');
      expect(compiled.querySelector(`main app-konw-${number}`)).not.toBeNull();
    }
  });
});
