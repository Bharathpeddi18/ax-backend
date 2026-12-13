import blobServiceClient from "../config/azure-blob.ts"

export const blobUpload = async (containerName: string,blobName: string, fileBuffer: Buffer, contentType: string) => {
    const containerClient = blobServiceClient.getContainerClient(containerName)
    const blobBlockClient = containerClient.getBlockBlobClient(blobName)
    await blobBlockClient.uploadData(fileBuffer, {
        blobHTTPHeaders: {
            blobContentType: contentType
        },
        conditions: {
            ifNoneMatch: '*'
        }
    })

    return {
        blobName: blobName,
        containerName: containerName,
        url: blobBlockClient.url
    }
}

export const blobDownload = async (containerName: string, blobName: string ) => {
    const containerClient = blobServiceClient.getContainerClient(containerName)
    const blobClient = containerClient.getBlobClient(blobName)

    const response = await blobClient.download()

    return response
}

export const blobDelete = async (containerName: string, blobName: string ) => {
    const containerClient = blobServiceClient.getContainerClient(containerName)
    const blobClient = containerClient.getBlobClient(blobName)

    const response = await blobClient.deleteIfExists()

    return response.succeeded
}