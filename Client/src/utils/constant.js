// src/utils/constant.js
// --- K8s/Runtime Configuration Priority ---

// 1. Read from the global object injected by the entrypoint.sh script (K8s ready)
// Use window.RUNTIME_CONFIG.BACKEND_URL if available.
const runtimeUrl = window.RUNTIME_CONFIG?.BACKEND_URL;

// 2. Read from Vite's static build process (Only for local development/CI build testing)
// This will be undefined in a production Docker build unless you explicitly set it during 'npm run build'.
const buildUrl = import.meta.env.VITE_BACKEND_URL;

// Set the base URL. Prefer runtime config, then build config, then a local default.
const backend_url = runtimeUrl 
    || buildUrl 
    // Fallback for local development or if K8s fails to inject.
    || "http://host.docker.internal:8000"; 
    
if (!backend_url) {
    console.error("CRITICAL: Backend URL is undefined. Check K8s ConfigMap/Docker ENV.");
    // You might throw an error or handle UI state here
}

export const USER_API_END_POINT = `${backend_url}/api/v1/user`
export const JOB_API_END_POINT = `${backend_url}/api/v1/job`
export const APPLICANT_API_END_POINT = `${backend_url}/api/v1/application`
export const COMPANY_API_END_POINT = `${backend_url}/api/v1/company`

// export const USER_API_END_POINT = "http://localhost:8000/api/v1/user"
// export const JOB_API_END_POINT = "http://localhost:8000/api/v1/job"
// export const APPLICANT_API_END_POINT = "http://localhost:8000/api/v1/application"
// export const COMPANY_API_END_POINT = "http://localhost:8000/api/v1/company"
