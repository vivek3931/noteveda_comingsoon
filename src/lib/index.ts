import { PlatformStats } from "@/types";

export const categoriesService = {
    getStats: async (): Promise<PlatformStats> => {
        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 500));

        return {
            totalUsers: 15420,
            totalResources: 3850,
            totalDownloads: 45200,
            categories: 12
        };
    }
};
