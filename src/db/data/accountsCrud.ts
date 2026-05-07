import { createServerFn } from "@tanstack/react-start";
import { prisma } from "#/lib/prisma";

export const fetchAccountsFn = createServerFn({ method: "GET" }).handler(
	async () => {
		const accounts = await prisma.account.findMany({
			select: {
				id: true,
				name: true,
			},
		});

		return { accounts };
	},
);
