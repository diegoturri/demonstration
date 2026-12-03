import { createClient } from 'redis';
export const redis = createClient({url: "redis://redis:6379"});
redis.on("error", (e) => {console.error(e)});