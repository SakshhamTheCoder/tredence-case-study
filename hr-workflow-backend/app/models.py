from pydantic import BaseModel
from typing import Any

class WorkflowNode(BaseModel):
    id: str
    type: str
    data: dict[str, Any]
    position: dict[str, float] | None = None

class WorkflowEdge(BaseModel):
    id: str
    source: str
    target: str
    sourceHandle: str | None = None
    targetHandle: str | None = None

class WorkflowPayload(BaseModel):
    nodes: list[WorkflowNode]
    edges: list[WorkflowEdge]

class ValidationResult(BaseModel):
    valid: bool
    errors: list[str]
    warnings: list[str] = []

class SimulationStep(BaseModel):
    nodeId: str
    nodeType: str
    title: str
    status: str
    message: str
    timestamp: str

class SimulationResult(BaseModel):
    success: bool
    steps: list[SimulationStep]
    errors: list[str]
