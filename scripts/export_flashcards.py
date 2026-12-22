#!/usr/bin/env python3
"""Export Kotoba's Anki vocabulary as static card data for the web app."""

import json
import sqlite3
from contextlib import closing
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile

from apply_anki_script_policy import COLLECTION, DEFAULT_PACKAGE, FIELDS, LESSON_TAG


def export_notes(package):
    with ZipFile(package) as archive, TemporaryDirectory() as directory:
        database = Path(directory) / COLLECTION
        database.write_bytes(archive.read(COLLECTION))
        with closing(sqlite3.connect(database)) as db:
            models = json.loads(db.execute("SELECT models FROM col").fetchone()[0])
            vocabulary_models = {
                int(key) for key, model in models.items()
                if tuple(field["name"] for field in model["flds"]) == FIELDS
            }
            notes = []
            for guid, model, tags, fields in db.execute(
                "SELECT guid, mid, tags, flds FROM notes ORDER BY id"
            ):
                if model not in vocabulary_models:
                    continue
                lessons = [int(match[1]) for tag in tags.split() if (match := LESSON_TAG.fullmatch(tag))]
                if len(lessons) != 1:
                    raise ValueError(f"Note {guid} needs one lesson tag.")
                japanese, reading, english, _, _ = fields.split("\x1f")
                notes.append([guid, lessons[0], japanese, reading, english])
    if not notes:
        raise ValueError("The package contains no Kotoba vocabulary notes.")
    return sorted(notes, key=lambda note: note[1])


if __name__ == "__main__":
    output = DEFAULT_PACKAGE.parents[1] / "dist" / "genki-flashcards.json"
    output.write_text(json.dumps(export_notes(DEFAULT_PACKAGE), ensure_ascii=False, separators=(",", ":")) + "\n",
                      encoding="utf-8")
