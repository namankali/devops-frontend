import { useAppQuery } from "./useAppQuery"
import Server from "../service/Server"

export const useDefaultClusterDetails = () => {
    return useAppQuery({
        queryKey: ["default_cluster_details"],
        queryFn: async () => {
            const res = await Server.kubernetesDefaultCluster()
            return res.data ?? []
        },
        initialData: []
    })
}