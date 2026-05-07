//locationsCollection.ts
import { queryCollectionOptions } from "@tanstack/query-db-collection";
import { createCollection } from "@tanstack/react-db";
import { z } from "zod";
import { queryClient } from "#/integrations/tanstack-query/root-provider";
import { fetchLocationsFn } from "@/db/data/locationsCrud";

const locationsSchema = z.object({
	id: z.string(),
	accountId: z.string(),
	region: z.string(),
	country: z.string(),
	building: z.string(),
});

export type Location = z.infer<typeof locationsSchema>;

export const locationsCollection = createCollection(
	queryCollectionOptions({
		queryKey: ["locations"],
		queryFn: async () => {
			const { locations } = await fetchLocationsFn();
			console.log("LocationsFetched:", locations.length);
			return locations;
		},
		queryClient,
		schema: locationsSchema,
		getKey: (location) => location.id,
	}),
);
