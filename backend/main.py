"""FastAPI app for Synapse (MVP backend).

Endpoints (BRIEF.md sec. 6):
  POST /analyze                       -> { prompt_id, tokens, logit_lens, next_token_topk, trajectories, entropy }
  GET  /attention/{layer}/{head}      -> one head's [seq x seq] pattern (lazy)
  GET  /health                        -> { ok }; the page calls it to wake a sleeping instance

The model singleton loads at import (via extract -> model), i.e. at startup.
"""

import os

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

import extract

app = FastAPI(title="Synapse", description="Watch a transformer think (GPT-2 small).")

# The frontend is served from another origin: the Vite dev server locally, the
# hosted site in production (ALLOWED_ORIGINS, comma separated).
ORIGINS = os.environ.get("ALLOWED_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173")
app.add_middleware(
    CORSMiddleware,
    allow_origins=ORIGINS.split(","),
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)


class AnalyzeRequest(BaseModel):
    # Longer prompts are cut to extract.MAX_TOKENS anyway; this bounds the request.
    prompt: str = Field(max_length=1000)


@app.get("/health")
def health():
    return {"ok": True}


@app.post("/analyze")
def analyze(req: AnalyzeRequest):
    if not req.prompt.strip():
        raise HTTPException(status_code=400, detail="prompt must not be empty")
    return extract.analyze(req.prompt)


@app.get("/attention/{layer}/{head}")
def attention(layer: int, head: int, prompt_id: str):
    try:
        pattern = extract.get_attention(prompt_id, layer, head)
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
    return {"layer": layer, "head": head, "pattern": pattern}
