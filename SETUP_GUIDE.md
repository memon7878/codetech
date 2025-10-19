# Setup Guide - Ayan Memon Portfolio

## 📧 Email Setup (EmailJS)

### Step 1: Create EmailJS Account
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Click "Sign Up" and create a free account
3. Verify your email address

### Step 2: Add Email Service
1. Go to **Email Services** in the dashboard
2. Click **Add New Service**
3. Choose your email provider (Gmail recommended)
4. Follow the instructions to connect your email (ayan.memon7456@gmail.com)
5. Copy the **Service ID** (e.g., `service_abc123`)

### Step 3: Create Email Template
1. Go to **Email Templates** in the dashboard
2. Click **Create New Template**
3. Use this template:

```
Subject: New Contact Form Submission - {{from_name}}

From: {{from_name}}
Email: {{from_email}}
Phone: {{phone}}
Website Type: {{website_type}}

Message:
{{message}}

---
This message was sent from your portfolio website contact form.
```

4. Save and copy the **Template ID** (e.g., `template_xyz789`)

### Step 4: Get Public Key
1. Go to **Account** → **General**
2. Copy your **Public Key** (e.g., `user_AbCdEfGhIjKlMnOp`)

### Step 5: Update Your Website
Open `script.js` and replace these values:

```javascript
// Line 92: Replace YOUR_PUBLIC_KEY
emailjs.init("YOUR_PUBLIC_KEY"); // Replace with your actual public key

// Line 136: Replace YOUR_SERVICE_ID and YOUR_TEMPLATE_ID
emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
```

**Example:**
```javascript
emailjs.init("user_AbCdEfGhIjKlMnOp");
emailjs.send('service_abc123', 'template_xyz789', templateParams)
```

---

## 🔗 Social Media Links Setup

### Update Your Social Media URLs

Open `index.html` (around line 296) and update these links with your actual profiles:

```html
<!-- WhatsApp - Already configured with your number -->
<a href="https://wa.me/919978910787" target="_blank" class="social-icon" title="WhatsApp">

<!-- Facebook - Update username -->
<a href="https://www.facebook.com/YOUR_USERNAME" target="_blank" class="social-icon" title="Facebook">

<!-- Instagram - Update username -->
<a href="https://www.instagram.com/YOUR_USERNAME" target="_blank" class="social-icon" title="Instagram">

<!-- LinkedIn - Update username -->
<a href="https://www.linkedin.com/in/YOUR_USERNAME" target="_blank" class="social-icon" title="LinkedIn">

<!-- GitHub - Update username -->
<a href="https://github.com/YOUR_USERNAME" target="_blank" class="social-icon" title="GitHub">
```

**If you don't have an account on any platform:**
- Remove that specific `<a>` tag line
- Or replace with `#` and add later

---

## 🚀 Deployment Options

### Option 1: Netlify (Recommended - FREE)

**Steps:**
1. Go to [https://www.netlify.com/](https://www.netlify.com/)
2. Sign up with GitHub/Email
3. Click **"Add new site"** → **"Deploy manually"**
4. Drag and drop your `profolie` folder
5. Your site will be live at: `https://your-site-name.netlify.app`

**Custom Domain (Optional):**
- Go to **Domain settings**
- Add your custom domain
- Follow DNS configuration instructions

---

### Option 2: GitHub Pages (FREE)

**Steps:**
1. Create a GitHub account at [https://github.com](https://github.com)
2. Create a new repository named: `ayanmemon.github.io`
3. Upload all your files (index.html, style.css, script.js)
4. Go to **Settings** → **Pages**
5. Select **main branch** as source
6. Your site will be live at: `https://ayanmemon.github.io`

---

### Option 3: Vercel (FREE)

**Steps:**
1. Go to [https://vercel.com/](https://vercel.com/)
2. Sign up with GitHub/Email
3. Click **"Add New Project"**
4. Import your project or drag & drop files
5. Deploy - Your site will be live instantly

---

### Option 4: Traditional Web Hosting

**For cPanel/Shared Hosting:**
1. Purchase hosting (Hostinger, Bluehost, etc.)
2. Access cPanel → File Manager
3. Navigate to `public_html` folder
4. Upload all files:
   - index.html
   - style.css
   - script.js
   - README.md (optional)
5. Access your site via your domain

---

## ✅ Pre-Deployment Checklist

Before deploying, make sure:

- [ ] EmailJS is configured with your keys
- [ ] Social media links are updated
- [ ] Contact email (ayan.memon7456@gmail.com) is correct
- [ ] Phone number (9978910787) is correct
- [ ] All placeholder text is updated
- [ ] Test the contact form locally
- [ ] Check mobile responsiveness
- [ ] Test all navigation links

---

## 🧪 Testing Your Website

### Test Locally:
1. Open `index.html` in a web browser
2. Test all navigation links
3. Fill out and submit the contact form
4. Check if email arrives at ayan.memon7456@gmail.com
5. Test on mobile (use browser dev tools)
6. Click all social media links

### Test After Deployment:
1. Visit your live URL
2. Test contact form with real email
3. Check all pages on mobile device
4. Test loading speed
5. Share with friends for feedback

---

## 🎨 Customization Tips

### Change Colors:
Edit `style.css` (lines 8-16):
```css
:root {
    --primary-color: #0a2463;      /* Main blue */
    --secondary-color: #ff6b35;    /* Orange */
    --accent-blue: #1e3a8a;        /* Accent blue */
}
```

### Update Content:
- **About section**: Edit text in `index.html` (around line 70-85)
- **Services**: Update service descriptions (around line 100-135)
- **Pricing**: Modify pricing tiers (around line 190-260)

### Add Portfolio Images:
Replace `<i class="fas fa-image"></i>` with:
```html
<img src="path/to/your/image.jpg" alt="Project Name">
```

---

## 📞 Support

If you need help:
1. Check EmailJS documentation: [https://www.emailjs.com/docs/](https://www.emailjs.com/docs/)
2. Check deployment platform docs
3. Test in different browsers

---

## 🔒 Security Notes

- Never commit your EmailJS keys to public repositories
- Use environment variables for sensitive data
- Enable reCAPTCHA on EmailJS to prevent spam
- Regularly check your email for form submissions

---

## 📊 Analytics (Optional)

Add Google Analytics:
1. Create account at [https://analytics.google.com/](https://analytics.google.com/)
2. Get tracking code
3. Add before `</head>` in index.html

---

**Your website is ready to go live! 🎉**

Choose a deployment option above and launch your portfolio today!
