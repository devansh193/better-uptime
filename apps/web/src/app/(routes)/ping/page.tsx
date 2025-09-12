import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { PingView } from "@/modules/ping/views/ping-view";
import { queryClient, trpc } from "@/utils/trpc";

export const dynamic = "force-dynamic";
const Page = () => {
  void queryClient.prefetchQuery(
    trpc.monitor.getType.queryOptions({ type: "ping" })
  );
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <PingView />
    </HydrationBoundary>
  );
};
export default Page;
