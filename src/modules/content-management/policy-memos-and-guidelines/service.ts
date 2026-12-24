
import prisma from "../../../config/prisma.ts";
import type {
    T_Policy_Memo_Guidelines_Create,
    T_Policy_Memo_Guidelines_Update
} from "./types.ts";


// region sCreatePolicyMemoGuidelines
export const sCreatePolicyMemoGuidelines = async (
    policyMemoGuidelinesData: T_Policy_Memo_Guidelines_Create,
    currentUserId: string
) => {

    // Validate parent folder when parent_id is provided
    if (policyMemoGuidelinesData.parent_id) {
        const parentFolder = await prisma.table_policy_memo_guidelines.findUnique({
            where: {
                id: policyMemoGuidelinesData.parent_id
            }
        });

        if (!parentFolder || parentFolder.type !== "folder") {
            throw new Error("Invalid parent folder");
        }
    }

    if (policyMemoGuidelinesData.type === "folder" && policyMemoGuidelinesData.storage_key) {
        throw new Error("Folder cannot have a storage key");
    }

    if (policyMemoGuidelinesData.type === "file" && !policyMemoGuidelinesData.storage_key) {
        throw new Error("File must have a storage key");
    }

    const { parent_id, ...rest } = policyMemoGuidelinesData;
    const dbResponse = await prisma.table_policy_memo_guidelines.create({
        data: {
            ...rest,
            ...(parent_id ? { parent: { connect: { id: parent_id } } } : {}),
            created_by: currentUserId,
            created_at: new Date(),
            modified_by: currentUserId,
            modified_at: new Date(),
        }
    });

    return {
        status: 201,
        success: true,
        message: "Successfully created Policy Memo Guidelines",
        data: dbResponse
    };
};


// region sUpdatePolicyMemoGuidelines
export const sUpdatePolicyMemoGuidelines = async (
    policyMemoGuidelinesId: string,
    policyMemoGuidelinesData: T_Policy_Memo_Guidelines_Update,
    currentUserId: string
) => {

    const existingItem = await prisma.table_policy_memo_guidelines.findUnique({
        where: {
            id: policyMemoGuidelinesId
        }
    });

    if (!existingItem) {
        return {
            status: 404,
            success: false,
            message: "Policy Memo Guidelines not found"
        };
    }

    if (policyMemoGuidelinesData.parent_id) {
        const parentFolder = await prisma.table_policy_memo_guidelines.findUnique({
            where: {
                id: policyMemoGuidelinesData.parent_id
            }
        });

        if (!parentFolder || parentFolder.type !== "folder") {
            throw new Error("Invalid parent folder");
        }
    }

    if (policyMemoGuidelinesData.type === "folder" && policyMemoGuidelinesData.storage_key) {
        throw new Error("Folder cannot have a storage key");
    }

    if (policyMemoGuidelinesData.type === "file" && !policyMemoGuidelinesData.storage_key) {
        throw new Error("File must have a storage key");
    }

    // Prevent moving a folder into itself or its descendants
    if (existingItem.type === "folder" && policyMemoGuidelinesData.parent_id) {
        let currentParentId: string | null = policyMemoGuidelinesData.parent_id;

        while (currentParentId) {
            if (currentParentId === policyMemoGuidelinesId) {
                throw new Error("Cannot move a folder inside itself or its descendants");
            }

            const parent:any = await prisma.table_policy_memo_guidelines.findUnique({
                where: {
                    id: currentParentId
                },
                select: {
                    parent_id: true
                }
            });

            currentParentId = parent?.parent_id ?? null;
        }
    }

    const { parent_id, ...rest } = policyMemoGuidelinesData;
    const dbResponse = await prisma.table_policy_memo_guidelines.update({
        data: {
            ...rest,
            ...(parent_id
                ? { parent: { connect: { id: parent_id } } }
                : { parent: { disconnect: true } }),
            modified_by: currentUserId,
            modified_at: new Date(),
        },
        where: {
            id: policyMemoGuidelinesId
        }
    });

    return {
        status: 200,
        success: true,
        message: "Successfully updated Policy Memo Guidelines",
        data: dbResponse
    };
};


// region sDeletePolicyMemoGuidelines
export const sDeletePolicyMemoGuidelines = async (
    policyMemoGuidelinesId: string
) => {

    const childCount = await prisma.table_policy_memo_guidelines.count({
        where: {
            parent_id: policyMemoGuidelinesId
        }
    });

    if (childCount > 0) {
        throw new Error("Cannot delete a folder containing files or subfolders");
    }

    const dbResponse = await prisma.table_policy_memo_guidelines.delete({
        where: {
            id: policyMemoGuidelinesId
        }
    });

    return {
        status: 200,
        success: true,
        message: "Successfully deleted Policy Memo Guidelines",
        data: dbResponse
    };
};


// region sGetPolicyMemoGuidelinesOne
export const sGetPolicyMemoGuidelinesOne = async (
    policyMemoGuidelinesId: string
) => {

    const dbResponse = await prisma.table_policy_memo_guidelines.findUnique({
        where: {
            id: policyMemoGuidelinesId
        }
    });

    if (!dbResponse) {
        return {
            status: 404,
            success: false,
            message: "Failed to retrieve Policy Memo Guidelines",
        };
    }

    return {
        status: 200,
        success: true,
        message: "Successfully retrieved Policy Memo Guidelines",
        data: dbResponse
    };
};


// region sGetPolicyMemoGuidelinesAll
export const sGetPolicyMemoGuidelinesAll = async (
    parentId: string | null = null
) => {

    const dbResponse = await prisma.table_policy_memo_guidelines.findMany();

    return {
        status: 200,
        success: true,
        message: "Successfully retrieved Policy Memo Guidelines",
        data: dbResponse
    };
};
