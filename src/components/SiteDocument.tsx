import type { ReactNode } from 'react';
import { Container } from '@hyeonse/design-system/layout';
import { getPortfolio } from '../data/localized';
import '../styles/fonts.css';
import '../styles/global.css';
import '@hyeonse/design-system/tokens.css';
import '@hyeonse/design-system/components.css';
import { PreferencesProvider, ThemeToggle } from './SitePreferences';
import { preferenceDefaults, preferenceScript } from '../lib/site-preferences';
import { localizedPath, type Locale } from '../lib/locale';
import LanguageSwitcher from './LanguageSwitcher';
import SiteNavigation from './SiteNavigation';
import SiteSearch from './SiteSearch';
import SearchTargetReveal from './SearchTargetReveal';
import PointerGlow from './PointerGlow';
import { getAllNotes, getNoteListPages } from '../lib/notes';

export default function SiteDocument({ children, locale }: { children: ReactNode; locale: Locale }) {
  const { profile, siteCopy } = getPortfolio(locale);
  const en = locale === 'en';
  const notes = getAllNotes();
  const notePaths = [
    ...notes.map(note => localizedPath(note.locale, `/notes/${note.slug}/`)),
    ...getNoteListPages(notes).map(entry => localizedPath(entry.locale, entry.path)),
  ];
  const structuredData = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.identity.name,
    alternateName: profile.identity.romanizedName,
    jobTitle: profile.identity.role,
    url: 'https://hyeonse.dev/',
    sameAs: [profile.identity.github, profile.identity.linkedin],
  });
  return <html lang={locale} data-corners={preferenceDefaults.corners} suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: preferenceScript }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} /><link rel="preload" href="/fonts/dm-sans.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />{!en && <link rel="preload" href="/fonts/noto-kr-subset.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />}</head><body><PreferencesProvider>
    <PointerGlow />
    <SearchTargetReveal />
    <a className="skip-link" href="#main">{en ? 'Skip to content' : '본문으로 건너뛰기'}</a>
    <header className="site-header">
      <Container size="lg" className="site-header-row">
        <a className="wordmark" href={localizedPath(locale, '/')} aria-label={en ? 'im. — Hyeonse Im home' : 'im. — 임현세 홈'}>im<span aria-hidden="true">.</span></a>
        <nav aria-label={en ? 'Main navigation' : '주요 메뉴'}>
          <SiteNavigation locale={locale} />
          <div className="nav-tools">
            <SiteSearch locale={locale} />
            <ThemeToggle locale={locale} />
            <LanguageSwitcher locale={locale} notePaths={notePaths} />
          </div>
        </nav>
      </Container>
    </header>
    <main id="main" tabIndex={-1}>
      <Container size="lg">{children}</Container>
    </main>
    <Container size="lg">
      <footer id="contact" className="contact">
        <div className="contact-top"><span className="eyebrow">{siteCopy.contact.eyebrow}</span><span className="eyebrow">{siteCopy.contact.lead}</span></div>
        <a className="contact-title" href={`mailto:${profile.identity.email}`}>{siteCopy.contact.title}<span aria-hidden="true">↗</span></a>
        <div className="contact-links"><a href={`mailto:${profile.identity.email}`}>{profile.identity.email} <span aria-hidden="true">↗</span></a><div><a href={profile.identity.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href={profile.identity.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></div></div>
        <div className="footer-baseline"><span>© 2026 HYEONSE IM</span><span><a href={localizedPath(locale, '/studio/')}>{en ? 'Inside this site' : '이 사이트의 작업실'} ↗</a></span><a href="#top">BACK TO TOP ↑</a></div>
      </footer>
    </Container>
  </PreferencesProvider></body></html>;
}
