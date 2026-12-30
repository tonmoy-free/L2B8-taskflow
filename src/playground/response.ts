import { json } from "zod"
import { TodoPriority } from "@/db/schema/todos"

const reply = {
	success: true,
	message: "User created successfully",
	data: { id: 2, name: "Rahim" },
	error: undefined,
}

console.log("object", reply)
console.log("json:", JSON.stringify(reply))
