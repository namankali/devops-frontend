import { useAppQuery } from "./useAppQuery"
import Server from "../service/Server";

export const UseUserProfile = (options: any = {}) => {
    return useAppQuery({
        queryKey: ["profile"],
        queryFn: async () => {
            const res = await Server.userProfile();

            return res?.data || {};
        },
        enabled: options.enabled ?? true,
        staleTime: 5 * 60 * 1000,
        refetchOnReconnect: false,
        refetchOnMount: false
    })
}