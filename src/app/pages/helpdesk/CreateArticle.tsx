import {
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  FormControlLabel,
  Grid,
  MenuItem,
  Select,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import { Save, Eye, Bold, Italic, Underline, List, Link as LinkIcon, Image, Code, Plus, Lightbulb } from "lucide-react";

export function CreateArticle() {
  return (
    <Box sx={{ p: 3 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ xs: "flex-start", md: "center" }} mb={3}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Create New Article
          </Typography>
          <Breadcrumbs sx={{ mt: 1 }}>
            <Typography variant="body2">Home</Typography>
            <Typography variant="body2">Knowledge Base</Typography>
            <Typography variant="body2" color="text.primary">
              Create Article
            </Typography>
          </Breadcrumbs>
        </Box>
        <Stack direction="row" spacing={2}>
          <Button variant="outlined" startIcon={<Eye size={16} />}>
            Preview
          </Button>
          <Button variant="contained" startIcon={<Save size={16} />}>
            Save Draft
          </Button>
        </Stack>
      </Stack>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Stack spacing={3}>
            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} mb={3}>
                  Article Details
                </Typography>

                <Stack spacing={2.5}>
                  <Box>
                    <Typography variant="body2" fontWeight={600} mb={1}>
                      Article Title
                    </Typography>
                    <TextField fullWidth placeholder="Enter a clear, descriptive title..." size="small" />
                  </Box>

                  <Box>
                    <Typography variant="body2" fontWeight={600} mb={1}>
                      Article URL Slug
                    </Typography>
                    <Stack direction={{ xs: "column", md: "row" }} spacing={1} alignItems="center">
                      <Typography variant="body2" color="text.secondary">
                        helpdesk.com/kb/
                      </Typography>
                      <TextField fullWidth placeholder="article-url-slug" size="small" />
                    </Stack>
                  </Box>

                  <Box>
                    <Typography variant="body2" fontWeight={600} mb={1}>
                      Short Description
                    </Typography>
                    <TextField
                      fullWidth
                      placeholder="Brief summary that appears in search results and article lists..."
                      size="small"
                      multiline
                      rows={2}
                    />
                  </Box>

                  <Grid container spacing={2}>
                    <Grid item xs={12} md={6}>
                      <Typography variant="body2" fontWeight={600} mb={1}>
                        Category
                      </Typography>
                      <Select fullWidth size="small" defaultValue="Select category...">
                        <MenuItem value="Select category...">Select category...</MenuItem>
                        <MenuItem value="Getting Started">Getting Started</MenuItem>
                        <MenuItem value="Troubleshooting">Troubleshooting</MenuItem>
                        <MenuItem value="Best Practices">Best Practices</MenuItem>
                      </Select>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <Typography variant="body2" fontWeight={600} mb={1}>
                        Priority Level
                      </Typography>
                      <Select fullWidth size="small" defaultValue="Normal">
                        <MenuItem value="Normal">Normal</MenuItem>
                        <MenuItem value="High">High</MenuItem>
                        <MenuItem value="Low">Low</MenuItem>
                      </Select>
                    </Grid>
                  </Grid>

                  <Box>
                    <Typography variant="body2" fontWeight={600} mb={1}>
                      Tags
                    </Typography>
                    <TextField
                      fullWidth
                      placeholder="Add tags separated by commas (e.g., password, security, login)"
                      size="small"
                    />
                    <Typography variant="caption" color="text.secondary" mt={0.5} display="block">
                      Tags help users find your article through search
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} mb={2}>
                  Article Content
                </Typography>
                <Box sx={{ border: "1px solid #d1d5db", borderRadius: 2, overflow: "hidden" }}>
                  <Stack direction="row" spacing={0.5} alignItems="center" sx={{ backgroundColor: "#f8fafc", borderBottom: "1px solid #d1d5db", p: 1 }}>
                    {[Bold, Italic, Underline].map((Icon, index) => (
                      <Button key={index} size="small" variant="text">
                        <Icon size={16} />
                      </Button>
                    ))}
                    <Divider orientation="vertical" flexItem />
                    {[List, LinkIcon, Image, Code].map((Icon, index) => (
                      <Button key={index} size="small" variant="text">
                        <Icon size={16} />
                      </Button>
                    ))}
                  </Stack>
                  <TextField
                    fullWidth
                    multiline
                    rows={12}
                    placeholder="Write your article content here... Use the formatting tools above to style your text."
                    sx={{
                      "& fieldset": { border: "none" },
                    }}
                  />
                </Box>

                <Box sx={{ mt: 2, backgroundColor: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 2, p: 2 }}>
                  <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                    <Lightbulb size={16} color="#2563eb" />
                    <Typography fontWeight={700}>Writing Tips</Typography>
                  </Stack>
                  <Stack spacing={0.5}>
                    {[
                      "Use clear headings to organize your content",
                      "Include step-by-step instructions when applicable",
                      "Add screenshots or images to illustrate steps",
                      "Keep paragraphs short and easy to scan",
                    ].map((tip) => (
                      <Typography key={tip} variant="body2" color="#1e3a8a">
                        • {tip}
                      </Typography>
                    ))}
                  </Stack>
                </Box>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} mb={2}>
                  Article Settings
                </Typography>
                <Stack spacing={2}>
                  {[
                    {
                      title: "Save as Draft",
                      description: "Keep this article in draft (or later editing)",
                      defaultChecked: true,
                    },
                    {
                      title: "Featured Article",
                      description: "Show in featured articles section",
                      defaultChecked: false,
                    },
                    {
                      title: "Allow Comments",
                      description: "Let users comment on this article",
                      defaultChecked: true,
                    },
                  ].map((setting, index) => (
                    <Stack key={setting.title} spacing={1}>
                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Box>
                          <Typography fontWeight={600}>{setting.title}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {setting.description}
                          </Typography>
                        </Box>
                        <FormControlLabel control={<Switch defaultChecked={setting.defaultChecked} />} label="" />
                      </Stack>
                      {index < 2 && <Divider />}
                    </Stack>
                  ))}
                  <Box>
                    <Typography variant="body2" fontWeight={600} mb={1}>
                      Scheduled Publish Date
                    </Typography>
                    <TextField type="datetime-local" fullWidth size="small" />
                    <Typography variant="caption" color="text.secondary" mt={0.5} display="block">
                      Available when publishing the article
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Stack>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Stack spacing={3}>
            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent>
                <Typography fontWeight={700} mb={2}>
                  Publication Status
                </Typography>
                <Stack spacing={1.5}>
                  <Box>
                    <Typography variant="body2" color="text.secondary">Status</Typography>
                    <Chip label="Draft" size="small" />
                  </Box>
                  <Box>
                    <Typography variant="body2" color="text.secondary">Author</Typography>
                    <Typography fontWeight={600}>Alex Morgan</Typography>
                  </Box>
                  <Box>
                    <Typography variant="body2" color="text.secondary">Created</Typography>
                    <Typography variant="body2">Today, 2:30 PM</Typography>
                  </Box>
                  <Box>
                    <Typography variant="body2" color="text.secondary">Last Modified</Typography>
                    <Typography variant="body2">Just now</Typography>
                  </Box>
                  <Box>
                    <Typography variant="body2" color="text.secondary">Word Count</Typography>
                    <Typography variant="body2">0 words</Typography>
                  </Box>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Box sx={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: "#22c55e" }} />
                    <Typography variant="body2" color="#15803d">Auto-save Enabled</Typography>
                  </Stack>
                </Stack>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent>
                <Typography fontWeight={700} mb={2}>
                  SEO Settings
                </Typography>
                <Stack spacing={2}>
                  <Box>
                    <Typography variant="body2" fontWeight={600} mb={1}>
                      Meta Title
                    </Typography>
                    <TextField fullWidth size="small" placeholder="SEO optimized title..." />
                    <Typography variant="caption" color="text.secondary">60 characters recommended</Typography>
                  </Box>
                  <Box>
                    <Typography variant="body2" fontWeight={600} mb={1}>
                      Meta Description
                    </Typography>
                    <TextField fullWidth size="small" multiline rows={3} placeholder="Brief description for search engines..." />
                    <Typography variant="caption" color="text.secondary">160 characters recommended</Typography>
                  </Box>
                  <Box>
                    <Typography variant="body2" fontWeight={600} mb={1}>
                      Focus Keyword
                    </Typography>
                    <TextField fullWidth size="small" placeholder="Primary keyword..." />
                  </Box>
                </Stack>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent>
                <Typography fontWeight={700} mb={2}>
                  Related Articles
                </Typography>
                <Stack spacing={1.5} mb={2}>
                  {[
                    { title: "Password Reset Guide", subtitle: "Step-by-step password recovery" },
                    { title: "Account Security Tips", subtitle: "Best practices for security" },
                  ].map((article) => (
                    <Box key={article.title} sx={{ p: 2, backgroundColor: "#f8fafc", borderRadius: 2 }}>
                      <Typography variant="body2" fontWeight={600}>{article.title}</Typography>
                      <Typography variant="caption" color="text.secondary">{article.subtitle}</Typography>
                    </Box>
                  ))}
                </Stack>
                <Button variant="outlined" fullWidth startIcon={<Plus size={16} />}>
                  Add Related Article
                </Button>
              </CardContent>
            </Card>

            <Box sx={{ p: 2, borderRadius: 2, border: "1px solid #fed7aa", backgroundColor: "#fff7ed" }}>
              <Typography fontWeight={700} mb={1}>Draft Mode</Typography>
              <Stack spacing={0.5}>
                {[
                  "Auto-save enabled",
                  "Not visible to users",
                  "Edit anytime",
                  "Publish when ready",
                ].map((item) => (
                  <Typography key={item} variant="body2" color="text.secondary">• {item}</Typography>
                ))}
              </Stack>
            </Box>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}
