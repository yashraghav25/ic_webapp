# Environment Variables Setup

Create a `.env` file in the root directory with the following variables:

## Database

```env
# For local development with SQLite, use:
DATABASE_URL="file:./prisma/dev.db"

# For production with PostgreSQL, use:
DATABASE_URL="postgresql://user:password@host:port/database?schema=public"
```

## Cloudinary Configuration

Get your Cloudinary credentials from https://cloudinary.com/console

```env
CLOUDINARY_CLOUD_NAME="your_cloud_name"
CLOUDINARY_API_KEY="your_api_key"
CLOUDINARY_API_SECRET="your_api_secret"
```

## Next.js

```env
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

## Notes

- The `.env` file is already excluded from git via `.gitignore`
- Never commit your `.env` file to version control
- For production deployment, set these variables in your hosting platform's environment settings
