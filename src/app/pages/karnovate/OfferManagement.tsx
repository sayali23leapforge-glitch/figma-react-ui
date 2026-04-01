import { FileText, CheckCircle, AlertCircle, XCircle, Plus, Download, Edit } from "lucide-react";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

export function OfferManagement() {
  const pendingOffers = [
    {
      name: "Alex Rodriguez",
      role: "Senior Frontend Developer",
      avatar: "https://i.pravatar.cc/150?img=12",
      salary: "$120,000",
      salaryType: "Base Salary",
      sentDate: "Jan 10, 2024",
      expiresDate: "Jan 25, 2024",
      status: "Pending",
    },
    {
      name: "Emma Thompson",
      role: "Product Manager",
      avatar: "https://i.pravatar.cc/150?img=9",
      salary: "$135,000",
      salaryType: "Base Salary",
      sentDate: "Jan 12, 2024",
      expiresDate: "Jan 26, 2024",
      status: "Negotiating",
    },
    {
      name: "Michael Chen",
      role: "Backend Engineer",
      avatar: "https://i.pravatar.cc/150?img=7",
      salary: "$115,000",
      salaryType: "Base Salary",
      sentDate: "Jan 8, 2024",
      expiresDate: "Jan 22, 2024",
      status: "Pending",
    },
  ];

  const offerTemplates = [
    {
      title: "Software Engineer",
      icon: "💻",
      salary: "$90K - $150K",
      benefits: ["Base salary: $90K - $150K", "Equity package included", "Health & dental benefits", "4 weeks PTO"],
      usedTimes: 15,
    },
    {
      title: "Product Manager",
      icon: "📊",
      salary: "$120K - $180K",
      benefits: ["Base salary: $120K - $180K", "Performance bonuses", "Stock options", "Flexible work arrangement"],
      usedTimes: 8,
    },
    {
      title: "UI/UX Designer",
      icon: "✏️",
      salary: "$80K - $130K",
      benefits: ["Base salary: $80K - $130K", "Creative development budget", "Conference attendance", "Remote work options"],
      usedTimes: 6,
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Offer Management
          </Typography>
          <Typography color="text.secondary">Track offers, approvals, and templates</Typography>
        </Box>
        <Stack direction="row" spacing={1}>
          <Button variant="outlined" startIcon={<Download size={16} />}>
            Export
          </Button>
          <Button variant="contained" color="primary" startIcon={<Plus size={16} />}>
            New Offer
          </Button>
        </Stack>
      </Stack>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={7}>
          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Pending Offers
              </Typography>
              <Stack spacing={2}>
                {pendingOffers.map((offer) => (
                  <Card key={offer.name} variant="outlined" sx={{ borderRadius: 3 }}>
                    <CardContent>
                      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="center">
                        <Avatar src={offer.avatar} />
                        <Box sx={{ flex: 1 }}>
                          <Typography fontWeight={700}>{offer.name}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {offer.role} · {offer.salary} ({offer.salaryType})
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Sent: {offer.sentDate} · Expires: {offer.expiresDate}
                          </Typography>
                        </Box>
                        <Chip
                          label={offer.status}
                          color={offer.status === "Negotiating" ? "warning" : "info"}
                        />
                        <Stack direction="row" spacing={1}>
                          <Button variant="outlined" startIcon={<Edit size={16} />}>
                            Edit
                          </Button>
                          <Button variant="contained" color="success" startIcon={<CheckCircle size={16} />}>
                            Approve
                          </Button>
                        </Stack>
                      </Stack>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={5}>
          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Offer Templates
              </Typography>
              <Stack spacing={2}>
                {offerTemplates.map((template) => (
                  <Card key={template.title} variant="outlined" sx={{ borderRadius: 3 }}>
                    <CardContent>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Box sx={{ fontSize: 22 }}>{template.icon}</Box>
                        <Box>
                          <Typography fontWeight={700}>{template.title}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {template.salary}
                          </Typography>
                        </Box>
                      </Stack>
                      <Stack spacing={0.5} sx={{ mt: 2 }}>
                        {template.benefits.map((benefit) => (
                          <Typography key={benefit} variant="body2" color="text.secondary">
                            • {benefit}
                          </Typography>
                        ))}
                      </Stack>
                      <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: "block" }}>
                        Used {template.usedTimes} times
                      </Typography>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
