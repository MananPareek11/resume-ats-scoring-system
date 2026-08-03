from rest_framework import serializers
from .models import Resume, JobDescription, AnalysisResult

class ResumeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Resume
        fields = ['id', 'title', 'file', 'parsed_text', 'word_count', 'uploaded_at']

class JobDescriptionSerializer(serializers.ModelSerializer):
    class Meta:
        model = JobDescription
        fields = ['id', 'title', 'category', 'description_text', 'created_at']

class AnalysisResultSerializer(serializers.ModelSerializer):
    resume_details = ResumeSerializer(source='resume', read_only=True)

    class Meta:
        model = AnalysisResult
        fields = [
            'id', 'resume', 'resume_details', 'job_title', 'job_text',
            'ats_score', 'match_tier', 'tier_color',
            'cosine_similarity', 'skill_match', 'keyword_match', 'completeness', 'word_count',
            'matched_skills', 'missing_skills', 'matched_keywords', 'missing_keywords',
            'suggestions', 'detected_sections', 'created_at'
        ]
