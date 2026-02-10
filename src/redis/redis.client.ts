import Redis from 'ioredis';

const REDIS_HOST = process.env.REDIS_HOST || 'psg-redis';
const REDIS_PORT = parseInt(process.env.REDIS_PORT || '6379', 10); // forzamos string a number

export const redis = new Redis({
    host: REDIS_HOST,
    port: REDIS_PORT,
    lazyConnect: false,
    retryStrategy: times => Math.min(times * 50, 2000),
});

redis.on('connect', () => console.log('Redis conectado'));
redis.on('error', (err) => console.error('Redis error:', err));
