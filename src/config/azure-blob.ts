import "dotenv/config";
import { BlobServiceClient } from "@azure/storage-blob";

const blobServiceClient = BlobServiceClient.fromConnectionString(
    process.env.AZURE_STORAGE_CONNECTION_STRING!
);

export const BLOB_CONTAINER_NAME = "all-files";

export const connectBlobStorage = async () => {
    const containerClient = blobServiceClient.getContainerClient(BLOB_CONTAINER_NAME);

    await containerClient.createIfNotExists();

    console.log("Blob Storage connected successfully");
};

export default blobServiceClient;