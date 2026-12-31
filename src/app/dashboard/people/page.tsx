import { AddPerson } from "@/components/AddPerson";
import { DashboardPage } from "@/components/DashboardPage";
import { PersonRow } from "@/components/PersonRow";
import { SearchList } from "@/components/SearchList";
import { requireAdmin } from "@/server/auth";
import { getPeople, type Person } from "@/server/people";
import { isAdmin, isPending, isSuperadmin } from "@/server/permissions";

export const metadata = { title: "People" };

function describe(person: Person): string {
  if (isPending(person)) {
    return "Hasn't picked a password yet";
  }

  if (isSuperadmin(person)) {
    return "Superadmin";
  }

  return isAdmin(person) ? "Admin" : "No access";
}

export default async function PeoplePage() {
  const me = await requireAdmin();
  const people = await getPeople();

  const rows = people.map((person) => ({
    id: person.id,
    words: person.email,
    row: (
      <PersonRow
        id={person.id}
        email={person.email}
        about={person.id === me.id ? "You" : describe(person)}
        isAdmin={isAdmin(person)}
        isPending={isPending(person)}
        isLocked={person.id === me.id || isSuperadmin(person)}
      />
    ),
  }));

  return (
    <DashboardPage title="People">
      <AddPerson />
      <SearchList label="Search people" rows={rows} empty="Nobody's here." />
    </DashboardPage>
  );
}
