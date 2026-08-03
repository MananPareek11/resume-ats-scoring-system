from django.urls import path
from .views import (
    UploadResumeView,
    AnalyzeView,
    SampleJobsView,
    HistoryView,
    HistoryDetailView
)

urlpatterns = [
    path('upload-resume/', UploadResumeView.as_view(), name='upload_resume'),
    path('analyze/', AnalyzeView.as_view(), name='analyze'),
    path('sample-jobs/', SampleJobsView.as_view(), name='sample_jobs'),
    path('history/', HistoryView.as_view(), name='history'),
    path('history/<int:pk>/', HistoryDetailView.as_view(), name='history_detail'),
]
