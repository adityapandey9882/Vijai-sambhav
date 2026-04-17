import AdminLoginPage from "@/components/admin/AdminLoginPage";

type LoginPageProps = {
  searchParams: Promise<{
    next?: string | string[];
  }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const resolvedSearchParams = await searchParams;
  const nextValue = resolvedSearchParams.next;
  const redirectTo = Array.isArray(nextValue) ? nextValue[0] : nextValue;

  return <AdminLoginPage redirectTo={redirectTo} />;
}
