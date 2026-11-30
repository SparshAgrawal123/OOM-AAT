'use client'

import { useMemo } from 'react'
import { AlertTriangle, ArrowDownRight, ArrowUpRight, Clock3, Gauge, Layers3, Radio, ShieldCheck, Sparkles, TrainFront, Wrench } from 'lucide-react'
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { MaintenanceRequest } from './data'
import { Badge, MetricCard, Panel } from './shared'

const priorityData = [{ name: 'Critical', value: 18, color: '#d74d46' }, { name: 'High', value: 46, color: '#ec9b3b' }, { name: 'Medium', value: 112, color: '#3984c5' }, { name: 'Low', value: 72, color: '#51a77a' }]
const deptData = [{ dept: 'ENG', tasks: 82, planned: 55 }, { dept: 'S&T', tasks: 64, planned: 42 }, { dept: 'TRD', tasks: 48, planned: 36 }, { dept: 'Other', tasks: 32, planned: 20 }]
const schedule = [
  { id: 'BLK-241', corridor: 'Bengaluru–Mysuru', time: '01:00 – 03:30', dept: 'ENG · S&T · TRD', tasks: '6 tasks', status: 'Approved', tone: 'green' },
  { id: 'BLK-244', corridor: 'Mysuru–Hassan', time: '02:15 – 04:00', dept: 'ENG · TRD', tasks: '4 tasks', status: 'Pending review', tone: 'amber' },
  { id: 'BLK-247', corridor: 'Bengaluru–Tumakuru', time: '00:30 – 02:00', dept: 'S&T', tasks: '3 tasks', status: 'Scheduled', tone: 'blue' },
]

export function Dashboard({ requests, onNavigate, onOptimize }: { requests: MaintenanceRequest[]; onNavigate: (page: string) => void; onOptimize: () => void }) {
  const pending = useMemo(() => requests.filter(r => r.status !== 'Completed').length, [requests])
  return <div className="page-content">
    <div className="welcome-row"><div><div className="eyebrow">MONDAY, 30 NOVEMBER 2026 <span className="live-pulse" /></div><h1>Good morning, Planner</h1><p>Here&apos;s the maintenance picture across Bengaluru Division today.</p></div><button className="button-primary" onClick={onOptimize}><Sparkles size={16} /> Run AI optimization</button></div>
    <div className="demo-note"><span className="demo-dot" /> DEMO ENVIRONMENT <span>·</span> Simulated railway data — not connected to live systems</div>
    <div className="metrics-grid">
      <MetricCard label="Pending maintenance tasks" value={`${248 + requests.length - 8}`} change="12 due this week" icon={<Wrench size={17} />} tone="blue" foot="Across 3 departments" />
      <MetricCard label="Critical assets" value="18" change="3 need attention" icon={<AlertTriangle size={17} />} tone="red" foot="Priority score above 90" />
      <MetricCard label="Planned blocks this week" value="32" change="+4 vs last week" icon={<Layers3 size={17} />} tone="amber" foot="8 awaiting approval" />
      <MetricCard label="Corridor occupation" value="96 hrs" change="↓ 18% this month" icon={<Clock3 size={17} />} tone="purple" foot="Across division corridors" />
      <MetricCard label="On-time maintenance" value="87%" change="↑ 6.2%" icon={<ShieldCheck size={17} />} tone="green" foot="Rolling 30-day average" />
      <MetricCard label="AI optimization score" value="92%" change="+8 pts" icon={<Gauge size={17} />} tone="cyan" foot="Last plan · 28 Nov" />
    </div>
    <div className="dashboard-grid">
      <Panel title="Maintenance priority overview" subtitle="248 active requests by urgency" action={<button className="text-button" onClick={() => onNavigate('AI Priority Engine')}>View priority engine</button>}>
        <div className="priority-chart-wrap"><div className="donut-wrap"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={priorityData} dataKey="value" innerRadius={58} outerRadius={83} paddingAngle={3} stroke="none">{priorityData.map(entry => <Cell key={entry.name} fill={entry.color} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer><div className="donut-center"><strong>248</strong><span>Requests</span></div></div><div className="legend-list">{priorityData.map(item => <div className="legend-row" key={item.name}><i style={{ background: item.color }} /><span>{item.name}</span><strong>{item.value}</strong><small>{Math.round(item.value / 248 * 100)}%</small></div>)}</div></div>
      </Panel>
      <Panel title="Department workload" subtitle="Open vs. scheduled tasks" action={<button className="icon-button" aria-label="Workload details"><ArrowUpRight size={16} /></button>}>
        <div className="chart-area"><ResponsiveContainer width="100%" height="100%"><BarChart data={deptData} barGap={5}><CartesianGrid vertical={false} stroke="#edf0f4" /><XAxis dataKey="dept" axisLine={false} tickLine={false} tick={{ fill: '#7a8594', fontSize: 11 }} /><YAxis axisLine={false} tickLine={false} tick={{ fill: '#7a8594', fontSize: 10 }} /><Tooltip cursor={{ fill: '#f5f7fa' }} /><Bar dataKey="tasks" fill="#2e72ad" radius={[4,4,0,0]} name="Open" /><Bar dataKey="planned" fill="#8ac9cb" radius={[4,4,0,0]} name="Scheduled" /></BarChart></ResponsiveContainer></div><div className="chart-legend"><span><i className="legend-blue" /> Open tasks</span><span><i className="legend-teal" /> Scheduled</span></div>
      </Panel>
      <Panel title="Corridor utilization" subtitle="Current week · Bengaluru Division" action={<Badge tone="green" dot>Healthy</Badge>}>
        <div className="utilization-head"><strong>68%</strong><span>occupied window</span><span className="util-delta"><ArrowDownRight size={14} /> 9% vs last week</span></div><div className="util-track"><span style={{ width: '68%' }} /></div><div className="util-labels"><span>0h occupied</span><span>96 of 142 available hrs</span></div><div className="corridor-list"><div><span><i className="corridor-dot blue" /> Bengaluru–Mysuru</span><strong>72%</strong><div className="mini-track"><i style={{ width: '72%' }} /></div></div><div><span><i className="corridor-dot cyan" /> Bengaluru–Tumakuru</span><strong>61%</strong><div className="mini-track"><i style={{ width: '61%' }} /></div></div><div><span><i className="corridor-dot amber" /> Mysuru–Hassan</span><strong>48%</strong><div className="mini-track"><i style={{ width: '48%' }} /></div></div></div>
      </Panel>
      <Panel title="Upcoming block schedule" subtitle="Next 24 hours" action={<button className="text-button" onClick={() => onNavigate('Weekly Block Plan')}>Full schedule</button>} className="schedule-panel">
        <div className="schedule-table"><div className="table-head"><span>BLOCK / CORRIDOR</span><span>WINDOW</span><span>TEAMS</span><span>STATUS</span></div>{schedule.map(row => <div className="schedule-row" key={row.id}><div><strong>{row.id}</strong><span>{row.corridor}</span></div><span className="schedule-time">{row.time}</span><span>{row.dept}<small>{row.tasks}</small></span><Badge tone={row.tone} dot>{row.status}</Badge></div>)}</div>
      </Panel>
      <Panel title="AI planning insights" subtitle="Recommendations from the latest analysis" className="insight-panel" action={<span className="ai-label"><Sparkles size={13} /> AI ASSIST</span>}>
        <div className="insight-list"><div className="insight-item"><span className="insight-icon green"><Layers3 size={16} /></span><p><strong>6 compatible tasks</strong> can be combined into one Bengaluru–Mysuru block.<small>Potential occupation reduction: 42%</small></p><button aria-label="View grouping" onClick={() => onNavigate('Task Grouping')}><ArrowUpRight size={15} /></button></div><div className="insight-item"><span className="insight-icon amber"><AlertTriangle size={16} /></span><p><strong>3 critical requests</strong> require immediate scheduling.<small>Highest risk: Rail joint JN-428 · Kengeri</small></p><button aria-label="View priority" onClick={() => onNavigate('AI Priority Engine')}><ArrowUpRight size={15} /></button></div><div className="insight-item"><span className="insight-icon blue"><TrainFront size={16} /></span><p><strong>Low-traffic window found</strong> between 01:00–04:00 this Thursday.<small>Passenger impact forecast: minimal</small></p><button aria-label="Open optimizer" onClick={() => onNavigate('Block Optimizer')}><ArrowUpRight size={15} /></button></div></div>
      </Panel>
    </div>
    <div className="footer-note"><Radio size={14} /> Last data refresh: 2 minutes ago <span>·</span> <button onClick={() => onNavigate('Data Integration')}>View data sources</button></div>
  </div>
}
