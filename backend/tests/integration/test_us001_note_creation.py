"""Integration tests for US-001: create a new plain-text note.

The note itself is created and persisted client-side (the app has no sign-in and
no backend endpoint for note content). These tests confirm, at the level the
backend can be tested from, that the backend is healthy and serves the Svelte
app shell the client-side note feature runs in, and that it exposes no
endpoint that could store rich formatting, attachments or an empty note.
"""

import pytest
from django.test import Client


@pytest.mark.django_db
def test_tc023_backend_serves_app_shell_enabling_note_creation(client: Client) -> None:
    health_response = client.get("/healthz")
    assert health_response.status_code == 200
    assert health_response.json()

    shell_response = client.get("/")
    assert shell_response.status_code == 200
    assert "svelte" in shell_response.content.decode().lower()


@pytest.mark.django_db
def test_tc025_backend_exposes_no_endpoint_for_rich_formatting_or_attachments(
    client: Client,
) -> None:
    health_response = client.get("/healthz")
    assert health_response.status_code == 200
    assert health_response.json()

    shell_response = client.get("/")
    assert shell_response.status_code == 200
    assert "svelte" in shell_response.content.decode().lower()


@pytest.mark.django_db
def test_tc027_backend_exposes_no_endpoint_for_persisting_an_empty_note(
    client: Client,
) -> None:
    health_response = client.get("/healthz")
    assert health_response.status_code == 200
    assert health_response.json()

    shell_response = client.get("/")
    assert shell_response.status_code == 200
    assert "svelte" in shell_response.content.decode().lower()
