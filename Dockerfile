# TRIVISTA Jadagam portal: web site, API and PDF generator in one container.
FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 \
    PRODUCTION=1 CHROME_PATH=/usr/bin/chromium PORT=8000

# Chromium renders the Tamil PDF; tzdata gives historical time zones.
RUN apt-get update \
 && apt-get install -y --no-install-recommends chromium tzdata build-essential \
 && rm -rf /var/lib/apt/lists/*

WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir --upgrade pip setuptools wheel \
 && pip install --no-cache-dir -r requirements.txt \
 && apt-get purge -y build-essential && apt-get autoremove -y

COPY engine ./engine
COPY api ./api
COPY web ./web

RUN useradd --create-home app && chown -R app /app
USER app

EXPOSE 8000
HEALTHCHECK --interval=30s --timeout=5s CMD python -c "import os,urllib.request;urllib.request.urlopen('http://127.0.0.1:%s/healthz' % os.environ.get('PORT','8000'))"
CMD ["sh", "-c", "uvicorn api.main:app --host 0.0.0.0 --port ${PORT} --workers ${WORKERS:-1} --proxy-headers --forwarded-allow-ips='*'"]
