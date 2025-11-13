"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { CheckCircle, Users, Shield, BarChart } from "lucide-react";
import {
  AppBar,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      router.push("/dashboard");
    }
  }, [router]);

  return (
    <Box
      display="flex"
      flexDirection="column"
      minHeight="100vh"
      bgcolor="background.default"
    >
      <AppBar
        position="static"
        color="transparent"
        elevation={0}
        sx={{ borderBottom: 1, borderColor: "divider" }}
      >
        <Container maxWidth="lg">
          <Toolbar
            disableGutters
            sx={{ justifyContent: "space-between", py: 2 }}
          >
            <Typography variant="h5" fontWeight={700} color="primary">
              TaskMaster
            </Typography>
            <Stack direction="row" spacing={2}>
              <Link href="/login" passHref legacyBehavior>
                <Button variant="outlined">Login</Button>
              </Link>
              <Link href="/register" passHref legacyBehavior>
                <Button variant="contained">Get Started</Button>
              </Link>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>

      <Box component="main" flexGrow={1}>
        <Box component="section" py={{ xs: 10, md: 14 }}>
          <Container maxWidth="lg">
            <Stack spacing={4} alignItems="center" textAlign="center">
              <Typography variant="h2" fontWeight={700} color="text.primary">
                Organize Your Tasks,
                <br />
                <Typography component="span" variant="h2" color="primary">
                  Amplify Your Productivity
                </Typography>
              </Typography>
              <Typography variant="h6" color="text.secondary" maxWidth={640}>
                A modern task management system designed to help teams
                collaborate efficiently and individuals stay organized.
              </Typography>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <Link href="/register" passHref legacyBehavior>
                  <Button variant="contained" size="large" sx={{ px: 4 }}>
                    Start Free Today
                  </Button>
                </Link>
                <Link href="/login" passHref legacyBehavior>
                  <Button variant="outlined" size="large" sx={{ px: 4 }}>
                    Login
                  </Button>
                </Link>
              </Stack>
            </Stack>
          </Container>
        </Box>

        <Box
          component="section"
          py={{ xs: 10, md: 12 }}
          bgcolor="background.paper"
        >
          <Container maxWidth="lg">
            <Stack spacing={6} alignItems="center" textAlign="center">
              <Typography variant="h4" fontWeight={700}>
                Why Choose TaskMaster?
              </Typography>
              <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 6, lg: 3 }}>
                  <Card elevation={1} sx={{ height: "100%" }}>
                    <CardContent>
                      <Box mb={3} display="flex" justifyContent="center">
                        <CheckCircle
                          size={40}
                          color="var(--mui-palette-primary-main)"
                        />
                      </Box>
                      <Typography variant="h6" fontWeight={600} gutterBottom>
                        Easy Task Management
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Create, update, and track tasks with an intuitive
                        interface.
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid size={{ xs: 12, md: 6, lg: 3 }}>
                  <Card elevation={1} sx={{ height: "100%" }}>
                    <CardContent>
                      <Box mb={3} display="flex" justifyContent="center">
                        <Users
                          size={40}
                          color="var(--mui-palette-primary-main)"
                        />
                      </Box>
                      <Typography variant="h6" fontWeight={600} gutterBottom>
                        Team Collaboration
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Work together seamlessly with role-based access control.
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid size={{ xs: 12, md: 6, lg: 3 }}>
                  <Card elevation={1} sx={{ height: "100%" }}>
                    <CardContent>
                      <Box mb={3} display="flex" justifyContent="center">
                        <Shield
                          size={40}
                          color="var(--mui-palette-primary-main)"
                        />
                      </Box>
                      <Typography variant="h6" fontWeight={600} gutterBottom>
                        Secure & Private
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Your data is encrypted and protected with JWT
                        authentication.
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid size={{ xs: 12, md: 6, lg: 3 }}>
                  <Card elevation={1} sx={{ height: "100%" }}>
                    <CardContent>
                      <Box mb={3} display="flex" justifyContent="center">
                        <BarChart
                          size={40}
                          color="var(--mui-palette-primary-main)"
                        />
                      </Box>
                      <Typography variant="h6" fontWeight={600} gutterBottom>
                        Track Progress
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Monitor task completion and stay on top of your goals.
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </Stack>
          </Container>
        </Box>

        <Box component="section" py={{ xs: 10, md: 12 }}>
          <Container maxWidth="md">
            <Stack spacing={3} textAlign="center" alignItems="center">
              <Typography variant="h4" fontWeight={700}>
                Ready to Get Started?
              </Typography>
              <Typography variant="body1" color="text.secondary" maxWidth={520}>
                Join thousands of users who are already managing their tasks
                efficiently.
              </Typography>
              <Link href="/register" passHref legacyBehavior>
                <Button variant="contained" size="large" sx={{ px: 5 }}>
                  Create Free Account
                </Button>
              </Link>
            </Stack>
          </Container>
        </Box>
      </Box>

      <Box component="footer" py={4} borderTop={1} borderColor="divider">
        <Container maxWidth="lg">
          <Typography variant="body2" color="text.secondary" align="center">
            &copy; 2024 TaskMaster. Built with Next.js and NestJS.
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}
