import type { AppProps } from "next/app";
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
} from "@mui/material";
import { useRouter } from "next/router";
import Link from "next/link";

const theme = createTheme({
  palette: {
    primary: { main: "#1976d2" },
  },
});

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppBar position="static" elevation={1}>
        <Toolbar>
          <Typography variant="h6" fontWeight={700} sx={{ flexGrow: 1 }}>
            Campus Notifications
          </Typography>
          <Box sx={{ display: "flex", gap: 1 }}>
            <Button
              color="inherit"
              component={Link}
              href="/"
              variant={router.pathname === "/" ? "outlined" : "text"}
            >
              All Notifications
            </Button>
            <Button
              color="inherit"
              component={Link}
              href="/priority"
              variant={router.pathname === "/priority" ? "outlined" : "text"}
            >
              Priority Inbox
            </Button>
          </Box>
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg" sx={{ mt: 2 }}>
        <Component {...pageProps} />
      </Container>
    </ThemeProvider>
  );
}