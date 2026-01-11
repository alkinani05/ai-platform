#!/bin/bash

# Configuration
VPS_IP="45.156.84.161"
VPS_USER="root"
REMOTE_DIR="/root/ai-platform"
DOMAIN="ai.45.156.84.161.nip.io"

echo "🚀 Starting Deployment to $VPS_IP..."

# 1. Prepare Remote Directory
echo "📂 Preparing remote directory..."
ssh -o StrictHostKeyChecking=no $VPS_USER@$VPS_IP "mkdir -p $REMOTE_DIR"

# 2. Sync Files
echo "rsyncing files..."
rsync -avz --exclude 'node_modules' --exclude '.next' --exclude '.git' --exclude 'pgdata' \
  ./ $VPS_USER@$VPS_IP:$REMOTE_DIR/

# 3. Deploy Docker
echo "🐳 Building and Starting Docker Containers..."
ssh -o StrictHostKeyChecking=no $VPS_USER@$VPS_IP "cd $REMOTE_DIR && docker compose -f docker-compose.prod.yml up -d --build"

# 4. Configure Nginx
echo "🌐 Configuring Nginx..."
ssh -o StrictHostKeyChecking=no $VPS_USER@$VPS_IP "cp $REMOTE_DIR/nginx-ai-platform.conf /etc/nginx/sites-available/$DOMAIN"
ssh -o StrictHostKeyChecking=no $VPS_USER@$VPS_IP "ln -sf /etc/nginx/sites-available/$DOMAIN /etc/nginx/sites-enabled/"
ssh -o StrictHostKeyChecking=no $VPS_USER@$VPS_IP "nginx -t && systemctl restart nginx"

# 5. Run Database Migrations (inside container)
echo "🗄️ Running Database Migrations..."
# Wait for DB to be ready
echo "Waiting 15s for DB..."
sleep 15
ssh -o StrictHostKeyChecking=no $VPS_USER@$VPS_IP "docker exec ai-platform-web npx prisma migrate deploy"
ssh -o StrictHostKeyChecking=no $VPS_USER@$VPS_IP "docker exec ai-platform-web npx prisma db seed"

echo "✅ Deployment Complete!"
echo "👉 Access your site at: http://$DOMAIN"
