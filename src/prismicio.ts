/* eslint-disable @typescript-eslint/no-explicit-any */
import sm from "../slicemachine.config.json";
import mockData from "@/data/page-content.json";

/**
 * The project's Prismic repository name.
 */
export const repositoryName =
  process.env.NEXT_PUBLIC_PRISMIC_ENVIRONMENT || sm.repositoryName;

/**
 * Creates a mock Prismic client for the project's repository.
 * Bypasses network requests and returns local mock data.
 */
export const createClient = (_config: any = {}) => {
  return {
    getSingle: async (type: string) => {
      if (type === "homepage") {
        return mockData.homepage;
      }
      throw new Error(`Mock Client: Document of type ${type} not found`);
    },
    getByUID: async (type: string, uid: string) => {
      if (type === "product") {
        // Support both old UID (vapor75) and new UID (aero75) during transition
        if (uid === "vapor75" || uid === "aero75") {
          return mockData.product;
        }
      }
      throw new Error(
        `Mock Client: Document of type ${type} and UID ${uid} not found`,
      );
    },
  } as any;
};
