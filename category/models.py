from django.db import models
from autoslug import AutoSlugField


# Create your models here.

class Category(models.Model):
    title = models.CharField(max_length=50, blank=True)
    slug = AutoSlugField(populate_from='title',
                         unique_with=['title'], unique=True, blank=True)

    def __str__(self):
        return self.title