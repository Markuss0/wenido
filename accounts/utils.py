from django.conf import settings
from django.core.mail import EmailMessage
import threading


class EmailThread(threading.Thread):
    def __init__(self, email):
        self.email = email
        threading.Thread.__init__(self)

    def run(self):
        self.email.send(fail_silently=False)


class Util:
    @staticmethod
    def send_email(data):
        email = EmailMessage(
            subject=data["email_subject"],
            body=data["email_body"],
            from_email=data.get("from_email", settings.DEFAULT_FROM_EMAIL),
            to=[data["to_email"]]
        )
        EmailThread(email).start()
