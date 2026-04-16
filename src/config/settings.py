from pydantic_settings import BaseSettings
from typing import Optional


class Settings(BaseSettings):
    aliyun_access_key_id: str
    aliyun_access_key_secret: str
    aliyun_region: str = "cn-hangzhou"
    log_level: str = "INFO"

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"


settings = Settings()
