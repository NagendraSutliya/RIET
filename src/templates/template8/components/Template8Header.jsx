import React, { useState, useRef, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Search, ChevronRight, ChevronDown } from 'lucide-react';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  {
    to: '/about',
    label: 'Pages',
    submenu: [
      { to: '/about', label: 'About RIET' },
      {
        to: '/news',
        label: 'News & Blog',
        submenu: [
          {
            to: '/news',
            label: 'Campus Updates',
            submenu: [
              { to: '/news', label: 'Latest University News & Circulars' },
              { to: '/news', label: 'Hackathons & Technical Conclaves' },
              { to: '/news', label: 'Placement Drives & Offer Highlights' },
              { to: '/news', label: 'Workshops & Guest Seminars' },
              { to: '/news', label: 'RTU Academic Notices & Schedules' },
              { to: '/news', label: 'Press Releases & Media Gallery' },
            ],
          },
          {
            to: '/placements',
            label: 'Career Chronicles',
            submenu: [
              { to: '/placements', label: 'Highest Package Stories (₹54 LPA)' },
              { to: '/placements', label: 'Fortune 500 Recruiting Partners' },
              { to: '/placements', label: 'Industry Internships & Training' },
              { to: '/placements', label: 'Global Alumni Achievements' },
            ],
          },
          {
            to: '/campus',
            label: 'Events & Fests',
            submenu: [
              { to: '/news', label: 'Smart Rajasthan National Hackathon' },
              { to: '/campus', label: 'Annual Techno-Cultural Fest' },
              { to: '/campus', label: 'Inter-College Sports Tournament' },
            ],
          },
          {
            to: '/academics',
            label: 'Research & Publications',
            submenu: [
              { to: '/academics', label: 'IEEE & Springer Publications' },
              { to: '/academics', label: 'Patents & DST Funded Projects' },
            ],
          },
        ],
      },
      {
        to: '/academics',
        label: 'Features',
        submenu: [
          {
            to: '/academics',
            label: 'Centers of Excellence',
            submenu: [
              { to: '/academics', label: 'Siemens Industry 4.0 Robotics Lab' },
              { to: '/departments/aids', label: 'NVIDIA AI & Deep Learning Pod' },
              { to: '/departments/cyber', label: 'Cyber Range & Forensics Arena' },
              { to: '/departments/ece', label: 'Cadence VLSI & 5G Synthesis Lab' },
            ],
          },
          { to: '/about', label: 'AICTE & RTU Approvals' },
          { to: '/departments', label: 'NBA Accredited Programs' },
          { to: '/about', label: 'Student Welfare & Anti-Ragging' },
        ],
      },
      {
        to: '/contact',
        label: 'Contact',
        submenu: [
          { to: '/contact', label: 'Main Campus (Ajmer Road, Jaipur)' },
          { to: '/admissions', label: 'Admissions & REAP Cell' },
          { to: '/placements', label: 'Training & Placement Office' },
          { action: 'enquiry', label: 'Request Admission Enquiry' },
        ],
      },
      {
        to: '/departments',
        label: 'Departments',
        submenu: [
          {
            to: '/departments',
            label: 'Computing & Emerging Tech',
            submenu: [
              { to: '/departments/cse', label: 'Computer Science & Engineering' },
              { to: '/departments/aids', label: 'Artificial Intelligence & Data Science' },
              { to: '/departments/cyber', label: 'Cyber Security' },
              { to: '/departments/csd', label: 'Computer Science & Design' },
              { to: '/departments/iot', label: 'Internet of Things (IoT)' },
              { to: '/departments/it', label: 'Information Technology' },
            ],
          },
          {
            to: '/departments',
            label: 'Core Engineering',
            submenu: [
              { to: '/departments/ece', label: 'Electronics & Communication (ECE)' },
              { to: '/departments/me', label: 'Mechanical Engineering' },
              { to: '/departments/ce', label: 'Civil Engineering' },
            ],
          },
        ],
      },
      {
        to: '/placements',
        label: 'Placements',
        submenu: [
          { to: '/placements', label: 'Placement Statistics 2025-26' },
          { to: '/placements', label: 'Corporate Recruiting Titans' },
          { to: '/placements', label: 'Mock Interviews & Skill Sprints' },
        ],
      },
      { to: '/campus', label: 'Gallery' },
      { to: '/admissions', label: 'Fee Structure' },
      { to: '/academics', label: 'Academic Calendar' },
      { action: 'enquiry', label: 'Apply Online' },
      { to: '/about', label: 'Mandatory Disclosure' },
    ],
  },
  {
    to: '/academics',
    label: 'Academics',
    megaMenu: {
      columns: [
        {
          heading: 'Undergraduate',
          links: [
            { to: '/departments/cse', label: 'Computer Science & Engg.' },
            { to: '/departments/aids', label: 'AI & Data Science' },
            { to: '/departments/cyber', label: 'Cyber Security & IoT' },
            { to: '/departments/ece', label: 'Electronics & Comm.' },
            { to: '/departments/me', label: 'Mechanical & Civil' },
          ],
        },
        {
          heading: 'Graduate Program',
          links: [
            { to: '/courses', label: 'M.Tech Computer Science' },
            { to: '/courses', label: 'M.Tech Power Systems' },
            { to: '/courses', label: 'MBA (Dual Specialization)' },
            { to: '/courses', label: 'MCA (Computer App.)' },
            { to: '/courses', label: 'Ph.D Doctoral Research' },
          ],
        },
        {
          heading: 'Resources',
          links: [
            { to: '/departments', label: 'Department Page' },
            { to: '/courses', label: 'Degree Programs' },
            { to: '/academics', label: 'Academic Calendar' },
            { to: '/academics', label: 'Curriculum & Labs' },
            { to: '/academics', label: 'Research & R&D Cell' },
          ],
        },
      ],
      showcase: {
        description:
          'Academic offerings include 8 B.Tech branches, M.Tech, MBA, MCA, and doctoral specializations affiliated to RTU Kota.',
        image:
          'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
      },
    },
  },
  {
    to: '/admissions',
    label: 'Admissions',
    submenu: [
      { action: 'enquiry', label: 'Apply To RIET' },
      { to: '/campus', label: 'Campus Tour' },
      { to: '/admissions', label: 'Scholarships' },
      { to: '/campus', label: 'Athletics' },
      { action: 'enquiry', label: 'Support RIET' },
      { to: '/about', label: 'Alumni' },
      { to: '/news', label: 'Event Calendar' },
    ],
  },
  {
    to: '/courses',
    label: 'Courses',
    submenu: [
      { to: '/courses', label: 'Course Search' },
      { to: '/courses', label: 'Undergraduate Courses' },
      { to: '/courses', label: 'Postgraduate & Ph.D' },
    ],
  },
  { to: '/campus', label: 'Athletics', noActiveHighlight: true },
  { to: '/campus', label: 'University Life' },
];

const SEARCH_SHORTCUTS = [
  { label: 'About RIET Jaipur', to: '/about' },
  { label: 'Academic Overview & Calendars', to: '/academics' },
  { label: 'Admissions 2026-27 (REAP Code 1025)', to: '/admissions' },
  { label: 'B.Tech, M.Tech, MBA & MCA Courses', to: '/courses' },
  { label: 'All Engineering Departments', to: '/departments' },
  { label: 'Computer Science & Engineering (CSE)', to: '/departments/cse' },
  { label: 'Artificial Intelligence & Data Science', to: '/departments/aids' },
  { label: 'Training & Placements (₹54 LPA)', to: '/placements' },
  { label: 'Campus Life, Hostels & Sports', to: '/campus' },
  { label: 'News, Hackathons & Events', to: '/news' },
  { label: 'Contact & Campus Location', to: '/contact' },
];

/**
 * Recursive cascading dropdown panel using the original Template 8 card & hover effects:
 * white background, rounded-md corners, border-t-2 border-t-[#3db166], shadow-xl,
 * and #f8f9fa row background with #3db166 green text on hover/active branch.
 */
function CascadingMenuPanel({
  items,
  level = 1,
  isOpen = false,
  onSelect,
  onOpenEnquiry,
}) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  useEffect(() => {
    if (!isOpen) {
      setHoveredIdx(null);
    }
  }, [isOpen]);

  const panelWidthClass =
    level === 1
      ? 'w-56'
      : level === 2
        ? 'w-56'
        : 'w-max min-w-[230px] max-w-[320px]';

  const positionClass =
    level === 1 ? 'top-[75px] left-0 origin-top' : '-top-2 left-full origin-top-left';

  const motionClass = isOpen
    ? 'opacity-100 visible pointer-events-auto translate-y-0 translate-x-0 scale-100'
    : level === 1
      ? 'opacity-0 invisible pointer-events-none translate-y-2 scale-[0.97]'
      : 'opacity-0 invisible pointer-events-none -translate-x-2 scale-[0.97]';

  return (
    <ul
      className={`absolute ${positionClass} ${panelWidthClass} bg-white border border-slate-200 rounded-md shadow-xl py-2 z-50 border-t-2 border-t-[#3db166] list-none m-0 transition-all duration-200 ease-out transform ${motionClass}`}
      role="menu"
      aria-hidden={!isOpen}
    >
      {items.map((item, idx) => {
        const hasChildren = Array.isArray(item.submenu) && item.submenu.length > 0;
        const isActive = isOpen && hoveredIdx === idx;
        const rowStateClass = isActive
          ? 'bg-[#f8f9fa] text-[#3db166]'
          : 'text-[#192f59] hover:bg-[#f8f9fa] hover:text-[#3db166]';

        return (
          <li
            key={`${item.label}-${idx}`}
            className="relative"
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx((prev) => (prev === idx ? null : prev))}
            role="none"
          >
            {item.action === 'enquiry' ? (
              <button
                type="button"
                onClick={() => {
                  onSelect();
                  onOpenEnquiry();
                }}
                tabIndex={isOpen ? 0 : -1}
                className={`group/item w-full text-left flex items-center justify-between gap-3 px-4 py-2 text-xs font-medium transition-colors duration-150 ${rowStateClass}`}
                role="menuitem"
              >
                <span
                  className={`transition-transform duration-150 group-hover/item:translate-x-1 ${
                    level >= 3 ? 'whitespace-nowrap' : ''
                  }`}
                >
                  {item.label}
                </span>
                {hasChildren && (
                  <ChevronRight className="w-3.5 h-3.5 opacity-60 shrink-0 transition-transform duration-150 group-hover/item:translate-x-0.5" />
                )}
              </button>
            ) : (
              <Link
                to={item.to}
                onClick={onSelect}
                tabIndex={isOpen ? 0 : -1}
                className={`group/item flex items-center justify-between gap-3 px-4 py-2 text-xs font-medium transition-colors duration-150 ${rowStateClass}`}
                role="menuitem"
                aria-haspopup={hasChildren ? 'menu' : undefined}
                aria-expanded={hasChildren ? isActive : undefined}
              >
                <span
                  className={`transition-transform duration-150 group-hover/item:translate-x-1 ${
                    isActive ? 'translate-x-1' : ''
                  } ${level >= 3 ? 'whitespace-nowrap' : ''}`}
                >
                  {item.label}
                </span>
                {hasChildren && (
                  <ChevronRight
                    className={`w-3.5 h-3.5 opacity-60 shrink-0 transition-transform duration-150 group-hover/item:translate-x-0.5 ${
                      isActive ? 'translate-x-0.5 opacity-100' : ''
                    }`}
                  />
                )}
              </Link>
            )}

            {hasChildren && (
              <CascadingMenuPanel
                items={item.submenu}
                level={level + 1}
                isOpen={isActive}
                onSelect={onSelect}
                onOpenEnquiry={onOpenEnquiry}
              />
            )}
          </li>
        );
      })}
    </ul>
  );
}

/**
 * 4-Column full-width Mega Menu for Academics using the original Template 8
 * white card, rounded-md, border-t-[#3db166], shadow-xl, and green hover effects.
 */
function MegaMenuPanel({ megaMenu, isOpen, onSelect, onMouseEnter, onMouseLeave }) {
  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      aria-hidden={!isOpen}
      className={`absolute top-[75px] left-4 right-4 sm:left-6 sm:right-6 bg-white border border-slate-200 rounded-md shadow-xl z-50 border-t-2 border-t-[#3db166] overflow-hidden origin-top transition-all duration-200 ease-out transform ${
        isOpen
          ? 'opacity-100 visible pointer-events-auto translate-y-0 scale-100'
          : 'opacity-0 invisible pointer-events-none translate-y-2 scale-[0.98]'
      }`}
      role="menu"
    >
      <div className="grid grid-cols-4 divide-x divide-slate-200">
        {megaMenu.columns.map((col) => (
          <div key={col.heading} className="px-6 py-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#192f59] mb-3">
              {col.heading}
            </h3>
            <ul className="space-y-1 list-none m-0 p-0">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    onClick={onSelect}
                    tabIndex={isOpen ? 0 : -1}
                    className="group/item block px-2.5 py-1.5 -mx-2.5 rounded text-xs font-medium text-[#192f59] hover:bg-[#f8f9fa] hover:text-[#3db166] transition-colors duration-150"
                    role="menuitem"
                  >
                    <span className="inline-block transition-transform duration-150 group-hover/item:translate-x-1">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Column 4: University Brand Showcase with Faded Campus Photo */}
        <div className="relative overflow-hidden px-6 py-6 flex flex-col justify-start min-h-[220px]">
          <img
            src={megaMenu.showcase.image}
            alt=""
            className="absolute inset-0 w-full h-full object-cover object-bottom opacity-30 grayscale-[20%] pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white via-white/90 to-white/40 pointer-events-none" />
          <div className="relative z-10">
            <div className="flex items-center gap-2.5 mb-3">
              <img
                src="/riet-emblem.png"
                alt="RIET Jaipur"
                className="w-8 h-8 object-contain"
              />
              <span className="text-lg font-bold font-playfair text-[#192f59] tracking-tight leading-none">
                RIET <span className="font-normal text-slate-500">Jaipur</span>
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {megaMenu.showcase.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Recursive accordion item for the mobile navigation drawer.
 */
function MobileNavItem({ item, depth = 0, onClose, onOpenEnquiry }) {
  const [expanded, setExpanded] = useState(false);

  const normalizedChildren = item.submenu
    ? item.submenu
    : item.megaMenu
      ? item.megaMenu.columns.map((col) => ({
          to: item.to,
          label: col.heading,
          submenu: col.links,
        }))
      : null;

  const hasChildren = Array.isArray(normalizedChildren) && normalizedChildren.length > 0;
  const paddingLeft = 12 + depth * 14;

  if (item.action === 'enquiry') {
    return (
      <button
        type="button"
        onClick={() => {
          onClose();
          onOpenEnquiry();
        }}
        style={{ paddingLeft }}
        className="w-full text-left pr-3 py-2 text-sm font-medium text-[#192f59] hover:bg-slate-50 hover:text-[#3db166] rounded transition-colors"
      >
        {item.label}
      </button>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <Link
          to={item.to}
          onClick={onClose}
          style={{ paddingLeft }}
          className={`flex-1 pr-2 py-2 rounded transition-colors hover:bg-slate-50 hover:text-[#3db166] ${
            depth === 0
              ? 'text-sm font-semibold text-[#192f59]'
              : 'text-[13px] font-medium text-slate-600'
          }`}
        >
          {item.label}
        </Link>
        {hasChildren && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="p-2 text-slate-500 hover:text-[#192f59] rounded"
            aria-label={`Toggle ${item.label} submenu`}
            aria-expanded={expanded}
          >
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-150 ${
                expanded ? 'rotate-180 text-[#3db166]' : ''
              }`}
            />
          </button>
        )}
      </div>

      {hasChildren && (
        <div
          className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
            expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden">
            <div className="border-l border-slate-200 ml-3 my-0.5 space-y-0.5">
              {normalizedChildren.map((child, cIdx) => (
                <MobileNavItem
                  key={`${child.label}-${cIdx}`}
                  item={child}
                  depth={depth + 1}
                  onClose={onClose}
                  onOpenEnquiry={onOpenEnquiry}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Template8Header({ onOpenEnquiry }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openTopMenu, setOpenTopMenu] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const closeTimerRef = useRef(null);
  const searchRef = useRef(null);
  const searchInputRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setOpenTopMenu(null);
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenTopMenu(null);
        setSearchOpen(false);
      }
    };
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const handleTopEnter = (label) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenTopMenu(label);
  };

  const handleTopLeave = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setOpenTopMenu(null);
    }, 110);
  };

  const closeAllMenus = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setOpenTopMenu(null);
  };

  const filteredSearch = searchQuery.trim()
    ? SEARCH_SHORTCUTS.filter((item) =>
        item.label.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : SEARCH_SHORTCUTS.slice(0, 5);

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 font-sans shadow-xs">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4 relative">
        {/* Official RIET Institutional Brand Logo */}
        <Link to="/" className="flex items-center gap-3 shrink-0 group">
          <img
            src="/riet-emblem.png"
            alt="RIET Jaipur Official Logo"
            className="w-12 h-12 sm:w-14 sm:h-14 object-contain transition-transform group-hover:scale-105"
          />
          <div className="flex flex-col">
            <span className="text-2xl sm:text-[26px] font-bold font-playfair text-[#192f59] leading-tight tracking-tight">
              RIET <span className="text-[#192f59] font-normal">JAIPUR</span>
            </span>
            <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider -mt-1 hidden sm:block">
              Rajasthan Institute of Engg. &amp; Tech.
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main Navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-8 font-medium text-[14px]"
        >
          {NAV_ITEMS.map((item) => {
            const hasSubmenu = Array.isArray(item.submenu) && item.submenu.length > 0;
            const hasDropdown = hasSubmenu || Boolean(item.megaMenu);
            const isMenuOpen = openTopMenu === item.label;

            return (
              <div
                key={item.label}
                className="relative group h-20 flex items-center"
                onMouseEnter={() => handleTopEnter(item.label)}
                onMouseLeave={handleTopLeave}
              >
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  onClick={closeAllMenus}
                  aria-haspopup={hasDropdown ? 'menu' : undefined}
                  aria-expanded={hasDropdown ? isMenuOpen : undefined}
                  className={({ isActive }) =>
                    `flex items-center gap-1 font-semibold transition-colors relative py-1 text-[13px] tracking-wide ${
                      (isActive && !item.noActiveHighlight) || isMenuOpen
                        ? 'text-[#3db166] after:content-[""] after:absolute after:-bottom-5 after:left-0 after:w-full after:h-0.5 after:bg-[#3db166]'
                        : 'text-[#2b354f] hover:text-[#3db166]'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  {hasDropdown && (
                    <ChevronDown
                      className={`w-3.5 h-3.5 opacity-60 transition-transform ${
                        isMenuOpen ? 'rotate-180' : 'group-hover:rotate-180'
                      }`}
                    />
                  )}
                </NavLink>

                {/* Single-Column or Multi-Level Cascading Dropdown */}
                {hasSubmenu && (
                  <CascadingMenuPanel
                    items={item.submenu}
                    level={1}
                    isOpen={isMenuOpen}
                    onSelect={closeAllMenus}
                    onOpenEnquiry={onOpenEnquiry}
                  />
                )}
              </div>
            );
          })}

          {/* Search Trigger */}
          <div className="relative" ref={searchRef}>
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              className="p-1.5 text-slate-700 hover:text-[#3db166] transition-colors"
              aria-label="Search"
              aria-expanded={searchOpen}
            >
              <Search className="w-4 h-4" />
            </button>
            <div
              className={`absolute right-0 top-10 w-64 bg-white border border-slate-200 shadow-xl rounded-md p-2 z-50 origin-top-right transition-all duration-200 ease-out transform ${
                searchOpen
                  ? 'opacity-100 visible pointer-events-auto translate-y-0 scale-100'
                  : 'opacity-0 invisible pointer-events-none translate-y-2 scale-95'
              }`}
              aria-hidden={!searchOpen}
            >
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search RIET website..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                tabIndex={searchOpen ? 0 : -1}
                className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded focus:outline-none focus:border-[#3db166]"
              />
              <div className="mt-1.5 max-h-52 overflow-y-auto divide-y divide-slate-100">
                {filteredSearch.length > 0 ? (
                  filteredSearch.map((res) => (
                    <Link
                      key={res.label}
                      to={res.to}
                      tabIndex={searchOpen ? 0 : -1}
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchQuery('');
                      }}
                      className="block py-1.5 px-2 text-xs text-[#192f59] hover:bg-[#f8f9fa] hover:text-[#3db166] rounded font-medium transition-colors"
                    >
                      {res.label}
                    </Link>
                  ))
                ) : (
                  <p className="py-1.5 px-2 text-xs text-slate-500">
                    No matching pages found.
                  </p>
                )}
              </div>
            </div>
          </div>
        </nav>

        {/* Full-Width 4-Column Mega Menu (Academics) */}
        {NAV_ITEMS.filter((item) => item.megaMenu).map((megaItem) => (
          <MegaMenuPanel
            key={megaItem.label}
            megaMenu={megaItem.megaMenu}
            isOpen={openTopMenu === megaItem.label}
            onSelect={closeAllMenus}
            onMouseEnter={() => handleTopEnter(megaItem.label)}
            onMouseLeave={handleTopLeave}
          />
        ))}

        {/* Mobile Hamburger */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#192f59] hover:bg-slate-100 rounded-lg transition-colors"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 shadow-lg flex flex-col gap-1 font-sans max-h-[80vh] overflow-y-auto">
          {NAV_ITEMS.map((item) => (
            <MobileNavItem
              key={item.label}
              item={item}
              onClose={() => setMobileMenuOpen(false)}
              onOpenEnquiry={onOpenEnquiry}
            />
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenEnquiry();
            }}
            className="mt-3 w-full bg-[#3db166] text-white py-2.5 rounded font-bold text-xs uppercase tracking-wider"
          >
            Apply Now
          </button>
        </div>
      )}
    </header>
  );
}
