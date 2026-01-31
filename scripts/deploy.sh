#!/bin/bash

set -e

echo "InternMatch Deployment Script"
echo "=============================="

# Check if environment variables are set
if [ -z "$NEXT_PUBLIC_SUPABASE_URL" ] || [ -z "$NEXT_PUBLIC_SUPABASE_ANON_KEY" ]; then
  echo "Error: Supabase environment variables not set"
  exit 1
fi

# Build Docker image
echo "Building Docker image..."
docker build -t internmatch:latest .

# Run container
echo "Starting container..."
docker-compose up -d

# Wait for health check
echo "Waiting for application to be healthy..."
for i in {1..30}; do
  if docker-compose exec app curl -f http://localhost:3000 > /dev/null 2>&1; then
    echo "Application is healthy!"
    break
  fi
  echo "Attempt $i/30..."
  sleep 2
done

echo "Deployment complete!"
echo "Application running at http://localhost:3000"
