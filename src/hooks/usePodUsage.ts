import { useAppQuery } from "./useAppQuery"
import Server from "../service/Server"

export const UsePodUsage = (namespace?: string) => {
    return useAppQuery({
        queryKey: ["pod-usage", namespace],
        queryFn: async () => {
            const res = await Server.podUsage(namespace)
            return res.data
        },
        enabled: !!namespace
    })
}