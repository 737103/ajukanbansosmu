# Supabase Integration Setup

This project has been integrated with Supabase for data persistence. Follow these steps to complete the setup:

## 1. Database Setup

1. Go to your Supabase project dashboard: https://supabase.com/dashboard
2. Navigate to the SQL Editor
3. Copy and paste the contents of `database-schema.sql` into the SQL editor
4. Run the SQL script to create all necessary tables and policies

**Important:** The database schema must be created before the application can work properly. The error "Could not find the table 'public.admin_users' in the schema cache" indicates that the tables haven't been created yet.

## 2. Environment Variables

The application is configured to use the provided Supabase credentials by default, but you can override them by setting environment variables:

Create a `.env.local` file in the root directory with:

```env
VITE_SUPABASE_URL=https://whagnxoveqgadudxxxsw.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndoYWdueG92ZXFnYWR1ZHh4eHN3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkwMTY1MjcsImV4cCI6MjA3NDU5MjUyN30.cXq2pkuY8V10ymWrW9KjEL4M_S-J8EnwvXgkGQJfOGA
```

### For Production (Optional)

For production deployments, you should use the service role key for server-side operations:

1. Go to your Supabase project dashboard
2. Navigate to Settings > API
3. Copy the `service_role` key from the "Project API keys" section
4. Add it to your environment variables:

```env
SUPABASE_SERVICE_KEY=your_service_role_key_here
```

**Warning:** Never expose the service role key in client-side code or public repositories!

## 3. Database Schema

The following tables are created:

### warga_users
- Stores citizen user data (NIK, KK, RT, RW, etc.)
- Status: pending/approved

### admin_users  
- Stores admin user credentials
- Default admin: username="admin", password="barsel123"

### bansos_applications
- Stores social assistance applications
- Status: diajukan/diproses/diterima/ditolak

### sanggahan_items
- Stores objections/complaints
- Status: pending/diterima/ditolak/diproses

## 4. Row Level Security (RLS)

The database uses RLS policies to ensure:
- Citizens can only access their own data
- Admins can access all data
- Proper data isolation between users

## 5. Features

### Authentication
- Citizen registration with NIK/KK validation
- Admin login system
- Session management

### Bansos Management
- Citizens can submit social assistance applications
- Admins can review and approve/reject applications
- File upload support for documents

### Sanggahan (Objections)
- Citizens can submit objections
- Admins can manage objections
- Support for self-objections and objections against others

## 6. Development

Start the development server:

```bash
pnpm dev
```

The application will automatically:
- Initialize the Supabase connection
- Create default admin user if not exists
- Handle all data operations through Supabase

## 7. Production Deployment

For production deployment:

1. Set up environment variables in your hosting platform
2. Ensure the database schema is applied
3. Update RLS policies if needed for your use case

## 8. Migration from localStorage

The application has been migrated from localStorage to Supabase. All existing functionality remains the same, but data is now persisted in the cloud database.

## 9. Troubleshooting

### Common Issues:

1. **Connection Error**: Check your Supabase URL and API key
2. **Permission Denied**: Verify RLS policies are correctly set up
3. **Data Not Loading**: Check browser console for errors and verify database schema

### Debug Mode:

Enable debug logging by opening browser console to see Supabase operations.

## 10. Security Notes

- The anon key is safe to use in client-side code
- RLS policies provide data isolation
- All sensitive operations require proper authentication
- File uploads are stored as base64 data URLs (consider using Supabase Storage for production)
