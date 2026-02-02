import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  scenarios: {
    // Test the standard monolithic table
    monolith_test: {
      executor: 'constant-arrival-rate',
      rate: 100, // 100 requests per second
      timeUnit: '1s',
      duration: '1m',
      preAllocatedVUs: 50,
      exec: 'testMonolith',
    },
    // Test the sharded logic
    sharding_test: {
      executor: 'constant-arrival-rate',
      rate: 100,
      timeUnit: '1s',
      duration: '1m',
      preAllocatedVUs: 50,
      exec: 'testSharding',
    },
  },
  thresholds: {
    http_req_duration: ['p(95)<200'], // 95% of requests must be under 200ms
  },
};

const BASE_URL = 'http://scaling-app.default.svc.cluster.local:3000';

export function testMonolith() {
  const payload = JSON.stringify({
    id: Math.floor(Math.random() * 100000),
    name: 'User',
    email: 'user@example.com',
  });
  const params = { headers: { 'Content-Type': 'application/json' } };
  const res = http.post(`${BASE_URL}/mono`, payload, params);
  check(res, { 'is status 201': (r) => r.status === 201 });
}

export function testSharding() {
  const payload = JSON.stringify({
    id: Math.floor(Math.random() * 100000),
    name: 'User',
    email: 'user@example.com',
  });
  const params = { headers: { 'Content-Type': 'application/json' } };
  const res = http.post(`${BASE_URL}/shard`, payload, params);
  check(res, { 'is status 201': (r) => r.status === 201 });
}