"use client";

import { createTheme } from "@mui/material/styles";

const accentFrom = "#00b7d4";
const accentTo = "#0e27a1";
const accentGradient = `linear-gradient(135deg, ${accentFrom} 0%, ${accentTo} 100%)`;
const accentGradientHover = `linear-gradient(135deg, #33c5de 0%, #1a3bb8 100%)`;

export const muiTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: accentFrom,
      dark: accentTo,
      light: "#33c5de",
      contrastText: "#ffffff",
    },
    secondary: {
      main: accentTo,
    },
    background: {
      default: "#0a0a0a",
      paper: "#141414",
    },
    text: {
      primary: "#e8e8e8",
      secondary: "#a3a3a3",
    },
    divider: "rgba(255, 255, 255, 0.08)",
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: "#0a0a0a",
          color: "#c4c4c4",
        },
      },
    },
    MuiButton: {
      variants: [
        {
          props: { variant: "contained", color: "primary" },
          style: {
            background: accentGradient,
            boxShadow: "0 4px 20px rgba(0, 183, 212, 0.25)",
            "&:hover": {
              background: accentGradientHover,
              boxShadow: "0 6px 28px rgba(14, 39, 161, 0.35)",
            },
          },
        },
        {
          props: { variant: "outlined", color: "primary" },
          style: {
            borderColor: accentFrom,
            color: accentFrom,
            "&:hover": {
              borderColor: accentTo,
              backgroundColor: "rgba(0, 183, 212, 0.08)",
            },
          },
        },
      ],
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          "&.MuiIconButton-colorPrimary": {
            color: accentFrom,
          },
        },
      },
    },
  },
});
