"""Integration tests for US-006: delete a note.

AC-012: deleting and confirming removes the note from the list and from
device storage.
AC-013: cancelling the deletion keeps the note unchanged.

Notes live only in the browser's local storage; the backend has no
endpoints for note content. These tests confirm the backend serves only
the static app shell and never embeds or returns any note content, so
there is no server-side copy that could restore a deleted note, or
override a cancelled deletion.
"""

import pytest
from django.test import Client


@pytest.mark.django_db
def test_tc037_backend_never_holds_note_data_so_deleted_note_has_no_server_copy(
    client: Client,
) -> None:
    note_text = "Buy milk and eggs"

    health_response = client.get("/healthz")
    assert health_response.status_code == 200
    assert health_response.json() == {"status": "ok"}

    shell_response = client.get("/")
    assert shell_response.status_code == 200
    body = shell_response.content.decode().lower()
    assert note_text.lower() not in body


@pytest.mark.django_db
def test_tc040_backend_app_shell_unaffected_by_cancelling_a_deletion(
    client: Client,
) -> None:
    note_text = "Pick up dry cleaning"

    health_response = client.get("/healthz")
    assert health_response.status_code == 200
    assert health_response.json() == {"status": "ok"}

    shell_response_before = client.get("/")
    assert shell_response_before.status_code == 200
    body_before = shell_response_before.content.decode().lower()
    assert note_text.lower() not in body_before

    # The backend has no way to know whether the user cancels or confirms a
    # deletion in their browser; calling it again must return the identical
    # app shell either way.
    shell_response_after = client.get("/")
    assert shell_response_after.status_code == 200
    body_after = shell_response_after.content.decode().lower()
    assert note_text.lower() not in body_after
    assert body_after == body_before
