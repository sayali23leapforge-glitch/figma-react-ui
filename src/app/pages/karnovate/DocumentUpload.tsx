import { Upload, FileText, CheckCircle, AlertCircle, Trash2, Download, Plus } from "lucide-react";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";

export function DocumentUpload() {
  const employees = [
    {
      name: "Sarah Johnson",
      role: "Software Engineer",
      status: "New Hire",
      id: "EMP001",
      avatar: "https://i.pravatar.cc/150?img=5",
      badge: "success",
    },
    {
      name: "Alex Rodriguez",
      role: "Product Manager",
      status: "Pending",
      id: "EMP002",
      avatar: "https://i.pravatar.cc/150?img=7",
      badge: "warning",
    },
    {
      name: "Emily Chen",
      role: "UX Designer",
      status: "Starting Soon",
      id: "EMP003",
      avatar: "https://i.pravatar.cc/150?img=9",
      badge: "info",
    },
  ];

  const documentCategories = [
    { icon: "🆔", name: "Identity", description: "ID, Passport, etc." },
    { icon: "❤️", name: "Medical", description: "Health Records" },
    { icon: "🎓", name: "Education", description: "Certificates, Degrees" },
    { icon: "⚖️", name: "Legal", description: "Contracts, Forms" },
    { icon: "💼", name: "Experience", description: "Work History" },
    { icon: "📂", name: "Other", description: "Miscellaneous" },
  ];

  const uploadedDocuments = [
    {
      filename: "passport_sarah_johnson.pdf",
      size: "2.3 MB",
      category: "Identity",
      status: "Verified",
      uploaded: "5 min ago",
      statusColor: "success",
    },
    {
      filename: "resume_sarah_johnson.docx",
      size: "1.8 MB",
      category: "Experience",
      status: "Pending Review",
      uploaded: "10 min ago",
      statusColor: "warning",
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" fontWeight={700}>
          Document Upload
        </Typography>
        <Stack direction="row" spacing={1} color="text.secondary" sx={{ mt: 1 }}>
          <Typography variant="body2">Home</Typography>
          <Typography variant="body2">/</Typography>
          <Typography variant="body2">Onboarding</Typography>
          <Typography variant="body2">/</Typography>
          <Typography variant="body2" color="text.primary">
            Document Upload
          </Typography>
        </Stack>
      </Box>

      <Card variant="outlined" sx={{ borderRadius: 3, mb: 3, bgcolor: "#f0fdf4" }}>
        <CardContent>
          <Stack direction="row" spacing={2} alignItems="center">
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 2,
                bgcolor: "success.main",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
              }}
            >
              <CheckCircle size={20} />
            </Box>
            <Box>
              <Typography fontWeight={700}>Upload documents for onboarding</Typography>
              <Typography variant="body2" color="text.secondary">
                Ensure all documents are uploaded and verified for the employee.
              </Typography>
            </Box>
          </Stack>
        </CardContent>
      </Card>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Employees
              </Typography>
              <Stack spacing={2}>
                {employees.map((employee) => (
                  <Card key={employee.id} variant="outlined" sx={{ borderRadius: 3 }}>
                    <CardContent>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar src={employee.avatar} />
                        <Box sx={{ flex: 1 }}>
                          <Typography fontWeight={700}>{employee.name}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {employee.role} · {employee.id}
                          </Typography>
                        </Box>
                        <Chip label={employee.status} color={employee.badge as any} />
                        <Button variant="outlined" startIcon={<Upload size={16} />}>
                          Upload
                        </Button>
                      </Stack>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            </CardContent>
          </Card>

          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
                <Typography variant="h6" fontWeight={700}>
                  Uploaded Documents
                </Typography>
                <Button variant="outlined" startIcon={<Download size={16} />}>
                  Download All
                </Button>
              </Stack>
              <Stack spacing={2}>
                {uploadedDocuments.map((doc) => (
                  <Card key={doc.filename} variant="outlined" sx={{ borderRadius: 3 }}>
                    <CardContent>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <FileText size={18} />
                        <Box sx={{ flex: 1 }}>
                          <Typography fontWeight={700}>{doc.filename}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {doc.size} · {doc.category} · {doc.uploaded}
                          </Typography>
                        </Box>
                        <Chip label={doc.status} color={doc.statusColor as any} />
                        <IconButton color="error">
                          <Trash2 size={16} />
                        </IconButton>
                      </Stack>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Document Categories
              </Typography>
              <Stack spacing={2}>
                {documentCategories.map((category) => (
                  <Card key={category.name} variant="outlined" sx={{ borderRadius: 3 }}>
                    <CardContent>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Box sx={{ fontSize: 22 }}>{category.icon}</Box>
                        <Box>
                          <Typography fontWeight={700}>{category.name}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {category.description}
                          </Typography>
                        </Box>
                      </Stack>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            </CardContent>
          </Card>

          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography fontWeight={700} sx={{ mb: 2 }}>
                Quick Actions
              </Typography>
              <Stack spacing={1}>
                <Button variant="contained" color="warning" startIcon={<Plus size={16} />}>
                  Add Category
                </Button>
                <Button variant="outlined" startIcon={<AlertCircle size={16} />}>
                  Review Pending
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
