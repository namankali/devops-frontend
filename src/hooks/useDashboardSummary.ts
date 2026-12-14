import { useAppQuery } from "./useAppQuery";
import Server from "../service/Server";

export const useDashboardSummary = () => {
    return useAppQuery({
        queryKey: ["dashboardSummary"],
        queryFn: async () => {
            const res = await Server.dashboard_summary()
            return res.data
        },
        retry: 1,
        retryDelay: 1000,
        refetchOnWindowFocus: false
    })
}