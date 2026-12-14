import { useAppQuery } from "./useAppQuery"
import Server from "../service/Server"

export const useBuildRunsInfo = () => {
    return useAppQuery({
        queryKey: ["buildRunGrid"],
        queryFn: async () => {
            const res = await Server.buildRunInfo()
            return res.data ?? []
        },
        initialData: []
    })
}