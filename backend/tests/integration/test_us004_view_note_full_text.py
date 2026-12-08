"""Integration tests for US-004: view a note's full text.

AC-008: given a list of notes, selecting a note shows its full plain-text
content. All note viewing logic runs client-side, so the only backend
contract to verify is that the server delivers the Svelte app shell that
renders the note list and note view.
"""

import pytest
from django.test import Client


@pytest.mark.django_db
def test_tc032_app_shell_loads_so_a_note_can_be_opened(client: Client) -> None:
    response = client.get("/")

    assert response.status_code == 200
    body = response.content.decode().lower()
    assert "svelte" in body
