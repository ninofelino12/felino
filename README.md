# Felino

A modern backend project built with Node.js, Neon PostgreSQL, Drizzle ORM, Firebase, and deployed on Netlify.

## Tech Stack

- **Runtime:** Node.js (ES Modules)
- **Database:** Neon PostgreSQL (serverless)
- **ORM:** Drizzle ORM
- **Authentication:** Firebase
- **Deployment:** Netlify Functions

## Getting Started

### Prerequisites

- Node.js >= 18.0.0
- npm or yarn
- Neon database account
- Firebase project
- Netlify account

### Installation

1. Clone the repository
2. Copy `.env.example` to `.env` and fill in your credentials:
   ```bash
   cp .env.example .env
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

### Environment Variables

Configure the following in your `.env` file:

```env
# Database
DATABASE_URL=postgresql://user:password@host:5432/dbname

# Firebase Admin
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=your-client-email
FIREBASE_PRIVATE_KEY=your-private-key

# Firebase Client
FIREBASE_API_KEY=your-api-key
FIREBASE_AUTH_DOMAIN=your-auth-domain
FIREBASE_STORAGE_BUCKET=your-storage-bucket
FIREBASE_MESSAGING_SENDER_ID=your-messaging-sender-id
FIREBASE_APP_ID=your-app-id

# Netlify
NETLIFY_SITE_ID=your-site-id
NETLIFY_AUTH_TOKEN=your-auth-token
```

### Database Setup

Generate migrations:
```bash
npm run db:generate
```

Run migrations:
```bash
npm run db:migrate
```

Open Drizzle Studio:
```bash
npm run db:studio
```

### Development

Run the development server with Netlify CLI:
```bash
npm run dev
```

The API will be available at `http://localhost:8888/.netlify/functions/server`

### API Endpoints

- `GET /api/users` - Get all users
- `POST /api/users` - Create a new user
- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create a new post

### Deployment

Deploy to Netlify:
```bash
netlify deploy --prod
```

Or connect your Git repository to Netlify for automatic deployments.

## Project Structure

```
felino/
├── db/
│   ├── index.js          # Database connection
│   └── schema.js         # Drizzle schema
├── firebase/
│   ├── admin.js          # Firebase Admin SDK
│   └── client.js         # Firebase Client SDK
├── netlify/
│   └── functions/
│       └── server.js     # API endpoints
├── drizzle.config.js     # Drizzle configuration
├── netlify.toml          # Netlify configuration
└── package.json
```

## License

MIT
