from django.db import models

class Resume(models.Model):
    title = models.CharField(max_length=255, blank=True, default="Uploaded Resume")
    file = models.FileField(upload_to="resumes/", null=True, blank=True)
    parsed_text = models.TextField()
    word_count = models.IntegerField(default=0)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.title} ({self.uploaded_at.strftime('%Y-%m-%d %H:%M')})"

class JobDescription(models.Model):
    title = models.CharField(max_length=255)
    category = models.CharField(max_length=100, default="General")
    description_text = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.title} - {self.category}"

class AnalysisResult(models.Model):
    resume = models.ForeignKey(Resume, on_delete=models.SET_NULL, null=True, blank=True, related_name="analyses")
    job_title = models.CharField(max_length=255, default="Target Job Description")
    job_text = models.TextField()
    
    ats_score = models.IntegerField()
    match_tier = models.CharField(max_length=100)
    tier_color = models.CharField(max_length=50, default="#3B82F6")
    
    cosine_similarity = models.FloatField(default=0.0)
    skill_match = models.FloatField(default=0.0)
    keyword_match = models.FloatField(default=0.0)
    completeness = models.IntegerField(default=0)
    word_count = models.IntegerField(default=0)
    
    matched_skills = models.JSONField(default=list)
    missing_skills = models.JSONField(default=list)
    matched_keywords = models.JSONField(default=list)
    missing_keywords = models.JSONField(default=list)
    suggestions = models.JSONField(default=list)
    detected_sections = models.JSONField(default=dict)
    
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"ATS Score {self.ats_score}% for {self.job_title} on {self.created_at.strftime('%Y-%m-%d')}"
