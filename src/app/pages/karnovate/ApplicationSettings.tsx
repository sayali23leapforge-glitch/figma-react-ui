import { useState } from "react";
import { Shield, Trash2, Edit, RotateCcw } from "lucide-react";
import {
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Checkbox,
  Chip,
  FormControl,
  FormControlLabel,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";

export function ApplicationSettings() {
  const [redirectUris, setRedirectUris] = useState([
    "https://app.ecommerce.com/callback",
    "https://app.ecommerce.com/auth/callback",
  ]);
  const [tab, setTab] = useState(1);

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 3 }}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2 }}>
          <Box>
            <Breadcrumbs sx={{ mb: 1 }}>
              <Button component={RouterLink} to="/karnovate" size="small">
                Home
              </Button>
              <Button component={RouterLink} to="/karnovate" size="small">
                IAM
              </Button>
              <Button component={RouterLink} to="/karnovate/apps" size="small">
                Applications
              </Button>
              <Typography color="text.primary" variant="body2">
                E-Commerce Dashboard
              </Typography>
            </Breadcrumbs>
            <Stack direction="row" spacing={2} alignItems="center">
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2,
                  bgcolor: "warning.main",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Shield size={24} color="#fff" />
              </Box>
              <Box>
                <Typography variant="h4" fontWeight={700}>
                  E-Commerce Dashboard
                </Typography>
                <Typography color="text.secondary">Production Application</Typography>
              </Box>
            </Stack>
          </Box>
          <Stack direction="row" spacing={1}>
            <Button variant="outlined" startIcon={<Edit size={16} />}>
              Edit
            </Button>
            <Button variant="contained" color="error" startIcon={<Trash2 size={16} />}>
              Delete
            </Button>
          </Stack>
        </Box>
      </Box>

      <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
        <Tabs
          value={tab}
          onChange={(_, value) => setTab(value)}
          sx={{ borderBottom: 1, borderColor: "divider", px: 2 }}
        >
          {["Overview", "Settings", "Credentials", "Branding", "Logs"].map((label, index) => (
            <Tab key={label} label={label} value={index} />
          ))}
        </Tabs>
        <CardContent>
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
              Basic Information
            </Typography>
            <Stack spacing={2}>
              <TextField label="Application Name" fullWidth value="E-Commerce Dashboard" />
              <TextField
                label="Description"
                fullWidth
                multiline
                rows={3}
                value="Main e-commerce platform for customer-facing transactions and product management."
              />
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth>
                    <InputLabel>Application Type</InputLabel>
                    <Select label="Application Type" value="Single Page Application">
                      <MenuItem value="Single Page Application">Single Page Application</MenuItem>
                      <MenuItem value="Web Application">Web Application</MenuItem>
                      <MenuItem value="Native Application">Native Application</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth>
                    <InputLabel>Environment</InputLabel>
                    <Select label="Environment" value="Production">
                      <MenuItem value="Production">Production</MenuItem>
                      <MenuItem value="Development">Development</MenuItem>
                      <MenuItem value="Staging">Staging</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>
            </Stack>
          </Box>

          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
              OAuth 2.0 Settings
            </Typography>
            <Stack spacing={3}>
              <Box>
                <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                  Redirect URIs
                </Typography>
                <Stack spacing={1}>
                  {redirectUris.map((uri, index) => (
                    <Stack key={`${uri}-${index}`} direction="row" spacing={1} alignItems="center">
                      <TextField
                        value={uri}
                        onChange={(event) => {
                          const updated = [...redirectUris];
                          updated[index] = event.target.value;
                          setRedirectUris(updated);
                        }}
                        fullWidth
                      />
                      <IconButton color="error">
                        <Trash2 size={16} />
                      </IconButton>
                    </Stack>
                  ))}
                </Stack>
                <Button sx={{ mt: 1 }} color="warning">
                  + Add Redirect URI
                </Button>
              </Box>

              <Box>
                <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                  Logout URIs
                </Typography>
                <TextField fullWidth value="https://app.ecommerce.com/logout" />
                <Button sx={{ mt: 1 }} color="warning">
                  + Add Logout URI
                </Button>
              </Box>

              <Box>
                <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                  Allowed Grant Types
                </Typography>
                <Grid container spacing={2}>
                  {[
                    {
                      title: "Authorization Code",
                      description: "Most secure flow for web applications",
                      checked: true,
                    },
                    {
                      title: "Refresh Token",
                      description: "Allow token refresh without re-authentication",
                      checked: true,
                    },
                    {
                      title: "Client Credentials",
                      description: "For machine-to-machine authentication",
                      checked: false,
                    },
                  ].map((grant) => (
                    <Grid item xs={12} md={6} key={grant.title}>
                      <Paper variant="outlined" sx={{ p: 2 }}>
                        <FormControlLabel
                          control={<Checkbox checked={grant.checked} />}
                          label={
                            <Box>
                              <Typography fontWeight={600}>{grant.title}</Typography>
                              <Typography variant="caption" color="text.secondary">
                                {grant.description}
                              </Typography>
                            </Box>
                          }
                        />
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            </Stack>
          </Box>

          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
              Token Settings
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                  Access Token Lifetime
                </Typography>
                <Stack direction="row" spacing={1}>
                  <TextField type="number" fullWidth value="3600" />
                  <FormControl sx={{ minWidth: 140 }}>
                    <InputLabel>Unit</InputLabel>
                    <Select label="Unit" value="seconds">
                      <MenuItem value="seconds">seconds</MenuItem>
                      <MenuItem value="minutes">minutes</MenuItem>
                      <MenuItem value="hours">hours</MenuItem>
                    </Select>
                  </FormControl>
                </Stack>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                  Refresh Token Lifetime
                </Typography>
                <Stack direction="row" spacing={1}>
                  <TextField type="number" fullWidth value="2592000" />
                  <FormControl sx={{ minWidth: 140 }}>
                    <InputLabel>Unit</InputLabel>
                    <Select label="Unit" value="seconds">
                      <MenuItem value="seconds">seconds</MenuItem>
                      <MenuItem value="minutes">minutes</MenuItem>
                      <MenuItem value="hours">hours</MenuItem>
                    </Select>
                  </FormControl>
                </Stack>
              </Grid>
              <Grid item xs={12}>
                <FormControl fullWidth>
                  <InputLabel>Token Endpoint Auth Method</InputLabel>
                  <Select label="Token Endpoint Auth Method" value="Client Secret Post">
                    <MenuItem value="Client Secret Post">Client Secret Post</MenuItem>
                    <MenuItem value="Client Secret Basic">Client Secret Basic</MenuItem>
                    <MenuItem value="Private Key JWT">Private Key JWT</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <FormControlLabel
                  control={<Checkbox checked />}
                  label="Rotate Refresh Tokens"
                />
                <Typography variant="caption" color="text.secondary" sx={{ ml: 4, display: "block" }}>
                  Issue new refresh token on each use
                </Typography>
              </Grid>
            </Grid>
          </Box>

          <Box>
            <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
              Advanced
            </Typography>
            <Stack spacing={2}>
              {[
                { title: "Enable PKCE", description: "Proof Key for Code Exchange", checked: true },
                { title: "Require Consent", description: "Ask user permission", checked: false },
                { title: "Allow Offline Access", description: "Issue refresh tokens for offline use", checked: true },
              ].map((item) => (
                <Paper key={item.title} variant="outlined" sx={{ p: 2 }}>
                  <Stack direction="row" alignItems="center" justifyContent="space-between">
                    <Box>
                      <Typography fontWeight={600}>{item.title}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {item.description}
                      </Typography>
                    </Box>
                    <Checkbox checked={item.checked} />
                  </Stack>
                </Paper>
              ))}
            </Stack>
          </Box>
        </CardContent>
      </Card>

      <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
            Status
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} md={4}>
              <Typography variant="subtitle2" color="text.secondary">
                Created
              </Typography>
              <Typography fontWeight={600}>Jan 15, 2024</Typography>
            </Grid>
            <Grid item xs={12} md={4}>
              <Typography variant="subtitle2" color="text.secondary">
                Last Modified
              </Typography>
              <Typography fontWeight={600}>Mar 11, 2024</Typography>
            </Grid>
            <Grid item xs={12} md={4}>
              <Typography variant="subtitle2" color="text.secondary">
                Modified By
              </Typography>
              <Typography fontWeight={600}>John Doe</Typography>
            </Grid>
          </Grid>

          <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 3 }}>
            <Chip color="success" label="Active" size="small" />
            <Typography variant="body2" color="text.secondary">
              Application is live
            </Typography>
          </Stack>
        </CardContent>
      </Card>

      <Card variant="outlined" sx={{ borderRadius: 3, borderColor: "error.light", mb: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight={700} color="error" sx={{ mb: 2 }}>
            Danger Zone
          </Typography>
          <Stack spacing={2}>
            <Paper variant="outlined" sx={{ p: 2, bgcolor: "#fef2f2", borderColor: "#fecaca" }}>
              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography fontWeight={600}>Reset Configuration</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Restore application to default settings
                  </Typography>
                </Box>
                <Button variant="outlined" color="error" startIcon={<RotateCcw size={16} />}>
                  Reset Configuration
                </Button>
              </Stack>
            </Paper>
            <Paper variant="outlined" sx={{ p: 2, bgcolor: "#fef2f2", borderColor: "#fecaca" }}>
              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography fontWeight={600}>Delete Application</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Permanently remove this application and all its data
                  </Typography>
                </Box>
                <Button variant="contained" color="error" startIcon={<Trash2 size={16} />}>
                  Delete Application
                </Button>
              </Stack>
            </Paper>
          </Stack>
        </CardContent>
      </Card>

      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Button variant="outlined">Cancel</Button>
        <Button variant="contained" color="warning">
          Save Changes
        </Button>
      </Box>
    </Box>
  );
}
