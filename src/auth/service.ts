import prisma from "../config/prisma.ts";
import { I_Login } from "./types.ts";
import { verifyPassword } from "../helpers/password.ts";

export const loginUser = async (data: I_Login) => {
    const user = await prisma.table_users.findUnique({
        where: {
            mobile_number: data.mobile_number
        }
    })

    if(!user || user.is_archived || !user.is_active){
        return null
    }

    const password = verifyPassword(user.password_hash, data.password)

    if(!password){
        return null
    }

    const {password_hash ,...userDetails} = user

    return userDetails
}