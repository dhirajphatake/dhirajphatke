# Portfolio Website

A modern professional portfolio website built with Next.js and Tailwind CSS featuring glassmorphism effects.

## Features

- Modern glassmorphism UI design with light theme
- Responsive layout
- Contact form with toast notifications
- Sections: Hero, About, Skills, Experience, Projects, Education, Contact

## Setup

1. Install dependencies (done automatically via v0)

2. The contact form currently uses a Server Action that logs submissions in preview mode

## Contact Form

The contact form will:
- Show a success notification: "We will respond to you shortly" after submission
- In v0 preview: Log form data to console
- When deployed to production: Can be configured to send emails to **dhirajphatake185@gmail.com**

### Adding Email Functionality for Production

To enable actual email sending when deployed to Vercel:

1. Install nodemailer in your production environment
2. Update `app/actions/send-email.ts` to use nodemailer (example provided in comments)
3. Add environment variables in Vercel project settings:
   - `EMAIL_USER` - Your Gmail address
   - `EMAIL_PASSWORD` - App-specific password from Google

**Generating Gmail App Password:**
- Enable 2-Step Verification in your Google Account
- Go to Security > 2-Step Verification > App passwords
- Generate a new app password for "Mail"
- Use the 16-character password as `EMAIL_PASSWORD`

## Development

Run the development server and your portfolio will be available at http://localhost:3000

## Deployment

Deploy to Vercel by clicking the "Publish" button in v0. Add environment variables in your Vercel project settings for email functionality.
