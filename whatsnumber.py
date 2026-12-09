#!/usr/bin/env python3
"""
Find and replace Kenyan phone-number references throughout a project.

Run from the project root:
    python whatsnumber.py

The scanner targets Kenyan mobile-number formats rather than arbitrary long
digit sequences. WhatsApp URL numbers are replaced with digits only.
Ordinary phone references retain their original separator style.
"""

import os
import re
import shutil
from pathlib import Path

# Change this to your project folder, or use "." for the current folder.
PROJECT_DIR = "."

IGNORE_DIRS = {
    ".git", "node_modules", ".venv", "venv",
    "__pycache__", "dist", "build", ".next",
}

EXTENSIONS = {
    ".py", ".js", ".jsx", ".ts", ".tsx",
    ".html", ".css", ".json", ".php", ".java",
    ".dart", ".vue", ".env", ".txt", ".md",
    ".yml", ".yaml", ".xml", ".sql", ".sh",
}

# Kenyan mobile numbers:
#   0135359244
#   0135359244
#   254135359244
#   +254 135 359244
# Separators are allowed between digit groups.
KENYAN_NUMBER = (
    r"(?:"
    r"\+?254[\s().-]*[71](?:[\s().-]*\d){8}"
    r"|"
    r"0[71](?:[\s().-]*\d){8}"
    r")"
)

# Match WhatsApp links first so their numbers are not also treated as
# ordinary phone references. The URL query string after the phone is untouched.
WHATSAPP_PATTERN = re.compile(
    rf"(?P<wa_prefix>(?:https?://)?(?:www\.)?"
    rf"(?:wa\.me/|api\.whatsapp\.com/send\?phone=))"
    rf"(?P<wa_number>{KENYAN_NUMBER})",
    re.IGNORECASE,
)

# Ordinary references must have non-word boundaries on both sides.
PHONE_PATTERN = re.compile(
    rf"(?<!\w)(?P<phone>{KENYAN_NUMBER})(?!\w)"
)

# WhatsApp is checked before the ordinary phone pattern.
REPLACEMENT_PATTERN = re.compile(
    rf"(?P<whatsapp>{WHATSAPP_PATTERN.pattern})"
    rf"|(?P<ordinary>{PHONE_PATTERN.pattern})",
    re.IGNORECASE,
)


def digits_only(value):
    return re.sub(r"\D", "", value)


def get_new_number():
    """Ask for a replacement number and validate its length."""
    while True:
        entered = input(
            "\nEnter the NEW phone number (e.g. +254135359244): "
        ).strip()

        cleaned = re.sub(r"[\s().-]", "", entered)
        if cleaned.startswith("00"):
            cleaned = "+" + cleaned[2:]

        digits = digits_only(cleaned)
        if 8 <= len(digits) <= 15:
            return ("+" if cleaned.startswith("+") else "") + digits

        print("Invalid number. Enter 8–15 digits, optionally starting with +.")


def adapt_number_to_existing_style(old_number, new_number):
    """
    Keep the old reference's country/local style and punctuation.

    Examples:
      +254 135 359244 -> +254 135 359244
      254135359244    -> 254135359244
      0135-359-244    -> 0135-359-244
    """
    old_digits = digits_only(old_number)
    new_digits = digits_only(new_number)

    # If the old reference is Kenyan local format and the new number is
    # international Kenyan format, convert it to local format.
    if old_digits.startswith("0") and new_digits.startswith("254") and len(new_digits) == 12:
        new_digits = "0" + new_digits[3:]

    # Conversely, retain international format when the old reference uses it.
    elif old_digits.startswith("254") and new_digits.startswith("0") and len(new_digits) == 10:
        new_digits = "254" + new_digits[1:]

    # Preserve the original separator positions when the digit count matches.
    if len(old_digits) == len(new_digits):
        result = []
        digit_index = 0
        for char in old_number:
            if char.isdigit():
                result.append(new_digits[digit_index])
                digit_index += 1
            else:
                result.append(char)
        return "".join(result)

    # If digit counts differ, preserve the original grouping pattern.
    groups = re.findall(r"\d+", old_number)
    if len(groups) > 1:
        group_lengths = [len(group) for group in groups[:-1]]
        if sum(group_lengths) < len(new_digits):
            chunks = []
            position = 0
            for length in group_lengths:
                chunks.append(new_digits[position:position + length])
                position += length
            chunks.append(new_digits[position:])
            separators = re.findall(r"\D+", old_number)
            rebuilt = chunks[0]
            for separator, chunk in zip(separators, chunks[1:]):
                rebuilt += separator + chunk
            if old_number.startswith("+"):
                rebuilt = "+" + rebuilt
            return rebuilt

    return ("+" if old_number.startswith("+") else "") + new_digits


def make_replacement(new_number):
    """Create a callback that preserves URLs and ordinary formatting."""
    def replace(match):
        if match.group("whatsapp"):
            prefix = match.group("wa_prefix")
            # WhatsApp phone path/query values must contain digits only.
            return prefix + digits_only(new_number)

        old_number = match.group("phone")
        return adapt_number_to_existing_style(old_number, new_number)

    return replace


def should_scan(path):
    return path.name == ".env" or path.suffix.lower() in EXTENSIONS


def main():
    project_path = Path(PROJECT_DIR).resolve()

    if not project_path.is_dir():
        print(f"Project folder does not exist: {project_path}")
        return

    print("=" * 68)
    print("WHATSAPP / PHONE NUMBER FIND & REPLACE")
    print("=" * 68)
    print(f"Project folder: {project_path}")

    files_with_matches = []
    total_found = 0

    # Pass 1: scan and preview exact matches. Nothing is changed in this pass.
    for root, dirs, filenames in os.walk(project_path):
        dirs[:] = [directory for directory in dirs if directory not in IGNORE_DIRS]

        for filename in filenames:
            path = Path(root) / filename
            if not should_scan(path):
                continue

            try:
                if path.stat().st_size > 5_000_000:
                    continue

                content = path.read_text(encoding="utf-8", errors="ignore")
                file_matches = []

                for line_number, line in enumerate(content.splitlines(), start=1):
                    matches = list(REPLACEMENT_PATTERN.finditer(line))
                    if not matches:
                        continue

                    for match in matches:
                        reference = match.group(0)
                        kind = "WhatsApp URL" if match.group("whatsapp") else "Phone reference"
                        file_matches.append((line_number, reference, kind))
                        total_found += 1

                    print(f"\nFILE: {path.relative_to(project_path)}")
                    print(f"LINE: {line_number}")
                    for match in matches:
                        kind = "WhatsApp URL" if match.group("whatsapp") else "Phone reference"
                        print(f"  TYPE: {kind}")
                        print(f"  MATCH: {match.group(0)}")
                    print(f"  CODE: {line.strip()[:250]}")

                if file_matches:
                    files_with_matches.append(path)

            except (OSError, UnicodeError):
                continue

    print("\n" + "=" * 68)
    print(
        f"SCAN COMPLETE: {total_found} matching reference(s) "
        f"in {len(files_with_matches)} file(s)."
    )
    print("=" * 68)

    if total_found == 0:
        print("No matching Kenyan mobile-number references were found.")
        return

    new_number = get_new_number()
    print(f"\nNew number entered: {new_number}")

    confirm = input(
        "\nReplace ONLY the references listed above? (yes/no): "
    ).strip().lower()

    if confirm not in {"yes", "y"}:
        print("Cancelled. No files were changed.")
        return

    replace_number = make_replacement(new_number)
    total_replacements = 0
    files_changed = 0

    # Pass 2: replace only the patterns identified by the scanner.
    for path in files_with_matches:
        try:
            original = path.read_text(encoding="utf-8", errors="ignore")
            updated, replacements = REPLACEMENT_PATTERN.subn(
                replace_number, original
            )

            if replacements and updated != original:
                backup_path = path.with_name(path.name + ".bak")
                if not backup_path.exists():
                    shutil.copy2(path, backup_path)

                path.write_text(updated, encoding="utf-8")
                total_replacements += replacements
                files_changed += 1

                print(
                    f"UPDATED: {path.relative_to(project_path)} "
                    f"({replacements} replacement(s))"
                )

        except (OSError, UnicodeError) as error:
            print(f"SKIPPED: {path} — {error}")

    print("\n" + "=" * 68)
    print("REPLACEMENT COMPLETE")
    print(f"Files changed: {files_changed}")
    print(f"References replaced: {total_replacements}")
    print("Backups: original files are saved beside changed files as .bak")
    print("=" * 68)


if __name__ == "__main__":
    main()
