import { useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  IconButton,
  InputAdornment,
  Link as MuiLink,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import LockIcon from "@mui/icons-material/Lock";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import ShieldIcon from "@mui/icons-material/Shield";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

export function LoginMobile() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f8fafc", display: "flex", alignItems: "center", justifyContent: "center", p: 2 }}>
      <Box sx={{ width: "100%", maxWidth: 360 }}>
        <Stack alignItems="center" spacing={1} sx={{ mb: 4 }}>
          <Box sx={{ width: 64, height: 64, bgcolor: "#1f2937", borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Box sx={{ width: 40, height: 40, bgcolor: "#f97316", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <ShieldIcon sx={{ color: "#fff" }} />
            </Box>
          </Box>
          <Typography variant="h5" fontWeight={700} color="text.primary">
            Karnovate
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Enterprise Suite
          </Typography>
        </Stack>

        <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" fontWeight={700} color="text.primary">
              Welcome back
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Sign in to access your enterprise dashboard
            </Typography>
          </Box>

          <Stack spacing={2}>
            <TextField
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <MailOutlineIcon fontSize="small" />
                  </InputAdornment>
                ),
              }}
              fullWidth
            />

            <TextField
              label="Password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockIcon fontSize="small" />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                      {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              fullWidth
            />

            <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
              <FormControlLabel
                control={<Checkbox checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} />}
                label="Remember me"
              />
              <MuiLink component={RouterLink} to="/forgot-password" underline="hover" color="warning.main" sx={{ fontWeight: 600, fontSize: 14 }}>
                Forgot password?
              </MuiLink>
            </Stack>

            <Button variant="contained" color="warning" fullWidth endIcon={<ChevronRightIcon />}>
              Sign in to your account
            </Button>

            <Box sx={{ position: "relative", textAlign: "center", my: 1 }}>
              <Box sx={{ position: "absolute", top: "50%", left: 0, right: 0, height: 1, bgcolor: "divider" }} />
              <Typography variant="body2" color="text.secondary" sx={{ position: "relative", display: "inline-block", px: 1.5, bgcolor: "#fff" }}>
                Or continue with
              </Typography>
            </Box>

            <Stack spacing={1.5}>
              <Button variant="outlined" startIcon={<Box component="span" sx={{ width: 20, height: 20 }}>
                <svg viewBox="0 0 24 24" width="20" height="20">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
              </Box>}>
                Sign in with Google
              </Button>

              <Button variant="outlined" startIcon={<Box component="span" sx={{ width: 20, height: 20 }}>
                <svg viewBox="0 0 24 24" width="20" height="20">
                  <path
                    fill="#00A4EF"
                    d="M11.4 24H0V12.6h11.4V24zM24 24H12.6V12.6H24V24zM11.4 11.4H0V0h11.4v11.4zm12.6 0H12.6V0H24v11.4z"
                  />
                </svg>
              </Box>}>
                Sign in with Microsoft
              </Button>

              <Button variant="outlined" startIcon={<Box component="span" sx={{ width: 20, height: 20 }}>
                <svg viewBox="0 0 24 24" width="20" height="20">
                  <path
                    fill="currentColor"
                    d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"
                  />
                </svg>
              </Box>}>
                Sign in with SAML SSO
              </Button>
            </Stack>
          </Stack>

          <Stack direction="row" spacing={1} alignItems="center" justifyContent="center" sx={{ mt: 3, color: "text.secondary" }}>
            <ShieldIcon sx={{ color: "#16a34a", fontSize: 16 }} />
            <Typography variant="caption">Protected by enterprise IAM</Typography>
          </Stack>
        </Paper>

        <Typography variant="body2" color="text.secondary" align="center" sx={{ mt: 3 }}>
          Don't have an account?{" "}
          <MuiLink component={RouterLink} to="/contact" underline="hover" color="warning.main" sx={{ fontWeight: 600 }}>
            Contact your administrator
          </MuiLink>
        </Typography>

        <Stack direction="row" spacing={2} justifyContent="center" sx={{ mt: 3 }}>
          <MuiLink component={RouterLink} to="/privacy" underline="hover" color="text.secondary">
            Privacy Policy
          </MuiLink>
          <Typography color="text.secondary">•</Typography>
          <MuiLink component={RouterLink} to="/terms" underline="hover" color="text.secondary">
            Terms of Service
          </MuiLink>
          <Typography color="text.secondary">•</Typography>
          <MuiLink component={RouterLink} to="/support" underline="hover" color="text.secondary">
            Support
          </MuiLink>
        </Stack>

        <Typography variant="caption" color="text.secondary" align="center" sx={{ mt: 2, display: "block" }}>
          (c) 2024 Karnovate. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
}
