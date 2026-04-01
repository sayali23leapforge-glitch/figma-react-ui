import { useState } from "react";
import { Search, Shield, LogOut, Star, ChevronDown, CheckCircle, ArrowRight } from "lucide-react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

interface Organization {
  id: string;
  name: string;
  domain: string;
  role: string;
  lastAccessed: string;
  avatar: string;
  color: string;
  isLastUsed?: boolean;
  isFavorite?: boolean;
}

export function SelectOrganizationDesktop() {
  const [selectedOrg, setSelectedOrg] = useState<string | null>("acme");
  const [searchQuery, setSearchQuery] = useState("");

  const organizations: Organization[] = [
    {
      id: "acme",
      name: "Acme Corporation",
      domain: "acme-corp.karnovate.com",
      role: "Admin",
      lastAccessed: "Last accessed 2 hours ago",
      avatar: "AC",
      color: "#2563EB",
      isLastUsed: true,
      isFavorite: true,
    },
    {
      id: "techstart",
      name: "TechStart Industries",
      domain: "techstart.karnovate.com",
      role: "Manager",
      lastAccessed: "Last accessed 2 days ago",
      avatar: "TI",
      color: "#7C3AED",
      isFavorite: false,
    },
    {
      id: "global",
      name: "Global Innovations Ltd",
      domain: "global-innovations.karnovate.com",
      role: "Viewer",
      lastAccessed: "Last accessed 7 days ago",
      avatar: "GI",
      color: "#16A34A",
      isFavorite: true,
    },
    {
      id: "enterprise",
      name: "Enterprise Solutions Inc",
      domain: "enterprise-solutions.karnovate.com",
      role: "Admin",
      lastAccessed: "Last accessed 12 days ago",
      avatar: "ES",
      color: "#EA580C",
      isFavorite: false,
    },
    {
      id: "digital",
      name: "Digital Dynamics",
      domain: "digital-dynamics.karnovate.com",
      role: "Manager",
      lastAccessed: "Last accessed 17 days ago",
      avatar: "DD",
      color: "#DB2777",
      isFavorite: false,
    },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F8FAFC", display: "flex", alignItems: "center", justifyContent: "center", p: 4 }}>
      <Box sx={{ width: "100%", maxWidth: 900 }}>
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Box sx={{ width: 64, height: 64, bgcolor: "#0F172A", borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center", mx: "auto", mb: 2 }}>
            <Shield size={32} color="#F97316" />
          </Box>
          <Typography variant="h5" fontWeight={800} color="#111827">Karnovate</Typography>
          <Typography variant="body2" color="#6B7280">Enterprise Suite</Typography>
        </Box>

        <Card sx={{ borderRadius: 4, overflow: "hidden", boxShadow: 6 }}>
          <Box sx={{ bgcolor: "#0F172A", color: "#FFFFFF", px: 4, py: 3 }}>
            <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
              <Box>
                <Typography variant="h6" fontWeight={700}>Select Organization</Typography>
                <Typography variant="body2" color="rgba(255,255,255,0.7)">Choose an organization to continue</Typography>
              </Box>
              <Button variant="contained" startIcon={<LogOut size={16} />} sx={{ bgcolor: "#1E293B", "&:hover": { bgcolor: "#334155" } }}>
                Logout
              </Button>
            </Stack>
          </Box>

          <Box sx={{ p: 4, borderBottom: "1px solid #E5E7EB" }}>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }}>
              <TextField
                fullWidth
                placeholder="Search organizations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search size={18} color="#94A3B8" />
                    </InputAdornment>
                  ),
                }}
              />
              <Button variant="outlined" endIcon={<ChevronDown size={16} />}>All Organizations</Button>
            </Stack>
          </Box>

          <Box sx={{ p: 4, maxHeight: 420, overflowY: "auto" }}>
            <Stack spacing={2}>
              {organizations.map((org) => (
                <Card
                  key={org.id}
                  onClick={() => setSelectedOrg(org.id)}
                  sx={{
                    borderRadius: 3,
                    border: selectedOrg === org.id ? "2px solid #F97316" : "1px solid #E5E7EB",
                    bgcolor: selectedOrg === org.id ? "#FFF7ED" : "#FFFFFF",
                    cursor: "pointer",
                  }}
                >
                  <CardContent>
                    <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }}>
                      <Box sx={{ width: 56, height: 56, bgcolor: org.color, borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Typography fontWeight={800} color="#FFFFFF">{org.avatar}</Typography>
                      </Box>
                      <Box sx={{ flex: 1 }}>
                        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                          <Typography fontWeight={700} color="#111827">{org.name}</Typography>
                          {org.isLastUsed && <Chip label="LAST USED" size="small" sx={{ bgcolor: "#FFEDD5", color: "#C2410C", fontWeight: 700 }} />}
                          {org.isFavorite && <Star size={16} color="#F97316" />}
                          {selectedOrg === org.id && <CheckCircle size={16} color="#F97316" />}
                        </Stack>
                        <Typography variant="body2" color="#6B7280" sx={{ mb: 1 }}>{org.domain}</Typography>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Chip label={org.role} size="small" sx={{ bgcolor: org.role === "Admin" ? "#FEE2E2" : org.role === "Manager" ? "#DBEAFE" : "#F3F4F6", color: org.role === "Admin" ? "#B91C1C" : org.role === "Manager" ? "#1D4ED8" : "#374151", fontWeight: 600 }} />
                          <Typography variant="caption" color="#6B7280">{org.lastAccessed}</Typography>
                        </Stack>
                      </Box>
                      {selectedOrg !== org.id && <ArrowRight size={18} color="#9CA3AF" />}
                    </Stack>
                  </CardContent>
                </Card>
              ))}
            </Stack>
          </Box>

          <Box sx={{ px: 4, py: 3, bgcolor: "#F9FAFB", borderTop: "1px solid #E5E7EB" }}>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
              <Stack direction="row" spacing={1} alignItems="center">
                <Shield size={16} color="#F97316" />
                <Typography variant="body2" color="#6B7280">Select an organization to continue</Typography>
              </Stack>
              <Button
                variant="contained"
                disabled={!selectedOrg}
                endIcon={<ArrowRight size={16} />}
                sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}
              >
                Continue
              </Button>
            </Stack>
            <Divider sx={{ my: 2 }} />
            <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
              <Shield size={14} color="#16A34A" />
              <Typography variant="caption" color="#6B7280">Protected by enterprise IAM</Typography>
            </Stack>
          </Box>
        </Card>
      </Box>
    </Box>
  );
}
