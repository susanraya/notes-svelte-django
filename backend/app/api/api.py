"""Views for API.

Endpoints the approved API spec declares without naming a component that owns them.

Every view is a stub returning a placeholder. The shape comes from the approved
API spec; the behaviour does not exist yet.
"""

from pathlib import Path

from drf_spectacular.types import OpenApiTypes
from drf_spectacular.utils import extend_schema
from rest_framework.decorators import api_view, renderer_classes
from rest_framework.renderers import BaseRenderer
from rest_framework.request import Request
from rest_framework.response import Response

# The app shell markup, read once at import time. No sign-in, account, payment or
# billing step sits anywhere between this response and the browser: AC-019.
_APP_SHELL_PATH = Path(__file__).resolve().parent.parent / "app_shell.html"
_APP_SHELL_HTML = _APP_SHELL_PATH.read_text(encoding="utf-8")


class _HTMLRenderer(BaseRenderer):
    """Renders the app shell as plain HTML instead of the API's default JSON."""

    media_type = "text/html"
    format = "html"

    def render(self, data, accepted_media_type=None, renderer_context=None):
        return data


@extend_schema(methods=["GET"], operation_id="get_healthz", responses=OpenApiTypes.OBJECT)
@api_view(["GET"])
def healthz(request: Request) -> Response:
    """GET: Liveness/health check for the Django delivery service. Returns a simple status payload; touches no note data."""
    return Response({"status": "ok"})


@extend_schema(methods=["GET"], operation_id="get_root", responses=OpenApiTypes.STR)
@api_view(["GET"])
@renderer_classes([_HTMLRenderer])
def root(request: Request) -> Response:
    """GET: Serves the built Svelte SPA app shell to the browser. All note features run client-side after load.

    No sign-in, account creation or payment step gates this response or anything
    the client does afterwards (AC-019, NFR-004, NFR-006): the app is single-user
    and the shell is handed over unconditionally to every request.
    """
    return Response(_APP_SHELL_HTML, content_type="text/html")
