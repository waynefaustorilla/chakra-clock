import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { Provider as ChakraProvider } from "@/components/ui/provider.tsx";
import { QueryClientProvider } from "@tanstack/react-query";
import { QueryClient } from "@tanstack/react-query";
import { DynamicProviders, type DynamicProvidersProps } from "@/components/ui/dynamic-providers.tsx";

const queryClient = new QueryClient();

const container = document.getElementById("root");

const root = createRoot(container!);

const providers: DynamicProvidersProps["providers"] = [
  [QueryClientProvider, { client: queryClient }],
  [ChakraProvider],
];

root.render(
  <StrictMode>
    <DynamicProviders providers={providers}>
      <App />
    </DynamicProviders>
  </StrictMode>
);