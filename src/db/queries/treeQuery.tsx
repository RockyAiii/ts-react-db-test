import { type Collection, eq, useLiveQuery } from "@tanstack/react-db";
import { accountsCollection } from "#/db/collections/accountsCollection";
import { locationsCollection } from "#/db/collections/locationsCollection";

export function AccountList() {
	const { data: accounts } = useLiveQuery((q) =>
		q.from({ a: accountsCollection }).select(({ a }) => ({
			id: a.id,
			name: a.name,
			locations: q
				.from({ l: locationsCollection })
				.where(({ l }) => eq(l.accountId, a.id))
				.select(({ l }) => ({
					id: l.id,
					region: l.region,
					country: l.country,
					building: l.building,
				})),
		})),
	);

	return (
		<ul>
			{accounts.map((act) => (
				<li key={act.id}>
					{act.name}
					{/* Pass the child collection to a subcomponent */}
					<LocationsList locationsCollection={act.locations} />
				</li>
			))}
		</ul>
	);
}

type LocationRow = {
	id: string;
	accountId: string;
	region: string;
	country: string;
	building: string;
};

function LocationsList({
	locationsCollection,
}: {
	locationsCollection: Collection<LocationRow, string, {}>;
}) {
	const { data: locations } = useLiveQuery(locationsCollection);

	return (
		<ul>
			{locations.map((loc) => (
				<li key={loc.id}>{loc.region}</li>
			))}
		</ul>
	);
}
