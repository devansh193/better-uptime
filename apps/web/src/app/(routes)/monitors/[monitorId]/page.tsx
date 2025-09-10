export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ monitorId: string }>;
}

const Page = async ({ params }: PageProps) => {
  const { monitorId } = await params;
  return (
    <div>
      <h1>ID:{monitorId}</h1>
    </div>
  );
};
export default Page;
