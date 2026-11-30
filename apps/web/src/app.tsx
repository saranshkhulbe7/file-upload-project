import { Button } from "@file-upload/ui/button";
import { trpc } from "./trpc";

export function App() {
  const connection = trpc.ping.useQuery(undefined, { retry: false, refetchOnWindowFocus: false });
  let status = "API and database are connected.";
  if (connection.isFetching) status = "Checking the API and database…";
  else if (connection.isError) status = "Could not reach the API or database.";

  return (
    <main className="mx-auto flex min-h-screen max-w-xl items-center px-6 py-12">
      <section className="w-full rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-semibold tracking-tight">File Upload</h1>
        <p className="mt-4 text-sm text-slate-600" role="status">{status}</p>
        <Button className="mt-6" disabled={connection.isFetching} onClick={() => void connection.refetch()}>
          Check connection
        </Button>
      </section>
    </main>
  );
}
