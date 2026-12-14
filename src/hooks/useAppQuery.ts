import { useQuery, type UseQueryOptions } from "@tanstack/react-query";

export const useAppQuery = <TData>(
    options: UseQueryOptions<TData>
) => {
    return useQuery({
        ...options,
        retry: 1,
        retryDelay: 1000,
        refetchOnWindowFocus: false,
    });
};