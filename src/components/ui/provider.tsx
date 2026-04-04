"use client";

import { ChakraProvider, createSystem, defaultConfig } from "@chakra-ui/react";
import { ColorModeProvider, type ColorModeProviderProps } from "./color-mode";

const system = createSystem(defaultConfig, {
  theme: {
    tokens: {
      fonts: {
        body: { value: "'Fira Code', monospace" },
        heading: { value: "'Fira Code', monospace" },
      },
      colors: {
        neon: {
          bg: { value: "#0a0a12" },
          surface: { value: "#12121f" },
          cyan: { value: "#00fff7" },
          magenta: { value: "#ff00ea" },
          lime: { value: "#39ff14" },
          hotpink: { value: "#ff2d7b" },
          yellow: { value: "#f5f520" },
          blue: { value: "#4d7cff" },
          muted: { value: "#7a7a9e" },
        },
      },
    },
  },
});

export function Provider(props: ColorModeProviderProps) {
  return (
    <ChakraProvider value={system}>
      <ColorModeProvider disableTransitionOnChange={false} {...props} />
    </ChakraProvider>
  );
}