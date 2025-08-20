#!/bin/bash

# MCK Group International Website - Automated Deployment Script
# This script helps automate the deployment process

set -e  # Exit on any error

echo "🚀 MCK Group International Website - Deployment Script"
echo "====================================================="

# Check if required tools are installed
command -v node >/dev/null 2>&1 || { echo "❌ Node.js is required but not installed. Aborting." >&2; exit 1; }
command -v pnpm >/dev/null 2>&1 || { echo "❌ pnpm is required but not installed. Aborting." >&2; exit 1; }
command -v supabase >/dev/null 2>&1 || { echo "❌ Supabase CLI is required but not installed. Aborting." >&2; exit 1; }

# Function to check if .env file exists and has required variables
check_env() {
    if [ ! -f ".env" ]; then
        echo "❌ .env file not found. Please copy .env.example to .env and fill in your Supabase credentials."
        exit 1
    fi
    
    if ! grep -q "VITE_SUPABASE_URL=" .env || ! grep -q "VITE_SUPABASE_ANON_KEY=" .env; then
        echo "❌ .env file is missing required Supabase variables. Please check .env.example."
        exit 1
    fi
    
    echo "✅ Environment variables configured"
}

# Function to install dependencies
install_deps() {
    echo "📦 Installing dependencies..."
    pnpm install
    echo "✅ Dependencies installed"
}

# Function to setup Supabase
setup_supabase() {
    echo "🔧 Setting up Supabase backend..."
    
    # Check if user is logged in to Supabase
    if ! supabase projects list >/dev/null 2>&1; then
        echo "Please log in to Supabase first:"
        echo "supabase login"
        exit 1
    fi
    
    # Prompt for project reference
    if [ -z "$SUPABASE_PROJECT_REF" ]; then
        echo "Please enter your Supabase project reference (found in your project settings):"
        read -r SUPABASE_PROJECT_REF
    fi
    
    # Link project
    echo "🔗 Linking Supabase project..."
    supabase link --project-ref "$SUPABASE_PROJECT_REF"
    
    # Push database schema
    echo "📊 Pushing database migrations..."
    supabase db push
    
    # Deploy edge functions
    echo "⚡ Deploying edge functions..."
    supabase functions deploy newsletter-subscribe
    supabase functions deploy contact-form
    
    echo "✅ Supabase backend setup complete"
}

# Function to build the project
build_project() {
    echo "🏗️ Building project..."
    pnpm build
    echo "✅ Project built successfully"
}

# Function to deploy to Vercel
deploy_vercel() {
    echo "🌐 Deploying to Vercel..."
    
    if ! command -v vercel >/dev/null 2>&1; then
        echo "Installing Vercel CLI..."
        npm install -g vercel
    fi
    
    vercel --prod
    echo "✅ Deployed to Vercel"
}

# Function to deploy to Netlify
deploy_netlify() {
    echo "🌐 Deploying to Netlify..."
    
    if ! command -v netlify >/dev/null 2>&1; then
        echo "Installing Netlify CLI..."
        npm install -g netlify-cli
    fi
    
    netlify deploy --prod --dir=dist
    echo "✅ Deployed to Netlify"
}

# Main deployment flow
main() {
    echo "Starting deployment process..."
    echo ""
    
    # Step 1: Check environment
    check_env
    
    # Step 2: Install dependencies
    install_deps
    
    # Step 3: Setup Supabase (optional)
    echo "Do you want to setup/update Supabase backend? (y/n)"
    read -r setup_backend
    if [ "$setup_backend" = "y" ] || [ "$setup_backend" = "Y" ]; then
        setup_supabase
    fi
    
    # Step 4: Build project
    build_project
    
    # Step 5: Deploy frontend
    echo "Choose deployment platform:"
    echo "1) Vercel"
    echo "2) Netlify"
    echo "3) Skip deployment (manual)"
    read -r deploy_choice
    
    case $deploy_choice in
        1)
            deploy_vercel
            ;;
        2)
            deploy_netlify
            ;;
        3)
            echo "📁 Build files are ready in ./dist directory"
            echo "You can manually deploy these files to your hosting platform"
            ;;
        *)
            echo "Invalid choice. Skipping deployment."
            ;;
    esac
    
    echo ""
    echo "🎉 Deployment process complete!"
    echo "Your MCK Group International website is ready."
}

# Run main function
main "$@"