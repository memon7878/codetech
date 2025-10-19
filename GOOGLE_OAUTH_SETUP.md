# 🔐 Google OAuth Setup Guide

## ✅ Real Google Sign-In Integration

Your website now supports **real Google OAuth authentication**! Users can sign in/up with their actual Google accounts.

---

## 🎯 What You Need

To enable Google Sign-In, you need a **Google Client ID**. Follow these steps to get one:

---

## 📋 Step-by-Step Setup

### **Step 1: Go to Google Cloud Console**
1. Visit: https://console.cloud.google.com/
2. Sign in with your Google account (use your personal or business Google account)

### **Step 2: Create a New Project**
1. Click on the project dropdown (top left, next to "Google Cloud")
2. Click **"NEW PROJECT"**
3. Enter project name: `CodeTech Portfolio` (or any name you like)
4. Click **"CREATE"**
5. Wait for project creation (takes a few seconds)
6. Select your new project from the dropdown

### **Step 3: Enable Google Sign-In API**
1. In the left sidebar, go to **"APIs & Services"** → **"Library"**
2. Search for: `Google+ API` or `Google Identity`
3. Click on **"Google+ API"**
4. Click **"ENABLE"**

### **Step 4: Configure OAuth Consent Screen**
1. Go to **"APIs & Services"** → **"OAuth consent screen"**
2. Select **"External"** (for public access)
3. Click **"CREATE"**

**Fill in the form:**
- **App name**: `CodeTech Portfolio`
- **User support email**: Your email (e.g., ayan.memon7456@gmail.com)
- **App logo**: (Optional) Upload your logo
- **Application home page**: Your website URL
- **Authorized domains**: (Leave empty for localhost testing)
- **Developer contact email**: Your email

4. Click **"SAVE AND CONTINUE"**
5. Skip "Scopes" (click **"SAVE AND CONTINUE"**)
6. Skip "Test users" (click **"SAVE AND CONTINUE"**)
7. Click **"BACK TO DASHBOARD"**

### **Step 5: Create OAuth 2.0 Credentials**
1. Go to **"APIs & Services"** → **"Credentials"**
2. Click **"+ CREATE CREDENTIALS"** (top)
3. Select **"OAuth client ID"**

**Configure:**
- **Application type**: Select **"Web application"**
- **Name**: `CodeTech Web Client`

**Authorized JavaScript origins:**
Add these URLs (one per line):
```
http://localhost:8000
http://127.0.0.1:8000
http://localhost:5500
```

**Authorized redirect URIs:**
Add these URLs (one per line):
```
http://localhost:8000/auth.html
http://127.0.0.1:8000/auth.html
http://localhost:8000
```

4. Click **"CREATE"**

### **Step 6: Copy Your Client ID**
1. A popup will show your **Client ID** and **Client Secret**
2. **COPY the Client ID** (it looks like: `123456789-abc123def456.apps.googleusercontent.com`)
3. Click **"OK"**

---

## 🔧 Step 7: Add Client ID to Your Website

### **Update auth.html**

Open `auth.html` and replace `YOUR_GOOGLE_CLIENT_ID` with your actual Client ID in **TWO places**:

#### **Location 1: Meta Tag (Line 7)**
```html
<meta name="google-signin-client_id" content="123456789-abc123def456.apps.googleusercontent.com">
```

#### **Location 2: Google Sign-In Button (Line 82)**
```html
<div id="g_id_onload"
     data-client_id="123456789-abc123def456.apps.googleusercontent.com"
     data-context="signup"
     data-ux_mode="popup"
     data-callback="handleGoogleSignIn"
     data-auto_prompt="false">
</div>
```

**Replace:**
```
YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com
```

**With your actual Client ID:**
```
123456789-abc123def456.apps.googleusercontent.com
```

---

## 🚀 Step 8: Test Google Sign-In

### **Start Local Server:**
```cmd
cd C:\Users\rocky\OneDrive\Desktop\profolie
python -m http.server 8000
```

### **Open in Browser:**
```
http://localhost:8000/auth.html
```

### **Test Sign-In:**
1. You should see the **official Google Sign-In button**
2. Click **"Continue with Google"** or **"Sign in with Google"**
3. A Google popup will appear
4. Select your Google account
5. Grant permissions
6. You'll be signed in automatically!

---

## 🎨 How It Works

### **User Flow:**
```
1. User clicks "Continue with Google"
   ↓
2. Google popup opens
   ↓
3. User selects Google account
   ↓
4. Google verifies identity
   ↓
5. Google sends user info to your website
   ↓
6. Your website receives:
   - Email (verified by Google)
   - Name
   - Profile picture
   - Google ID
   ↓
7. Account created or user logged in
   ↓
8. Redirect to main page
```

### **What You Get from Google:**
- ✅ **Email** (verified by Google)
- ✅ **Full Name**
- ✅ **Profile Picture**
- ✅ **Google ID** (unique identifier)
- ✅ **Email Verified Status**

---

## 📊 Features

### **Sign Up with Google:**
- ✅ One-click account creation
- ✅ No password needed
- ✅ Email automatically verified
- ✅ Profile picture imported
- ✅ Fast and secure

### **Sign In with Google:**
- ✅ One-click login
- ✅ No password to remember
- ✅ Secure OAuth 2.0
- ✅ Updates profile info automatically

### **Security:**
- ✅ OAuth 2.0 protocol
- ✅ Google handles authentication
- ✅ No passwords stored on your site
- ✅ Email verified by Google
- ✅ Secure token-based auth

---

## 🔒 Security Notes

### **What's Secure:**
✅ Google OAuth 2.0 (industry standard)
✅ No passwords stored on your site
✅ Email verified by Google
✅ Encrypted communication
✅ User data from trusted source (Google)

### **Current Limitations:**
⚠️ User data stored in localStorage (browser only)
⚠️ No server-side validation
⚠️ Works only on authorized domains

### **For Production:**
- ✅ Add your production domain to authorized origins
- ✅ Use HTTPS (required by Google for production)
- ✅ Store user data in a database (not localStorage)
- ✅ Add server-side validation
- ✅ Implement session management

---

## 🌐 Adding Your Production Domain

When you deploy your website, add your domain to Google Cloud Console:

### **Authorized JavaScript Origins:**
```
https://yourwebsite.com
https://www.yourwebsite.com
```

### **Authorized Redirect URIs:**
```
https://yourwebsite.com/auth.html
https://www.yourwebsite.com/auth.html
```

**Note:** Google requires HTTPS for production domains (not HTTP).

---

## 🐛 Troubleshooting

### **Problem: "Invalid Client ID"**
**Solution:**
- Check if you copied the full Client ID
- Make sure you replaced it in BOTH places in auth.html
- Verify the Client ID ends with `.apps.googleusercontent.com`

### **Problem: "Redirect URI Mismatch"**
**Solution:**
- Add your current URL to "Authorized redirect URIs" in Google Cloud Console
- Make sure the URL matches exactly (including http:// or https://)
- Wait a few minutes for changes to propagate

### **Problem: "Access Blocked"**
**Solution:**
- Make sure OAuth consent screen is configured
- Set app to "External" mode
- Publish the app (or add yourself as a test user)

### **Problem: Google Button Not Showing**
**Solution:**
- Check browser console for errors
- Make sure Google script is loaded: `https://accounts.google.com/gsi/client`
- Verify Client ID is correct
- Clear browser cache and reload

### **Problem: "Popup Blocked"**
**Solution:**
- Allow popups for localhost in browser settings
- Click the popup blocker icon in address bar
- Select "Always allow popups from localhost"

---

## 📱 Mobile Support

Google Sign-In works on mobile browsers:
- ✅ **Android Chrome**: Full support
- ✅ **Android Firefox**: Full support
- ✅ **iOS Safari**: Full support
- ✅ **iOS Chrome**: Full support

On mobile, users may be redirected to Google's mobile login page instead of a popup.

---

## 🎯 What's Different from Demo Mode

### **Before (Demo Mode):**
- ❌ Prompted for email manually
- ❌ No verification
- ❌ No real Google account
- ❌ No profile picture
- ❌ Manual input required

### **Now (Real OAuth):**
- ✅ Official Google Sign-In button
- ✅ Real Google accounts
- ✅ Email verified by Google
- ✅ Profile picture from Google
- ✅ One-click authentication
- ✅ Secure OAuth 2.0

---

## 📋 Quick Reference

### **Files Modified:**
1. **auth.html**
   - Added Google OAuth script
   - Added meta tag for Client ID
   - Replaced custom button with real Google button

2. **auth.js**
   - Added `handleGoogleSignIn()` function
   - Added `parseJwt()` function
   - Handles real Google OAuth response

### **What You Need to Do:**
1. ✅ Create Google Cloud Project
2. ✅ Enable Google+ API
3. ✅ Configure OAuth consent screen
4. ✅ Create OAuth 2.0 credentials
5. ✅ Copy Client ID
6. ✅ Replace `YOUR_GOOGLE_CLIENT_ID` in auth.html (2 places)
7. ✅ Test on localhost

---

## 🎉 Summary

After setup, your users can:
1. Click **"Continue with Google"** button
2. Select their Google account
3. Grant permission (one time)
4. **Instantly signed in** with verified email!

No passwords, no email verification needed - Google handles everything! 🚀

---

## 📞 Support

If you encounter issues:
1. Check Google Cloud Console for error messages
2. Verify Client ID is correct
3. Check browser console for JavaScript errors
4. Make sure you're using http://localhost:8000 (authorized origin)
5. Try clearing browser cache

---

**Created by**: Cascade AI  
**Date**: October 19, 2025  
**Status**: ✅ Ready to Configure

---

## 🔗 Useful Links

- **Google Cloud Console**: https://console.cloud.google.com/
- **Google Sign-In Documentation**: https://developers.google.com/identity/gsi/web
- **OAuth 2.0 Guide**: https://developers.google.com/identity/protocols/oauth2
