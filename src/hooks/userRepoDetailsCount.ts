import { useAppQuery } from "./useAppQuery"
import Server from "../service/Server"

export const useRepoDetailsCount = () => {
    return useAppQuery({
        queryKey: ["repo_count"],
        queryFn: async () => {
            const res = await Server.dashboard_repo_details_count()
            return res.data ?? []
        },
        initialData: []
    })
}