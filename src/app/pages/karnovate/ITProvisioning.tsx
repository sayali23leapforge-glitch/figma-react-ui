import { Laptop, CheckCircle, Clock, Package } from "lucide-react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

export function ITProvisioning() {
  const provisioningRequests = [
    {
      name: "Sarah Johnson",
      role: "Senior Developer",
      department: "Engineering",
      startDate: "Dec 15, 2024",
      package: "Developer Pro",
      items: [
        { icon: "💻", name: 'Macbook Pro 16" M3' },
        { icon: "⌨️", name: "Mechanical Keyboard" },
        { icon: "🖥️", name: 'Dell 27" 4K Monitor' },
        { icon: "🖱️", name: "Wireless Mouse" },
      ],
      status: "Urgent",
      statusBadge: "warning",
      avatar: "https://i.pravatar.cc/150?img=5",
    },
    {
      name: "Mark Wilson",
      role: "Product Manager",
      department: "Product",
      startDate: "Dec 18, 2024",
      package: "Business Standard",
      items: [
        { icon: "💻", name: "MacBook Air M2" },
        { icon: "📱", name: "iPhone 15 Pro" },
        { icon: "🎧", name: "Noise Cancelling Headset" },
        { icon: "🔌", name: "USB-C Adapter Kit" },
      ],
      status: "In Progress",
      statusBadge: "info",
      eta: "Dec 16",
      avatar: "https://i.pravatar.cc/150?img=12",
    },
    {
      name: "Emily Davis",
      role: "UX Designer",
      department: "Design",
      startDate: "Dec 20, 2024",
      package: "Creative Suite",
      items: [
        { icon: "💻", name: 'MacBook Pro 14" M3' },
        { icon: "📱", name: 'iPad Pro 12.9"' },
        { icon: "✏️", name: "Apple Pencil Pro" },
        { icon: "🖥️", name: 'LG 27" 5K Display' },
      ],
      status: "Completed",
      statusBadge: "success",
      avatar: "https://i.pravatar.cc/150?img=9",
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            IT Provisioning
          </Typography>
          <Stack direction="row" spacing={1} color="text.secondary" sx={{ mt: 1 }}>
            <Typography variant="body2">Home</Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2">HRM</Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2" color="text.primary">
              IT Provisioning
            </Typography>
          </Stack>
        </Box>
        <Button variant="contained" color="warning">
          + New Request
        </Button>
      </Stack>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          { label: "Requests", value: "12", icon: Laptop, chip: "This month", color: "info.main" },
          { label: "Completed", value: "8", icon: CheckCircle, chip: "+12%", color: "success.main" },
          { label: "In Progress", value: "3", icon: Clock, chip: "Active", color: "warning.main" },
          { label: "Packages", value: "5", icon: Package, chip: "Templates", color: "secondary.main" },
        ].map((stat) => (
          <Grid item xs={12} md={6} lg={3} key={stat.label}>
            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: 2,
                      bgcolor: stat.color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <stat.icon size={20} color="#fff" />
                  </Box>
                  <Chip label={stat.chip} size="small" />
                </Stack>
                <Typography variant="h5" fontWeight={700}>
                  {stat.value}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {stat.label}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={2}>
        {provisioningRequests.map((request) => (
          <Grid item xs={12} lg={4} key={request.name}>
            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Stack spacing={2}>
                  <Stack direction="row" alignItems="center" justifyContent="space-between">
                    <Box>
                      <Typography fontWeight={700}>{request.name}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {request.role} · {request.department}
                      </Typography>
                    </Box>
                    <Chip label={request.status} color={request.statusBadge as any} />
                  </Stack>
                  <Typography variant="body2" color="text.secondary">
                    Start Date: {request.startDate}
                  </Typography>
                  <Typography fontWeight={600}>{request.package}</Typography>
                  <Stack spacing={1}>
                    {request.items.map((item) => (
                      <Stack key={item.name} direction="row" spacing={1} alignItems="center">
                        <Box sx={{ fontSize: 18 }}>{item.icon}</Box>
                        <Typography variant="body2">{item.name}</Typography>
                      </Stack>
                    ))}
                  </Stack>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
