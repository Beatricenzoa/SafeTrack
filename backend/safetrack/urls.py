"""
URL configuration for safetrack project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.1/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path

from incidents import views
from django.contrib.auth import views as auth_views

urlpatterns = [
    path('admin/', admin.site.urls),

    path('api/register/', views.register_user, name='register_api'),
    path('api/login/', views.login_user, name='login_api'),
    path('api/logout/', views.logout_user, name='logout_api'),
    path('api/reports/', views.report_list, name='report_list'),
    path('api/my-reports/', views.my_reports, name='my_reports'),
    path('api/reports/<int:pk>/', views.report_detail, name='report_detail'),
    path('api/reports/<int:pk>/update/', views.update_report, name='update_report'),
    path('api/assigned-reports/', views.assigned_reports, name='assigned_reports'),
    path('api/reports/<int:pk>/delete/', views.delete_report, name='delete_report'),
    path('api/csrf/', views.csrf_token, name='csrf_token'),
    path('api/user/', views.current_user, name='current_user'),
    path('api/employees/', views.employee_list, name='employee_list'),
    path(
        'password-reset/',
        auth_views.PasswordResetView.as_view(
            template_name='registration/password_reset_form.html',
            email_template_name='registration/password_reset_email.html',
            subject_template_name='registration/password_reset_subject.txt'
        ),
        name='password_reset'
    ),
    path(
        'password-reset/done/',
        auth_views.PasswordResetDoneView.as_view(
            template_name='registration/password_reset_done.html'
        ),
        name='password_reset_done'
    ),

    path(
        'reset/<uidb64>/<token>/',
        auth_views.PasswordResetConfirmView.as_view(
            template_name='registration/password_reset_confirm.html'
        ),
        name='password_reset_confirm'
    ),

    path(
        'reset/done/',
        auth_views.PasswordResetCompleteView.as_view(
            template_name='registration/password_reset_complete.html'
        ),
        name='password_reset_complete'
    ),
]
