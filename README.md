# legal-ai-infra

LegalAI API application made with Nestjs + Gemini + OpenAI.

## Environment setup

### Quick start

- Copy the sample environment file and fill in real values where needed:

```bash
cp ".env sample" .env
```

### Environment variables

Use these variables in your `.env`. Sample values are taken from `".env sample"`.

- **DB_HOST**: `aws-0-eu-west-3.pooler.supabase.com`
  - Postgres host (e.g., Supabase connection host).

- **DB_USERNAME**: `postgres.`
  - Database username.

- **DB_PORT**: `6543`
  - Database port.

- **DB_PASSWORD**: `b1L`
  - Database password. Replace with your real secret in `.env`.

- **DB_NAME**: `postgres`
  - Database name.

- **DB_SYNCHRONIZE**: `false`
  - TypeORM schema sync flag. Keep `false` in production.

- **JWT_EXPIRES_IN**: `365d`
  - JWT token lifetime (e.g., `7d`, `12h`).

- **JWT_SECRET**: `JWT_SECRET`
  - JWT signing secret. Replace with a strong secret in `.env`.

- **PORT**: `3000`
  - API server port.

- **API_HOST**: `http://localhost:3000`
  - Public base URL used by clients/services.

- **GEMINI_API_KEY**: ``
  - Google Gemini API key. Obtain from Google AI Studio and set a real value in `.env`.

### Notes

- Do not commit real secrets to version control.
- For local development, `.env` overrides can be added per developer. In production, use your platform’s secret manager.
