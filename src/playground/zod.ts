import { z } from "zod"
import { createUserSchema } from "../module/user/user.validation"

const result = createUserSchema.safeParse({
	name: "",
	age: -25,
	email: "Rahim",
	role: "admin",
})

if (!result.success) {
	console.log("message:", result.error.issues[0]?.message)
	console.log("error:", z.flattenError(result.error))
}
