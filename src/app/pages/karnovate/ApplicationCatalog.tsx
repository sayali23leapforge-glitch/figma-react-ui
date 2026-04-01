import {
  Box,
  Button,
  Chip,
  Grid,
  IconButton,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Link } from "react-router";
import {
  Shield,
  Users,
  BarChart3,
  DollarSign,
  Calendar,
  MessageSquare,
  Briefcase,
  Database,
  Search,
  Star,
  Download,
} from "lucide-react";

const categories = [
  { id: "all", label: "All Apps", count: 12 },
  { id: "installed", label: "Installed", count: 8 },
  { id: "security", label: "Security", count: 3 },
  { id: "hr", label: "HR & Workforce", count: 4 },
  { id: "finance", label: "Finance", count: 2 },
  { id: "analytics", label: "Analytics", count: 3 },
];

const applications = [
  {
    id: "iam",
    name: "IAM Security Suite",
    description: "Complete identity and access management platform with SSO, MFA, and RBAC",
    icon: Shield,
    category: "Security",
    rating: 4.9,
    reviews: 247,
    installed: true,
    version: "2.1.0",
    price: "Enterprise",
  },
  {
    id: "hrm",
    name: "Human Resource Management",
    description: "End-to-end HR solution covering recruitment, onboarding, performance, and payroll",
    icon: Users,
    category: "HR & Workforce",
    rating: 4.8,
    reviews: 312,
    installed: true,
    version: "2.4.1",
    price: "Premium",
  },
  {
    id: "analytics",
    name: "Analytics & BI Suite",
    description: "Advanced business intelligence with real-time dashboards and predictive analytics",
    icon: BarChart3,
    category: "Analytics",
    rating: 4.7,
    reviews: 189,
    installed: true,
    version: "3.0.2",
    price: "Enterprise",
  },
  {
    id: "payroll",
    name: "Payroll Management Pro",
    description: "Automated payroll processing with compliance tracking and multi-currency support",
    icon: DollarSign,
    category: "Finance",
    rating: 4.6,
    reviews: 156,
    installed: true,
    version: "1.8.5",
    price: "Standard",
  },
  {
    id: "scheduling",
    name: "Workforce Scheduling",
    description: "Smart employee scheduling with shift management and availability tracking",
    icon: Calendar,
    category: "HR & Workforce",
    rating: 4.5,
    reviews: 134,
    installed: false,
    version: "2.2.0",
    price: "Standard",
  },
  {
    id: "helpdesk",
    name: "HelpDesk Pro",
    description: "Omnichannel support platform with AI-powered ticketing and automation",
    icon: MessageSquare,
    category: "Support",
    rating: 4.8,
    reviews: 298,
    installed: true,
    version: "4.1.2",
    price: "Premium",
  },
  {
    id: "crm",
    name: "Customer Relationship Manager",
    description: "Sales pipeline management with customer insights and forecasting tools",
    icon: Briefcase,
    category: "Sales",
    rating: 4.4,
    reviews: 201,
    installed: false,
    version: "3.1.0",
    price: "Premium",
  },
  {
    id: "data-warehouse",
    name: "Enterprise Data Warehouse",
    description: "Centralized data storage with ETL pipelines and data governance",
    icon: Database,
    category: "Analytics",
    rating: 4.9,
    reviews: 87,
    installed: false,
    version: "1.0.5",
    price: "Enterprise",
  },
];

export function ApplicationCatalog() {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "grey.50" }}>
      <Box sx={{ bgcolor: "common.white", borderBottom: "1px solid", borderColor: "grey.200", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ md: "center" }}>
          <Box>
            <Typography variant="h4" fontWeight={700}>
              Application Catalog
            </Typography>
            <Stack direction="row" spacing={1} sx={{ mt: 1 }} alignItems="center">
              <Typography component={Link} to="/karnovate" style={{ textDecoration: "none", color: "#64748b" }}>
                Home
              </Typography>
              <Typography color="text.secondary">/</Typography>
              <Typography component={Link} to="/karnovate/products" style={{ textDecoration: "none", color: "#64748b" }}>
                Products & Apps
              </Typography>
              <Typography color="text.secondary">/</Typography>
              <Typography color="text.primary">Catalog</Typography>
            </Stack>
          </Box>
          <Button variant="contained">Request New App</Button>
        </Stack>
      </Box>

      <Box sx={{ p: 4 }}>
        <Paper variant="outlined" sx={{ p: 2, borderRadius: 3, mb: 3 }}>
          <TextField
            fullWidth
            placeholder="Search applications..."
            InputProps={{
              startAdornment: (
                <IconButton size="small" sx={{ mr: 1 }}>
                  <Search size={18} />
                </IconButton>
              ),
            }}
          />
        </Paper>

        <Grid container spacing={3}>
          <Grid item xs={12} md={3}>
            <Stack spacing={3}>
              <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
                <Typography fontWeight={700} sx={{ mb: 2 }}>
                  Categories
                </Typography>
                <Stack spacing={1}>
                  {categories.map((category) => (
                    <Button
                      key={category.id}
                      color="inherit"
                      sx={{
                        justifyContent: "space-between",
                        px: 2,
                        py: 1,
                        bgcolor: category.id === "all" ? "primary.light" : "transparent",
                        color: category.id === "all" ? "primary.dark" : "text.primary",
                        "&:hover": { bgcolor: "grey.100" },
                      }}
                    >
                      <Typography variant="body2" fontWeight={600}>
                        {category.label}
                      </Typography>
                      <Chip label={category.count} size="small" />
                    </Button>
                  ))}
                </Stack>
              </Paper>

              <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
                <Typography fontWeight={700} sx={{ mb: 2 }}>
                  Quick Stats
                </Typography>
                <Stack spacing={1.5}>
                  {[
                    { label: "Installed Apps", value: "8" },
                    { label: "Available Apps", value: "12" },
                    { label: "Total Users", value: "1,247" },
                  ].map((item) => (
                    <Stack key={item.label} direction="row" justifyContent="space-between">
                      <Typography variant="body2" color="text.secondary">
                        {item.label}
                      </Typography>
                      <Typography variant="subtitle1" fontWeight={700}>
                        {item.value}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              </Paper>
            </Stack>
          </Grid>

          <Grid item xs={12} md={9}>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" sx={{ mb: 3 }}>
              <Typography variant="h6" fontWeight={700}>
                All Applications
              </Typography>
              <Stack direction="row" spacing={1} alignItems="center">
                <Typography variant="body2" color="text.secondary">
                  Sort by:
                </Typography>
                <Button variant="outlined" size="small">
                  Popular
                </Button>
                <Button variant="outlined" size="small">
                  Name
                </Button>
                <Button variant="outlined" size="small">
                  Rating
                </Button>
              </Stack>
            </Stack>

            <Grid container spacing={3}>
              {applications.map((app) => {
                const Icon = app.icon;
                return (
                  <Grid item xs={12} md={6} key={app.id}>
                    <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
                      <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Box
                            sx={{
                              bgcolor: "primary.light",
                              width: 48,
                              height: 48,
                              borderRadius: 2,
                              display: "grid",
                              placeItems: "center",
                            }}
                          >
                            <Icon size={22} color="#1e3a8a" />
                          </Box>
                          <Box>
                            <Typography fontWeight={700}>{app.name}</Typography>
                            <Typography variant="caption" color="text.secondary">
                              {app.category}
                            </Typography>
                          </Box>
                        </Stack>
                        {app.installed && <Chip label="Installed" size="small" color="success" />}
                      </Stack>

                      <Typography variant="body2" color="text.secondary" sx={{ mt: 2, minHeight: 44 }}>
                        {app.description}
                      </Typography>

                      <Stack direction="row" spacing={2} alignItems="center" sx={{ mt: 2 }}>
                        <Stack direction="row" spacing={0.5} alignItems="center">
                          <Star size={16} color="#f59e0b" />
                          <Typography variant="body2" fontWeight={600}>
                            {app.rating}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            ({app.reviews})
                          </Typography>
                        </Stack>
                        <Typography variant="caption" color="text.secondary">
                          v{app.version}
                        </Typography>
                        <Chip label={app.price} size="small" color="info" />
                      </Stack>

                      <Stack direction="row" spacing={1.5} sx={{ mt: 2 }}>
                        {app.installed ? (
                          <>
                            <Button variant="outlined" fullWidth size="small">
                              Manage
                            </Button>
                            <Button variant="outlined" fullWidth size="small">
                              Configure
                            </Button>
                          </>
                        ) : (
                          <>
                            <Button variant="contained" fullWidth size="small" startIcon={<Download size={16} />}>
                              Install
                            </Button>
                            <Button variant="outlined" fullWidth size="small">
                              Details
                            </Button>
                          </>
                        )}
                      </Stack>
                    </Paper>
                  </Grid>
                );
              })}
            </Grid>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}
