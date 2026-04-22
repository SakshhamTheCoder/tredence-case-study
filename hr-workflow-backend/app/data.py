AUTOMATIONS = [
    {"id": "send_email", "label": "Send Email", "params": ["to", "subject", "body"]},
    {"id": "generate_doc", "label": "Generate Document", "params": ["template", "recipient"]},
    {"id": "schedule_meeting", "label": "Schedule Meeting", "params": ["attendees", "date", "time"]},
    {"id": "update_hris", "label": "Update HRIS Record", "params": ["employeeId", "field", "value"]},
    {"id": "send_slack", "label": "Send Slack Notification", "params": ["channel", "message"]},
    {"id": "create_ticket", "label": "Create Support Ticket", "params": ["title", "priority", "assignee"]},
    {"id": "run_background_check", "label": "Run Background Check", "params": ["candidateId", "level"]},
    {"id": "provision_access", "label": "Provision System Access", "params": ["userId", "systems", "role"]},
]

MESSAGE_TEMPLATES: dict[str, str] = {
    "start": "Workflow initiated: {title}",
    "task": "Task assigned to {assignee}: {title}",
    "approval": "Awaiting approval from {approverRole}: {title}",
    "automated": "Executing automated action: {title}",
    "end": "Workflow completed: {endMessage}",
}
