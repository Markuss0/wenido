# -*- coding: utf-8 -*-
import os
import django
import json

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "web.settings")
django.setup()

from django.core.files import File
from accounts.models import User
from addresses.models import Address
from products.models import Product, Size
from category.models import Category

def reset_db():
    try:
        os.remove('db.sqlite3')
    except:
        pass
    os.system('python manage.py migrate')
    print("Database reseted.")


def add_users():
    with open('./dummy_data/users.json') as f:
        users = json.load(f)
    for user in users:
        User.objects.create_user(**user)
    print("Users added.")





def add_categories():
    with open('./dummy_data/categories.json') as f:
        categories = json.load(f)
    for category in categories:
        Category.objects.create(**category)
    print("Categories added.")




if __name__ == '__main__':
    reset_db()
    add_users()
    add_categories():
    print('Done.')
