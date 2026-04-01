import { useState, useEffect } from "react";
import { Clock, LogOut, RefreshCw, Info } from "lucide-react";
import { Box, Button, Card, CardContent, Stack, Typography } from "@mui/material";

export function SessionTimeoutWarning() {
  const [seconds, setSeconds] = useState(59);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const percentage = (seconds / 60) * 100;

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#475569", display: "flex", alignItems: "center", justifyContent: "center", p: 2 }}>
      <Card sx={{ width: "100%", maxWidth: 460, borderRadius: 4, boxShadow: 10, bgcolor: "#FFFFFF" }}>
        <CardContent sx={{ p: 4 }}>
          <Box sx={{ display: "flex", justifyContent: "center", mb: 3 }}>
            <Box sx={{ position: "relative", width: 140, height: 140 }}>
              <svg width="140" height="140" style={{ transform: "rotate(-90deg)" }}>
                <circle cx="70" cy="70" r="56" stroke="#FDE68A" strokeWidth="8" fill="none" />
                <circle
                  cx="70"
                  cy="70"
                  r="56"
                  stroke="#F59E0B"
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={2 * Math.PI * 56}
                  strokeDashoffset={2 * Math.PI * 56 * (1 - percentage / 100)}
                  strokeLinecap="round"
                />
              </svg>
              <Box sx={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Box sx={{ width: 48, height: 48, bgcolor: "#F97316", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Clock size={22} color="#FFFFFF" />
                </Box>
              </Box>
            </Box>
          </Box>

          <Box sx={{ textAlign: "center", mb: 3 }}>
            <Typography variant="h3" fontWeight={800} color="#9A3412">{seconds}</Typography>
            <Typography variant="caption" color="#C2410C" fontWeight={700} sx={{ textTransform: "uppercase", letterSpacing: 1 }}>
              Seconds Remaining
            </Typography>
          </Box>

          <Box sx={{ height: 4, background: "linear-gradient(90deg, transparent, #FB923C, transparent)", mb: 3 }} />

          <Typography variant="h6" fontWeight={700} color="#111827" align="center" sx={{ mb: 1 }}>Session Timeout Warning</Typography>
          <Typography variant="body2" color="#6B7280" align="center" sx={{ mb: 3 }}>
            Your session is about to expire due to inactivity
          </Typography>

          <Card sx={{ bgcolor: "#EFF6FF", border: "1px solid #BFDBFE", borderRadius: 2, mb: 3 }}>
            <CardContent sx={{ display: "flex", gap: 1.5, alignItems: "flex-start" }}>
              <Info size={18} color="#2563EB" />
              <Typography variant="caption" color="#1E3A8A">
                For security, you will be automatically logged out when the timer reaches zero
              </Typography>
            </CardContent>
          </Card>

          <Stack direction="row" spacing={2}>
            <Button variant="outlined" fullWidth startIcon={<LogOut size={16} />}>
              Logout
            </Button>
            <Button variant="contained" fullWidth startIcon={<RefreshCw size={16} />} sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}>
              Extend Session
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}
