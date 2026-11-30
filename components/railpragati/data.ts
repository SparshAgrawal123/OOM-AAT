export type Priority = 'Critical' | 'High' | 'Medium' | 'Low'
export type RequestStatus = 'Pending' | 'Under Review' | 'Scheduled' | 'Completed'
export type MaintenanceRequest = {
  id: string
  asset: string
  location: string
  km: string
  corridor: string
  department: 'ENG' | 'S&T' | 'TRD'
  description: string
  severity: Priority
  due: string
  score: number
  status: RequestStatus
  duration: string
}

export const initialRequests: MaintenanceRequest[] = [
  { id: 'MR-2841', asset: 'Rail joint JN-428', location: 'Kengeri', km: '18/400', corridor: 'Bengaluru–Mysuru', department: 'ENG', description: 'Ultrasonic crack indication on down line', severity: 'Critical', due: '2026-12-01', score: 96, status: 'Pending', duration: '90 min' },
  { id: 'MR-2838', asset: 'Signal S-42', location: 'Nayandahalli', km: '12/800', corridor: 'Bengaluru–Mysuru', department: 'S&T', description: 'Intermittent aspect relay response', severity: 'High', due: '2026-12-02', score: 84, status: 'Under Review', duration: '60 min' },
  { id: 'MR-2834', asset: 'OHE mast M-118', location: 'Ramanagara', km: '42/100', corridor: 'Bengaluru–Mysuru', department: 'TRD', description: 'Insulator discoloration and flash marks', severity: 'High', due: '2026-12-03', score: 79, status: 'Pending', duration: '75 min' },
  { id: 'MR-2829', asset: 'Turnout 16A', location: 'Bidadi', km: '32/600', corridor: 'Bengaluru–Mysuru', department: 'ENG', description: 'Switch lubrication and geometry check', severity: 'Medium', due: '2026-12-05', score: 63, status: 'Scheduled', duration: '45 min' },
  { id: 'MR-2824', asset: 'Track circuit TC-09', location: 'Mysuru Jn', km: '139/200', corridor: 'Bengaluru–Mysuru', department: 'S&T', description: 'Insulation resistance below threshold', severity: 'Medium', due: '2026-12-06', score: 58, status: 'Pending', duration: '50 min' },
  { id: 'MR-2817', asset: 'OHE section isolator', location: 'Channapatna', km: '58/750', corridor: 'Bengaluru–Mysuru', department: 'TRD', description: 'Preventive contact inspection', severity: 'Low', due: '2026-12-09', score: 34, status: 'Pending', duration: '40 min' },
  { id: 'MR-2812', asset: 'Bridge bearing B-07', location: 'Mandya', km: '94/050', corridor: 'Bengaluru–Mysuru', department: 'ENG', description: 'Quarterly bearing movement survey', severity: 'Medium', due: '2026-12-10', score: 52, status: 'Under Review', duration: '80 min' },
  { id: 'MR-2806', asset: 'Signal cable C-11', location: 'Kengeri', km: '18/550', corridor: 'Bengaluru–Mysuru', department: 'S&T', description: 'Cable route water ingress assessment', severity: 'High', due: '2026-12-02', score: 77, status: 'Pending', duration: '55 min' },
]

export const navItems = [
  { label: 'Overview Dashboard', icon: 'LayoutDashboard', group: 'WORKSPACE' },
  { label: 'Maintenance Requests', icon: 'ClipboardList', group: 'WORKSPACE' },
  { label: 'AI Priority Engine', icon: 'Sparkles', group: 'AI PLANNING' },
  { label: 'Task Grouping', icon: 'Layers3', group: 'AI PLANNING' },
  { label: 'Block Optimizer', icon: 'WandSparkles', group: 'AI PLANNING' },
  { label: 'Weekly Block Plan', icon: 'CalendarDays', group: 'SCHEDULES' },
  { label: 'Monthly Block Plan', icon: 'CalendarRange', group: 'SCHEDULES' },
  { label: 'Live Operations', icon: 'Radio', group: 'OPERATIONS' },
  { label: 'Analytics & Reports', icon: 'ChartNoAxesCombined', group: 'OPERATIONS' },
  { label: 'Approval Center', icon: 'ClipboardCheck', group: 'GOVERNANCE' },
  { label: 'Data Integration', icon: 'Database', group: 'GOVERNANCE' },
  { label: 'Settings', icon: 'Settings2', group: 'GOVERNANCE' },
]

export const priorityColor: Record<Priority, string> = {
  Critical: 'critical', High: 'high', Medium: 'medium', Low: 'low',
}
