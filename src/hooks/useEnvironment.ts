import { useAppQuery } from "./useAppQuery"
import Server from "../service/Server"

export const useEnvironments = () => {
    return useAppQuery({
        queryKey: ["environments"],
        queryFn: async () => {
            const res = await Server.environmentInfo()
            return res.data || []
        },
    })
}