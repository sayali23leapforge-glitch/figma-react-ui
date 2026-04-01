import { AlertTriangle, XCircle } from "lucide-react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
} from "@mui/material";

export function RevokeTokenModal() {
  const tokenDetails = {
    name: "Production API Key",
    id: "tok_prod_aMfSjG8mlm4p7qz",
    created: "Dec 15, 2024",
    lastUsed: "2 hours ago",
    requests: "142,847",
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "rgba(15,23,42,0.6)", display: "flex", alignItems: "center", justifyContent: "center", p: 3 }}>
      <Card sx={{ maxWidth: 520, width: "100%", borderRadius: 3, boxShadow: "0 24px 60px rgba(15,23,42,0.25)" }}>
        <CardContent sx={{ textAlign: "center", borderBottom: "1px solid #E5E7EB" }}>
          <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
            <Box sx={{ width: 64, height: 64, bgcolor: "#FEE2E2", borderRadius: "999px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <AlertTriangle size={28} color="#DC2626" />
            </Box>
          </Box>
          <Typography variant="h5" fontWeight={700} color="#111827" sx={{ mb: 1 }}>
            Revoke Token?
          </Typography>
          <Typography variant="body2" color="#6B7280">
            Are you sure you want to revoke this token? This action cannot be undone and will immediately invalidate all API requests using this token.
          </Typography>
        </CardContent>

        <CardContent sx={{ borderBottom: "1px solid #E5E7EB" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
            <AlertTriangle size={18} color="#DC2626" />
            <Typography fontWeight={700} color="#111827">
              Token Details
            </Typography>
          </Box>

          <Box sx={{ bgcolor: "#FEF2F2", border: "1px solid #FECACA", borderRadius: 2, p: 2 }}>
            <Box sx={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 2 }}>
              <Box>
                <Typography variant="caption" color="#6B7280">
                  Name
                </Typography>
                <Typography variant="body2" fontWeight={600} color="#111827">
                  {tokenDetails.name}
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="#6B7280">
                  ID
                </Typography>
                <Typography variant="body2" fontFamily="monospace" color="#111827" noWrap>
                  {tokenDetails.id}
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="#6B7280">
                  Created
                </Typography>
                <Typography variant="body2" fontWeight={600} color="#111827">
                  {tokenDetails.created}
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="#6B7280">
                  Last Used
                </Typography>
                <Typography variant="body2" fontWeight={600} color="#111827">
                  {tokenDetails.lastUsed}
                </Typography>
              </Box>
            </Box>
          </Box>
        </CardContent>

        <CardContent sx={{ borderBottom: "1px solid #E5E7EB" }}>
          <Box sx={{ bgcolor: "#FFFBEB", border: "1px solid #FDE68A", borderRadius: 2, p: 2, display: "flex", gap: 2 }}>
            <AlertTriangle size={18} color="#D97706" />
            <Box>
              <Typography fontWeight={700} color="#92400E" sx={{ mb: 0.5 }}>
                Warning
              </Typography>
              <Typography variant="body2" color="#7C2D12">
                Revoking this token will affect <strong>{tokenDetails.requests} API requests</strong> that depend on this authentication. Make sure you have updated your applications before proceeding.
              </Typography>
            </Box>
          </Box>
        </CardContent>

        <CardContent>
          <Box sx={{ display: "flex", gap: 2 }}>
            <Button variant="outlined" fullWidth>
              Cancel
            </Button>
            <Button variant="contained" fullWidth sx={{ bgcolor: "#DC2626", "&:hover": { bgcolor: "#B91C1C" } }} startIcon={<XCircle size={16} />}>
              Revoke Token
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
