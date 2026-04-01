import { AlertCircle, Briefcase, DollarSign, MapPin, Clock, Users, CheckCircle, X, AlertTriangle } from "lucide-react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

export function JobRequisitionApproval() {
  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Job Requisition Approval
          </Typography>
          <Stack direction="row" spacing={1} color="text.secondary" sx={{ mt: 1 }}>
            <Typography variant="body2">Home</Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2">Recruitment</Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2" color="text.primary">
              Approval
            </Typography>
          </Stack>
        </Box>
        <Chip icon={<AlertCircle size={14} />} label="Pending Review" color="warning" />
      </Stack>

      <Card variant="outlined" sx={{ borderRadius: 3, mb: 3, bgcolor: "#fff7ed" }}>
        <CardContent>
          <Stack direction="row" spacing={2} alignItems="flex-start">
            <AlertCircle size={20} color="#f59e0b" />
            <Box>
              <Typography fontWeight={700} sx={{ mb: 0.5 }}>
                Approval Required
              </Typography>
              <Typography variant="body2" color="text.secondary">
                This job requisition has been submitted for approval and requires your review.
              </Typography>
              <Stack direction="row" spacing={2} sx={{ mt: 1 }} color="text.secondary">
                <Typography variant="body2">Submitted by: Michael Chen</Typography>
                <Typography variant="body2">Date: January 18, 2024</Typography>
                <Typography variant="body2">REQ-2024-001</Typography>
              </Stack>
            </Box>
          </Stack>
        </CardContent>
      </Card>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Stack spacing={3}>
            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                  Approval Summary
                </Typography>
                <Grid container spacing={2}>
                  {[
                    {
                      icon: Briefcase,
                      label: "Position",
                      value: "Senior Frontend Developer",
                      meta: "Engineering Department",
                      color: "primary.main",
                    },
                    {
                      icon: DollarSign,
                      label: "Salary Range",
                      value: "$85,000 - $115,000",
                      meta: "Annual (USD)",
                      color: "success.main",
                    },
                    {
                      icon: AlertTriangle,
                      label: "Priority",
                      value: "High Priority",
                      meta: "Immediate hiring needed",
                      color: "secondary.main",
                    },
                  ].map((item) => (
                    <Grid item xs={12} md={4} key={item.label}>
                      <Stack spacing={1}>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <item.icon size={18} />
                          <Typography variant="body2" color="text.secondary">
                            {item.label}
                          </Typography>
                        </Stack>
                        <Typography fontWeight={700}>{item.value}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {item.meta}
                        </Typography>
                      </Stack>
                    </Grid>
                  ))}
                </Grid>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                  Job Details
                </Typography>
                <Grid container spacing={2}>
                  {[
                    { icon: MapPin, label: "Location", value: "San Francisco, CA" },
                    { icon: Users, label: "Openings", value: "2 Positions" },
                    { icon: Clock, label: "Timeline", value: "Within 30 days" },
                  ].map((item) => (
                    <Grid item xs={12} md={4} key={item.label}>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <item.icon size={18} />
                        <Box>
                          <Typography variant="body2" color="text.secondary">
                            {item.label}
                          </Typography>
                          <Typography fontWeight={600}>{item.value}</Typography>
                        </Box>
                      </Stack>
                    </Grid>
                  ))}
                </Grid>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                  Role Overview
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Seeking an experienced frontend developer to lead UI development for the next-generation
                  platform. Candidate will collaborate across design, product, and backend teams.
                </Typography>
              </CardContent>
            </Card>
          </Stack>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Approval Actions
              </Typography>
              <Stack spacing={2}>
                <Button variant="contained" color="success" startIcon={<CheckCircle size={16} />}>
                  Approve Requisition
                </Button>
                <Button variant="outlined" color="error" startIcon={<X size={16} />}>
                  Reject Requisition
                </Button>
                <Button variant="outlined">Request Changes</Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
