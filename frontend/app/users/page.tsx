import { error } from "console"
import { columns, User } from "./columns"
import { DataTable } from "./data-table"

async function getData(): Promise<User[]> {
  // Fetch data from your API here.
  let users: User[]

  try {
    const response = await fetch("http://localhost:3001/users", {cache:"no-store"})

    if (!response.ok){
        throw new Error("Failed to retrieve users");
    }

    users = await response.json()
    return users
  } catch (e) {
    console.log(e)
  }
  return []
}

export default async function DemoPage() {
  const data = await getData()

  return (
    <div className="container mx-auto py-10">
      <DataTable columns={columns} data={data} />
    </div>
  )
}
