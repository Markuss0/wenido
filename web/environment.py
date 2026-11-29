"""Secret configuration shared by the historical and local Django settings."""
import secrets


def secret_key_from_environment(environ):
    key = environ.get("SECRET_KEY", "")
    if key.strip():
        return key
    if environ.get("DJANGO_SETTINGS_MODULE") == "web.settings_local":
        # Local sessions may reset on restart unless a private key is configured.
        return secrets.token_urlsafe(64)
    raise ValueError("Set SECRET_KEY in the private server environment before starting Django.")
