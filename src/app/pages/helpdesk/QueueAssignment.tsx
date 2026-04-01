import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  Typography,
  Avatar,
} from "@mui/material";
import {
  RefreshCw,
  Plus,
  Settings,
  AlertTriangle,
  Wrench,
  CreditCard,
  MessageSquare,
  ClipboardList,
  Timer,
  Users,
  Clock,
  Zap,
  Scale,
  Target,
  Inbox,
  CheckCircle,
} from "lucide-react";

export function QueueAssignment() {
  const queues = [
    { name: "Critical Issues", priority: "High Priority", icon: AlertTriangle, color: "#fee2e2", inQueue: 23, assigned: 8, avgWait: "1.2m", agents: 6, agentCount: 12 },
    { name: "Technical Support", priority: "Medium Priority", icon: Wrench, color: "#dbeafe", inQueue: 56, assigned: 14, avgWait: "3.8m", agents: 10, agentCount: 18 },
    { name: "Billing & Payments", priority: "Medium Priority", icon: CreditCard, color: "#dcfce7", inQueue: 34, assigned: 9, avgWait: "5.1m", agents: 8, agentCount: 10 },
    { name: "General Inquiries", priority: "Low Priority", icon: MessageSquare, color: "#ede9fe", inQueue: 74, assigned: 12, avgWait: "8.5m", agents: 8, agentCount: 15 },
  ];

  const agents = [
    { name: "Alex Morgan", role: "Technical Lead", avatar: "https://i.pravatar.cc/150?img=7", status: "Available", statusColor: "success" as const },
    { name: "Sarah Chen", role: "Billing Support", avatar: "https://i.pravatar.cc/150?img=5", status: "Busy", statusColor: "warning" as const },
    { name: "Mike Johnson", role: "Critical Issues", avatar: "https://i.pravatar.cc/150?img=11", status: "Available", statusColor: "success" as const },
    { name: "Emma Davis", role: "General Support", avatar: "https://i.pravatar.cc/150?img=9", status: "Available", statusColor: "success" as const },
  ];

  const assignmentRules = [
    { icon: Zap, title: "Priority First", desc: "High priority tickets assigned before others", color: "#dbeafe" },
    { icon: Scale, title: "Load Balancing", desc: "Distribute tickets evenly among agents", color: "#ede9fe" },
    { icon: Target, title: "Skill Matching", desc: "Match tickets to agent expertise", color: "#dcfce7" },
    { icon: Clock, title: "Wait Time Cap", desc: "Escalate if wait exceeds 10 minutes", color: "#ffedd5" },
  ];

  const recentAssignments = [
    { ticketId: "TKT-8921", assignedTo: "Alex Morgan", time: "2m ago" },
    { ticketId: "TKT-8920", assignedTo: "Mike Johnson", time: "5m ago" },
    { ticketId: "TKT-8919", assignedTo: "Emma Davis", time: "8m ago" },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ xs: "flex-start", md: "center" }} mb={3}>
        <Box>
          <Typography variant="h5" fontWeight={700}>Queue Assignment</Typography>
          <Stack direction="row" spacing={1} mt={1}>
            <Typography variant="body2" color="primary">Home</Typography>
            <Typography variant="body2" color="text.secondary">/</Typography>
            <Typography variant="body2" color="primary">Support Tools</Typography>
            <Typography variant="body2" color="text.secondary">/</Typography>
            <Typography variant="body2" color="text.primary">Queue Assignment</Typography>
          </Stack>
        </Box>
        <Stack direction="row" spacing={2}>
          <Button variant="outlined" startIcon={<RefreshCw size={16} />}>Refresh Queues</Button>
          <Button variant="contained" startIcon={<Plus size={16} />}>Create Queue</Button>
        </Stack>
      </Stack>

      <Grid container spacing={3} mb={4}>
        {[
          { label: "Active Queues", value: "12", icon: ClipboardList, badge: "+5", color: "#dbeafe" },
          { label: "In Queue", value: "187", icon: Timer, badge: "+23", color: "#ffedd5" },
          { label: "Available Agents", value: "34", icon: Users, badge: "+12", color: "#dcfce7" },
          { label: "Avg Wait Time", value: "4.2m", icon: Clock, badge: "-18%", color: "#ede9fe" },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <Grid item xs={12} md={6} lg={3} key={stat.label}>
              <Card variant="outlined" sx={{ borderRadius: 2 }}>
                <CardContent>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                    <Box sx={{ width: 48, height: 48, borderRadius: 2, backgroundColor: stat.color, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Icon size={22} />
                    </Box>
                    <Chip label={stat.badge} size="small" />
                  </Stack>
                  <Typography variant="h4" fontWeight={700}>{stat.value}</Typography>
                  <Typography variant="body2" color="text.secondary">{stat.label}</Typography>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      <Card variant="outlined" sx={{ borderRadius: 2, mb: 3 }}>
        <Box p={3} borderBottom="1px solid" borderColor="divider">
          <Typography variant="h6" fontWeight={700}>Support Queues</Typography>
          <Stack direction="row" spacing={1} mt={2}>
            <Button variant="contained" size="small">All Queues</Button>
            <Button variant="outlined" size="small">Sort by Priority</Button>
          </Stack>
        </Box>
        <Stack spacing={2} p={3}>
          {queues.map((queue) => {
            const Icon = queue.icon;
            return (
              <Box key={queue.name} sx={{ borderRadius: 2, border: "1px solid #e5e7eb", backgroundColor: queue.color, p: 2 }}>
                <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ xs: "flex-start", md: "center" }} mb={2}>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Box sx={{ width: 48, height: 48, borderRadius: 2, backgroundColor: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Icon size={24} />
                    </Box>
                    <Box>
                      <Typography fontWeight={700}>{queue.name}</Typography>
                      <Typography variant="body2" color="text.secondary">{queue.priority}</Typography>
                      <Typography variant="caption" color="text.secondary">Urgent technical and security issues requiring immediate attention</Typography>
                    </Box>
                  </Stack>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Button variant="text"><Settings size={16} /></Button>
                    <Button variant="contained">View Queue</Button>
                  </Stack>
                </Stack>

                <Grid container spacing={2} mb={2}>
                  {[
                    { label: "In Queue", value: queue.inQueue },
                    { label: "Assigned", value: queue.assigned },
                    { label: "Avg Wait", value: queue.avgWait },
                    { label: "Agents", value: `${queue.agents} / ${queue.agentCount}` },
                  ].map((item) => (
                    <Grid item xs={6} md={3} key={item.label}>
                      <Typography variant="caption" color="text.secondary">{item.label}</Typography>
                      <Typography variant="h6" fontWeight={700}>{item.value}</Typography>
                    </Grid>
                  ))}
                </Grid>

                <Typography variant="body2" color="text.secondary" mb={1}>
                  Assigned Agents <strong>{queue.agents}</strong>
                </Typography>
                <Stack direction="row" spacing={-0.5}>
                  {[...Array(Math.min(queue.agents, 4))].map((_, j) => (
                    <Avatar key={j} src={`https://i.pravatar.cc/150?img=${j + 5}`} sx={{ width: 32, height: 32, border: "2px solid #fff" }} />
                  ))}
                  {queue.agents > 4 && (
                    <Box sx={{ width: 32, height: 32, borderRadius: "50%", backgroundColor: "#e5e7eb", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "#6b7280", border: "2px solid #fff" }}>
                      +{queue.agents - 4}
                    </Box>
                  )}
                </Stack>
              </Box>
            );
          })}
        </Stack>
      </Card>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Card variant="outlined" sx={{ borderRadius: 2, p: 3 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography fontWeight={700}>Agent Availability</Typography>
              <Button variant="text" size="small">View All Agents</Button>
            </Stack>
            <Stack spacing={2}>
              {agents.map((agent) => (
                <Box key={agent.name} sx={{ p: 2, borderRadius: 2, backgroundColor: "#f8fafc", display: "flex", alignItems: "center", gap: 2 }}>
                  <Avatar src={agent.avatar} />
                  <Box flex={1}>
                    <Typography variant="body2" fontWeight={600}>{agent.name}</Typography>
                    <Typography variant="caption" color="text.secondary">{agent.role}</Typography>
                  </Box>
                  <Chip label={agent.status} color={agent.statusColor} size="small" />
                </Box>
              ))}
            </Stack>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card variant="outlined" sx={{ borderRadius: 2, p: 3 }}>
            <Typography fontWeight={700} mb={2}>Assignment Rules</Typography>
            <Stack spacing={2}>
              {assignmentRules.map((rule) => {
                const Icon = rule.icon;
                return (
                  <Box key={rule.title} sx={{ p: 2, borderRadius: 2, backgroundColor: rule.color, display: "flex", gap: 2 }}>
                    <Icon size={20} />
                    <Box>
                      <Typography variant="body2" fontWeight={600}>{rule.title}</Typography>
                      <Typography variant="caption" color="text.secondary">{rule.desc}</Typography>
                    </Box>
                  </Box>
                );
              })}
            </Stack>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card variant="outlined" sx={{ borderRadius: 2, p: 3 }}>
            <Typography fontWeight={700} mb={2}>Recent Assignments</Typography>
            <Stack spacing={2}>
              {recentAssignments.map((assignment) => (
                <Box key={assignment.ticketId} sx={{ p: 2, borderRadius: 2, backgroundColor: "#ecfdf3", border: "1px solid #bbf7d0", display: "flex", alignItems: "center", gap: 2 }}>
                  <Box sx={{ width: 28, height: 28, borderRadius: "50%", backgroundColor: "#22c55e", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <CheckCircle size={14} />
                  </Box>
                  <Box flex={1}>
                    <Typography variant="body2" fontWeight={600}>{assignment.ticketId}</Typography>
                    <Typography variant="caption" color="text.secondary">Assigned to {assignment.assignedTo}</Typography>
                  </Box>
                  <Typography variant="caption" color="text.secondary">{assignment.time}</Typography>
                </Box>
              ))}
            </Stack>
          </Card>
        </Grid>
      </Grid>

      <Card variant="outlined" sx={{ borderRadius: 2, p: 3, mt: 3 }}>
        <Typography fontWeight={700} mb={3}>Assignment Flow</Typography>
        <Grid container spacing={2}>
          {[
            { title: "Ticket Enters Queue", desc: "Routed ticket placed in appropriate queue", icon: Inbox, color: "#dbeafe" },
            { title: "Priority Sorting", desc: "Tickets ordered by priority and wait time", icon: Zap, color: "#ede9fe" },
            { title: "Agent Availability Check", desc: "System identifies available qualified agents", icon: Users, color: "#ffedd5" },
            { title: "Assignment Complete", desc: "Ticket assigned and agent notified", icon: CheckCircle, color: "#dcfce7" },
          ].map((step) => {
            const Icon = step.icon;
            return (
              <Grid item xs={12} md={3} key={step.title}>
                <Box sx={{ p: 2, borderRadius: 2, backgroundColor: step.color, textAlign: "center" }}>
                  <Box sx={{ width: 48, height: 48, borderRadius: "50%", backgroundColor: "#fff", display: "flex", alignItems: "center", justifyContent: "center", mx: "auto", mb: 2 }}>
                    <Icon size={22} />
                  </Box>
                  <Typography fontWeight={700}>{step.title}</Typography>
                  <Typography variant="caption" color="text.secondary">{step.desc}</Typography>
                </Box>
              </Grid>
            );
          })}
        </Grid>
      </Card>
    </Box>
  );
}
