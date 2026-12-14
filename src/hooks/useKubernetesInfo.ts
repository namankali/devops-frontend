import Server from "../service/Server"
import { useAppQuery } from "./useAppQuery";

const useKubernetesInfo = (
    namespace: string = "default",
    provider: string = "",
    environment: string,
    enabled: boolean
) => {
    return useAppQuery({
        queryKey: ["kuberentes_info", namespace, provider, environment],
        queryFn: async () => {
            const res = await Server.kubernetesInfo(namespace, provider, environment)
            return res.data ?? {}
        },
        initialData: {},
        enabled
    })
}

export default useKubernetesInfo