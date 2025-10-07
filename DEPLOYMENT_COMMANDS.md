# 🛠️ Deployment Commands Reference

Quick reference for all deployment-related commands.

---

## 📦 Local Development

### Install Dependencies
```bash
# Install all packages
npm install

# Install specific package
npm install package-name

# Install dev dependency
npm install --save-dev package-name
```

### Build & Test
```bash
# Build the project
npm run build

# Start production server locally
npm start

# Start development server
npm run dev

# Type check
npm run check
```

### Database Commands
```bash
# Push database schema
npm run db:push

# Test MongoDB connection
node -e "require('dotenv').config(); console.log(process.env.MONGODB_URI)"
```

---

## 🔧 Git Commands

### Initialize Repository
```bash
# Initialize git
git init

# Check status
git status

# View current branch
git branch
```

### Commit Changes
```bash
# Stage all changes
git add .

# Stage specific file
git add filename.js

# Commit with message
git commit -m "Your commit message"

# Amend last commit
git commit --amend -m "Updated message"
```

### Push to Remote
```bash
# Add remote repository
git remote add origin https://github.com/username/repo.git

# Verify remote
git remote -v

# Push to main branch
git push -u origin main

# Force push (use carefully!)
git push -f origin main
```

### Branch Management
```bash
# Create new branch
git checkout -b feature-name

# Switch branch
git checkout main

# List branches
git branch -a

# Delete branch
git branch -d feature-name
```

---

## 🚀 Vercel CLI Commands

### Installation
```bash
# Install Vercel CLI globally
npm install -g vercel

# Update Vercel CLI
npm update -g vercel

# Check version
vercel --version
```

### Authentication
```bash
# Login to Vercel
vercel login

# Logout
vercel logout

# Check current user
vercel whoami
```

### Deployment
```bash
# Deploy to preview (development)
vercel

# Deploy to production
vercel --prod

# Deploy with specific name
vercel --name my-project

# Deploy from specific directory
vercel --cwd /path/to/project
```

### Environment Variables
```bash
# Add environment variable
vercel env add VARIABLE_NAME

# List environment variables
vercel env ls

# Remove environment variable
vercel env rm VARIABLE_NAME

# Pull environment variables to local
vercel env pull
```

### Project Management
```bash
# Link to existing project
vercel link

# List all projects
vercel list

# Remove project
vercel remove project-name

# Get project info
vercel inspect
```

### Logs & Debugging
```bash
# View deployment logs
vercel logs

# View logs for specific deployment
vercel logs deployment-url

# Follow logs in real-time
vercel logs --follow

# View build logs
vercel logs --build
```

### Domains
```bash
# Add domain
vercel domains add domain.com

# List domains
vercel domains ls

# Remove domain
vercel domains rm domain.com

# Verify domain
vercel domains verify domain.com
```

### Secrets (Secure Environment Variables)
```bash
# Add secret
vercel secrets add secret-name secret-value

# List secrets
vercel secrets ls

# Remove secret
vercel secrets rm secret-name

# Rename secret
vercel secrets rename old-name new-name
```

---

## 🗄️ MongoDB Commands

### Connection Testing
```bash
# Test connection with Node.js
node -e "
const { MongoClient } = require('mongodb');
const uri = 'YOUR_MONGODB_URI';
const client = new MongoClient(uri);
client.connect()
  .then(() => console.log('✅ Connected'))
  .catch(err => console.error('❌ Error:', err))
  .finally(() => client.close());
"
```

### MongoDB Shell (mongosh)
```bash
# Install MongoDB Shell
npm install -g mongosh

# Connect to Atlas
mongosh "mongodb+srv://cluster.mongodb.net/chai-fi" --username your-username

# Show databases
show dbs

# Use database
use chai-fi

# Show collections
show collections

# Query collection
db.menu_items.find()

# Count documents
db.menu_items.countDocuments()

# Exit
exit
```

---

## 🔍 Debugging Commands

### Check Environment
```bash
# Check Node version
node --version

# Check npm version
npm --version

# Check installed packages
npm list --depth=0

# Check for outdated packages
npm outdated

# Audit for vulnerabilities
npm audit
```

### Build Debugging
```bash
# Build with verbose output
npm run build --verbose

# Clear npm cache
npm cache clean --force

# Remove node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Check TypeScript errors
npx tsc --noEmit
```

### Network Debugging
```bash
# Test API endpoint
curl https://your-app.vercel.app/api/health

# Test with headers
curl -H "Content-Type: application/json" https://your-app.vercel.app/api/endpoint

# Test POST request
curl -X POST -H "Content-Type: application/json" -d '{"key":"value"}' https://your-app.vercel.app/api/endpoint
```

---

## 📊 Performance Commands

### Build Analysis
```bash
# Analyze bundle size
npm run build -- --mode production

# Generate build stats
npm run build -- --stats

# Visualize bundle (if configured)
npm run analyze
```

### Lighthouse Testing
```bash
# Install Lighthouse CLI
npm install -g lighthouse

# Run Lighthouse audit
lighthouse https://your-app.vercel.app --view

# Run specific audits
lighthouse https://your-app.vercel.app --only-categories=performance,accessibility

# Generate JSON report
lighthouse https://your-app.vercel.app --output=json --output-path=./report.json
```

---

## 🔐 Security Commands

### Generate Secrets
```bash
# Generate random string (Windows PowerShell)
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Minimum 0 -Maximum 256 }))

# Generate random string (Linux/Mac)
openssl rand -base64 32

# Generate UUID
node -e "console.log(require('crypto').randomUUID())"

# Generate secure password
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### SSL/Certificate
```bash
# Check SSL certificate
openssl s_client -connect your-app.vercel.app:443 -servername your-app.vercel.app

# View certificate details
curl -vI https://your-app.vercel.app 2>&1 | grep -A 10 "Server certificate"
```

---

## 🧹 Cleanup Commands

### Local Cleanup
```bash
# Remove node_modules
rm -rf node_modules

# Remove build output
rm -rf dist

# Remove all generated files
rm -rf node_modules dist .vercel

# Clean npm cache
npm cache clean --force
```

### Git Cleanup
```bash
# Remove untracked files
git clean -fd

# Reset to last commit
git reset --hard HEAD

# Remove all local changes
git checkout .

# Prune remote branches
git remote prune origin
```

---

## 📝 Useful One-Liners

### Quick Deploy
```bash
# Build, commit, and deploy in one command
npm run build && git add . && git commit -m "Deploy" && git push
```

### Environment Check
```bash
# Check all environment variables
node -e "require('dotenv').config(); console.log(process.env)" | grep -E "MONGODB|SESSION|NODE_ENV"
```

### Port Check
```bash
# Check if port 5000 is in use (Windows)
netstat -ano | findstr :5000

# Kill process on port 5000 (Windows)
taskkill /PID <PID> /F
```

### Quick Test
```bash
# Build and start in one command
npm run build && npm start
```

### Log Monitoring
```bash
# Monitor Vercel logs in real-time
vercel logs --follow | grep -i error
```

---

## 🎯 Common Workflows

### First-Time Deployment
```bash
# 1. Install dependencies
npm install

# 2. Test build locally
npm run build

# 3. Initialize git
git init
git add .
git commit -m "Initial commit"

# 4. Push to GitHub
git remote add origin https://github.com/username/repo.git
git push -u origin main

# 5. Deploy to Vercel
vercel --prod
```

### Update Deployment
```bash
# 1. Make changes
# 2. Test locally
npm run dev

# 3. Build and test
npm run build
npm start

# 4. Commit and push
git add .
git commit -m "Update: description"
git push

# Vercel auto-deploys on push!
```

### Rollback Deployment
```bash
# 1. List deployments
vercel list

# 2. Promote previous deployment
vercel promote <deployment-url>

# Or rollback via Git
git revert HEAD
git push
```

### Environment Variable Update
```bash
# 1. Add/update variable in Vercel
vercel env add VARIABLE_NAME

# 2. Redeploy to apply changes
vercel --prod
```

---

## 🆘 Emergency Commands

### Quick Fix Deployment
```bash
# Revert last commit and redeploy
git revert HEAD --no-edit && git push
```

### Force Rebuild
```bash
# Clear Vercel cache and rebuild
vercel --force --prod
```

### Database Connection Test
```bash
# Quick MongoDB connection test
node -e "
require('dotenv').config();
const { MongoClient } = require('mongodb');
new MongoClient(process.env.MONGODB_URI)
  .connect()
  .then(() => console.log('✅ DB Connected'))
  .catch(e => console.error('❌ DB Error:', e.message));
"
```

---

## 📚 Help Commands

### Get Help
```bash
# Vercel help
vercel --help

# Specific command help
vercel deploy --help

# npm help
npm help

# Git help
git --help
```

### Documentation Links
```bash
# Open Vercel docs
start https://vercel.com/docs

# Open MongoDB docs
start https://www.mongodb.com/docs

# Open project README
start README.md
```

---

## 🔗 Quick Links

### Dashboards
- **Vercel:** https://vercel.com/dashboard
- **MongoDB Atlas:** https://cloud.mongodb.com
- **GitHub:** https://github.com

### Tools
- **Vercel CLI Docs:** https://vercel.com/docs/cli
- **MongoDB Shell:** https://www.mongodb.com/docs/mongodb-shell/
- **Git Docs:** https://git-scm.com/doc

---

## 💡 Pro Tips

### Alias Commands (Add to .bashrc or .zshrc)
```bash
# Quick deploy
alias vdeploy="vercel --prod"

# Quick build and test
alias vtest="npm run build && npm start"

# Quick commit and push
alias gpush="git add . && git commit -m 'Update' && git push"

# View Vercel logs
alias vlogs="vercel logs --follow"
```

### PowerShell Aliases (Add to $PROFILE)
```powershell
# Quick deploy
function vdeploy { vercel --prod }

# Quick build and test
function vtest { npm run build; npm start }

# Quick commit and push
function gpush { git add .; git commit -m "Update"; git push }
```

---

**Last Updated:** January 2024  
**Platform:** Vercel + MongoDB Atlas  
**Shell:** PowerShell / Bash