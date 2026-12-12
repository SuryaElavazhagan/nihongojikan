#!/usr/bin/env python3
"""Apply Kotoba's script policy to an Anki vocabulary package in place or to a copy."""

import argparse
import hashlib
import json
import re
import sqlite3
import time
import unicodedata
from contextlib import closing
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile


KANA_ONLY_THROUGH_LESSON = 9
DEFAULT_PACKAGE = Path(__file__).resolve().parents[1] / "n4" / "genki-1-vocabulary.apkg"
FIELDS = ("Japanese", "Reading", "English", "Lesson", "Section")
KANA_READING = re.compile(r"[ぁ-ゖァ-ヺゝゞヽヾー・〜～、。！？!?（）()／/\s]+")
LESSON_TAG = re.compile(r"genki_i::lesson_(\d+)")
READING_HTML = '<div class="reading" lang="ja">{{Reading}}</div>'
OPTIONAL_READING = "{{#Reading}}" + READING_HTML + "{{/Reading}}"
COLLECTION = "collection.anki2"


def has_kanji(text):
    return any(
        char in "々〆〻"
        or unicodedata.name(char, "").startswith(("CJK UNIFIED IDEOGRAPH", "CJK COMPATIBILITY IDEOGRAPH"))
        for char in text
    )


def kana_note(fields, tags):
    japanese, reading, english, lesson, section = fields
    kana = unicodedata.normalize("NFC", reading or japanese)
    if not KANA_READING.fullmatch(kana) or any(has_kanji(field) for field in (english, lesson, section)):
        raise ValueError(f"Provide a kana reading and kana-only cues for {lesson}: {japanese}")
    if "kana_only" not in tags:
        tags.append("kana_only")
    return [kana, "", english, lesson, section]


def update_collection(db):
    (serialized_models,) = db.execute("SELECT models FROM col").fetchone()
    models = json.loads(serialized_models)
    vocabulary_models = {
        int(key): model for key, model in models.items()
        if tuple(field["name"] for field in model["flds"]) == FIELDS
    }
    if not vocabulary_models:
        raise ValueError("The package has no Kotoba vocabulary note type.")

    updated = 0
    now = int(time.time())
    for note_id, model_id, modified, tag_text, field_text in db.execute(
        "SELECT id, mid, mod, tags, flds FROM notes ORDER BY id"
    ):
        if model_id not in vocabulary_models:
            continue
        tags = tag_text.split()
        lessons = [int(match[1]) for tag in tags if (match := LESSON_TAG.fullmatch(tag))]
        if len(lessons) != 1:
            raise ValueError(f"Note {note_id} needs one genki_i::lesson_NN tag.")
        fields = field_text.split("\x1f")
        if lessons[0] > KANA_ONLY_THROUGH_LESSON:
            japanese, reading, *_ = fields
            if has_kanji(japanese) and not KANA_READING.fullmatch(reading):
                raise ValueError(f"Provide a kana reading for {japanese} in lesson {lessons[0]}.")
            continue

        fields = kana_note(fields, tags)
        new_fields = "\x1f".join(fields)
        new_tags = " " + " ".join(tags) + " "
        if (new_fields, new_tags) != (field_text, tag_text):
            checksum = int(hashlib.sha1(fields[0].encode()).hexdigest()[:8], 16)
            db.execute(
                "UPDATE notes SET flds=?, tags=?, sfld=?, csum=?, mod=?, usn=-1 WHERE id=?",
                (new_fields, new_tags, fields[0], checksum, max(now, modified + 1), note_id),
            )
            updated += 1

    model_changed = False
    for model in vocabulary_models.values():
        css = model["css"]
        model["css"] = "".join(line for line in css.splitlines(keepends=True)
                               if not line.startswith(".forms[data-lesson="))
        changed = css != model["css"]
        for template in model["tmpls"]:
            for field in ("qfmt", "afmt"):
                markup = template[field]
                if OPTIONAL_READING not in markup and READING_HTML in markup:
                    template[field] = markup.replace(READING_HTML, OPTIONAL_READING)
                    changed = True
        if changed:
            model["mod"] = max(now, model["mod"] + 1)
            model["usn"] = -1
            model_changed = True

    if model_changed or updated:
        db.execute("UPDATE col SET models=?, mod=max(mod+1, ?)", (json.dumps(models), now * 1000))
    return updated


def apply_policy(source, destination):
    with TemporaryDirectory(dir=destination.parent) as tmp:
        directory = Path(tmp)
        database = directory / COLLECTION
        output = directory / destination.name
        with ZipFile(source) as original:
            if COLLECTION not in original.namelist():
                raise ValueError("Export the Anki deck with legacy compatibility enabled.")
            database.write_bytes(original.read(COLLECTION))
            with closing(sqlite3.connect(database)) as db, db:
                updated = update_collection(db)
            with ZipFile(output, "w") as package:
                for member in original.infolist():
                    contents = database.read_bytes() if member.filename == COLLECTION else original.read(member)
                    package.writestr(member, contents)
        output.replace(destination)
    return updated


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", nargs="?", type=Path, default=DEFAULT_PACKAGE)
    parser.add_argument("destination", nargs="?", type=Path, help="Defaults to updating the source package.")
    args = parser.parse_args()
    print(f"Updated {apply_policy(args.source, args.destination or args.source)} notes.")
