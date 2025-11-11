import { ReactNode } from 'react';

type Props = {
  children: ReactNode;
};

// This is the root layout required by Next.js.
// The actual layout with i18n is in [locale]/layout.tsx
export default function RootLayout({ children }: Props) {
  return children;
}
