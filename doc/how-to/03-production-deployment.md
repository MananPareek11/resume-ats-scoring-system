# How to Deploy to Production

This guide covers building the production bundle for the React frontend and deploying the Django REST Framework backend service.

---

## 1. Build Vite Production Bundle

1. Navigate to the `frontend/` directory:
   ```bash
   cd frontend
   ```

2. Run Vite production build:
   ```bash
   npm run build
   ```

3. The compiled static HTML, JS, and CSS bundles will be generated in `frontend/dist/`.

---

## 2. Configure Django Production Settings

1. Open `backend/resumeats/settings.py`.
2. Disable debug mode and configure allowed hosts:
   ```python
   DEBUG = False
   ALLOWED_HOSTS = ['yourdomain.com', '127.0.0.1', 'localhost']
   ```
3. Configure static files directory:
   ```python
   STATIC_ROOT = BASE_DIR / 'staticfiles'
   ```
4. Collect static assets:
   ```bash
   python manage.py collectstatic --noinput
   ```

---

## 3. Run Gunicorn WSGI Server

In a Linux/Unix environment, run the WSGI application server with `gunicorn`:

```bash
pip install gunicorn
gunicorn resumeats.wsgi:application --bind 0.0.0.0:8000 --workers 4
```

---

## 4. Reverse Proxy with Nginx

Configure Nginx to serve the `frontend/dist/` static files and reverse-proxy `/api/` requests to Gunicorn on port 8000:

```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        root /var/www/resume-ats/frontend/dist;
        try_files $uri $uri/ /index.html;
    }

    location /api/ {
        proxy_pass http://127.0.0.1:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    location /media/ {
        alias /var/www/resume-ats/backend/media/;
    }
}
```
