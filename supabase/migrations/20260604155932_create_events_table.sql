/*
  # Create events table

  1. New Tables
    - `events`
      - `id` (uuid, primary key, auto-generated)
      - `title` (text, required) - event title
      - `date` (date, required) - event date
      - `time` (time, required) - event start time
      - `location` (text, required) - physical location or "online"
      - `is_online` (boolean, default false)
      - `online_link` (text, nullable) - link for online events
      - `description` (text) - short description shown on card
      - `created_at` (timestamptz, auto)

  2. Security
    - Enable RLS on `events` table
    - Public SELECT policy so anyone can view events
    - Authenticated INSERT/UPDATE/DELETE policies for admin management

  3. Notes
    - Events are publicly readable (no auth required for viewing)
    - Only authenticated users (admin) can create, edit, or delete events
*/

CREATE TABLE IF NOT EXISTS events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL DEFAULT '',
  date date NOT NULL,
  time time NOT NULL,
  location text NOT NULL DEFAULT '',
  is_online boolean NOT NULL DEFAULT false,
  online_link text,
  description text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view events"
  ON events
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert events"
  ON events
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update events"
  ON events
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete events"
  ON events
  FOR DELETE
  TO authenticated
  USING (true);
