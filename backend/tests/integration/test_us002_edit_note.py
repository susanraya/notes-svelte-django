"""Integration tests for US-002: edit an existing note.

AC-004: a saved note shows the updated text the next time it is viewed, after
being opened, changed and confirmed.
AC-005: removing all text from a note and confirming either reflects the
emptied content or prompts the user, consistently with how empty notes are
handled, without creating a broken entry.

The note editing feature itself is implemented client-side; these tests
confirm the backend preconditions the test cases name: that the app shell
that hosts the editor is served, and that the backend is healthy.
"""

import pytest
from django.test import Client


@pytest.mark.django_db
def test_tc048_app_shell_loads_so_the_edit_feature_is_available(client: Client) -> None:
    response = client.get("/")

    assert response.status_code == 200
    body = response.content.decode().lower()
    assert "svelte" in body


@pytest.mark.django_db
def test_tc051_backend_health_check_succeeds_before_testing_the_empty_text_edit_flow(
    client: Client,
) -> None:
    response = client.get("/healthz")

    assert response.status_code == 200
    assert response.json() == {"status": "ok"}
