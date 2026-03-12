FROM python:3.11-slim
WORKDIR /app
# Copy project metadata and source before installing to support editable install
COPY pyproject.toml /app/
COPY app /app/app
RUN pip install --upgrade pip && pip install -e .
ENV PYTHONUNBUFFERED=1
EXPOSE 8000
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
