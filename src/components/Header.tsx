'use client';

import { useState } from 'react';
import SocialLinks from './SocialLinks';
import './Header.css';

type NavItem = { label: string; href?: string; children?: NavItem[] };

const navItems: NavItem[] = [
  { label: 'الرئيسية', href: '/' },
  { label: 'عن المؤسسة', href: '/about' },
  {
    label: 'المشاريع',
    href: '/projects',
    children: [
      {
        label: 'الأعمال الخيرية',
        children: [
          { label: 'كفالة يتيم', href: '/projects' },
          { label: 'مشروع السلة الغذائية', href: '/projects' },
          { label: 'مشروع اللحوم', href: '/projects' },
          { label: 'مشروع الكسوة الشتوية', href: '/projects' },
        ],
      },
    ],
  },
  { label: 'المحاضرات', href: '/lectures' },
  { label: 'المكتبة', href: '/library' },
  {
    label: 'المكتبة الصوتية',
    href: '/library',
    children: [
      { label: 'تفسير القرآن', href: '/library' },
      { label: 'الدعاء والزيارة', href: '/library' },
      { label: 'كلمة الله', href: '/library' },
      { label: 'شرح نهج البلاغة', href: '/library' },
      { label: 'شرح الخطبة الفدكية', href: '/library' },
      { label: 'وصايا', href: '/library' },
    ],
  },
  { label: 'الأخبار والنشاطات', href: '/news' },
  { label: 'اتصل بنا', href: '/contact' },
  { label: 'مواقيت الصلاة والبث المباشر', href: '/prayer-live' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string[]>(['المشاريع', 'الأعمال الخيرية', 'المكتبة الصوتية']);

  const toggleExpanded = (label: string) => {
    setExpanded((current) =>
      current.includes(label) ? current.filter((item) => item !== label) : [...current, label]
    );
  };

  const renderItems = (items: NavItem[], level = 0) => (
    <ul className={level === 0 ? 'drawer-nav-list' : 'drawer-sub-list'}>
      {items.map((item) => {
        const hasChildren = Boolean(item.children?.length);
        const isExpanded = expanded.includes(item.label);
        return (
          <li className={`drawer-nav-item level-${level}`} key={item.label}>
            <div className="drawer-link-row">
              <a className="drawer-link" href={item.href || '#'} onClick={() => item.href && setOpen(false)}>{item.label}</a>
              {hasChildren && (
                <button
                  type="button"
                  className={`drawer-expand ${isExpanded ? 'expanded' : ''}`}
                  aria-label={isExpanded ? `طي ${item.label}` : `توسيع ${item.label}`}
                  aria-expanded={isExpanded}
                  onClick={() => toggleExpanded(item.label)}
                >
                  <span aria-hidden="true">⌄</span>
                </button>
              )}
            </div>
            {hasChildren && isExpanded && renderItems(item.children || [], level + 1)}
          </li>
        );
      })}
    </ul>
  );

  return (
    <>
      <header className="site-header">
        <div className="header-main">
          <div className="container header-grid">
            <div className="brand-block brand-image-block">
              <img className="brand-logo-image" src="https://raw.githubusercontent.com/alaqeela14/Al-Aqila/main/assets/al-aqila-logo.jpg" alt="شعار مؤسسة العقيلة" />
              <img className="brand-name-image" src="https://raw.githubusercontent.com/alaqeela14/Al-Aqila/main/assets/al-aqila-name.png" alt="مؤسسة العقيلة الثقافية الخيرية" />
            </div>

            <div className="header-center">
              <div className="bismillah">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
              <div className="header-center-note">علم، ثقافة، خدمة، وبناء إنساني</div>
            </div>

            <div className="header-actions header-actions-social">
              <button
                type="button"
                className="icon-btn menu-toggle"
                aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'}
                aria-expanded={open}
                aria-controls="site-side-drawer"
                onClick={() => setOpen(!open)}
              >
                <span aria-hidden="true">{open ? '×' : '☰'}</span>
              </button>
              <SocialLinks />
            </div>
          </div>
        </div>
      </header>

      {open && (
        <div className="drawer-layer">
          <button className="drawer-backdrop" type="button" aria-label="إغلاق القائمة" onClick={() => setOpen(false)} />
          <aside className="site-drawer" id="site-side-drawer" aria-label="القائمة الرئيسية" dir="rtl">
            <div className="drawer-heading">
              <strong>القائمة الرئيسية</strong>
              <button type="button" className="drawer-close" aria-label="إغلاق القائمة" onClick={() => setOpen(false)}>×</button>
            </div>
            {renderItems(navItems)}
            <div className="drawer-social"><SocialLinks /></div>
          </aside>
        </div>
      )}

      <div className="marquee" aria-label="دعاء">
        <div className="marquee-track">
          اللهم صل على محمد وآل محمد، وعجل فرجهم — اللهم كن لوليك الحجة بن الحسن صلواتك عليه وعلى آبائه في هذه الساعة وفي كل ساعة ولياً وحافظاً وقائداً وناصراً ودليلاً وعيناً حتى تسكنه أرضك طوعاً وتمتعه فيها طويلاً
          &nbsp;&nbsp;&nbsp; — &nbsp;&nbsp;&nbsp;
          اللهم صل على محمد وآل محمد، وعجل فرجهم — اللهم كن لوليك الحجة بن الحسن صلواتك عليه وعلى آبائه في هذه الساعة وفي كل ساعة ولياً وحافظاً وقائداً وناصراً ودليلاً وعيناً حتى تسكنه أرضك طوعاً وتمتعه فيها طويلاً
        </div>
      </div>
    </>
  );
}
