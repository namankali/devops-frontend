import { useAppQuery } from "./useAppQuery"
import type { MainBranchBuildInfo } from "../helper/interfaces"
import Server from "../service/Server"

export const useBuildTable = () => {
    return useAppQuery<MainBranchBuildInfo[]>({
        queryKey: ["buildTable"],
        queryFn: async () => {
            const res = await Server.mainBuildBuildInfo()
            return res.data ?? []
        },
        initialData: []
    })
}