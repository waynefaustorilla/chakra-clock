import React, { useEffect, useRef } from "react";
import { Box } from "@chakra-ui/react";
import { CountryCard } from "@/components/CountryCard";
import { SimpleGrid as Grid } from "@chakra-ui/react";
import { useColorMode } from "./components/ui/color-mode";

const Application: React.FunctionComponent = () => {
  const { setColorMode, toggleColorMode } = useColorMode();
  const toggleRef = useRef(toggleColorMode);
  toggleRef.current = toggleColorMode;

  useEffect(() => {
    setColorMode("dark");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      e.preventDefault();
      toggleRef.current();
    };
    document.addEventListener("contextmenu", handler);
    return () => document.removeEventListener("contextmenu", handler);
  }, []);

  return (
    <Box padding={2} bg={{ base: "blue.50", _dark: "neon.bg" }} minHeight={"100dvh"} transition={"background 0.3s ease"}>
      <Grid columns={{ base: 1, md: 2 }} gap={2} minHeight={"calc(100dvh - 1rem)"}>
        <CountryCard country={"Philippines"} timezone={"Asia/Manila"} color="cyan" />
        <CountryCard country={"Denmark"} timezone={"Europe/Copenhagen"} color="magenta" />
        <CountryCard country={"Australia"} timezone={"Australia/Sydney"} color="lime" />
        <CountryCard country={"India"} timezone={"Asia/Kolkata"} color="hotpink" />
      </Grid>
    </Box>
  );
};

export default Application;