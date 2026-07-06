import type { ReactNode } from 'react';
import SummaryHeader from './_components/SummaryHeader';

export default function UserSummaryLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <SummaryHeader />
      {children}
    </>
  );
}