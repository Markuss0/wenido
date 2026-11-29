"""Local development only; never use these settings for public deployment."""
from .settings import *

DEBUG = True
SECRET_KEY = ""
ALLOWED_HOSTS = ["localhost", "127.0.0.1", "backend"]
EMAIL_BACKEND = "django.core.mail.backends.console.EmailBackend"
EMAIL_HOST_USER = ""
EMAIL_HOST_ = ""
CORS_ORIGIN_ALLOW_ALL = False
CORS_ORIGIN_WHITELIST = ["http://localhost:3000", "http://127.0.0.1:3000"]
CSRF_TRUSTED_ORIGINS = ["localhost:3000", "127.0.0.1:3000"]
LOGGING["loggers"]["django"]["level"] = "INFO"
