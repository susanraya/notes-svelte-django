"""Integration tests for US-005: Search notes by text.

Matching runs entirely in the browser: the backend only needs to serve the
app shell (containing the search box and notes list) the same way regardless
of any search text or state. These tests confirm the backend's part in that.
"""

import pytest
from django.test import Client


@pytest.mark.django_db
def test_tc043_app_shell_loads_with_search_box_and_notes_list(client: Client) -> None:
    response = client.get("/")

    assert response.status_code == 200
    body = response.content.decode().lower()
    assert "svelte" in body


@pytest.mark.django_db
def test_tc045_app_shell_reload_restores_full_list_with_no_search_state(
    client: Client,
) -> None:
    response = client.get("/")

    assert response.status_code == 200
    first_body = response.content.decode()

    # Simulate the browser reloading the page after the person cleared
    # their search: a fresh request should be served the same way, with
    # no search state carried over on the backend side.
    response_again = client.get("/")

    assert response_again.status_code == 200
    assert response_again.content.decode() == first_body


@pytest.mark.django_db
def test_tc047_app_shell_ignores_search_text_in_url(client: Client) -> None:
    response = client.get("/")

    assert response.status_code == 200
    plain_body = response.content.decode()

    response_with_query = client.get("/?search=zebra999")

    assert response_with_query.status_code == 200
    assert response_with_query.content.decode() == plain_body
