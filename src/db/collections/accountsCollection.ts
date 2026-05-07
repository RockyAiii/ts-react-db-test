//accountsCollection.ts
import { queryCollectionOptions } from "@tanstack/query-db-collection";
import { createCollection } from "@tanstack/react-db";
import { z } from "zod";
import { fetchAccountsFn } from "#/db/data/accountsCrud";
import { queryClient } from "#/integrations/tanstack-query/root-provider";

const accountsSchema = z.object({
	id: z.string(),
	name: z.string(),
});

export type Account = z.infer<typeof accountsSchema>;

export const accountsCollection = createCollection(
	queryCollectionOptions({
		queryKey: ["accounts"],
		queryFn: async () => {
			const { accounts } = await fetchAccountsFn();
			console.log("AccountsFetched:", accounts.length);
			return accounts;
		},
		queryClient,
		schema: accountsSchema,
		getKey: (project) => project.id,
	}),
);
