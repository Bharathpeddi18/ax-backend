import { Request, Response, NextFunction } from "express"
import prisma from "../config/prisma.ts"
import { PermissionCode } from "../contants/keys-permissions.ts"

export const authorization = (permission: PermissionCode) => {

    return async ( req: Request, res: Response, next: NextFunction ) => {

        try {
            const userId = req.auth?.sub

            if (!userId) {
                return res.status(401).json({
                    success: false,
                    message: "Authentication required"
                })
            }

            const user = await prisma.table_users.findFirst({
                where: {
                    id: userId,
                    is_active: true,
                    is_archived: false,
                    group: {
                        group_permissions: {
                            some: {
                                permission: {
                                    title: permission
                                }
                            }
                        }
                    }
                },
                select: {
                    id: true
                }
            })

            if (!user) {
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