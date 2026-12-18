import { Request, Response, NextFunction } from "express"
import prisma from "../config/prisma.ts"

export const authorization = (...allowedPermissions: string[]) => {

    return async ( req: Request, res: Response, next: NextFunction ) => {

        try {
            const userId = req.auth?.sub

            if (!userId) {
                return res.status(401).json({
                    success: false,
                    message: "Authentication required"
                })
            }

            const permission = await prisma.table_users.findFirst({
                where: {
                    id: userId,
                    is_active: true,
                    is_archived: false,
                    group: {
                        permission: {
                            code: {
                                in: allowedPermissions
                            }
                        }
                    }
                },
                select: {
                    id: true
                }
            })

            if (!permission) {
                return res.status(403).json({
                    success: false,
                    message: "Access denied"
                })
            }

            next()

        } catch (error) {
            next(error)
        }
    }
}