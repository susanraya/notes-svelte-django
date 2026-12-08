"""Integration tests for US-003: see a list of all saved notes.

Notes are stored client-side on the device; the backend exposes no endpoint for
note content. These tests confirm, at the level the backend can be tested from,
that the backend is healthy and serves the Svelte app shell the client needs in
order to later render the saved notes list (AC-006) or the empty state
(AC-007). The actual list content and the empty-state message are checked by
the related e2e cases.
"""

import pytest
from django.test import Client


@pytest.mark.django_db
def test_tc006_backend_and_app_shell_ready_before_notes_list_renders(
    client: Client,
) -> None:
    health_response = client.get("/healthz")
    assert health_response.status_code == 200
    assert health_response.json()

    shell_response = client.get("/")
    assert shell_response.status_code == 200
    assert "svelte" in shell_response.content.decode().lower()


@pytest.mark.django_db
def test_tc008_backend_and_app_shell_ready_before_empty_state_renders(
    client: Client,
) -> None:
    health_response = client.get("/healthz")
    assert health_response.status_code == 200
    assert health_response.json()

    shell_response = client.get("/")
    assert shell_response.status_code == 200
    assert "svelte" in shell_response.content.decode().lower()
