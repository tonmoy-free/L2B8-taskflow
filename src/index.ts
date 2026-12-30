import { eq } from "drizzle-orm"
import { db } from "./db/index"
import { usersTable } from "./db/schema/users"

//database connected test
// const main = async () => {
//     try {
//         const result = await db.execute<{ now: Date }>("select now()");
//         console.log("Database connected successfully.")
//         console.log(result.rows)
//     } catch (error) {
//         console.error("Database connection error:", error)
//         process.exitCode = 1
//     } finally {
//         await db.$client.end()
//     }
// }

// main()

// insert or create a row in a table
const main = async () => {
	const [created] = await db
		.insert(usersTable)
		.values({ name: "fihan khan", age: 3, email: "fihan.free@metleaf.com" })
		.returning()

	console.log("Created:", created)

	await db.$client.end()
}

main()

//get users + single user
// const main = async () => {
//     const users = await db.select().from(usersTable)
//     console.log("all:", users)

//     const [fihan] = await db.select().from(usersTable).where(eq(usersTable.email, "fihan@metleaf.com"))

//     console.log("fihan: ", fihan)

//     if (!fihan) {
//         console.log("not found ")
//     } else {
//         console.log(fihan.name)
//     }

//     await db.$client.end()
// }

// main()

//update delete row
// const main = async () => {
//     const [updated] = await db.update(usersTable)
//         .set({ age: 4 })
//         .where(eq(usersTable.email, "fihan@metleaf.com"))
//         .returning()

//     console.log("update:", updated)

//     await db.delete(usersTable).where(eq(usersTable.email, "fihan.free@metleaf.com"))

//     await db.$client.end()
// }

// main()
