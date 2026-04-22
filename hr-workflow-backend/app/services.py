import random
from collections import defaultdict, deque
from datetime import datetime, timedelta
from typing import Any
from .models import WorkflowNode, WorkflowEdge, WorkflowPayload, ValidationResult, SimulationStep, SimulationResult
from .data import MESSAGE_TEMPLATES

def _build_adjacency(nodes: list[WorkflowNode], edges: list[WorkflowEdge]):
    node_map: dict[str, WorkflowNode] = {n.id: n for n in nodes}
    adj: dict[str, list[str]] = defaultdict(list)
    in_degree: dict[str, int] = {n.id: 0 for n in nodes}
    for e in edges:
        adj[e.source].append(e.target)
        in_degree[e.target] = in_degree.get(e.target, 0) + 1
    return node_map, adj, in_degree

def _topological_sort(
    node_ids: list[str],
    adj: dict[str, list[str]],
    in_degree: dict[str, int],
) -> tuple[list[str], bool]:
    # Use BFS for topological sort and cycle detection
    in_deg = dict(in_degree)
    queue: deque[str] = deque(nid for nid in node_ids if in_deg.get(nid, 0) == 0)
    order: list[str] = []
    while queue:
        nid = queue.popleft()
        order.append(nid)
        for nb in adj.get(nid, []):
            in_deg[nb] -= 1
            if in_deg[nb] == 0:
                queue.append(nb)
    has_cycle = len(order) != len(node_ids)
    return order, has_cycle

def validate_workflow(payload: WorkflowPayload) -> ValidationResult:
    errors: list[str] = []
    warnings: list[str] = []
    nodes = payload.nodes
    edges = payload.edges

    if not nodes:
        return ValidationResult(valid=False, errors=["Workflow has no nodes."])

    start_nodes = [n for n in nodes if n.type == "start"]
    end_nodes = [n for n in nodes if n.type == "end"]

    if len(start_nodes) == 0:
        errors.append("Workflow must have exactly one Start node.")
    elif len(start_nodes) > 1:
        errors.append(f"Workflow has {len(start_nodes)} Start nodes; only one is allowed.")

    if len(end_nodes) == 0:
        errors.append("Workflow must have at least one End node.")

    node_ids = {n.id for n in nodes}
    for e in edges:
        if e.source not in node_ids:
            errors.append(f"Edge references unknown source node '{e.source}'.")
        if e.target not in node_ids:
            errors.append(f"Edge references unknown target node '{e.target}'.")

    node_map, adj, in_degree = _build_adjacency(nodes, edges)
    _, has_cycle = _topological_sort(list(node_ids), adj, in_degree)
    if has_cycle:
        errors.append("Workflow contains a cycle.")

    if start_nodes and not has_cycle:
        start_id = start_nodes[0].id
        visited: set[str] = set()
        queue: deque[str] = deque([start_id])
        while queue:
            nid = queue.popleft()
            if nid in visited:
                continue
            visited.add(nid)
            for nb in adj.get(nid, []):
                queue.append(nb)

        unreachable = node_ids - visited
        if unreachable:
            names = [node_map[nid].data.get("title", nid) for nid in unreachable]
            errors.append(f"Unreachable nodes: {', '.join(names)}.")

    for n in nodes:
        if n.type == "start" and n.id in {e.target for e in edges}:
            warnings.append("Start node should not have incoming connections.")
        if n.type == "end" and n.id in {e.source for e in edges}:
            warnings.append("End node should not have outgoing connections.")
        if n.type == "task" and not n.data.get("title"):
            warnings.append(f"Task node '{n.id}' is missing a title.")

    return ValidationResult(valid=len(errors) == 0, errors=errors, warnings=warnings)

def simulate_workflow(payload: WorkflowPayload) -> SimulationResult:
    validation = validate_workflow(payload)
    if not validation.valid:
        return SimulationResult(success=False, steps=[], errors=validation.errors)

    node_map, adj, in_degree = _build_adjacency(payload.nodes, payload.edges)
    order, _ = _topological_sort(
        [n.id for n in payload.nodes], adj, in_degree
    )

    steps: list[SimulationStep] = []
    current_time = datetime.now()

    for nid in order:
        node = node_map[nid]
        data = node.data
        title = data.get("title", data.get("endMessage", node.type.capitalize()))
        template = MESSAGE_TEMPLATES.get(node.type, "Processing: {title}")

        status = "success"
        if node.type == "approval":
            threshold = data.get("autoApproveThreshold", 0)
            if threshold and random.random() * 100 < float(threshold):
                status = "warning"
                template = "Auto-approved (within threshold): {title}"

        try:
            message = template.format(**{**data, "title": title})
        except KeyError:
            message = f"Processing node: {title}"

        steps.append(
            SimulationStep(
                nodeId=nid,
                nodeType=node.type,
                title=title,
                status=status,
                message=message,
                timestamp=current_time.isoformat(),
            )
        )
        current_time += timedelta(seconds=random.randint(2, 15))

    return SimulationResult(success=True, steps=steps, errors=[])
