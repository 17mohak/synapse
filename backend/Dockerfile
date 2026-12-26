# Synapse API: FastAPI + GPT-2 small, CPU only.
FROM python:3.12-slim

ENV PYTHONUNBUFFERED=1 HF_HOME=/opt/hf
WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir torch==2.12.0 --index-url https://download.pytorch.org/whl/cpu \
 && pip install --no-cache-dir -r requirements.txt

# The weights are part of the image, so starting up downloads nothing.
COPY model.py .
RUN python -c "import model"
ENV HF_HUB_OFFLINE=1 TRANSFORMERS_OFFLINE=1

COPY main.py extract.py logit_lens.py ./
RUN useradd --no-create-home app && chown -R app /opt/hf
USER app

CMD ["sh", "-c", "exec uvicorn main:app --host 0.0.0.0 --port ${PORT:-8080}"]
