from django.http import JsonResponse
from .models import EmissionRecord

def get_emissions(request):
    data = list(EmissionRecord.objects.values())
    return JsonResponse(data, safe=False)