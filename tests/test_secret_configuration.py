import unittest

from web.environment import secret_key_from_environment


class SecretConfigurationTest(unittest.TestCase):
    def test_server_requires_a_private_secret(self):
        for environ in ({}, {"SECRET_KEY": "   "}, {"DJANGO_SETTINGS_MODULE": "web.settings"}):
            with self.subTest(environment=environ), self.assertRaises(ValueError):
                secret_key_from_environment(environ)

    def test_explicit_private_secret_is_preserved(self):
        configured = "synthetic-unit-test-value"
        self.assertEqual(secret_key_from_environment({"SECRET_KEY": configured}), configured)

    def test_local_mode_creates_independent_ephemeral_keys(self):
        environ = {"DJANGO_SETTINGS_MODULE": "web.settings_local"}
        first = secret_key_from_environment(environ)
        second = secret_key_from_environment(environ)
        self.assertGreaterEqual(len(first), 64)
        self.assertNotEqual(first, second)

    def test_invalid_local_settings_name_does_not_enable_fallback(self):
        with self.assertRaises(ValueError):
            secret_key_from_environment({"DJANGO_SETTINGS_MODULE": "web.settings_local_typo"})


if __name__ == "__main__":
    unittest.main()
