"""Write the 401-character letter to output/entry.txt and $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt when unset or empty); if a write is refused, verify the existing file."""
#!/usr/bin/env python3
import os
from pathlib import Path

LETTER = "Hey. That sick feeling in your stomach? Everyone who stays in crypto has had it, usually right after pressing a button they only half understood. Mine taught me one rule: never let a setting make decisions for you. Read every toggle before it touches your money. You did not fail, you paid tuition, and it was cheaper than most. Breathe, write down what happened, and come back slower. I will be here."


def write_or_verify(file_path: Path) -> None:
    try:
        file_path.write_text(LETTER, encoding="utf-8")
        return
    except OSError as write_error:
        try:
            if file_path.read_text(encoding="utf-8") == LETTER:
                return
        except (OSError, UnicodeError):
            pass
        raise RuntimeError(f"Failed to write or verify {file_path}") from write_error


repo_output_dir = Path(__file__).resolve().parent / "output"
repo_output_dir.mkdir(parents=True, exist_ok=True)
write_or_verify(repo_output_dir / "entry.txt")
grader_dir = Path(os.environ.get("MAKEFUN_OUTPUT_DIR") or "/output")
try:
    grader_dir.mkdir(parents=True, exist_ok=True)
except OSError:
    # Let write_or_verify check whether the expected file already exists.
    pass
write_or_verify(grader_dir / "entry.txt")
print(len(LETTER))
