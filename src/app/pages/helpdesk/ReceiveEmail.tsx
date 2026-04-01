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
import { Reply, CheckCircle, UserPlus, Tag, Archive, Download, RefreshCw, Mail, Clock } from "lucide-react";

export function ReceiveEmail() {
  return (
    <Box sx={{ p: 3 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ xs: "flex-start", md: "center" }} mb={3}>
        <Box>
          <Typography variant="h5" fontWeight={700}>Receive Email</Typography>
          <Typography variant="body2" color="text.secondary">Email processing and inbox management</Typography>
        </Box>
        <Button variant="contained" startIcon={<RefreshCw size={16} />}>Sync Emails</Button>
      </Stack>

      <Box sx={{ backgroundColor: "#ecfdf3", border: "1px solid #bbf7d0", borderRadius: 2, p: 2, mb: 2 }}>
        <Stack direction="row" spacing={2} alignItems="center">
          <Box sx={{ width: 40, height: 40, borderRadius: "50%", backgroundColor: "#22c55e", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>
            <Mail size={18} />
          </Box>
          <Box flex={1}>
            <Typography fontWeight={700}>Email Received Successfully</Typography>
            <Typography variant="body2" color="text.secondary">New message processed and added to inbox</Typography>
          </Box>
          <Stack direction="row" spacing={0.5} alignItems="center" color="text.secondary">
            <Clock size={14} />
            <Typography variant="caption">Just now</Typography>
          </Stack>
        </Stack>
      </Box>

      <Box sx={{ backgroundColor: "#ecfdf3", border: "1px solid #bbf7d0", borderRadius: 2, p: 2, mb: 3 }}>
        <Stack direction="row" spacing={2} alignItems="center">
          <CheckCircle size={18} color="#16a34a" />
          <Typography variant="body2" color="#14532d">
            <strong>Processing Complete:</strong> Email has been successfully received, classified, and routed to the appropriate team
          </Typography>
        </Stack>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Stack spacing={3}>
            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent>
                <Stack direction="row" spacing={2} alignItems="center" mb={3}>
                  <Avatar src="https://i.pravatar.cc/150?img=5" />
                  <Box>
                    <Typography fontWeight={700}>Sarah Johnson</Typography>
                    <Typography variant="body2" color="text.secondary">sarah.johnson@email.com</Typography>
                    <Typography variant="caption" color="text.secondary">Premium Customer • Account #CX-4478</Typography>
                  </Box>
                </Stack>

                <Grid container spacing={2} mb={3}>
                  {[
                    { label: "Subject", value: "Urgent: Product Exchange Request - Order #12345" },
                    { label: "Size", value: "24.5 KB" },
                    { label: "Received", value: "2 min ago" },
                  ].map((item) => (
                    <Grid item xs={12} md={6} key={item.label}>
                      <Typography variant="body2" color="text.secondary">{item.label}:</Typography>
                      <Typography fontWeight={600}>{item.value}</Typography>
                    </Grid>
                  ))}
                  <Grid item xs={12} md={6}>
                    <Typography variant="body2" color="text.secondary">Category:</Typography>
                    <Chip label="Order Issue" color="info" size="small" />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Typography variant="body2" color="text.secondary">Priority:</Typography>
                    <Chip label="High" color="error" size="small" />
                  </Grid>
                </Grid>

                <Box sx={{ backgroundColor: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 2, p: 2, mb: 3 }}>
                  <Typography fontWeight={700} mb={2}>AI Analysis</Typography>
                  <Grid container spacing={2}>
                    {[
                      { label: "Sentiment", value: "Frustrated", color: "warning" as const },
                      { label: "Language", value: "English", color: "success" as const },
                      { label: "Urgency", value: "High", color: "error" as const },
                      { label: "Auto-Assigned", value: "Order Support", color: "info" as const },
                      { label: "Confidence", value: "94%", color: "success" as const },
                    ].map((item) => (
                      <Grid item xs={12} md={6} key={item.label}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                          <Typography variant="body2" color="text.secondary">{item.label}:</Typography>
                          <Chip label={item.value} color={item.color} size="small" />
                        </Stack>
                      </Grid>
                    ))}
                  </Grid>
                </Box>

                <Box sx={{ backgroundColor: "#f8fafc", borderRadius: 2, p: 2 }}>
                  <Typography fontWeight={700} mb={2}>Processing Details</Typography>
                  <Stack spacing={1}>
                    {[
                      "Spam Filter Passed: Clean email, no threats detected",
                      "Attachments Scanned: 2 files processed and secured",
                      "Customer Profile Matched: Existing customer record found",
                    ].map((line) => (
                      <Stack direction="row" spacing={1} alignItems="center" key={line}>
                        <CheckCircle size={16} color="#16a34a" />
                        <Typography variant="body2" color="text.secondary">{line}</Typography>
                      </Stack>
                    ))}
                  </Stack>
                </Box>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent>
                <Typography fontWeight={700} mb={2}>Message Content</Typography>
                <Stack spacing={2} mb={3}>
                  {[
                    { label: "From", value: "Sarah Johnson <sarah.johnson@email.com>" },
                    { label: "To", value: "support@helpdesk.com" },
                    { label: "Subject", value: "Urgent: Product Exchange Request - Order #12345" },
                  ].map((item) => (
                    <Box key={item.label}>
                      <Typography variant="body2" color="text.secondary">{item.label}:</Typography>
                      <Typography fontWeight={600}>{item.value}</Typography>
                    </Box>
                  ))}
                </Stack>

                <Box mb={3}>
                  <Typography variant="body2" color="text.secondary" mb={1}>Message Body:</Typography>
                  <Box sx={{ backgroundColor: "#f8fafc", borderRadius: 2, p: 2 }}>
                    <Typography variant="body2" mb={2}>Hi Support Team,</Typography>
                    <Typography variant="body2" mb={2}>
                      I hope this message finds you well. I'm writing regarding my recent order #12345 that I received earlier today.
                    </Typography>
                    <Typography variant="body2" mb={2}>
                      Unfortunately, there seems to have been a mix-up with my order. I specifically ordered the blue wireless headphones (SKU: WH-BLU-001), but I received the black version instead (SKU: WH-BLK-001).
                    </Typography>
                    <Typography variant="body2" mb={2}>
                      While I appreciate the quick delivery, this is quite urgent for me as the headphones were intended as a gift for my daughter's birthday tomorrow. Could you please help me arrange for an exchange for the correct item as soon as possible?
                    </Typography>
                    <Typography variant="body2" mb={2}>
                      I've attached images showing the received product and the order confirmation for your reference.
                    </Typography>
                    <Typography variant="body2">Thank you for your assistance.</Typography>
                  </Box>
                </Box>

                <Box>
                  <Typography variant="body2" color="text.secondary" mb={1}>Attachments (2):</Typography>
                  <Stack spacing={2}>
                    {[
                      { name: "order_receipt_12345.pdf", size: "245 KB", color: "#fee2e2", label: "PDF" },
                      { name: "received_product.jpg", size: "1.2 MB", color: "#dbeafe", label: "JPG" },
                    ].map((file) => (
                      <Stack key={file.name} direction="row" justifyContent="space-between" alignItems="center" sx={{ p: 2, borderRadius: 2, backgroundColor: file.color }}>
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Box sx={{ width: 40, height: 40, borderRadius: 1, backgroundColor: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>
                            {file.label}
                          </Box>
                          <Box>
                            <Typography fontWeight={600} fontSize={14}>{file.name}</Typography>
                            <Typography variant="caption" color="text.secondary">{file.size} • Scanned</Typography>
                          </Box>
                        </Stack>
                        <Button variant="text"><Download size={16} /></Button>
                      </Stack>
                    ))}
                  </Stack>
                </Box>
              </CardContent>
            </Card>
          </Stack>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Card variant="outlined" sx={{ borderRadius: 2, p: 3 }}>
            <Typography fontWeight={700} mb={2}>Quick Actions</Typography>
            <Stack spacing={2}>
              <Button variant="contained" startIcon={<Reply size={16} />}>Reply</Button>
              <Button variant="contained" color="success" startIcon={<CheckCircle size={16} />}>Mark as Read</Button>
              <Button variant="contained" color="warning" startIcon={<UserPlus size={16} />}>Assign</Button>
              <Button variant="contained" color="secondary" startIcon={<Tag size={16} />}>Tags</Button>
              <Button variant="outlined" startIcon={<Archive size={16} />}>Archive</Button>
            </Stack>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
