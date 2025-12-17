import { AppShell } from '@/components/dashboard/app-shell';

export default function NGOLayout({ children }: { children: React.ReactNode }) {
  return <AppShell userRole="ngo_admin">{children}</AppShell>;
}
