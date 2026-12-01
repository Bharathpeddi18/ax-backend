import * as announcementRepository from "./repository.ts";
import type { I_Announcement } from "./types.ts";

// region create
export const createAnnouncement = async (data: I_Announcement) : Promise<I_Announcement> => {
    return announcementRepository.createAnnouncement(data)
}

// region update
export const updateAnnouncement = async (announcementId: string, data: I_Announcement) : Promise<I_Announcement> => {
    return announcementRepository.updateAnnouncement(announcementId, data)
}

// region delete
export const deleteAnnouncement = async (announcementId: string) : Promise<I_Announcement> => {
    return announcementRepository.deleteAnnouncement(announcementId)
}

// region getOne
export const getAnnouncement = async (announcementId: string): Promise<I_Announcement> => {
    return announcementRepository.getAnnouncement(announcementId);
};

// region getAll
export const getAllAnnouncements = async (): Promise<I_Announcement[]> => {
    return announcementRepository.getAllAnnouncements();
};