import type { ReactNode } from "react";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Provider = [React.ComponentType<any>, Record<string, unknown>?];

export interface DynamicProvidersProps {
  providers: Provider[];
  children: ReactNode;
}

export function DynamicProviders({ providers, children }: DynamicProvidersProps) {
  return providers.reduceRight<ReactNode>((acc, [Provider, props = {}]) => {
    return <Provider {...props}>{acc}</Provider>;
  }, children);
}
