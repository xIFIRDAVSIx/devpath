"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Menu, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { NAV } from "./nav";
import styles from "./AppShell.module.css";

const COLLAPSE_KEY = "devpath:sidebar-collapsed";

export default function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    try { setCollapsed(localStorage.getItem(COLLAPSE_KEY) === "1"); } catch { /* хранилище недоступно */ }
  }, []);
  useEffect(() => setMobileOpen(false), [pathname]);

  const toggle = () => setCollapsed((c) => {
    try { localStorage.setItem(COLLAPSE_KEY, c ? "0" : "1"); } catch { /* ignore */ }
    return !c;
  });

  return (
    <div className={styles.shell} data-collapsed={collapsed}>
      <header className={styles.topbar}>
        <button className={styles.iconBtn} onClick={() => setMobileOpen(true)} aria-label="Открыть меню"><Menu size={20} /></button>
        <span className={styles.brand}>DEVPATH</span>
      </header>

      {mobileOpen && <div className={styles.backdrop} onClick={() => setMobileOpen(false)} />}

      <aside className={styles.sidebar} data-open={mobileOpen} aria-label="Основная навигация">
        <div className={styles.logoRow}>
          <span className={styles.logo}>{collapsed ? "D" : "DEVPATH"}</span>
          <button className={`${styles.iconBtn} ${styles.collapseBtn}`} onClick={toggle}
            aria-label={collapsed ? "Развернуть меню" : "Свернуть меню"}>
            {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
          </button>
        </div>
        <nav className={styles.nav}>
          {NAV.map(({ href, label, icon: Icon }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link key={href} href={href} className={styles.link} data-active={active}
                title={collapsed ? label : undefined} aria-current={active ? "page" : undefined}>
                <Icon size={18} /><span className={styles.label}>{label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      <main className={styles.main}>{children}</main>
    </div>
  );
}
