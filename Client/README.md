```bash
docker build -t jobportal-frontend:latest .

docker run \
    --name jobportal-frontend \
    --network jobportal-net \
    -p 8080:80 \
    -e VITE_BACKEND_URL="http://localhost:8000" \
    jobportal-frontend:latest

docker tag jobportal-frontend:latest heretolearn764/jobportal-frontend:v1

docker push heretolearn764/jobportal-frontend:v1
```