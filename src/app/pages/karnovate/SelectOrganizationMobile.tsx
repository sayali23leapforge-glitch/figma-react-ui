import { useState } from "react";
import { Shield, LogOut, CheckCircle, ArrowRight } from "lucide-react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Stack,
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
}

export function SelectOrganizationMobile() {
  const [selectedOrg, setSelectedOrg] = useState<string | null>("acme");

  const organizations: Organization[] = [
    {
      id: "acme",
      name: "Acme Corporation",
      domain: "acme-corp.karnovate.com",
      role: "Admin",
      lastAccessed: "2 hours ago",
      avatar: "AC",
      color: "#2563EB",
      isLastUsed: true,
    },
    {
      id: "techstart",
      name: "TechStart Industries",
      domain: "techstart.karnovate.com",
      role: "Manager",
      lastAccessed: "2 days ago",
      avatar: "TI",
      color: "#7C3AED",
    },
    {
      id: "global",
      name: "Global Innovations Ltd",
      domain: "global-innovations.karnovate.com",
      role: "Viewer",
      lastAccessed: "7 days ago",
      avatar: "GI",
      color: "#16A34A",
    },
    {
      id: "enterprise",
      name: "Enterprise Solutions Inc",
      domain: "enterprise-solutions.karnovate.com",
      role: "Admin",
      lastAccessed: "12 days ago",
      avatar: "ES",
      color: "#EA580C",
    },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F8FAFC", display: "flex", flexDirection: "column" }}>
      <Box sx={{ bgcolor: "#0F172A", color: "#FFFFFF", px: 2, py: 2 }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
          <Typography fontWeight={700}>Select Organization</Typography>
          <Button variant="contained" startIcon={<LogOut size={14} />} sx={{ bgcolor: "#1E293B", "&:hover": { bgcolor: "#334155" }, fontSize: 12 }}>
            Logout
          </Button>
        </Stack>
        <Typography variant="body2" color="rgba(255,255,255,0.7)">Choose an organization to continue</Typography>
      </Box>

      <Box sx={{ bgcolor: "#FFFFFF", py: 3, textAlign: "center", borderBottom: "1px solid #E5E7EB" }}>
        <Box sx={{ width: 64, height: 64, bgcolor: "#0F172A", borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center", mx: "auto", mb: 2 }}>
          <Shield size={32} color="#F97316" />
        </Box>
        <Typography variant="h6" fontWeight={800} color="#111827">Karnovate</Typography>
        <Typography variant="body2" color="#6B7280">Enterprise Suite</Typography>
      </Box>

      <Box sx={{ flex: 1, p: 2 }}>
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
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box sx={{ width: 48, height: 48, bgcolor: org.color, borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Typography fontWeight={800} color="#FFFFFF">{org.avatar}</Typography>
                  </Box>
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                      <Typography fontWeight={700} color="#111827" noWrap>{org.name}</Typography>
                      {org.isLastUsed && <Chip label="LAST USED" size="small" sx={{ bgcolor: "#FFEDD5", color: "#C2410C", fontWeight: 700 }} />}
                    </Stack>
                    <Typography variant="caption" color="#6B7280" noWrap>{org.domain}</Typography>
                    <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1 }}>
                      <Chip label={org.role} size="small" sx={{ bgcolor: org.role === "Admin" ? "#FEE2E2" : org.role === "Manager" ? "#DBEAFE" : "#F3F4F6", color: org.role === "Admin" ? "#B91C1C" : org.role === "Manager" ? "#1D4ED8" : "#374151", fontWeight: 600 }} />
                      <Typography variant="caption" color="#6B7280">{org.lastAccessed}</Typography>
                    </Stack>
                  </Box>
                  {selectedOrg === org.id ? <CheckCircle size={18} color="#F97316" /> : <ArrowRight size={18} color="#9CA3AF" />}
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Stack>
      </Box>

      <Box sx={{ bgcolor: "#FFFFFF", borderTop: "1px solid #E5E7EB", p: 2 }}>
        <Stack spacing={1.5}>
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
          <Divider />
          <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
            <Shield size={14} color="#16A34A" />
            <Typography variant="caption" color="#6B7280">Protected by enterprise IAM</Typography>
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
}
