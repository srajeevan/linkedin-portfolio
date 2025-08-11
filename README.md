# LinkedIn Portfolio Generator

A web application that transforms LinkedIn PDF resumes into beautiful, customizable portfolio websites with automated GitHub Pages deployment.

## 🚀 Current Status: Phase 1 Complete

### ✅ Phase 1 Features (Completed)
- **PDF Upload & Parsing**: Upload LinkedIn PDF and extract structured data
- **Basic Portfolio Generation**: Transform resume data into a clean portfolio template
- **Live Preview**: Real-time preview of generated portfolio
- **Responsive Design**: Mobile-friendly design with Tailwind CSS
- **Database Integration**: Supabase for data storage

### 🔄 Coming in Future Phases
- **Phase 2**: Multiple themes, customization panel, enhanced PDF parsing
- **Phase 3**: GitHub OAuth integration, automated deployment to GitHub Pages
- **Phase 4**: AI-powered tagline generation, PDF export, advanced features

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React, Tailwind CSS
- **Backend**: Next.js API Routes, Node.js
- **Database**: Supabase (PostgreSQL)
- **PDF Processing**: pdf-parse
- **File Upload**: react-dropzone, multer
- **Icons**: Lucide React

## 📋 Setup Instructions

### 1. Prerequisites
- Node.js 18+ installed
- Supabase account and project

### 2. Installation
```bash
# Clone the repository
git clone <your-repo-url>
cd linkedin-portfolio

# Install dependencies
npm install
```

### 3. Environment Setup
Create a `.env.local` file with your credentials:
```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# GitHub OAuth (for Phase 3)
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret

# OpenAI (for Phase 4)
OPENAI_API_KEY=your_openai_api_key

# App Config
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here
```

### 4. Database Setup
Run the SQL script in your Supabase SQL editor:
```sql
-- Copy and paste the contents of scripts/setup-database.sql
-- This creates the users and portfolios tables with proper policies
```

### 5. Run the Application
```bash
npm run dev
```

Visit `http://localhost:3000` to see the application.

## 📁 Project Structure

```
linkedin-portfolio/
├── app/                    # Next.js app directory
├── components/             # React components
│   ├── portfolio/         # Portfolio templates
│   └── upload/            # File upload components
├── lib/                   # Utility libraries
│   ├── supabase.js       # Supabase client
│   └── pdf-parser.js     # PDF parsing logic
├── pages/                 # Next.js pages
│   ├── api/              # API endpoints
│   ├── upload.js         # Main upload page
│   ├── customize.js      # Portfolio customization
│   └── deploy.js         # Deployment page
├── scripts/              # Database setup scripts
└── docs/                 # Documentation
```

## 🔄 User Flow (Phase 1)

1. **Upload**: User uploads LinkedIn PDF on `/upload` page
2. **Parse**: PDF is processed and data extracted automatically
3. **Preview**: Generated portfolio is displayed with basic template
4. **Customize**: User can view the portfolio on `/customize` page
5. **Deploy**: Placeholder deployment flow on `/deploy` page

## 🧪 Testing the Application

1. **Start the development server**: `npm run dev`
2. **Navigate to**: `http://localhost:3000`
3. **Upload a PDF**: Use any PDF file (LinkedIn resume recommended)
4. **View the result**: See the parsed data in portfolio format

## 📊 Database Schema

### Users Table
- `id`: UUID primary key
- `email`: User email
- `github_username`: GitHub username
- `created_at`, `updated_at`: Timestamps

### Portfolios Table
- `id`: UUID primary key
- `name`, `headline`, `email`, `phone`, `location`: Basic info
- `summary`: Professional summary
- `experience`, `education`, `skills`: JSONB arrays
- `projects`, `certifications`, etc.: Additional sections
- `theme_id`: Selected theme
- `customizations`: Theme customizations
- `github_repo_url`, `live_url`: Deployment info

## 🔧 API Endpoints

- `POST /api/upload-pdf`: Upload and parse PDF file
- More endpoints coming in future phases...

## 🚀 Deployment

The application is designed to be deployed on:
- **Frontend**: Vercel, Netlify
- **Database**: Supabase (managed PostgreSQL)
- **User Portfolios**: GitHub Pages (Phase 3)

## 🤝 Contributing

This is a phased development project. Each phase builds upon the previous one:

1. **Phase 1** ✅: Core infrastructure and basic functionality
2. **Phase 2** 🔄: Enhanced UX and multiple themes
3. **Phase 3** 🔄: GitHub integration and deployment
4. **Phase 4** 🔄: AI features and final polish

## 📝 License

MIT License - see LICENSE file for details.

## 🆘 Troubleshooting

### Common Issues

1. **Supabase Connection Error**
   - Verify your environment variables
   - Check if database tables are created
   - Ensure RLS policies are set up correctly

2. **PDF Upload Fails**
   - Check file size (max 10MB)
   - Ensure file is a valid PDF
   - Check browser console for errors

3. **Development Server Issues**
   - Clear `.next` cache: `rm -rf .next`
   - Reinstall dependencies: `rm -rf node_modules && npm install`

### Getting Help

- Check the development phases documentation in `docs/`
- Review the database setup script in `scripts/`
- Ensure all environment variables are properly set

---

**Built with ❤️ using Next.js, Supabase, and modern web technologies.**
