// Mock Data Service Layer
// Replace these functions with actual API calls when ready

export interface Ticket {
  id: string;
  title: string;
  customer: string;
  status: 'open' | 'pending' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  channel: string;
  assignee: string;
  createdAt: string;
  updatedAt: string;
}

export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: string;
  department: string;
  status: 'active' | 'inactive' | 'pending';
  location: string;
  avatar: string;
}

export interface Application {
  id: string;
  name: string;
  type: string;
  environment: string;
  clientId: string;
  status: 'active' | 'inactive';
  createdAt: string;
  redirectUris: string[];
  logoutUris: string[];
}

export interface AuditEntry {
  id: string;
  action: string;
  user: string;
  userAvatar: string;
  riskLevel: 'low' | 'medium' | 'high';
  status: 'completed' | 'pending' | 'failed';
  timestamp: string;
}

export interface AccrualRule {
  id: string;
  name: string;
  type: string;
  accrualRate: number;
  frequency: string;
  maxCarryOver: number;
  waitingPeriod: number;
  prorated: boolean;
  employeesCount: number;
  status: 'active' | 'inactive';
}

// Mock Data - HelpDesk
export const mockTickets: Ticket[] = [
  {
    id: 'TKT-001',
    title: 'Cannot access dashboard',
    customer: 'John Smith',
    status: 'open',
    priority: 'high',
    channel: 'Email',
    assignee: 'Alex Morgan',
    createdAt: '2024-03-18T10:30:00Z',
    updatedAt: '2024-03-18T10:30:00Z',
  },
  {
    id: 'TKT-002',
    title: 'Feature request: Dark mode',
    customer: 'Sarah Wilson',
    status: 'pending',
    priority: 'medium',
    channel: 'Chat',
    assignee: 'Mike Chen',
    createdAt: '2024-03-17T14:20:00Z',
    updatedAt: '2024-03-18T09:15:00Z',
  },
  // Add more mock tickets...
];

// Mock Data - Employees
export const mockEmployees: Employee[] = [
  {
    id: 'EMP-001',
    firstName: 'John',
    lastName: 'Smith',
    email: 'john.smith@karnovate.com',
    phone: '+1 (555) 123-4567',
    role: 'Senior Software Engineer',
    department: 'Engineering',
    status: 'inactive',
    location: 'San Francisco, CA',
    avatar: 'https://i.pravatar.cc/150?img=12',
  },
  {
    id: 'EMP-002',
    firstName: 'Lisa',
    lastName: 'Chen',
    email: 'lisa.chen@karnovate.com',
    phone: '+1 (555) 234-5678',
    role: 'Marketing Manager',
    department: 'Marketing',
    status: 'active',
    location: 'New York, NY',
    avatar: 'https://i.pravatar.cc/150?img=5',
  },
  {
    id: 'EMP-003',
    firstName: 'David',
    lastName: 'Park',
    email: 'david.park@karnovate.com',
    phone: '+1 (555) 345-6789',
    role: 'Sales Director',
    department: 'Sales',
    status: 'pending',
    location: 'Austin, TX',
    avatar: 'https://i.pravatar.cc/150?img=8',
  },
  {
    id: 'EMP-004',
    firstName: 'Maria',
    lastName: 'Garcia',
    email: 'maria.garcia@karnovate.com',
    phone: '+1 (555) 456-7890',
    role: 'Product Designer',
    department: 'Design',
    status: 'active',
    location: 'Los Angeles, CA',
    avatar: 'https://i.pravatar.cc/150?img=9',
  },
  {
    id: 'EMP-005',
    firstName: 'James',
    lastName: 'Wilson',
    email: 'james.wilson@karnovate.com',
    phone: '+1 (555) 567-8901',
    role: 'DevOps Engineer',
    department: 'Engineering',
    status: 'active',
    location: 'Seattle, WA',
    avatar: 'https://i.pravatar.cc/150?img=13',
  },
  {
    id: 'EMP-006',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@karnovate.com',
    phone: '+1 (555) 678-9012',
    role: 'HR Specialist',
    department: 'Human Resources',
    status: 'active',
    location: 'Chicago, IL',
    avatar: 'https://i.pravatar.cc/150?img=10',
  },
  {
    id: 'EMP-007',
    firstName: 'Alex',
    lastName: 'Turner',
    email: 'alex.turner@karnovate.com',
    phone: '+1 (555) 789-0123',
    role: 'Data Analyst',
    department: 'Analytics',
    status: 'active',
    location: 'Boston, MA',
    avatar: 'https://i.pravatar.cc/150?img=14',
  },
  {
    id: 'EMP-008',
    firstName: 'Robert',
    lastName: 'Lee',
    email: 'robert.lee@karnovate.com',
    phone: '+1 (555) 890-1234',
    role: 'Finance Manager',
    department: 'Finance',
    status: 'active',
    location: 'Miami, FL',
    avatar: 'https://i.pravatar.cc/150?img=15',
  },
];

// Mock Data - Applications
export const mockApplications: Application[] = [
  {
    id: 'app-001',
    name: 'E-Commerce Dashboard',
    type: 'Web Application',
    environment: 'Production',
    clientId: 'portal-app-client-2024',
    status: 'active',
    createdAt: '2024-01-15',
    redirectUris: ['https://app.ecommerce.com/callback', 'https://app.ecommerce.com/auth/callback'],
    logoutUris: ['https://app.ecommerce.com/logout'],
  },
  {
    id: 'app-002',
    name: 'Enterprise Portal App',
    type: 'Web Application',
    environment: 'Production',
    clientId: 'enterprise-portal-2024',
    status: 'active',
    createdAt: '2024-02-20',
    redirectUris: ['https://portal.company.com/callback'],
    logoutUris: ['https://portal.company.com/logout'],
  },
];

// Mock Data - Audit Entries
export const mockAuditEntries: AuditEntry[] = [
  {
    id: 'audit-001',
    action: 'User Deletion',
    user: 'Admin User',
    userAvatar: 'https://i.pravatar.cc/150?img=1',
    riskLevel: 'high',
    status: 'completed',
    timestamp: '2m ago',
  },
  {
    id: 'audit-002',
    action: 'Permission Change',
    user: 'Sarah Wilson',
    userAvatar: 'https://i.pravatar.cc/150?img=5',
    riskLevel: 'medium',
    status: 'pending',
    timestamp: '15m ago',
  },
  {
    id: 'audit-003',
    action: 'Data Export',
    user: 'Mike Chen',
    userAvatar: 'https://i.pravatar.cc/150?img=7',
    riskLevel: 'high',
    status: 'completed',
    timestamp: '1h ago',
  },
];

// Mock Data - Accrual Rules
export const mockAccrualRules: AccrualRule[] = [
  {
    id: 'rule-001',
    name: 'Annual Leave Accrual',
    type: 'Vacation accrual',
    accrualRate: 2.08,
    frequency: 'Monthly',
    maxCarryOver: 5,
    waitingPeriod: 90,
    prorated: true,
    employeesCount: 247,
    status: 'active',
  },
  {
    id: 'rule-002',
    name: 'Sick Leave Accrual',
    type: 'Medical accrual',
    accrualRate: 1.0,
    frequency: 'Monthly',
    maxCarryOver: 3,
    waitingPeriod: 30,
    prorated: true,
    employeesCount: 247,
    status: 'active',
  },
  {
    id: 'rule-003',
    name: 'Personal Time Accrual',
    type: 'Personal days',
    accrualRate: 2.0,
    frequency: 'Quarterly',
    maxCarryOver: 2,
    waitingPeriod: 180,
    prorated: false,
    employeesCount: 198,
    status: 'active',
  },
];

// API Service Functions (Replace with actual API calls)

export const ticketService = {
  getAll: async (): Promise<Ticket[]> => {
    // TODO: Replace with actual API call
    // return await fetch('/api/tickets').then(res => res.json());
    return new Promise((resolve) => setTimeout(() => resolve(mockTickets), 500));
  },
  
  getById: async (id: string): Promise<Ticket | undefined> => {
    // TODO: Replace with actual API call
    return new Promise((resolve) => 
      setTimeout(() => resolve(mockTickets.find(t => t.id === id)), 500)
    );
  },
  
  create: async (ticket: Omit<Ticket, 'id'>): Promise<Ticket> => {
    // TODO: Replace with actual API call
    const newTicket = { ...ticket, id: `TKT-${Date.now()}` };
    return new Promise((resolve) => setTimeout(() => resolve(newTicket), 500));
  },
  
  update: async (id: string, updates: Partial<Ticket>): Promise<Ticket> => {
    // TODO: Replace with actual API call
    const ticket = mockTickets.find(t => t.id === id);
    const updated = { ...ticket, ...updates } as Ticket;
    return new Promise((resolve) => setTimeout(() => resolve(updated), 500));
  },
};

export const employeeService = {
  getAll: async (): Promise<Employee[]> => {
    // TODO: Replace with actual API call
    return new Promise((resolve) => setTimeout(() => resolve(mockEmployees), 500));
  },
  
  getById: async (id: string): Promise<Employee | undefined> => {
    // TODO: Replace with actual API call
    return new Promise((resolve) => 
      setTimeout(() => resolve(mockEmployees.find(e => e.id === id)), 500)
    );
  },
  
  create: async (employee: Omit<Employee, 'id'>): Promise<Employee> => {
    // TODO: Replace with actual API call
    const newEmployee = { ...employee, id: `EMP-${Date.now()}` };
    return new Promise((resolve) => setTimeout(() => resolve(newEmployee), 500));
  },
  
  update: async (id: string, updates: Partial<Employee>): Promise<Employee> => {
    // TODO: Replace with actual API call
    const employee = mockEmployees.find(e => e.id === id);
    const updated = { ...employee, ...updates } as Employee;
    return new Promise((resolve) => setTimeout(() => resolve(updated), 500));
  },
};

export const applicationService = {
  getAll: async (): Promise<Application[]> => {
    // TODO: Replace with actual API call
    return new Promise((resolve) => setTimeout(() => resolve(mockApplications), 500));
  },
  
  getById: async (id: string): Promise<Application | undefined> => {
    // TODO: Replace with actual API call
    return new Promise((resolve) => 
      setTimeout(() => resolve(mockApplications.find(a => a.id === id)), 500)
    );
  },
  
  create: async (app: Omit<Application, 'id'>): Promise<Application> => {
    // TODO: Replace with actual API call
    const newApp = { ...app, id: `app-${Date.now()}` };
    return new Promise((resolve) => setTimeout(() => resolve(newApp), 500));
  },
};

export const auditService = {
  getAll: async (): Promise<AuditEntry[]> => {
    // TODO: Replace with actual API call
    return new Promise((resolve) => setTimeout(() => resolve(mockAuditEntries), 500));
  },
};

export const accrualRuleService = {
  getAll: async (): Promise<AccrualRule[]> => {
    // TODO: Replace with actual API call
    return new Promise((resolve) => setTimeout(() => resolve(mockAccrualRules), 500));
  },
  
  create: async (rule: Omit<AccrualRule, 'id'>): Promise<AccrualRule> => {
    // TODO: Replace with actual API call
    const newRule = { ...rule, id: `rule-${Date.now()}` };
    return new Promise((resolve) => setTimeout(() => resolve(newRule), 500));
  },
};
