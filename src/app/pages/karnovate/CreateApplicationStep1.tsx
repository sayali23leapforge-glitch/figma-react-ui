import { useState } from "react";
import { Link } from "react-router";
import {
  Avatar,
  Box,
  Button,
  Grid,
  IconButton,
  Paper,
  Stack,
  Step,
  StepLabel,
  Stepper,
  TextField,
  Typography,
} from "@mui/material";
import {
  Activity,
  ChevronDown,
  Settings,
  Server,
  Shield,
  User,
  Upload,
  X,
  Globe,
  Monitor,
  Smartphone,
  Wrench,
  ArrowRight,
} from "lucide-react";

export function CreateApplicationStep1() {
  const [appName, setAppName] = useState("");
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [description, setDescription] = useState("");

  const appTypes = [
    {
      id: "spa",
      icon: Globe,
      name: "SPA",
      description: "Single Page Applications (React, Vue, Angular)",
      color: "primary.light",
    },
    {
      id: "web",
      icon: Monitor,
      name: "Web",
      description: "Traditional web applications with server-side rendering",
      color: "success.light",
    },
    {
      id: "native",
      icon: Smartphone,
      name: "Native",
      description: "Mobile and desktop applications",
      color: "secondary.light",
    },
    {
      id: "m2m",
      icon: Wrench,
      name: "Machine to Machine",
      description: "API services and backend applications",
      color: "warning.light",
    },
  ];

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "grey.50" }}>
      <Box sx={{ width: 260, bgcolor: "grey.900", color: "common.white", display: { xs: "none", md: "flex" }, flexDirection: "column" }}>
        <Box sx={{ p: 3, borderBottom: "1px solid", borderColor: "grey.800" }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Box sx={{ width: 40, height: 40, bgcolor: "warning.main", borderRadius: 2, display: "grid", placeItems: "center" }}>
              K
            </Box>
            <Box>
              <Typography fontWeight={600}>Karnovate</Typography>
              <Typography variant="caption" color="grey.400">
                Enterprise Suite
              </Typography>
            </Box>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ bgcolor: "success.dark", px: 1.5, py: 1, borderRadius: 2, mt: 2 }}>
            <Box sx={{ width: 8, height: 8, bgcolor: "success.light", borderRadius: "50%" }} />
            <Typography variant="caption" color="success.light">
              Production
            </Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3, borderBottom: "1px solid", borderColor: "grey.800" }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Box sx={{ width: 32, height: 32, bgcolor: "warning.main", borderRadius: "50%", display: "grid", placeItems: "center" }}>
              IA
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography variant="body2" fontWeight={600}>
                IAM Admin
              </Typography>
              <Typography variant="caption" color="grey.400">
                Identity & Access
              </Typography>
            </Box>
            <ChevronDown size={16} />
          </Stack>
        </Box>

        <Box sx={{ px: 2, py: 3, flex: 1 }}>
          <Stack spacing={1}>
            <Button component={Link} to="/karnovate" color="inherit" sx={{ justifyContent: "space-between" }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Activity size={16} />
                <Typography variant="body2">Dashboard</Typography>
              </Stack>
              <Box sx={{ bgcolor: "primary.main", px: 1, borderRadius: 999, fontSize: 12, color: "common.white" }}>12</Box>
            </Button>
            <Typography variant="caption" color="grey.500" sx={{ px: 2, pt: 2 }}>
              CORE MANAGEMENT
            </Typography>
            <Button component={Link} to="/karnovate/tenants" color="inherit" sx={{ justifyContent: "space-between" }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Server size={16} />
                <Typography variant="body2">Tenants</Typography>
              </Stack>
              <Box sx={{ bgcolor: "grey.800", px: 1, borderRadius: 999, fontSize: 12 }}>8</Box>
            </Button>
            <Button component={Link} to="/karnovate/users" color="inherit" sx={{ justifyContent: "space-between" }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <User size={16} />
                <Typography variant="body2">Users</Typography>
              </Stack>
              <Box sx={{ bgcolor: "grey.800", px: 1, borderRadius: 999, fontSize: 12 }}>247</Box>
            </Button>
            <Typography variant="caption" color="grey.500" sx={{ px: 2, pt: 2 }}>
              SECURITY
            </Typography>
            <Button component={Link} to="/karnovate/roles" color="inherit" sx={{ justifyContent: "flex-start" }}>
              <Shield size={16} />
              <Typography variant="body2" sx={{ ml: 1 }}>
                Roles & Permissions
              </Typography>
            </Button>
            <Button component={Link} to="/karnovate/apps" color="inherit" sx={{ justifyContent: "flex-start", bgcolor: "grey.800" }}>
              <Settings size={16} />
              <Typography variant="body2" sx={{ ml: 1 }}>
                Products & Apps
              </Typography>
            </Button>
          </Stack>
        </Box>

        <Box sx={{ p: 2, borderTop: "1px solid", borderColor: "grey.800" }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Avatar src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop" sx={{ width: 40, height: 40 }} />
            <Box sx={{ flex: 1 }}>
              <Typography variant="body2" fontWeight={600}>
                Michael Chen
              </Typography>
              <Typography variant="caption" color="grey.400">
                Super Admin
              </Typography>
            </Box>
          </Stack>
        </Box>
      </Box>

      <Box sx={{ flex: 1 }}>
        <Box sx={{ bgcolor: "common.white", borderBottom: "1px solid", borderColor: "grey.200", px: 4, py: 3 }}>
          <Typography variant="h5" fontWeight={700}>
            Create Application
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Set up a new OAuth2/OIDC application for your organization
          </Typography>
          <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
            <Typography component={Link} to="/" style={{ textDecoration: "none", color: "#64748b" }}>
              Home
            </Typography>
            <Typography color="text.secondary">›</Typography>
            <Typography component={Link} to="/karnovate" style={{ textDecoration: "none", color: "#64748b" }}>
              IAM
            </Typography>
            <Typography color="text.secondary">›</Typography>
            <Typography component={Link} to="/karnovate/apps" style={{ textDecoration: "none", color: "#64748b" }}>
              Applications
            </Typography>
            <Typography color="text.secondary">›</Typography>
            <Typography color="text.primary">Create</Typography>
          </Stack>
        </Box>

        <Box sx={{ bgcolor: "common.white", borderBottom: "1px solid", borderColor: "grey.200", px: 4, py: 3 }}>
          <Stepper activeStep={0} alternativeLabel>
            {["Basic Info", "Configuration", "Review"].map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
        </Box>

        <Box sx={{ p: 4 }}>
          <Box sx={{ maxWidth: 900, mx: "auto" }}>
            <Paper variant="outlined" sx={{ p: 4, borderRadius: 3 }}>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 1 }}>
                Application Details
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Provide basic information about your application
              </Typography>

              <Box sx={{ mb: 3 }}>
                <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                  Application Name <Typography component="span" color="error.main">*</Typography>
                </Typography>
                <TextField
                  fullWidth
                  value={appName}
                  onChange={(e) => setAppName(e.target.value)}
                  placeholder="Enter application name"
                />
                <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: "block" }}>
                  This will be displayed to users during authentication
                </Typography>
              </Box>

              <Box sx={{ mb: 3 }}>
                <Typography variant="body2" fontWeight={600} sx={{ mb: 2 }}>
                  Application Type <Typography component="span" color="error.main">*</Typography>
                </Typography>
                <Grid container spacing={2}>
                  {appTypes.map((type) => {
                    const Icon = type.icon;
                    const selected = selectedType === type.id;
                    return (
                      <Grid item xs={12} md={6} key={type.id}>
                        <Paper
                          variant="outlined"
                          onClick={() => setSelectedType(type.id)}
                          sx={{
                            p: 2,
                            borderRadius: 2,
                            cursor: "pointer",
                            borderColor: selected ? "primary.main" : "grey.300",
                            bgcolor: selected ? type.color : "transparent",
                          }}
                        >
                          <Stack direction="row" spacing={2} alignItems="flex-start">
                            <Box
                              sx={{
                                width: 40,
                                height: 40,
                                borderRadius: 2,
                                bgcolor: "common.white",
                                display: "grid",
                                placeItems: "center",
                              }}
                            >
                              <Icon size={18} />
                            </Box>
                            <Box>
                              <Typography fontWeight={700}>{type.name}</Typography>
                              <Typography variant="body2" color="text.secondary">
                                {type.description}
                              </Typography>
                            </Box>
                          </Stack>
                        </Paper>
                      </Grid>
                    );
                  })}
                </Grid>
              </Box>

              <Box sx={{ mb: 3 }}>
                <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                  Description <Typography component="span" color="text.secondary">(Optional)</Typography>
                </Typography>
                <TextField
                  fullWidth
                  multiline
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe what this application does..."
                />
                <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: "block" }}>
                  Help your team understand the purpose of this application
                </Typography>
              </Box>

              <Box sx={{ mb: 4 }}>
                <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                  Application Logo <Typography component="span" color="text.secondary">(Optional)</Typography>
                </Typography>
                <Paper variant="outlined" sx={{ p: 3, borderRadius: 2, borderStyle: "dashed", textAlign: "center" }}>
                  <Upload size={24} />
                  <Typography variant="body2" fontWeight={600} sx={{ mt: 1 }}>
                    Upload Logo
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    PNG, JPG up to 2MB. Recommended size: 256x256px
                  </Typography>
                </Paper>
              </Box>

              <Stack direction="row" justifyContent="space-between" sx={{ pt: 2, borderTop: "1px solid", borderColor: "grey.200" }}>
                <Button variant="outlined" startIcon={<X size={16} />}>
                  Cancel
                </Button>
                <Button
                  variant="contained"
                  color="warning"
                  endIcon={<ArrowRight size={16} />}
                  disabled={!appName || !selectedType}
                >
                  Next Step
                </Button>
              </Stack>
            </Paper>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
