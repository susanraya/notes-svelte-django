"""Integration tests for US-008: use the app on mobile and desktop browsers.

The responsive layout itself is proven at the e2e level (cases C2 and C5). The
app shell served by the backend is identical for every device: these tests
confirm, at the integration level, that the server returns the SPA shell with
status 200 regardless of the requesting browser's User-Agent, for both a
mobile and a desktop signature.
"""

import pytest
from django.test import Client

MOBILE_USER_AGENT = (
    "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 "
    "(KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"
)

DESKTOP_USER_AGENT = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/120.0 Safari/537.36"
)


@pytest.mark.django_db
def test_tc010_app_shell_loads_for_a_mobile_browser_request(client: Client) -> None:
    response = client.get("/", HTTP_USER_AGENT=MOBILE_USER_AGENT)

    assert response.status_code == 200
    assert "svelte" in response.content.decode().lower()


@pytest.mark.django_db
def test_tc013_app_shell_loads_for_a_desktop_browser_request(client: Client) -> None:
    response = client.get("/", HTTP_USER_AGENT=DESKTOP_USER_AGENT)

    assert response.status_code == 200
    assert "svelte" in response.content.decode().lower()
