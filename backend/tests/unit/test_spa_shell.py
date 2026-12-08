"""Unit tests for US-009: open the app with no login, account or payment step.

AC-019: the app shell is served directly, with nothing between the browser and
using every feature -- no sign-in, account creation, payment or billing step.
"""

import pytest
from django.test import Client


@pytest.mark.django_db
def test_ac019_serves_app_shell_with_no_auth_header(client: Client) -> None:
    """A plain, unauthenticated GET / gets the app shell straight away."""
    response = client.get("/")

    assert response.status_code == 200
    assert "svelte" in response.content.decode().lower()


@pytest.mark.django_db
def test_ac019_app_shell_has_no_redirect_to_login_or_signup(client: Client) -> None:
    """Nothing about the response points the browser at a login, sign-up, or billing step."""
    response = client.get("/")

    assert response.status_code == 200
    assert not response.has_header("Location")
    body = response.content.decode().lower()
    for term in ("login", "sign up", "sign-up", "signup", "payment", "billing", "checkout"):
        assert term not in body


@pytest.mark.django_db
def test_ac019_app_shell_is_identical_for_every_caller(client: Client) -> None:
    """Two unrelated requests, with no session shared between them, get the same shell: NFR-006."""
    first = client.get("/")
    second = Client().get("/")

    assert first.status_code == second.status_code == 200
    assert first.content == second.content


@pytest.mark.django_db
def test_ac019_healthz_requires_no_authentication(client: Client) -> None:
    """The health check that backs the whole no-login service also needs no sign-in."""
    response = client.get("/healthz")

    assert response.status_code == 200
    assert response.json() == {"status": "ok"}
