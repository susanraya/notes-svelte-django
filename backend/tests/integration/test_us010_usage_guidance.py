"""Integration tests for US-010: see short in-app usage guidance.

AC-020: when looking for help or guidance, brief in-app text explains how to
create, find and delete notes and that notes are stored only in this browser
on this device and are lost if browser data is cleared. This test proves the
SPA shell that hosts that in-app guidance text is served correctly, which is
required before any guidance can appear.
"""

import pytest
from django.test import Client


@pytest.mark.django_db
def test_tc029_app_shell_loads_successfully_so_guidance_can_be_shown(client: Client) -> None:
    response = client.get("/")

    assert response.status_code == 200
    body = response.content.decode().lower()
    assert "svelte" in body
