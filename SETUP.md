# Novorum Trade LLC - Setup Guide

## 📧 Email Configuration

### 1. Gmail App Password Setup

For the contact form to send emails to `sinanhinis@gmail.com`, you need to create a Gmail App Password:

1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Enable **2-Step Verification** (if not already enabled)
3. Go to **App passwords** section
4. Select app: **Mail**
5. Select device: **Other (Custom name)** → Enter "Novorum Website"
6. Copy the 16-character password

### 2. reCAPTCHA Setup

Protect the contact form from bots:

1. Go to [Google reCAPTCHA Admin](https://www.google.com/recaptcha/admin)
2. Register a new site:
   - **Label**: Novorum Trade Website
   - **reCAPTCHA type**: Choose **reCAPTCHA v3**
   - **Domains**: Add your domain (e.g., `localhost` for testing, `novorum.com` for production)
3. Copy your **Site Key** and **Secret Key**

### 3. Environment Variables

Update the `.env.local` file with your keys:

```env
# Google reCAPTCHA Keys
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=your_site_key_here
RECAPTCHA_SECRET_KEY=your_secret_key_here

# Email Configuration
EMAIL_USER=sinanhinis@gmail.com
EMAIL_PASSWORD=your_16_char_app_password_here
```

## 🚀 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

## 📝 Contact Form Features

- ✅ **reCAPTCHA v3 Protection** - Invisible bot protection
- ✅ **Email to sinanhinis@gmail.com** - All form submissions go here
- ✅ **Beautiful Email Template** - Professional HTML emails
- ✅ **Form Validation** - Required fields and error handling
- ✅ **Loading States** - User feedback during submission
- ✅ **Success/Error Messages** - Clear status updates

## 🔒 Security

- reCAPTCHA v3 prevents spam and bots
- Environment variables keep credentials safe
- Server-side validation in API route
- HTTPS required for production

## 🌐 Deployment

Before deploying to production:

1. Add your production domain to reCAPTCHA admin console
2. Set environment variables in your hosting platform (Vercel, etc.)
3. Never commit `.env.local` to git (it's already in `.gitignore`)

---

**Novorum Trade LLC** - Engineering Intelligence
