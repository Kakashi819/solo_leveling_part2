#!/bin/bash

# Set your project ID
PROJECT_ID="solo-leveling-468208"
SERVICE_NAME="backend-app"
REGION="asia-south1"

echo "Building and deploying Solo Leveling backend to Cloud Run..."

# Build and submit to Cloud Build
gcloud builds submit --config cloudbuild.yaml --project $PROJECT_ID

echo "Deployment complete! Your backend should be available at:"
echo "https://$SERVICE_NAME-[hash].$REGION.run.app"
echo ""
echo "To get the exact URL, run:"
echo "gcloud run services describe $SERVICE_NAME --region=$REGION --format='value(status.url)'"
