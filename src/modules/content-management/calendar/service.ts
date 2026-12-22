
import prisma from "../../../config/prisma.ts";
import type { T_Calendar_Create, T_Calendar_Update } from "./types.ts";

// region sCreateCalendar
export const sCreateCalendar = async (
    calendarData: T_Calendar_Create,
    currentUserId: string
) => {

    const dbResponse = await prisma.table_calendar.create({
        data: {
            ...calendarData,
            created_by: currentUserId,
            created_at: new Date(),
            modified_by: currentUserId,
            modified_at: new Date(),
        }
    });

    return {
        status: 201,
        success: true,
        message: "Successfully created Calendar",
        data: dbResponse
    };
};

// region sUpdateCalendar
export const sUpdateCalendar = async (
    calendarId: string,
    calendarData: T_Calendar_Update,
    currentUserId: string
) => {

    const dbResponse = await prisma.table_calendar.update({
        data: {
            ...calendarData,
            modified_by: currentUserId,
            modified_at: new Date(),
        },
        where: {
            id: calendarId
        }
    });

    return {
        status: 200,
        success: true,
        message: "Successfully updated Calendar",
        data: dbResponse
    };
};

// region sDeleteCalendar
export const sDeleteCalendar = async (calendarId: string) => {

    const dbResponse = await prisma.table_calendar.delete({
        where: {
            id: calendarId
        }
    });

    return {
        status: 200,
        success: true,
        message: "Successfully deleted Calendar",
        data: dbResponse
    };
};

// region sGetCalendarOne
export const sGetCalendarOne = async (calendarId: string) => {

    const dbResponse = await prisma.table_calendar.findUnique({
        where: {
            id: calendarId
        },
        include: {
            creator: {
                select: {
                    id: true,
                    first_name: true,
                    last_name: true,
                    photo_url: true,
                }
            },
            modifier: {
                select: {
                    id: true,
                    first_name: true,
                    last_name: true,
                    photo_url: true,
                }
            }
        }
    });

    if (!dbResponse) {
        return {
            status: 404,
            success: false,
            message: "Failed to retrieve Calendar",
        };
    }

    return {
        status: 200,
        success: true,
        message: "Successfully retrieved Calendar Event",
        data: dbResponse
    };
};

// region sGetCalendarAll
export const sGetCalendarAll = async () => {

    const dbResponse = await prisma.table_calendar.findMany({
        orderBy: {
            start_date: "asc"
        },
        include: {
            creator: {
                select: {
                    id: true,
                    first_name: true,
                    last_name: true,
                    photo_url: true,
                }
            },
            modifier: {
                select: {
                    id: true,
                    first_name: true,
                    last_name: true,
                    photo_url: true,
                }
            }
        }
    });

    return {
        status: 200,
        success: true,
        message: "Successfully retrieved Calendars",
        data: dbResponse
    };
};
