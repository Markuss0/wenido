import logging
from django.http import JsonResponse

class DebugPermissionMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response
        self.logger = logging.getLogger(__name__)

    def __call__(self, request):
        response = self.get_response(request)
        if response.status_code == 403:
            reason = "User is not authenticated" if not request.user.is_authenticated else "Permission denied"
            self.logger.debug(
                f"Forbidden request: Path={request.path}, User={request.user}, Method={request.method}, "
                f"User Authenticated={request.user.is_authenticated}, Reason={reason}"
            )
            response = JsonResponse({'detail': reason}, status=403)
        return response
