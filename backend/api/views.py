import os
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import get_object_or_404

from .models import Resume, JobDescription, AnalysisResult
from .serializers import ResumeSerializer, JobDescriptionSerializer, AnalysisResultSerializer
from .sample_data import SAMPLE_JOB_DESCRIPTIONS

from ml import extract_text, analyze_resume

class UploadResumeView(APIView):
    """
    POST /api/upload-resume/
    Handles file upload (PDF/DOCX/TXT) or raw text input. Parses text using Python ML parser.
    """
    def post(self, request):
        file_obj = request.FILES.get('file')
        raw_text = request.data.get('text', '').strip()
        title = request.data.get('title', 'Uploaded Resume').strip()

        if file_obj:
            title = file_obj.name
            try:
                extracted_text = extract_text(file_obj, filename=file_obj.name)
            except Exception as e:
                return Response(
                    {"error": f"Failed to parse uploaded document: {str(e)}"},
                    status=status.HTTP_400_BAD_REQUEST
                )
        elif raw_text:
            extracted_text = raw_text
        else:
            return Response(
                {"error": "Please upload a valid resume file (PDF/DOCX) or paste resume text."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if not extracted_text or len(extracted_text.strip()) < 20:
            return Response(
                {"error": "Could not extract sufficient text from the resume. Please check the file content."},
                status=status.HTTP_400_BAD_REQUEST
            )

        word_count = len(extracted_text.split())

        resume_instance = Resume.objects.create(
            title=title,
            file=file_obj if file_obj else None,
            parsed_text=extracted_text,
            word_count=word_count
        )

        return Response({
            "id": resume_instance.id,
            "title": resume_instance.title,
            "parsed_text": extracted_text,
            "word_count": word_count,
            "uploaded_at": resume_instance.uploaded_at
        }, status=status.HTTP_201_CREATED)

class AnalyzeView(APIView):
    """
    POST /api/analyze/
    Executes Machine Learning & NLP evaluation on resume vs job description.
    """
    def post(self, request):
        resume_id = request.data.get('resume_id')
        resume_text = request.data.get('resume_text', '').strip()
        job_text = request.data.get('job_text', '').strip()
        job_title = request.data.get('job_title', 'Target Job Position').strip()

        resume_instance = None
        if resume_id:
            try:
                resume_instance = Resume.objects.get(id=resume_id)
                resume_text = resume_instance.parsed_text
            except Resume.DoesNotExist:
                return Response({"error": "Specified resume ID not found."}, status=status.HTTP_404_NOT_FOUND)

        if not resume_text:
            return Response({"error": "Resume content is required for analysis."}, status=status.HTTP_400_BAD_REQUEST)
        if not job_text:
            return Response({"error": "Job description text is required for analysis."}, status=status.HTTP_400_BAD_REQUEST)

        # Run pure ML pipeline
        try:
            analysis_output = analyze_resume(resume_text, job_text)
        except Exception as e:
            return Response({"error": f"ML Analysis error: {str(e)}"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

        # Store in SQLite database
        breakdown = analysis_output.get("breakdown", {})
        analysis_record = AnalysisResult.objects.create(
            resume=resume_instance,
            job_title=job_title,
            job_text=job_text,
            ats_score=analysis_output["ats_score"],
            match_tier=analysis_output["match_tier"],
            tier_color=analysis_output["tier_color"],
            cosine_similarity=breakdown.get("cosine_similarity", 0.0),
            skill_match=breakdown.get("skill_match", 0.0),
            keyword_match=breakdown.get("keyword_match", 0.0),
            completeness=breakdown.get("completeness", 0),
            word_count=breakdown.get("word_count", 0),
            matched_skills=analysis_output.get("matched_skills", []),
            missing_skills=analysis_output.get("missing_skills", []),
            matched_keywords=analysis_output.get("matched_keywords", []),
            missing_keywords=analysis_output.get("missing_keywords", []),
            suggestions=analysis_output.get("suggestions", []),
            detected_sections=analysis_output.get("detected_sections", {})
        )

        serializer = AnalysisResultSerializer(analysis_record)
        return Response(serializer.data, status=status.HTTP_200_OK)

class SampleJobsView(APIView):
    """
    GET /api/sample-jobs/
    Returns list of predefined job descriptions.
    """
    def get(self, request):
        return Response(SAMPLE_JOB_DESCRIPTIONS, status=status.HTTP_200_OK)

class HistoryView(APIView):
    """
    GET /api/history/
    Retrieves previous ATS evaluation records stored in SQLite database.
    """
    def get(self, request):
        results = AnalysisResult.objects.all()[:30]
        serializer = AnalysisResultSerializer(results, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

class HistoryDetailView(APIView):
    """
    GET /api/history/<id>/
    DELETE /api/history/<id>/
    Retrieves or deletes a specific analysis record.
    """
    def get(self, request, pk):
        item = get_object_or_404(AnalysisResult, pk=pk)
        serializer = AnalysisResultSerializer(item)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def delete(self, request, pk):
        item = get_object_or_404(AnalysisResult, pk=pk)
        item.delete()
        return Response({"message": "Analysis record deleted successfully."}, status=status.HTTP_204_NO_CONTENT)
