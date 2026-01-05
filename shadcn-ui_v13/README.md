# Nexlaure Psychology Management System

A comprehensive management system for psychology clinics, featuring patient records, appointment scheduling, financial tracking, and clinical notes.

## Tech Stack

- **Frontend**: React, TypeScript, Vite, Tailwind CSS
- **UI Components**: shadcn/ui
- **Backend**: Supabase (PostgreSQL, Auth, Realtime)
- **State Management**: React Context API

## Getting Started

### Prerequisites

- Node.js & pnpm installed
- A Supabase account

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   pnpm install
   ```

### Supabase Setup

1. Create a new project on [Supabase](https://supabase.com).
2. Go to the SQL Editor in your Supabase dashboard.
3. Copy the contents of `supabase_schema.sql` from this repository and run it in the SQL Editor to create the necessary tables and policies.
4. Get your project URL and Anon Key from Project Settings > API.

### Environment Configuration

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
2. Edit `.env` and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

### Running the Application

Start the development server:

```bash
pnpm run dev
```

## Features

- **Dashboard**: Overview of daily appointments and quick stats.
- **Patients**: Complete patient management with detailed profiles.
- **Clinical Records**: Evolution notes, anamnesis, and evaluations.
- **Calendar**: Visual scheduling system.
- **Financial**: Income and expense tracking.
- **Reports**: Visual data representation.
- **Export**: Generate PDF/Word reports for patient records.

## Deployment

To deploy this application (e.g., on Vercel or Netlify):

1. Connect your repository to the hosting platform.
2. Add the `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` environment variables in the deployment settings.
3. Deploy!