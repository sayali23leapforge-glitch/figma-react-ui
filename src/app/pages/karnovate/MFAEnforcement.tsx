import {
  Box,
  Breadcrumbs,
  Button,
  Chip,
  Grid,
  IconButton,
  Link as MuiLink,
  Paper,
  Slider,
  Stack,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";
import LockIcon from "@mui/icons-material/Lock";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import PhoneIphoneIcon from "@mui/icons-material/PhoneIphone";
import VpnKeyIcon from "@mui/icons-material/VpnKey";
import EmailIcon from "@mui/icons-material/Email";
import SearchIcon from "@mui/icons-material/Search";
import MoreVertIcon from "@mui/icons-material/MoreVert";

export function MFAEnforcement() {
  return (
    <Box sx={{ p: 3 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700} color="text.primary">
            MFA Enforcement
          </Typography>
          <Breadcrumbs sx={{ mt: 0.5 }}>
            <MuiLink component={RouterLink} to="/karnovate" underline="hover" color="primary">
              Home
            </MuiLink>
            <MuiLink component={RouterLink} to="/karnovate/security-alerts-page" underline="hover" color="primary">
              Security
            </MuiLink>
            <Typography color="text.primary">MFA Enforcement</Typography>
          </Breadcrumbs>
        </Box>
        <Button variant="contained" color="warning">
          New Policy
        </Button>
      </Stack>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        {[
          { label: "MFA Enabled Users", value: "847", icon: <LockIcon />, bg: "#dcfce7", color: "#15803d", chip: "+15%" },
          { label: "Pending MFA Setup", value: "124", icon: <WarningAmberIcon />, bg: "#fee2e2", color: "#b91c1c", chip: "-8%" },
          { label: "App-based MFA", value: "784", icon: <PhoneIphoneIcon />, bg: "#e3f2fd", color: "#1d4ed8", chip: "92%" },
          { label: "Hardware Keys", value: "63", icon: <VpnKeyIcon />, bg: "#f3e8ff", color: "#6b21a8", chip: "8%" },
        ].map((stat) => (
          <Grid item xs={12} sm={6} lg={3} key={stat.label}>
            <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
              <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between" sx={{ mb: 1.5 }}>
                <Box sx={{ width: 48, height: 48, bgcolor: stat.bg, color: stat.color, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {stat.icon}
                </Box>
                <Chip label={stat.chip} size="small" sx={{ bgcolor: stat.bg, color: stat.color }} />
              </Stack>
              <Typography variant="h4" fontWeight={700} color="text.primary">
                {stat.value}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {stat.label}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
            <Typography fontWeight={700} color="text.primary" sx={{ mb: 3 }}>
              Enforcement Rules
            </Typography>
            <Stack spacing={2} sx={{ mb: 3 }}>
              <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: "#f8fafc" }}>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems={{ sm: "center" }} justifyContent="space-between">
                  <Box>
                    <Typography fontWeight={700} color="text.primary">
                      Global MFA Requirement
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Require MFA for all users across all tenants
                    </Typography>
                  </Box>
                  <Switch defaultChecked />
                </Stack>
              </Paper>

              <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: "#f8fafc" }}>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems={{ sm: "center" }} justifyContent="space-between">
                  <Box>
                    <Typography fontWeight={700} color="text.primary">
                      Admin Role MFA
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Require MFA for admin and super admin roles
                    </Typography>
                  </Box>
                  <Switch defaultChecked />
                </Stack>
              </Paper>

              <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: "#f8fafc" }}>
                <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
                  <Box>
                    <Typography fontWeight={700} color="text.primary">
                      Grace Period
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Time allowed for users to set up MFA before access is restricted
                    </Typography>
                  </Box>
                  <Typography fontWeight={700} color="primary">7 days</Typography>
                </Stack>
                <Slider defaultValue={7} min={0} max={30} />
                <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
                  <Typography variant="caption" color="text.secondary">0 days</Typography>
                  <Typography variant="caption" color="text.secondary">30 days</Typography>
                </Stack>
              </Paper>

              <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: "#f8fafc" }}>
                <Typography fontWeight={700} color="text.primary" sx={{ mb: 1 }}>
                  Remember Trusted Devices
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Allow users to trust devices for 30 days
                </Typography>
              </Paper>
            </Stack>

            <Button variant="contained" color="warning" fullWidth>
              Update Enforcement Settings
            </Button>
          </Paper>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
            <Typography fontWeight={700} color="text.primary" sx={{ mb: 3 }}>
              Available MFA Methods
            </Typography>
            <Stack spacing={2}>
              {[
                { title: "Authenticator Apps", desc: "Google Auth, Microsoft Auth, Authy", icon: <PhoneIphoneIcon />, enabled: true },
                { title: "SMS/Voice", desc: "Text message or voice call verification", icon: <PhoneIphoneIcon />, enabled: true },
                { title: "Hardware Security Keys", desc: "YubiKey, FIDO2 compatible devices", icon: <VpnKeyIcon />, enabled: true },
                { title: "Email Verification", desc: "Email-based backup verification", icon: <EmailIcon />, enabled: false },
              ].map((method) => (
                <Paper key={method.title} variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
                  <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box sx={{ width: 40, height: 40, bgcolor: "#e3f2fd", color: "#1d4ed8", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        {method.icon}
                      </Box>
                      <Box>
                        <Typography fontWeight={700} color="text.primary">
                          {method.title}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {method.desc}
                        </Typography>
                      </Box>
                    </Stack>
                    <Stack spacing={1} alignItems="flex-end">
                      <Chip
                        label={method.enabled ? "Enabled" : "Disabled"}
                        sx={{ bgcolor: method.enabled ? "#dcfce7" : "#f1f5f9", color: method.enabled ? "#15803d" : "#475569" }}
                      />
                      <Switch defaultChecked={method.enabled} />
                    </Stack>
                  </Stack>
                </Paper>
              ))}
            </Stack>
          </Paper>
        </Grid>
      </Grid>

      <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, mt: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 2 }}>
          <Typography fontWeight={700} color="text.primary">
            User MFA Status
          </Typography>
          <TextField
            placeholder="Search users..."
            size="small"
            InputProps={{
              startAdornment: <SearchIcon fontSize="small" />,
            }}
          />
        </Stack>

        <TableContainer>
          <Table>
            <TableHead sx={{ bgcolor: "#f8fafc" }}>
              <TableRow>
                <TableCell>User</TableCell>
                <TableCell>Department</TableCell>
                <TableCell>MFA Status</TableCell>
                <TableCell>Method</TableCell>
                <TableCell>Last Verified</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {[
                { name: "Sarah Johnson", dept: "Engineering", status: "Enabled", method: "Authenticator App", time: "2 hours ago", avatar: 5 },
                { name: "Michael Chen", dept: "Product", status: "Enabled", method: "Hardware Key", time: "1 day ago", avatar: 7 },
                { name: "Emily Davis", dept: "Design", status: "Pending", method: "Not configured", time: "Never", avatar: 9 },
              ].map((user) => (
                <TableRow key={user.name} hover>
                  <TableCell>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box component="img" src={`https://i.pravatar.cc/150?img=${user.avatar}`} alt={user.name} sx={{ width: 40, height: 40, borderRadius: "50%" }} />
                      <Typography fontWeight={600} color="text.primary">
                        {user.name}
                      </Typography>
                    </Stack>
                  </TableCell>
                  <TableCell>{user.dept}</TableCell>
                  <TableCell>
                    <Chip
                      label={user.status}
                      sx={{ bgcolor: user.status === "Enabled" ? "#dcfce7" : "#fef3c7", color: user.status === "Enabled" ? "#15803d" : "#b45309" }}
                    />
                  </TableCell>
                  <TableCell>{user.method}</TableCell>
                  <TableCell>{user.time}</TableCell>
                  <TableCell align="right">
                    <IconButton>
                      <MoreVertIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
}
