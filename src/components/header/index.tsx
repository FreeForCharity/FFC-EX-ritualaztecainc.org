'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import { FiMenu } from 'react-icons/fi'
import { LiaSearchSolid } from 'react-icons/lia'
import { RxCross2 } from 'react-icons/rx'
import { assetPath } from '@/lib/assetPath'
import { sectionHref } from '@/lib/section-links'
import { localHref } from '@/lib/i18n'
import { isSupportingOrgSite, siteConfig } from '@/lib/site.config'
import { calendarEmbedUrl } from '@/data/calendar'
import { faqSectionVisible, anyProgramsSectionVisible } from '@/lib/section-visibility'
import { useScrolledPast } from '@/hooks/useScrolledPast'
import { useScrollSpy } from '@/hooks/useScrollSpy'

interface MenuItem {
  label: string
  path: string
}

const SCROLL_OFFSET = 100

// Full set of in-page nav targets. The rendered menu (built inside the
// component) drops entries whose section can self-hide, but the scroll-spy
// watches the full set — getElementById harmlessly skips any section a fork has
// hidden. Kept at module scope so its identity is stable across renders (the
// scroll-spy effect depends on it).
const ALL_MENU_ITEMS: MenuItem[] = [
  { label: 'Home', path: '/#hero' },
  { label: 'About Us', path: '/#mission' },
  { label: 'Programs', path: '/#programs' },
  { label: 'Calendar', path: '/#calendar' },
  { label: 'Community Impact', path: '/#impact' },
  { label: 'FAQ', path: '/#faq' },
]
const SCROLL_SPY_SECTIONS = ALL_MENU_ITEMS.map((item) => item.path.split('#')[1]).filter(
  (section) => section !== 'hero'
)
const SPANISH_LABELS: Record<string, string> = {
  Home: 'Inicio',
  'About Us': 'Sobre nosotros',
  Programs: 'Programas',
  Calendar: 'Calendario',
  'Community Impact': 'Impacto comunitario',
  FAQ: 'Preguntas',
}
// English pages that have a Spanish twin under /es.
const TRANSLATED = ['/', '/about', '/programs', '/community-impact']
// The header shrinks once the page has scrolled this far.
const SHRINK_AFTER = 50

const Header: React.FC = () => {
  const { sentinelRef, scrolledPast: isScrolled } = useScrolledPast(SHRINK_AFTER)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Drop nav entries whose section self-hides so we never link to a missing
  // #anchor (Programs / FAQ -> src/lib/section-visibility.ts).
  // Built directly each render so it reflects the current config; the scroll-spy
  // uses the stable module-level SCROLL_SPY_SECTIONS instead.
  const visibleItems = ALL_MENU_ITEMS.filter((item) => {
    if (item.path === '/#programs') return anyProgramsSectionVisible()
    // Both sections are the charity's own and self-hide on the supporting org's site.
    if (item.path === '/#calendar') return Boolean(calendarEmbedUrl) && !isSupportingOrgSite()
    if (item.path === '/#impact') return !isSupportingOrgSite()
    if (item.path === '/#faq') return faqSectionVisible()
    return true
  })
  // "/about/" and "/index.html" are the same pages as "/about" and "/".
  const route = (usePathname() ?? '/').replace(/index\.html$/, '').replace(/(.)\/$/, '$1')
  const isSpanish = route === '/es' || route.startsWith('/es/')
  const activeSection = useScrollSpy(SCROLL_SPY_SECTIONS, SCROLL_OFFSET, 'hero')
  // ALL_MENU_ITEMS names sections; section-links says which page each is on.
  const menuItems: MenuItem[] = visibleItems.map((item) => ({
    label: isSpanish ? SPANISH_LABELS[item.label] : item.label,
    path: localHref(sectionHref(item.path.split('#')[1]), isSpanish ? 'es' : 'en'),
  }))
  // The switch leads to the same page in the other language.
  const otherLanguageHref = isSpanish
    ? route.slice(3) || '/'
    : TRANSLATED.includes(route)
      ? localHref(route, 'es')
      : '/es'

  const handleSearchToggle = () => setIsSearchOpen(!isSearchOpen)
  const handleLinkClick = () => {
    setIsMobileMenuOpen(false)
  }

  // The router ignores a link to the #section already in the address bar, so a
  // second tap would go nowhere. When the section is on this page, scroll to it
  // ourselves; otherwise (policy pages) let the link navigate.
  const handleSectionClick = (event: React.MouseEvent, path: string) => {
    setIsMobileMenuOpen(false)
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const [page, id] = path.split('#')
    if (page !== route) return
    const section = document.getElementById(id)
    if (!section) return
    event.preventDefault()
    window.history.pushState(null, '', `#${id}`)
    // No behavior option: the CSS scroll-behavior (and reduced motion) applies.
    section.scrollIntoView()
  }

  const isActive = (path: string) => {
    const [page, sectionId] = path.split('#')
    if (page !== route) return false
    // Home stays lit until a section with its own entry on this page is reached.
    if (sectionId === 'hero') {
      return !menuItems.some((m) => m.path === `${page}#${activeSection}`)
    }
    return activeSection === sectionId
  }

  // Always in view, search open or not, and named in the language it leads to.
  const languageSwitch = (
    <Link
      href={otherLanguageHref}
      lang={isSpanish ? 'en' : 'es'}
      onClick={handleLinkClick}
      className="ml-auto lg:ml-2 mr-1 whitespace-nowrap rounded-full border-2 border-[#1D6358] px-3 py-1 text-[14px] font-[600] text-[#1D6358] hover:bg-[#1D6358] hover:text-white"
    >
      {isSpanish ? 'English' : 'Español'}
    </Link>
  )

  return (
    <>
      {/* Scroll sentinel for the header shrink: it sits at the top of the
          page, outside the fixed header, and leaves the viewport once the page
          has scrolled SHRINK_AFTER pixels. */}
      <div
        ref={sentinelRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-px"
        style={{ height: SHRINK_AFTER }}
      />
      <header
        id="header"
        className={`w-full bg-white shadow-sm fixed top-0 left-0 right-0 z-50 flex items-center transition-all duration-300 ${
          isScrolled ? 'h-[55px]' : 'h-[80px]'
        }`}
      >
        <div className="w-full">
          <div className="mx-auto max-w-[1080px]">
            <div className="flex items-center px-2 transition-all duration-300">
              {/* Logo */}
              <div
                className={`transition-all duration-300 ${isScrolled ? 'w-[110px]' : 'w-[150px]'}`}
              >
                <Link href={isSpanish ? '/es' : '/'} onClick={handleLinkClick} className="block">
                  <Image
                    src={assetPath('/Images/logo.webp')}
                    alt={siteConfig.name}
                    width={760}
                    height={234}
                    priority
                    className={`w-auto max-w-none object-contain transition-all duration-300 ${
                      isScrolled ? 'h-7' : 'h-11'
                    }`}
                  />
                </Link>
              </div>

              {/* Menu or Search */}
              {!isSearchOpen ? (
                <div className="flex items-center justify-end sm:pl-[50px] md:pl-[70px] w-full">
                  {/* Desktop Menu */}
                  <nav
                    lang={isSpanish ? 'es' : undefined}
                    aria-label="Primary navigation"
                    className="hidden lg:block transition-all duration-300"
                  >
                    <ul className="flex items-center space-x-[1px] font-navbar font-[600]">
                      {menuItems.map((item, index) => (
                        <li key={index} className="relative py-6">
                          <Link
                            href={item.path}
                            onClick={(event) => handleSectionClick(event, item.path)}
                            className={`flex items-center whitespace-nowrap px-3 py-2 text-[14px] transition-colors duration-200 ${
                              isActive(item.path)
                                ? 'text-blue-600'
                                : 'text-gray-600 hover:text-gray-500'
                            }`}
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </nav>

                  {languageSwitch}

                  {/* Search Icon */}
                  <div className="hidden lg:flex items-center">
                    <button
                      onClick={handleSearchToggle}
                      className="p-2 text-gray-600 hover:text-blue-600 transition-colors"
                      aria-label="Search"
                    >
                      <LiaSearchSolid className="h-5 w-5 cursor-pointer" />
                    </button>
                  </div>

                  {/* Mobile Menu Button */}
                  <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="lg:hidden p-2 text-gray-600 hover:text-blue-600"
                    aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isMobileMenuOpen}
                    aria-controls="mobile-menu"
                  >
                    {isMobileMenuOpen ? (
                      <RxCross2 className="h-6 w-6" />
                    ) : (
                      <FiMenu className="h-6 w-6" />
                    )}
                  </button>
                </div>
              ) : (
                // Search Input
                <div className="w-full max-w-[750px] ml-auto flex items-center justify-between transition-all duration-300">
                  <input
                    type="text"
                    placeholder="Search..."
                    className="w-full px-4 py-2 focus:outline-none"
                    autoFocus
                    aria-label="Search input"
                  />
                  {languageSwitch}
                  <button
                    onClick={handleSearchToggle}
                    className="ml-2 p-2 text-gray-600"
                    aria-label="Close search"
                  >
                    <RxCross2 className="cursor-pointer h-5 w-5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Menu — mounted only when open (so its links aren't focusable
          while collapsed) and animated in with a CSS entrance. */}
        {isMobileMenuOpen && (
          <div
            id="mobile-menu"
            className={`lg:hidden absolute left-0 w-full overflow-hidden z-40 animate-menuExpand ${
              isScrolled ? 'top-[53px]' : 'top-[77px]'
            }`}
          >
            <div
              className={`max-w-[700px] mx-auto px-6 py-4 bg-white border-t-[3px] border-[#2EA3F2] shadow-[0_2px_5px_rgba(0,0,0,0.1)] max-h-[80vh] overflow-auto`}
            >
              <ul lang={isSpanish ? 'es' : undefined} className="space-y-2">
                {menuItems.map((item, index) => (
                  <li key={index}>
                    <Link
                      href={item.path}
                      onClick={(event) => handleSectionClick(event, item.path)}
                      className={`block px-4 py-2 rounded-lg text-sm font-[600] ${
                        isActive(item.path)
                          ? 'bg-blue-50 text-blue-600'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </header>
    </>
  )
}

export default Header
