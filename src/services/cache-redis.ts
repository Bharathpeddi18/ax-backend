import redisClient from "../config/redis.ts"

export const redisCacheSet = async <T>(key: string, data: T, ttl: number = 300):Promise<boolean> => {
    try{

        if(!redisClient.isReady){
            return false
        }

        await redisClient.set(key,JSON.stringify(data), {EX: ttl})
        return true

    }
    catch(error: any){

        console.error('Redis Cache SET failed: ', error)
        return false

    }
}

export const redisCacheDel = async (key:string):Promise<boolean> => {
    try{

        if(!redisClient.isReady){
            return false
        }

        await redisClient.del(key)
        return true
    }
    catch(error:any){

        console.error('Redis Cache DELETE failed: ', error)
        return false

    }
}

export const redisCacheGet = async <T>(key:string):Promise<T | false> => {
    try{

        if(!redisClient.isReady){
            return false
        }

        const data = await redisClient.get(key);
        return data === null ? false : JSON.parse(data) as T;
        
    }
    catch(error: any){
        console.error('Redis Cache GET failed: ', error)
        return false
    }
}