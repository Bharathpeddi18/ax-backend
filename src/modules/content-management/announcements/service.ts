import * as announcementRepository from "./repository.ts";
import type { I_Announcement } from "./types.ts";

// region create
export const createAnnouncement = async (data: Omit<I_Announcement, 'id'>) => {
    return announcementRepository.createAnnouncement(data)
}

// region update
export const updateAnnouncement = async (announcementId: number, data: Omit<I_Announcement, 'id' | 'created_by' | 'created_at'>) => {
    return announcementRepository.updateAnnouncement(announcementId, data)
}

// region delete
export const deleteAnnouncement = async (announcementId: number) => {
    return announcementRepository.deleteAnnouncement(announcementId)
}

// region getOne
export const getAnnouncement = async (announcementId: number) => {
    return announcementRepository.getAnnouncement(announcementId);
};

// region getAll
export const getAllAnnouncements = async () => {
    return announcementRepository.getAllAnnouncements();
};