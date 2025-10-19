# 📧 EmailJS Setup Guide - Get Email Notifications

## 🎯 What This Does

When someone signs up on your website, you'll receive an **automatic email notification** at **ayan.memon7456@gmail.com** with:
- User's name
- User's email
- User's phone number
- Signup date & time

---

## ⚡ Quick Setup (5 Minutes)

### **Step 1: Create EmailJS Account** (2 minutes)

1. Go to: **https://www.emailjs.com/**
2. Click **"Sign Up Free"**
3. Sign up with your Google account (ayan.memon7456@gmail.com)
4. Verify your email

---

### **Step 2: Add Email Service** (1 minute)

1. Go to **"Email Services"** in dashboard
2. Click **"Add New Service"**
3. Select **"Gmail"**
4. Click **"Connect Account"**
5. Select your Gmail account (ayan.memon7456@gmail.com)
6. Grant permissions
7. **Copy the Service ID** (looks like: `service_abc123`)
8. Click **"Create Service"**

---

### **Step 3: Create Email Template** (2 minutes)

1. Go to **"Email Templates"** in dashboard
2. Click **"Create New Template"**
3. Fill in the template:

**Template Name:** `new_user_signup`

**Subject:**
```
🎉 New User Signup - {{user_name}}
```

**Content (HTML):**
```html
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f5f5f5;">
    <div style="background: linear-gradient(135deg, #0a2463 0%, #ff6b35 100%); padding: 30px; border-radius: 10px 10px 0 0; text-align: center;">
        <h1 style="color: white; margin: 0;">🚀 CodeTech</h1>
        <p style="color: white; margin: 10px 0 0 0;">New User Signup Notification</p>
    </div>
    
    <div style="background: white; padding: 30px; border-radius: 0 0 10px 10px; box-shadow: 0 5px 15px rgba(0,0,0,0.1);">
        <h2 style="color: #0a2463; margin-top: 0;">👤 New User Details</h2>
        
        <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
            <tr>
                <td style="padding: 10px; border-bottom: 1px solid #eee;"><strong>Name:</strong></td>
                <td style="padding: 10px; border-bottom: 1px solid #eee;">{{user_name}}</td>
            </tr>
            <tr>
                <td style="padding: 10px; border-bottom: 1px solid #eee;"><strong>Email:</strong></td>
                <td style="padding: 10px; border-bottom: 1px solid #eee;"><a href="mailto:{{user_email}}">{{user_email}}</a></td>
            </tr>
            <tr>
                <td style="padding: 10px; border-bottom: 1px solid #eee;"><strong>Phone:</strong></td>
                <td style="padding: 10px; border-bottom: 1px solid #eee;">{{user_phone}}</td>
            </tr>
            <tr>
                <td style="padding: 10px;"><strong>Signup Date:</strong></td>
                <td style="padding: 10px;">{{signup_date}}</td>
            </tr>
        </table>
        
        <div style="background: #f0f8ff; padding: 15px; border-left: 4px solid #ff6b35; margin: 20px 0;">
            <p style="margin: 0; color: #666;">
                <strong>💡 Quick Action:</strong> You can reach out to this user at 
                <a href="mailto:{{user_email}}" style="color: #ff6b35;">{{user_email}}</a>
            </p>
        </div>
        
        <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
        
        <p style="color: #999; font-size: 12px; text-align: center; margin: 0;">
            This is an automated notification from your CodeTech Portfolio website.<br>
            Sent to: {{to_email}}
        </p>
    </div>
</div>
```

4. **Copy the Template ID** (looks like: `template_xyz789`)
5. Click **"Save"**

---

### **Step 4: Get Your Public Key** (30 seconds)

1. Go to **"Account"** → **"General"**
2. Find **"Public Key"** section
3. **Copy your Public Key** (looks like: `abcdefghijklmnop`)

---

### **Step 5: Update Your Code** (1 minute)

Open `auth.js` and update these 3 values:

**Line 5:** Add your Public Key
```javascript
emailjs.init("YOUR_PUBLIC_KEY_HERE");
```

**Line 732:** Add your Service ID and Template ID
```javascript
emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
```

**Example:**
```javascript
// Line 5
emailjs.init("abcdefghijklmnop");

// Line 732
emailjs.send('service_abc123', 'template_xyz789', templateParams)
```

---

### **Step 6: Test It!** (1 minute)

1. Refresh your website
2. Sign up with a test account
3. Check your email (ayan.memon7456@gmail.com)
4. You should receive a notification email! ✅

---

## 📧 What the Email Looks Like

```
From: CodeTech Notification System
To: ayan.memon7456@gmail.com
Subject: 🎉 New User Signup - John Doe

┌─────────────────────────────────┐
│     🚀 CodeTech                 │
│  New User Signup Notification   │
└─────────────────────────────────┘

👤 New User Details
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Name: John Doe
Email: john@example.com
Phone: 1234567890
Signup Date: October 19, 2025, 5:45 PM

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

💡 Quick Action: You can reach out to this user at john@example.com

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This is an automated notification from your CodeTech Portfolio website.
```

---

## 🎯 Features

### **Automatic Notifications**
- ✅ Instant email when someone signs up
- ✅ Professional HTML email template
- ✅ All user details included
- ✅ Clickable email link to reply
- ✅ Indian date/time format

### **Free Tier Limits**
- ✅ 200 emails per month (free)
- ✅ Unlimited templates
- ✅ No credit card required
- ✅ Perfect for portfolio websites

---

## 🔧 Configuration Details

### **What Gets Sent:**
```javascript
{
    to_email: 'ayan.memon7456@gmail.com',
    to_name: 'Ayan Memon',
    user_name: 'Client Name',
    user_email: 'client@example.com',
    user_phone: '1234567890',
    signup_date: 'October 19, 2025, 5:45 PM IST'
}
```

### **Email Template Variables:**
- `{{to_email}}` - Your email
- `{{to_name}}` - Your name
- `{{user_name}}` - Client's name
- `{{user_email}}` - Client's email
- `{{user_phone}}` - Client's phone
- `{{signup_date}}` - Signup timestamp

---

## 🐛 Troubleshooting

### **Not Receiving Emails?**

1. **Check Spam Folder**
   - EmailJS emails might go to spam initially
   - Mark as "Not Spam" to train Gmail

2. **Verify Service ID & Template ID**
   - Make sure you copied them correctly
   - Check for typos in auth.js

3. **Check Public Key**
   - Verify the public key is correct
   - Should be in line 5 of auth.js

4. **Check Browser Console**
   - Open browser DevTools (F12)
   - Look for EmailJS errors
   - Should see: "✅ Email notification sent successfully!"

5. **Verify Gmail Connection**
   - Go to EmailJS dashboard
   - Check if Gmail service is connected
   - Reconnect if needed

---

## 📊 EmailJS Dashboard

### **Monitor Emails:**
1. Go to **"Email History"** in dashboard
2. See all sent emails
3. Check delivery status
4. View error logs

### **Usage Stats:**
- See how many emails sent
- Track monthly limit
- Upgrade if needed (optional)

---

## 💡 Tips

### **Testing:**
- Use a test email first
- Check spam folder
- Verify all details appear correctly

### **Customization:**
- Edit email template design
- Add your logo
- Change colors
- Add more fields

### **Production:**
- Free tier is enough for most portfolios
- Upgrade to paid plan if you get 200+ signups/month
- Monitor usage in dashboard

---

## 🎨 Email Template Customization

Want to customize the email? Edit the template in EmailJS dashboard:

### **Change Colors:**
```html
<!-- Header gradient -->
background: linear-gradient(135deg, #0a2463 0%, #ff6b35 100%);

<!-- Accent color -->
border-left: 4px solid #ff6b35;
```

### **Add Logo:**
```html
<img src="YOUR_LOGO_URL" alt="CodeTech" style="max-width: 150px;">
```

### **Add More Fields:**
Add to template:
```html
<tr>
    <td><strong>Custom Field:</strong></td>
    <td>{{custom_field}}</td>
</tr>
```

Add to auth.js:
```javascript
custom_field: 'Custom Value'
```

---

## ✅ Quick Checklist

- [ ] Create EmailJS account
- [ ] Connect Gmail service
- [ ] Create email template
- [ ] Copy Service ID
- [ ] Copy Template ID
- [ ] Copy Public Key
- [ ] Update auth.js (3 places)
- [ ] Test signup
- [ ] Check email received
- [ ] Mark as "Not Spam" if needed

---

## 🎉 Summary

After setup:
1. ✅ User signs up on your website
2. ✅ Automatic email sent to ayan.memon7456@gmail.com
3. ✅ Beautiful HTML email with all details
4. ✅ You can reply directly to the client
5. ✅ Free for 200 emails/month

**Total setup time: 5 minutes**

---

## 📞 Support

**EmailJS Documentation:** https://www.emailjs.com/docs/
**EmailJS Dashboard:** https://dashboard.emailjs.com/

---

**Created by**: Cascade AI  
**Date**: October 19, 2025  
**Status**: ✅ Ready to Configure

---

## 🔗 Quick Links

- **EmailJS Website**: https://www.emailjs.com/
- **Sign Up**: https://dashboard.emailjs.com/sign-up
- **Dashboard**: https://dashboard.emailjs.com/admin
- **Documentation**: https://www.emailjs.com/docs/
