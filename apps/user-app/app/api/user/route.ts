import { NextResponse } from "next/server"
import prisma from "@repo/database"

export const GET = async () => {
    await prisma.user.create({
        data: {
            email: "asd",
            name: "adsads"
        }
    })
    return NextResponse.json({
        message: "hi there"
    })
}