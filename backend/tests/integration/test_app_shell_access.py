"""Integration tests for US-009: open the app without logging in or paying.

AC-019: no sign-in, account creation, payment or billing step is required
before a first-time user can use the app. These tests confirm the backend
serves the app shell (and reports healthy) with no authentication of any
kind involved.
"""

import pytest
from django.test import Client


@pytest.mark.django_db
def test_tc001_app_shell_loads_with_no_authentication_required(client: Client) -> None:
    response = client.get("/")

    assert response.status_code == 200
    body = response.content.decode().lower()
    assert "svelte" in body

    # No redirect to a login or sign-up page, and no payment/billing step indicated.
    assert response.status_code != 302
    location = response.get("Location", "")
    assert "login" not in location.lower()
    assert "signup" not in location.lower()
    assert "sign-up" not in location.lower()
    assert "sign-in" not in location.lower()
    assert "payment" not in location.lower()
    assert "billing" not in location.lower()
    assert "login" not in body
    assert "sign up" not in body
    assert "sign-up" not in body
    assert "sign in" not in body
    assert "payment" not in body
    assert "billing" not in body

    response_again = client.get("/")
    assert response_again.status_code == 200
    assert response_again.get("Location", "") == ""


@pytest.mark.django_db
def test_tc002_health_check_works_with_no_authentication(client: Client) -> None:
    response = client.get("/healthz")

    assert response.status_code == 200
    assert response.json() == {"status": "ok"}
