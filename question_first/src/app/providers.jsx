// "use client";

// import * as React from "react";
// import CssBaseline from "@mui/material/CssBaseline";
// import { ThemeProvider, createTheme } from "@mui/material/styles";

// export default function Providers({ children }) {
//   const theme = createTheme();
//   return (
//     <ThemeProvider theme={theme}>
//       <CssBaseline />
//       {children}
//     </ThemeProvider>
//   );
// }
"use client";

import * as React from "react";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider, createTheme } from "@mui/material/styles";

export default function Providers({ children }) {
  const theme = createTheme({
    palette: {
      mode: "light",
      primary: {
        main: "#4CAF50", // green
      },
      secondary: {
        main: "#FF5722", // orange
      },
      info: {
        main: "#2196F3", // blue
      },
      success: {
        main: "#00C853", // bright green
      },
      warning: {
        main: "#FFC107", // amber
      },
      error: {
        main: "#E91E63", // pink
      },
      background: {
        default: "#F3F4F6", // gray page background
        paper: "#ffffff",   // white cards/dialogs
      },
      text: {
        primary: "#1f2937",   // dark gray
        secondary: "#4b5563", // softer gray
      },
    },
    shape: {
      borderRadius: 12,
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            textTransform: "none",
            boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 16,
            boxShadow: "0px 6px 16px rgba(0,0,0,0.08)",
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            borderRadius: "0 0 16px 16px",
            boxShadow: "0px 4px 12px rgba(0,0,0,0.15)",
          },
        },
      },
    },
    typography: {
      fontFamily: "Arial, sans-serif", // simple fallback (no errors)
      h4: {
        fontWeight: 700,
        color: "#4CAF50",
      },
      h5: {
        fontWeight: 600,
        color: "#FF5722",
      },
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
