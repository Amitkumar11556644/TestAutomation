
import * as dotenv from 'dotenv';
import { resolve } from 'node:path';

// Load QA environment variables
dotenv.config({
    path: resolve(process.cwd(), '.env.qa')
});

function getEnv(key: string): string {

    const value = process.env[key];

    if (!value) {
        throw new Error(`Environment variable ${key} is missing`);
    }

    return value;
}

// Export environment configuration
export const env = {

    baseUrl: getEnv('BASE_URL'),

    staffPassword: getEnv('STAFF_PASSWORD'),

    users: {
        reception: getEnv('RECEPTION_USERNAME'),
        nurse: getEnv('NURSE_USERNAME'),
        doctor: getEnv('DOCTOR_USERNAME'),
        lab: getEnv('LAB_USERNAME'),
        pathologist: getEnv('PATHOLOGIST_USERNAME'),
        pharmacist: getEnv('PHARMACIST_USERNAME'),
        billing: getEnv('BILLING_USERNAME'),
        insurer: getEnv('INSURER_USERNAME'),
        admin: getEnv('ADMIN_USERNAME')
    }
}
