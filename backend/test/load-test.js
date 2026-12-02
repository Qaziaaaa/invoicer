import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
    vus: 50,          // Start with 50 concurrent DB hits
    duration: '30s',
    thresholds: {
        http_req_duration: ['p(95)<1000'], // Under 1s
        http_req_failed: ['rate<0.05'],    // Under 5% fail
    },
};

export default function () {
    const payload = JSON.stringify({
        email: 'testuser@example.com',
        password: 'TestPassword123!',
    });

    const params = {
        headers: { 'Content-Type': 'application/json' },
    };

    const res = http.post('http://localhost:4000/api/auth/login', payload, params);

    check(res, {
        'status is 200 or 400': (r) => r.status === 200 || r.status === 400,
    });

    sleep(0.5);
}