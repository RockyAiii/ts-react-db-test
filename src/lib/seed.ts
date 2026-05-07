import "dotenv/config";
import { prisma } from "#/lib/prisma";

async function main() {
	const accountwLoc1 = await prisma.account.create({
		include: {
			locations: true,
		},
		data: {
			name: "DCs",
			locations: {
				create: {
					region: "EMEA",
					country: "United Kingdom",
					building: "Slough DC",
				},
			},
		},
	});

	const accountwLoc2 = await prisma.account.create({
		include: {
			locations: true,
		},
		data: {
			name: "Offices",
			locations: {
				create: {
					region: "EMEA",
					country: "United Kingdom",
					building: "Bank Street Office",
				},
			},
		},
	});

	console.log(JSON.stringify({ accountwLoc1, accountwLoc2 }, null, 2));
}

main()
	.then(async () => {
		await prisma.$disconnect();
	})
	.catch(async (e) => {
		console.error(e);
		await prisma.$disconnect();
		process.exit(1);
	});
