# Environment Variables Setup

Create a `.env.local` file in the project root with these variables:

```env
# Google reCAPTCHA Keys
# Get your keys from: https://www.google.com/recaptcha/admin
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=your_recaptcha_site_key_here
RECAPTCHA_SECRET_KEY=your_recaptcha_secret_key_here

# Email Configuration (Gmail SMTP)
EMAIL_USER=sinanhinis@gmail.com
EMAIL_PASSWORD=your_app_specific_password_here
```

## Steps:

1. **Gmail App Password:**
   - Go to https://myaccount.google.com/security
   - Enable 2-Step Verification
   - Create App Password for "Mail"
   - Copy 16-character password

2. **reCAPTCHA Keys:**
   - Go to https://www.google.com/recaptcha/admin
   - Create reCAPTCHA v3 site
   - Add domains (localhost for dev)
   - Copy Site Key and Secret Key

3. **Restart Server:**
   ```bash
   npm run dev
   ```
