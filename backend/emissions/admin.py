from django.contrib import admin

from .models import Company
from .models import DataSource
from .models import EmissionRecord


admin.site.register(Company)
admin.site.register(DataSource)
admin.site.register(EmissionRecord)