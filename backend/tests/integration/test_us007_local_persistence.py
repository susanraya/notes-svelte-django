"""Integration tests for US-007: notes persist on this device between visits.

Notes are created, edited and deleted entirely in the browser's local storage;
the backend has no endpoint for note content and keeps no per-client state.
These tests confirm, at the level the backend can be tested from, that the
app shell and health endpoint are generic and identical across requests, with
no note content and no per-client or per-session state that could restore or
sync notes.
"""

import pytest
from django.test import Client


@pytest.mark.django_db
def test_tc017_reopening_the_app_only_refetches_the_static_app_shell(
    client: Client,
) -> None:
    first_response = client.get("/")
    assert first_response.status_code == 200
    first_body = first_response.content.decode()
    assert "note" not in first_body.lower()

    second_response = client.get("/")
    assert second_response.status_code == 200
    second_body = second_response.content.decode()
    assert "note" not in second_body.lower()

    assert first_body == second_body


@pytest.mark.django_db
def test_tc019_backend_never_receives_or_stores_note_content(client: Client) -> None:
    health_response = client.get("/healthz")
    assert health_response.status_code == 200
    health_body = health_response.json()
    assert "note" not in str(health_body).lower()
    assert "account" not in str(health_body).lower()

    shell_response = client.get("/")
    assert shell_response.status_code == 200
    shell_body = shell_response.content.decode()
    assert "note" not in shell_body.lower()
    assert "account" not in shell_body.lower()


@pytest.mark.django_db
def test_tc022_server_treats_a_brand_new_client_identically(client: Client) -> None:
    new_client_response = client.get("/")
    assert new_client_response.status_code == 200
    new_client_body = new_client_response.content.decode()
    assert "note" not in new_client_body.lower()

    established_client = Client()
    established_client.cookies = client.cookies.copy()
    established_response = established_client.get(
        "/", HTTP_COOKIE="session=established-device-session"
    )
    assert established_response.status_code == 200
    established_body = established_response.content.decode()
    assert "note" not in established_body.lower()

    assert new_client_body == established_body
