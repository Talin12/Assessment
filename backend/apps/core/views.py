"""Operational endpoints (health checks)."""

from django.db import connection
from django.utils import timezone
from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView


class HealthCheckView(APIView):
    """Report API and database health. GET /api/health/"""

    permission_classes = [AllowAny]

    def get(self, request):
        db_status = "up"
        http_status = status.HTTP_200_OK
        try:
            with connection.cursor() as cursor:
                cursor.execute("SELECT 1")
        except Exception:
            db_status = "down"
            http_status = status.HTTP_503_SERVICE_UNAVAILABLE

        return Response(
            {
                "status": "ok",
                "database": db_status,
                "time": timezone.now().isoformat(),
            },
            status=http_status,
        )
