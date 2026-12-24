import blobServiceClient, { BLOB_CONTAINER_NAME } from "../config/azure-blob.ts";

export const blobUpload = async (blobName: string, fileBuffer: Buffer, contentType: string) => {
    const containerClient = blobServiceClient.getContainerClient(BLOB_CONTAINER_NAME);
    await containerClient.createIfNotExists();
    const blobBlockClient = containerClient.getBlockBlobClient(blobName);
    await blobBlockClient.uploadData(fileBuffer, {
        blobHTTPHeaders: {
            blobContentType: contentType
        },
        conditions: {
            ifNoneMatch: '*'
        }
    });

    return {
        blobName: blobName,
        containerName: BLOB_CONTAINER_NAME,
        url: blobBlockClient.url
    };
};

export const blobDownload = async (blobName: string) => {
    const containerClient = blobServiceClient.getContainerClient(BLOB_CONTAINER_NAME);
    const blobClient = containerClient.getBlobClient(blobName);

    const response = await blobClient.download();

    return response;
};

export const blobDelete = async (blobName: string) => {
    const containerClient = blobServiceClient.getContainerClient(BLOB_CONTAINER_NAME);
    const blobClient = containerClient.getBlobClient(blobName);

    const response = await blobClient.deleteIfExists();

    return response.succeeded;
};
