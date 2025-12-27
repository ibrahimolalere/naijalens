---
description: How to deploy the lens 9 portal to your domain
---

To host lens 9 on your own domain, follow these steps. For Next.js projects, **Vercel** is the recommended platform as it offers seamless integration and high performance.

### 1. Initialize Git and Push to GitHub
If you haven't already, you need to push your code to a Git provider (GitHub is recommended).

// turbo
```bash
git init
git add .
git commit -m "Initial commit: lens 9 Portal"
```

*Create a new repository on [GitHub](https://github.com/new) and follow the instructions to "push an existing repository from the command line":*
```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### 2. Deploy to Vercel
1. Go to [Vercel](https://vercel.com/new).
2. Import your GitHub repository.
3. Vercel will automatically detect Next.js settings. Click **Deploy**.
4. Once deployed, you will get a `.vercel.app` staging URL.

### 3. Connect Your Domain
1. In your Vercel Dashboard, go to **Project Settings** > **Domains**.
2. Enter your domain name (e.g., `lens9.com`).
3. Vercel will provide **DNS Records** (A record and CNAME).
4. Log in to your domain registrar (e.g., Namecheap, GoDaddy) and update your DNS settings with the records provided by Vercel.

### 4. Automatic SSL
Vercel will automatically generate an SSL certificate for your domain once the DNS propagates, ensuring your site is secure (HTTPS).
