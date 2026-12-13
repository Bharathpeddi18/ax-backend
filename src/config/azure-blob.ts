import { BlobServiceClient } from "@azure/storage-blob";

const blobServiceClient = BlobServiceClient.fromConnectionString(
    process.env.AZURE_STORAGE_CONNECTION_STRING!
);

export const connectBlobStorage = async () => {
    const containerClient = blobServiceClient.getContainerClient("announcements");

    await containerClient.createIfNotExists();

    console.log("Blob Storage connected successfully");
};

export default blobServiceClient;