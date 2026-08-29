CREATE TABLE IF NOT EXISTS leagues (
    id SERIAL PRIMARY KEY,
    name VARCHAR(120) NOT NULL UNIQUE,
    country VARCHAR(80),
    tier SMALLINT DEFAULT 1,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS teams (
    id SERIAL PRIMARY KEY,
    league_id INT REFERENCES leagues(id),
    name VARCHAR(120) NOT NULL UNIQUE,
    short_name VARCHAR(40),
    country VARCHAR(80),
    badge_url TEXT,
    domestic_league VARCHAR(120),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_teams_name ON teams(name);
CREATE INDEX IF NOT EXISTS idx_teams_league_id ON teams(league_id);

CREATE TABLE IF NOT EXISTS players (
    id SERIAL PRIMARY KEY,
    team_id INT REFERENCES teams(id),
    full_name VARCHAR(160) NOT NULL,
    nationality VARCHAR(80),
    position VARCHAR(40),
    height_cm SMALLINT,
    market_value_eur NUMERIC(12,2),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_players_full_name ON players(full_name);
CREATE INDEX IF NOT EXISTS idx_players_team_id ON players(team_id);
CREATE INDEX IF NOT EXISTS idx_players_position ON players(position);
CREATE INDEX IF NOT EXISTS idx_players_nationality ON players(nationality);

CREATE TABLE IF NOT EXISTS fixtures (
    id SERIAL PRIMARY KEY,
    home_team_id INT NOT NULL REFERENCES teams(id),
    away_team_id INT NOT NULL REFERENCES teams(id),
    league_id INT REFERENCES leagues(id),
    kickoff_at TIMESTAMPTZ NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'scheduled',
    minute INT NOT NULL DEFAULT 0,
    home_score INT NOT NULL DEFAULT 0,
    away_score INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_fixtures_status ON fixtures(status);
CREATE INDEX IF NOT EXISTS idx_fixtures_kickoff ON fixtures(kickoff_at);
CREATE INDEX IF NOT EXISTS idx_fixtures_teams ON fixtures(home_team_id, away_team_id);

CREATE TABLE IF NOT EXISTS match_events (
    id SERIAL PRIMARY KEY,
    fixture_id INT NOT NULL REFERENCES fixtures(id),
    minute INT NOT NULL,
    team_id INT REFERENCES teams(id),
    event_type VARCHAR(30) NOT NULL,
    player_id INT REFERENCES players(id),
    details TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_match_events_fixture ON match_events(fixture_id, minute);

CREATE TABLE IF NOT EXISTS transfer_deals (
    id SERIAL PRIMARY KEY,
    player_id INT REFERENCES players(id),
    from_team_id INT REFERENCES teams(id),
    to_team_id INT REFERENCES teams(id),
    fee_eur NUMERIC(12,2),
    transfer_type VARCHAR(20) NOT NULL,
    is_confirmed BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_transfer_deals_type ON transfer_deals(transfer_type, is_confirmed);
