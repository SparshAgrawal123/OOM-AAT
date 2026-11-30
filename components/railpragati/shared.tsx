'use client'

import type { ReactNode } from 'react'
import { ArrowUpRight, ChevronRight } from 'lucide-react'

export function PageHeading({ eyebrow, title, description, action }: { eyebrow?: string; title: string; description?: string; action?: ReactNode }) {
  return <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1>{description && <p>{description}</p>}</div>{action && <div className="heading-action">{action}</div>}</div>
}

export function Panel({ title, subtitle, action, children, className = '' }: { title?: string; subtitle?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return <section className={`panel ${className}`}><div className="panel-top">{(title || subtitle) && <div>{title && <h2>{title}</h2>}{subtitle && <p>{subtitle}</p>}</div>}{action && <div>{action}</div>}</div>{children}</section>
}

export function Badge({ children, tone = 'neutral', dot = false }: { children: ReactNode; tone?: string; dot?: boolean }) {
  return <span className={`badge badge-${tone}`}>{dot && <i />}{children}</span>
}

export function MetricCard({ label, value, change, icon, tone = 'blue', foot }: { label: string; value: string; change?: string; icon: ReactNode; tone?: string; foot?: string }) {
  return <div className="metric-card"><div className="metric-top"><span>{label}</span><span className={`metric-icon ${tone}`}>{icon}</span></div><div className="metric-value-row"><strong>{value}</strong>{change && <span className="metric-change">{change}</span>}</div>{foot && <div className="metric-foot">{foot}</div>}</div>
}

export function LinkAction({ children, onClick }: { children: ReactNode; onClick?: () => void }) {
  return <button className="link-action" onClick={onClick}>{children}<ArrowUpRight size={14} /></button>
}

export function Breadcrumb({ current }: { current: string }) {
  return <div className="breadcrumb"><span>RailPragati AI</span><ChevronRight size={13} /><strong>{current}</strong></div>
}
