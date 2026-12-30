import cookieParser from "cookie-parser"
import cors from "cors"
import { eq } from "drizzle-orm"
import express, { NextFunction, type Request, type Response } from "express"
import { db } from "./db/index"
import { usersTable } from "./db/schema/users"
import { globalErrorHandler } from "./errors/globaloErrorHandler"
import { userRoutes } from "./module/user/user.routes"

export const app = express()

const corsOptions = {
	origin: ["http://localhost:3000"],
	optionsSuccessStatus: 200,
}

app.use(cors(corsOptions))
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get("/", (_req: Request, res: Response) => {
	res.status(200).json({
		success: true,
		message: "This is root route",
		author: "PH",
	})
})

app.use("/api/users", userRoutes)

//Not found middleware
app.use((_req: Request, res: Response, next: NextFunction) => {
	res.status(404).json({ message: "Route not found." })
})

//global error handling middleware
app.use(globalErrorHandler)
