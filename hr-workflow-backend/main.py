import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.models import WorkflowPayload, ValidationResult, SimulationResult
from app.data import AUTOMATIONS
from app.services import validate_workflow, simulate_workflow

app = FastAPI(title="HR Workflow Designer API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/automations")
def get_automations():
    return AUTOMATIONS

@app.post("/validate", response_model=ValidationResult)
def validate(payload: WorkflowPayload):
    return validate_workflow(payload)

@app.post("/simulate", response_model=SimulationResult)
def simulate(payload: WorkflowPayload):
    return simulate_workflow(payload)

@app.get("/health")
def health():
    return {"status": "ok"}

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
