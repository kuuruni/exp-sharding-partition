import "dotenv/config"
import { Pool } from 'pg';

export interface UserData {
  id: number;
  name: string;
  email: string;
}

export const monoPool = new Pool({
  connectionString: process.env.DATABASE_URL_MONO,
});

const shardUrls = [
  process.env.DATABASE_URL_SHARD_0,
  process.env.DATABASE_URL_SHARD_1,
];

export const shardPools = shardUrls.map(url => new Pool({ connectionString: url }));

export const getShardPool = (id: number): Pool => {
  const index = Math.abs(id) % shardPools.length;
  return shardPools[index];
};