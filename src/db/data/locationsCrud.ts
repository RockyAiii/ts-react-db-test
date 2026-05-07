import { createServerFn } from "@tanstack/react-start";
import { prisma } from "#/lib/prisma";

export const fetchLocationsFn = createServerFn({ method: "GET" }).handler(
	async () => {
		const locations = await prisma.location.findMany({
			select: {
				id: true,
				accountId: true,
				region: true,
				country: true,
				building: true,
			},
		});

		return { locations };
	},
);
