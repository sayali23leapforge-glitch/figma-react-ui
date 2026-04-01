import { CheckCircle, Shield, Users, Server, ArrowRight } from "lucide-react";
import { Link } from "react-router";
import {
  Box,
  Button,
  Card,
  CardContent,
  Link as MUILink,
  Stack,
  Typography,
} from "@mui/material";

export function StatusPagesOverview() {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F8FAFC", p: 4 }}>
      <Box sx={{ maxWidth: 1200, mx: "auto" }}>
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Box sx={{ width: 72, height: 72, bgcolor: "#F97316", borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center", mx: "auto", mb: 2 }}>
            <Shield size={32} color="#FFFFFF" />
          </Box>
          <Typography variant="h4" fontWeight={800} color="#111827" sx={{ mb: 1 }}>Status Pages Overview</Typography>
          <Typography variant="body2" color="#6B7280">
            Next 10 screens completed: Login, Logout, Dashboards, Product Selection, and Sidebar Components
          </Typography>
        </Box>

        <Stack direction={{ xs: "column", md: "row" }} spacing={3} flexWrap="wrap" sx={{ mb: 3 }}>
          <Card sx={{ flex: "1 1 480px", borderRadius: 3, border: "1px solid #E5E7EB" }}>
            <CardContent>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Box sx={{ width: 48, height: 48, bgcolor: "#DBEAFE", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Users size={22} color="#2563EB" />
                </Box>
                <Typography variant="h6" fontWeight={700} color="#111827">Authentication</Typography>
              </Stack>
              <Stack spacing={1}>
                <Stack direction="row" spacing={1} alignItems="center"><CheckCircle size={16} color="#16A34A" /><MUILink component={Link} to="/karnovate/login/mobile" underline="hover">Login Mobile View</MUILink></Stack>
                <Stack direction="row" spacing={1} alignItems="center"><CheckCircle size={16} color="#16A34A" /><MUILink component={Link} to="/karnovate/login/desktop" underline="hover">Login Desktop View</MUILink></Stack>
                <Stack direction="row" spacing={1} alignItems="center"><CheckCircle size={16} color="#16A34A" /><MUILink component={Link} to="/karnovate/logout/modal" underline="hover">Logout Modal</MUILink></Stack>
                <Stack direction="row" spacing={1} alignItems="center"><CheckCircle size={16} color="#16A34A" /><MUILink component={Link} to="/karnovate/logout/demo" underline="hover">Logout Modal Demo</MUILink></Stack>
              </Stack>
            </CardContent>
          </Card>

          <Card sx={{ flex: "1 1 480px", borderRadius: 3, border: "1px solid #E5E7EB" }}>
            <CardContent>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Box sx={{ width: 48, height: 48, bgcolor: "#EDE9FE", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Server size={22} color="#7C3AED" />
                </Box>
                <Typography variant="h6" fontWeight={700} color="#111827">Navigation</Typography>
              </Stack>
              <Stack spacing={1}>
                <Stack direction="row" spacing={1} alignItems="center"><CheckCircle size={16} color="#16A34A" /><MUILink component={Link} to="/karnovate/sidebar/collapsed" underline="hover">Collapsed Sidebar View</MUILink></Stack>
                <Stack direction="row" spacing={1} alignItems="center"><CheckCircle size={16} color="#16A34A" /><Typography variant="body2" color="#6B7280">Icon-only navigation with tooltips</Typography></Stack>
                <Stack direction="row" spacing={1} alignItems="center"><CheckCircle size={16} color="#16A34A" /><Typography variant="body2" color="#6B7280">Badge notifications</Typography></Stack>
                <Stack direction="row" spacing={1} alignItems="center"><CheckCircle size={16} color="#16A34A" /><Typography variant="body2" color="#6B7280">Active state highlighting</Typography></Stack>
              </Stack>
            </CardContent>
          </Card>

          <Card sx={{ flex: "1 1 480px", borderRadius: 3, border: "1px solid #E5E7EB" }}>
            <CardContent>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Box sx={{ width: 48, height: 48, bgcolor: "#DCFCE7", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Shield size={22} color="#16A34A" />
                </Box>
                <Typography variant="h6" fontWeight={700} color="#111827">Dashboards</Typography>
              </Stack>
              <Stack spacing={1}>
                <Stack direction="row" spacing={1} alignItems="center"><CheckCircle size={16} color="#16A34A" /><MUILink component={Link} to="/karnovate/dashboard/with-alerts" underline="hover">Dashboard with Alerts</MUILink></Stack>
                <Stack direction="row" spacing={1} alignItems="center"><CheckCircle size={16} color="#16A34A" /><MUILink component={Link} to="/karnovate/dashboard/mobile" underline="hover">Dashboard Mobile View</MUILink></Stack>
                <Stack direction="row" spacing={1} alignItems="center"><CheckCircle size={16} color="#16A34A" /><Typography variant="body2" color="#6B7280">System maintenance alerts</Typography></Stack>
                <Stack direction="row" spacing={1} alignItems="center"><CheckCircle size={16} color="#16A34A" /><Typography variant="body2" color="#6B7280">Quick actions grid</Typography></Stack>
              </Stack>
            </CardContent>
          </Card>

          <Card sx={{ flex: "1 1 480px", borderRadius: 3, border: "1px solid #E5E7EB" }}>
            <CardContent>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Box sx={{ width: 48, height: 48, bgcolor: "#FFEDD5", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Users size={22} color="#EA580C" />
                </Box>
                <Typography variant="h6" fontWeight={700} color="#111827">Product Selection</Typography>
              </Stack>
              <Stack spacing={1}>
                <Stack direction="row" spacing={1} alignItems="center"><CheckCircle size={16} color="#16A34A" /><MUILink component={Link} to="/karnovate/product-selection/mobile" underline="hover">Product Selection Mobile</MUILink></Stack>
                <Stack direction="row" spacing={1} alignItems="center"><CheckCircle size={16} color="#16A34A" /><MUILink component={Link} to="/karnovate/product-selection/desktop" underline="hover">Product Selection Desktop</MUILink></Stack>
                <Stack direction="row" spacing={1} alignItems="center"><CheckCircle size={16} color="#16A34A" /><Typography variant="body2" color="#6B7280">IAM Admin, HRM Suite, Ticketing, etc.</Typography></Stack>
                <Stack direction="row" spacing={1} alignItems="center"><CheckCircle size={16} color="#16A34A" /><Typography variant="body2" color="#6B7280">Access badges and status indicators</Typography></Stack>
              </Stack>
            </CardContent>
          </Card>
        </Stack>

        <Card sx={{ borderRadius: 3, bgcolor: "linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)", color: "#FFFFFF", mb: 3 }}>
          <CardContent>
            <Typography variant="h5" fontWeight={700} sx={{ mb: 2 }}>Complete System Features</Typography>
            <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
              <Box sx={{ flex: 1 }}>
                <Typography fontWeight={700} sx={{ mb: 1 }}>Authentication</Typography>
                <Stack spacing={0.5}>
                  <Typography variant="body2" color="rgba(255,255,255,0.85)">Email/Password login</Typography>
                  <Typography variant="body2" color="rgba(255,255,255,0.85)">Social OAuth (Google, Microsoft)</Typography>
                  <Typography variant="body2" color="rgba(255,255,255,0.85)">SAML SSO integration</Typography>
                  <Typography variant="body2" color="rgba(255,255,255,0.85)">Remember me and password recovery</Typography>
                </Stack>
              </Box>
              <Box sx={{ flex: 1 }}>
                <Typography fontWeight={700} sx={{ mb: 1 }}>UI Components</Typography>
                <Stack spacing={0.5}>
                  <Typography variant="body2" color="rgba(255,255,255,0.85)">Responsive layouts</Typography>
                  <Typography variant="body2" color="rgba(255,255,255,0.85)">Modal confirmations</Typography>
                  <Typography variant="body2" color="rgba(255,255,255,0.85)">Alert banners</Typography>
                  <Typography variant="body2" color="rgba(255,255,255,0.85)">Sidebar navigation</Typography>
                </Stack>
              </Box>
              <Box sx={{ flex: 1 }}>
                <Typography fontWeight={700} sx={{ mb: 1 }}>Enterprise Features</Typography>
                <Stack spacing={0.5}>
                  <Typography variant="body2" color="rgba(255,255,255,0.85)">Product catalog</Typography>
                  <Typography variant="body2" color="rgba(255,255,255,0.85)">Access control badges</Typography>
                  <Typography variant="body2" color="rgba(255,255,255,0.85)">System status indicators</Typography>
                  <Typography variant="body2" color="rgba(255,255,255,0.85)">Quick actions</Typography>
                </Stack>
              </Box>
            </Stack>
          </CardContent>
        </Card>

        <Box sx={{ textAlign: "center" }}>
          <Button component={Link} to="/karnovate" variant="contained" endIcon={<ArrowRight size={16} />} sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}>
            Back to Main Dashboard
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
