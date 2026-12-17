"""Serwer MCP domowej biblioteki (dane w biblioteka.json)."""

import json

from mcp.server.fastmcp import FastMCP
from mcp.types import ToolAnnotations

mcp = FastMCP("biblioteka", log_level="WARNING")

from pathlib import Path

DATA_FILE = Path(__file__).with_name("biblioteka.json")
STATUSES = {"przeczytana", "w trakcie", "do przeczytania"}
READ_ONLY = ToolAnnotations(readOnlyHint=True)
WRITE = ToolAnnotations(readOnlyHint=False, destructiveHint=False)


def _read_books() -> list[dict]:
    try:
        with DATA_FILE.open(encoding="utf-8") as file:
            books = json.load(file)
    except FileNotFoundError as error:
        raise ValueError(f"Nie znaleziono pliku danych: {DATA_FILE.name}") from error
    except json.JSONDecodeError as error:
        raise ValueError(f"Plik {DATA_FILE.name} nie zawiera poprawnego JSON-a") from error
    if not isinstance(books, list):
        raise ValueError(f"Plik {DATA_FILE.name} powinien zawierać listę książek")
    return books


def _write_books(books: list[dict]) -> None:
    with DATA_FILE.open("w", encoding="utf-8") as file:
        json.dump(books, file, ensure_ascii=False, indent=1)


def _validate_status(status: str) -> None:
    if status not in STATUSES:
        allowed = ", ".join(sorted(STATUSES))
        raise ValueError(f"Nieprawidłowy status {status!r}. Dozwolone: {allowed}")


def _validate_rating(rating: int | None) -> None:
    if rating is not None and rating not in range(1, 6):
        raise ValueError("Ocena musi być liczbą całkowitą od 1 do 5 albo wartością null")


def _find_book(books: list[dict], book_id: int) -> dict:
    for book in books:
        if book.get("id") == book_id:
            return book
    raise ValueError(f"Nie znaleziono książki o id={book_id}")


@mcp.tool(annotations=READ_ONLY)
def search_books(query: str) -> list[dict]:
    """Wyszukuje książki po fragmencie tytułu lub nazwiska autora."""
    normalized_query = query.casefold().strip()
    if not normalized_query:
        raise ValueError("Fraza wyszukiwania nie może być pusta")
    return [
        book
        for book in _read_books()
        if normalized_query in book["title"].casefold()
        or normalized_query in book["author"].casefold()
    ]


@mcp.tool(annotations=READ_ONLY)
def list_books(status: str | None = None) -> list[dict]:
    """Zwraca wszystkie książki albo książki o podanym statusie."""
    if status is not None:
        _validate_status(status)
    return [book for book in _read_books() if status is None or book["status"] == status]


@mcp.tool(annotations=READ_ONLY)
def get_book(book_id: int) -> dict:
    """Zwraca szczegóły książki o podanym id."""
    return _find_book(_read_books(), book_id)


@mcp.tool(annotations=READ_ONLY)
def library_stats() -> dict:
    """Zwraca liczbę książek według statusu i średnią ocenę ocenionych książek."""
    books = _read_books()
    rated_books = [book["rating"] for book in books if book["rating"] is not None]
    return {
        "total": len(books),
        "by_status": {status: sum(book["status"] == status for book in books) for status in sorted(STATUSES)},
        "average_rating": round(sum(rated_books) / len(rated_books), 2) if rated_books else None,
    }


@mcp.tool(annotations=WRITE)
def add_book(
    title: str,
    author: str,
    year: int,
    genre: str,
    status: str = "do przeczytania",
    rating: int | None = None,
) -> dict:
    """Dodaje książkę. Status musi być jednym z trzech statusów biblioteki, a ocena wynosi 1–5 albo null."""
    if not title.strip() or not author.strip() or not genre.strip():
        raise ValueError("Tytuł, autor i gatunek nie mogą być puste")
    _validate_status(status)
    _validate_rating(rating)
    books = _read_books()
    new_book = {
        "id": max((book["id"] for book in books), default=0) + 1,
        "title": title.strip(),
        "author": author.strip(),
        "year": year,
        "genre": genre.strip(),
        "status": status,
        "rating": rating,
    }
    books.append(new_book)
    _write_books(books)
    return new_book


@mcp.tool(annotations=WRITE)
def update_book(book_id: int, status: str | None = None, rating: int | None = None) -> dict:
    """Zmienia status lub ocenę istniejącej książki i zwraca jej aktualne dane."""
    if status is None and rating is None:
        raise ValueError("Podaj status albo ocenę do zmiany")
    if status is not None:
        _validate_status(status)
    _validate_rating(rating)
    books = _read_books()
    book = _find_book(books, book_id)
    if status is not None:
        book["status"] = status
    if rating is not None:
        book["rating"] = rating
    _write_books(books)
    return book


if __name__ == "__main__":
    mcp.run("stdio")
