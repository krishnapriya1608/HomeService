from rest_framework.permissions import BasePermission

class IsApprovedServiceAdmin(BasePermission):
    def has_permission(self, request, view):
        return bool(
            request.user
            and request.user.is_authenticated
            and request.user.is_service_admin
            and request.user.is_admin_approved
            

        )
