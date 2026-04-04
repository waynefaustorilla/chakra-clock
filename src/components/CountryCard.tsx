import React from "react";
import { Card, Heading } from "@chakra-ui/react";
import { timeService } from "@/services/time";
import { useQuery } from "@tanstack/react-query";
import { useColorModeValue } from "@/components/ui/color-mode";

type NeonColor = "cyan" | "magenta" | "lime" | "hotpink";

const neonMap: Record<NeonColor, { dark: string; light: string; glow: string }> = {
  cyan: { dark: "#00fff7", light: "#0891b2", glow: "0 0 8px #00fff7, 0 0 24px #00fff766" },
  magenta: { dark: "#ff00ea", light: "#a21caf", glow: "0 0 8px #ff00ea, 0 0 24px #ff00ea66" },
  lime: { dark: "#39ff14", light: "#16a34a", glow: "0 0 8px #39ff14, 0 0 24px #39ff1466" },
  hotpink: { dark: "#ff2d7b", light: "#db2777", glow: "0 0 8px #ff2d7b, 0 0 24px #ff2d7b66" },
};

type CountryCardProps = {
  country: string;
  timezone: string;
  color: NeonColor;
};

export const CountryCard: React.FunctionComponent<CountryCardProps> = (props) => {
  const neon = neonMap[props.color];
  const isDark = useColorModeValue(false, true);
  const accent = isDark ? neon.dark : "#3b82f6";

  const { data: time } = useQuery({
    queryKey: ["time", props.timezone],
    queryFn: () => timeService.getTimeInTimezone(props.timezone, "h:mm:ss A"),
    refetchInterval: 1000,
    gcTime: 0,
  });

  const { data: date } = useQuery({
    queryKey: ["date", props.timezone],
    queryFn: () => timeService.getTimeInTimezone(props.timezone, "dddd, MMMM D, YYYY"),
    refetchInterval: 1000,
    gcTime: 0,
  });

  return (
    <Card.Root p={4} height={"full"} textAlign={"center"} alignItems={"center"} bg={isDark ? "neon.surface" : "blue.50"} borderWidth={1} borderColor={isDark ? accent : "blue.200"} boxShadow={isDark ? neon.glow : "sm"} transition={"all 0.3s ease"} _hover={{ boxShadow: isDark ? neon.glow.replace(/24px/g, "40px") : "md" }}>
      <Card.Header>
        <Card.Title color={isDark ? accent : "blue.700"} textShadow={isDark ? `0 0 10px ${accent}88` : "none"}>{props.country}</Card.Title>
        <Card.Description color={isDark ? "neon.muted" : "blue.400"}>{props.timezone}</Card.Description>
      </Card.Header>

      <Card.Body flex={1} display={"flex"} flexDirection={"column"} justifyContent={"center"}>
        <Heading as={"h1"} size={"3xl"} fontWeight={"bold"} color={isDark ? accent : "blue.600"} textShadow={isDark ? `0 0 12px ${accent}aa` : "none"}>{time}</Heading>
        <Heading as={"h2"} size={"lg"} fontWeight={"light"} color={isDark ? "whiteAlpha.700" : "blue.400"}>{date}</Heading>
      </Card.Body>
    </Card.Root>
  );
};