import { useAppQuery } from "./useAppQuery"
import Server from "../service/Server"

export const useKubernetesDashboard = (clusterName?: string) => {

    const selectedCluster =
        clusterName?.trim() || undefined;

    return useAppQuery({
        queryKey: ["dashboard-kubernetes", selectedCluster],

        queryFn: async () => {

            const res = await Server.dashboard_kubernetes(
                selectedCluster
            );

            return res.data ?? {};
        },
    });
};