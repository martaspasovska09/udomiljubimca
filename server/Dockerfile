# syntax=docker/dockerfile:1

FROM python:3.11-slim AS runtime

WORKDIR /app

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

# Install Python dependencies
COPY server/requirements.txt ./server/requirements.txt
RUN pip install --no-cache-dir -r server/requirements.txt

# Copy application code and JSON DB
COPY server ./server
COPY db.json ./db.json

EXPOSE 5000

CMD ["python", "server/app.py"]

