"""Custom DRF exception handler producing a consistent error envelope.

Every error response has the shape:

    {
        "error": "<human-readable summary>",
        "fields": {"<field>": ["<message>", ...], ...}   # only for validation errors
    }
"""

from rest_framework.views import exception_handler


def api_exception_handler(exc, context):
    response = exception_handler(exc, context)
    if response is None:
        return None

    data = response.data
    payload = {"error": "Request failed."}

    if isinstance(data, dict):
        detail = data.get("detail")
        if detail is not None:
            # Single-message errors (auth failures, not found, throttled, ...)
            payload["error"] = str(detail)
        else:
            # Validation errors keyed by field name
            non_field = data.pop("non_field_errors", None)
            if non_field:
                payload["error"] = str(non_field[0])
            else:
                payload["error"] = "Validation failed."
            if data:
                payload["fields"] = {
                    field: [str(m) for m in (msgs if isinstance(msgs, list) else [msgs])]
                    for field, msgs in data.items()
                }
    elif isinstance(data, list) and data:
        payload["error"] = str(data[0])

    response.data = payload
    return response
