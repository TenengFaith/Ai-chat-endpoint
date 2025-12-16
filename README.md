# AI Chat Server

A standalone Node.js server for the AI Chat endpoint, backed by Supabase.

## Setup

1.  Clone the repository.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Create a `.env` file with your Supabase credentials:
    ```env
    PORT=3000
    SUPABASE_URL=your_supabase_url
    SUPABASE_KEY=your_supabase_anon_key
    ```
4.  Start the server:
    ```bash
    npm start
    ```

## API

### POST /chat

- **Body**: `{ "userId": 1, "message": "Hello" }`
- **Response**: `{ "response": "AI Response", "history": { ... } }`
