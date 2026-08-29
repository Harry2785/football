from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    app_name: str = 'Football Fusion API'
    api_v1_prefix: str = '/api/v1'
    environment: str = 'development'
    redis_url: str = 'redis://localhost:6379/0'
    postgres_dsn: str = 'postgresql+psycopg://postgres:postgres@localhost:5432/football_fusion'

    class Config:
        env_file = '.env'


settings = Settings()
