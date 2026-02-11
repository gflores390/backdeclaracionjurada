import { Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import * as Redis from "ioredis";

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy
{
    private client : Redis.Redis
    onModuleInit() {
        this.client = new Redis.Redis({
            host: process.env.RD_HOST,
            port: process.env.RD_PORT ? parseInt(process.env.RD_PORT) : 6379,
            password: process.env.RD_PASSWORD || undefined,
        })
    }

    onModuleDestroy() {
        this.client.quit();
    }

    async set(key: string, opt: string, ttlInSeconds: number): Promise<void> {
        await this.client.set(key, opt, 'EX', ttlInSeconds);
    }

    async get(key: string): Promise<string | null> {
        return await this.client.get(key);
    }

    async delete(key: string): Promise<number> {
        return await this.client.del(key);
    }

    async timeToLive(key: string): Promise<number> {
        return await this.client.ttl(key);
    }
}