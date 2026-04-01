import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  Typography,
  Avatar,
} from "@mui/material";
import { Mail, RefreshCw, CheckCircle, Reply, UserPlus, Tag, Archive } from "lucide-react";

export function EmailInbox() {
  return (
    <Box sx={{ p: 3 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ xs: "flex-start", md: "center" }} mb={3}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Email Inbox
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage incoming email messages
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<RefreshCw size={16} />}>
          Sync Emails
        </Button>
      </Stack>

      <Stack spacing={2} mb={3}>
        <Box sx={{ backgroundColor: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 2, p: 2 }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <Mail size={18} color="#2563eb" />
            <Box>
              <Typography fontWeight={600}>New Email Received</Typography>
              <Typography variant="body2" color="text.secondary">
                Processing incoming message
              </Typography>
            </Box>
          </Stack>
        </Box>
        <Box sx={{ backgroundColor: "#ecfdf3", border: "1px solid #bbf7d0", borderRadius: 2, p: 2 }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <CheckCircle size={18} color="#16a34a" />
            <Box>
              <Typography fontWeight={600}>Email Successfully Received</Typography>
              <Typography variant="body2" color="text.secondary">
                Message has been processed and added to the inbox
              </Typography>
            </Box>
          </Stack>
        </Box>
      </Stack>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={6}>
          <Card variant="outlined" sx={{ borderRadius: 2 }}>
            <Box p={3} borderBottom="1px solid" borderColor="divider">
              <Typography variant="h6" fontWeight={700}>
                Email Details
              </Typography>
            </Box>
            <CardContent>
              <Stack direction="row" spacing={2} alignItems="center" mb={3}>
                <Avatar src="https://i.pravatar.cc/150?img=5" sx={{ width: 48, height: 48 }} />
                <Box>
                  <Typography fontWeight={700}>Sarah Johnson</Typography>
                  <Typography variant="body2" color="text.secondary">
                    sarah.johnson@email.com
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Customer since March 2022
                  </Typography>
                </Box>
              </Stack>

              <Stack spacing={2.5} mb={3}>
                <Box>
                  <Typography variant="body2" fontWeight={600} mb={0.5}>
                    Subject:
                  </Typography>
                  <Typography>Issue with recent order #12345</Typography>
                </Box>
                <Box>
                  <Typography variant="body2" fontWeight={600} mb={0.5}>
                    Received:
                  </Typography>
                  <Typography variant="body2">2 minutes ago</Typography>
                </Box>
                <Box>
                  <Typography variant="body2" fontWeight={600} mb={0.5}>
                    Priority:
                  </Typography>
                  <Chip label="High" color="error" size="small" />
                </Box>
                <Box>
                  <Typography variant="body2" fontWeight={600} mb={0.5}>
                    Category:
                  </Typography>
                  <Chip label="Order Issue" color="info" size="small" />
                </Box>
              </Stack>

              <Box sx={{ borderTop: "1px solid #e5e7eb", pt: 3 }}>
                <Typography fontWeight={700} mb={2}>
                  Auto-Classification
                </Typography>
                <Stack spacing={2} sx={{ backgroundColor: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 2, p: 2 }}>
                  {[
                    { label: "Sentiment Analysis", value: "Frustrated", color: "warning" as const },
                    { label: "Language Detected", value: "English", color: "info" as const },
                    { label: "Urgency Level", value: "High", color: "error" as const },
                    { label: "Auto-Assigned to", value: "Order Support Team", color: "success" as const },
                  ].map((item) => (
                    <Stack direction="row" justifyContent="space-between" alignItems="center" key={item.label}>
                      <Typography variant="body2" color="text.secondary">{item.label}</Typography>
                      <Chip label={item.value} color={item.color} size="small" />
                    </Stack>
                  ))}
                </Stack>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={6}>
          <Card variant="outlined" sx={{ borderRadius: 2 }}>
            <Box p={3} borderBottom="1px solid" borderColor="divider">
              <Typography variant="h6" fontWeight={700}>
                Message Preview
              </Typography>
            </Box>
            <CardContent>
              <Stack spacing={2.5} mb={3}>
                {[
                  { label: "From", value: "Sarah Johnson <sarah.johnson@email.com>" },
                  { label: "To", value: "support@helpdesk.com" },
                  { label: "Subject", value: "Issue with recent order #12345" },
                ].map((item) => (
                  <Box key={item.label}>
                    <Typography variant="body2" color="text.secondary" mb={0.5}>
                      {item.label}:
                    </Typography>
                    <Typography fontWeight={600}>{item.value}</Typography>
                  </Box>
                ))}
              </Stack>

              <Box mb={3}>
                <Typography variant="body2" color="text.secondary" mb={1}>
                  Message Body:
                </Typography>
                <Box sx={{ backgroundColor: "#f8fafc", borderRadius: 2, p: 2, color: "text.primary" }}>
                  <Typography variant="body2" mb={2}>
                    Hi Support Team,
                  </Typography>
                  <Typography variant="body2" mb={2}>
                    I received my order today but unfortunately, the item I received is not what I ordered. I ordered the blue wireless headphones (SKU: WH-BLU-001) but received black ones instead (SKU: WH-BLK-001).
                  </Typography>
                  <Typography variant="body2" mb={2}>
                    Could you please help me exchange this for the correct item? I'd appreciate if this could be resolved as soon as possible.
                  </Typography>
                  <Typography variant="body2">Thank you!</Typography>
                </Box>
              </Box>

              <Box mb={3}>
                <Typography variant="body2" color="text.secondary" mb={1}>
                  Attachments (2):
                </Typography>
                <Stack spacing={1.5}>
                  {[
                    { name: "order_receipt.pdf", size: "245 KB", color: "#fee2e2", label: "PDF" },
                    { name: "product_photo.jpg", size: "1.2 MB", color: "#dbeafe", label: "JPG" },
                  ].map((file) => (
                    <Box key={file.name} sx={{ display: "flex", alignItems: "center", gap: 2, p: 2, borderRadius: 2, backgroundColor: file.color }}>
                      <Box
                        sx={{
                          width: 40,
                          height: 40,
                          borderRadius: 1,
                          backgroundColor: "rgba(0,0,0,0.6)",
                          color: "#fff",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 12,
                          fontWeight: 700,
                        }}
                      >
                        {file.label}
                      </Box>
                      <Box>
                        <Typography fontWeight={600} fontSize={14}>{file.name}</Typography>
                        <Typography variant="caption" color="text.secondary">{file.size}</Typography>
                      </Box>
                    </Box>
                  ))}
                </Stack>
              </Box>

              <Stack direction={{ xs: "column", md: "row" }} spacing={2} flexWrap="wrap">
                <Button variant="contained" startIcon={<Reply size={16} />}>
                  Reply Now
                </Button>
                <Button variant="contained" color="success" startIcon={<CheckCircle size={16} />}>
                  Mark as Read
                </Button>
                <Button variant="contained" color="warning" startIcon={<UserPlus size={16} />}>
                  Assign Agent
                </Button>
                <Button variant="contained" color="secondary" startIcon={<Tag size={16} />}>
                  Add Tags
                </Button>
                <Button variant="outlined" startIcon={<Archive size={16} />}>
                  Archive
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
