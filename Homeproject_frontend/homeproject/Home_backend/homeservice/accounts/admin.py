from django.contrib import admin
from .models import User

@admin.register(User)
class UserAdmin(admin.ModelAdmin):
    list_display = (
        'username',
        'email',
        'is_service_admin',
        'is_admin_approved',
        'is_staff',
        'is_active'
    )

    list_filter = ('is_service_admin', 'is_admin_approved')
    search_fields = ('username', 'email')

    actions = ['approve_admins']

    def approve_admins(self, request, queryset):
        queryset.update(is_admin_approved=True)

    approve_admins.short_description = "Approve selected service admins"
