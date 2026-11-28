from django.http import JsonResponse
from .models import Items
from .itemsSerializer import ItemsSerializer
from rest_framework import generics, filters

def items_list(request):
    items = Items.objects.all()
    serializer = ItemsSerializer(items, many=True)
    return JsonResponse(serializer.data, safe = False)



class ItemSearch(generics.ListAPIView):
    queryset = Items.objects.all()
    serializer_class = ItemsSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ['name', 'brand', 'condition']