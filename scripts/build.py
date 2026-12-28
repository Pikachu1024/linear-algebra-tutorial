#!/usr/bin/env python3
"""Build html/data.js from content/*.md and questions/*.json.

Usage:
    python3 scripts/build.py
"""
from __future__ import annotations

import html
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTENT_DIR = ROOT / "content"
QUESTIONS_DIR = ROOT / "questions"
OUT_FILE = ROOT / "html" / "data.js"

TOKEN_RE = re.compile(r"\x01(\d+)\x02")
KP_TITLE_RE = re.compile(r"^##\s*知识点\s*(\d+)\s*[｜|：:\-·]\s*(.+?)\s*$", re.M)
TABLE_SEP_RE = re.compile(r"^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?\s*$")
KP_HEADING_RE = re.compile(r"^知识点\s*(\d+)\s*[｜|：:\-·]\s*(.+?)\s*$")


def render_inline(text: str, tokens: list[str]) -> str:
    """Render inline markdown while protecting inline math and code."""
    def stash(fragment: str) -> str:
        tokens.append(fragment)
        return f"\x01{len(tokens) - 1}\x02"

    # inline code
    text = re.sub(
        r"`([^`\n]+)`",
        lambda m: stash("<code>" + html.escape(m.group(1)) + "</code>"),
        text,
    )
    # inline math: $...$ (not $$)
    text = re.sub(
        r"(?<!\$)\$(?!\$)([^\$\n]+?)\$(?!\$)",
        lambda m: stash(
            '<span class="math-inline">\\('
            + html.escape(m.group(1), quote=False)
            + "\\)</span>"
        ),
        text,
    )
    text = html.escape(text, quote=False)
    text = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", text)
    text = re.sub(r"__(.+?)__", r"<strong>\1</strong>", text)

    def link_repl(m: re.Match) -> str:
        label, url = m.group(1), m.group(2)
        if not re.match(r"^(https?://|#|\.?/|[\w./-]+\.(?:html|md))", url):
            return m.group(0)
        return f'<a href="{html.escape(url)}" target="_blank" rel="noopener">{label}</a>'

    text = re.sub(r"\[([^\]]+)\]\(([^)\s]+)\)", link_repl, text)

    while TOKEN_RE.search(text):
        text = TOKEN_RE.sub(lambda m: tokens[int(m.group(1))], text)
    return text


def split_table_row(row: str) -> list[str]:
    r = row.strip()
    if r.startswith("|"):
        r = r[1:]
    if r.endswith("|"):
        r = r[:-1]
    return [c.strip() for c in r.split("|")]


def convert_md(md: str) -> str:
    """Convert a practical subset of Markdown to HTML."""
    lines = md.replace("\r\n", "\n").split("\n")
    out: list[str] = []
    para: list[str] = []
    i = 0
    n = len(lines)

    def flush_para() -> None:
        if para:
            rendered = " ".join(render_inline(x, []) for x in para)
            out.append(f"<p>{rendered}</p>")
            para.clear()

    while i < n:
        line = lines[i]
        s = line.strip()

        if not s:
            flush_para()
            i += 1
            continue

        # fenced code block
        if s.startswith("```"):
            flush_para()
            lang = s[3:].strip()
            buf: list[str] = []
            i += 1
            while i < n and not lines[i].strip().startswith("```"):
                buf.append(lines[i])
                i += 1
            i += 1  # closing fence
            cls = f' class="language-{html.escape(lang)}"' if lang else ""
            out.append(
                f"<pre><code{cls}>{html.escape(chr(10).join(buf))}</code></pre>"
            )
            continue

        # display math block: $$ ... $$ on its own lines (or single-line $$...$$)
        if s.startswith("$$"):
            flush_para()
            buf = [line]
            if len(s) > 4 and s.endswith("$$"):
                i += 1
            elif len(s) == 2:
                i += 1
                while i < n:
                    buf.append(lines[i])
                    if lines[i].strip().endswith("$$"):
                        break
                    i += 1
                i += 1
            else:
                i += 1
            raw = "\n".join(buf).strip()
            out.append(
                '<div class="math-display">'
                + html.escape(raw, quote=False)
                + "</div>"
            )
            continue

        # heading
        m = re.match(r"^(#{1,4})\s+(.*\S)\s*$", line)
        if m:
            flush_para()
            level = len(m.group(1))
            content = m.group(2)
            km = KP_HEADING_RE.match(content) if level == 2 else None
            if km:
                kp_num = km.group(1)
                kp_title = km.group(2)
                out.append(
                    f'<h2 id="kp-{kp_num}" class="kp-heading">'
                    f'<span class="kp-badge">知识点 {kp_num}</span>'
                    f"{render_inline(kp_title, [])}</h2>"
                )
            else:
                out.append(
                    f'<h{level} class="md-h{level}">'
                    + render_inline(content, [])
                    + f"</h{level}>"
                )
            i += 1
            continue

        # horizontal rule
        if re.match(r"^-{3,}\s*$", s):
            flush_para()
            out.append("<hr>")
            i += 1
            continue

        # blockquote
        if s.startswith(">"):
            flush_para()
            buf = []
            while i < n and lines[i].strip().startswith(">"):
                buf.append(re.sub(r"^\s*>\s?", "", lines[i]))
                i += 1
            out.append("<blockquote>" + convert_md("\n".join(buf)) + "</blockquote>")
            continue

        # table
        if (
            "|" in line
            and i + 1 < n
            and TABLE_SEP_RE.match(lines[i + 1])
        ):
            flush_para()
            headers = split_table_row(line)
            i += 2
            rows: list[list[str]] = []
            while i < n and "|" in lines[i] and lines[i].strip():
                rows.append(split_table_row(lines[i]))
                i += 1
            thead = "".join(
                f"<th>{render_inline(c, [])}</th>" for c in headers
            )
            tbody = ""
            for row in rows:
                row = row + [""] * max(0, len(headers) - len(row))
                tbody += (
                    "<tr>"
                    + "".join(
                        f"<td>{render_inline(c, [])}</td>"
                        for c in row[: len(headers)]
                    )
                    + "</tr>"
                )
            out.append(
                '<div class="table-wrap"><table>'
                f"<thead><tr>{thead}</tr></thead>"
                f"<tbody>{tbody}</tbody></table></div>"
            )
            continue

        # unordered / ordered list
        if re.match(r"^\s*[-*+]\s+", line) or re.match(r"^\s*\d+\.\s+", line):
            flush_para()
            ordered = bool(re.match(r"^\s*\d+\.\s+", line))
            pat = (
                r"^\s*\d+\.\s+(.*)$" if ordered else r"^\s*[-*+]\s+(.*)$"
            )
            items: list[str] = []
            while i < n:
                mm = re.match(pat, lines[i])
                if not mm:
                    break
                items.append(mm.group(1))
                i += 1
            tag = "ol" if ordered else "ul"
            out.append(
                f"<{tag}>"
                + "".join(f"<li>{render_inline(it, [])}</li>" for it in items)
                + f"</{tag}>"
            )
            continue

        para.append(line)
        i += 1

    flush_para()
    return "\n".join(out)


def parse_front_matter(text: str) -> tuple[dict[str, str], str]:
    if not text.startswith("---"):
        return {}, text
    lines = text.replace("\r\n", "\n").split("\n")
    if lines[0].strip() != "---":
        return {}, text
    fm: dict[str, str] = {}
    idx = 1
    while idx < len(lines) and lines[idx].strip() != "---":
        if ":" in lines[idx]:
            key, value = lines[idx].split(":", 1)
            fm[key.strip()] = value.strip().strip('"').strip("'")
        idx += 1
    body = "\n".join(lines[idx + 1 :])
    return fm, body


def parse_number(value: str | None, default=0):
    if value is None:
        return default
    try:
        num = float(value)
        return int(num) if num.is_integer() else num
    except ValueError:
        return default


def main() -> int:
    course = json.loads((CONTENT_DIR / "course.json").read_text(encoding="utf-8"))
    chapters = []

    # Load questions
    questions_by_section: dict[str, list[dict]] = {}
    seen_qids: set[str] = set()
    for qfile in sorted(QUESTIONS_DIR.glob("ch*.json")):
        payload = json.loads(qfile.read_text(encoding="utf-8"))
        for q in payload.get("questions", []):
            # Normalise answer to a list
            ans = q.get("answer")
            if not isinstance(ans, list):
                ans = [ans]
            q["answer"] = ans
            qid = q.get("id")
            if not qid:
                print(f"[warn] question without id in {qfile.name}", file=sys.stderr)
                continue
            if qid in seen_qids:
                print(f"[warn] duplicate question id: {qid}", file=sys.stderr)
                continue
            seen_qids.add(qid)
            ch_slug = f"ch{int(q['chapter']):02d}"
            sec_id = f"{ch_slug}-s{int(q['section'])}"
            questions_by_section.setdefault(sec_id, []).append(q)

    total_hours = 0
    total_sections = 0
    total_questions = 0

    for ch_meta in course["chapters"]:
        slug = ch_meta["slug"]
        ch_dir = CONTENT_DIR / slug
        sections = []
        md_files = sorted(ch_dir.glob("*.md"))
        if not md_files:
            print(f"[warn] no markdown files found for {slug}", file=sys.stderr)

        for md_file in md_files:
            raw = md_file.read_text(encoding="utf-8")
            fm, body = parse_front_matter(raw)
            sec_num = int(fm.get("section", 0))
            sec_id = f"{slug}-s{sec_num}"
            title = fm.get("title", md_file.stem)
            hours = parse_number(fm.get("hours"), 0)
            pages = fm.get("pages", "")
            kp_matches = KP_TITLE_RE.findall(body)
            kps = [
                {
                    "idx": int(num),
                    "title": t.strip(),
                    "anchor": f"kp-{int(num)}",
                }
                for num, t in kp_matches
            ]
            kps.sort(key=lambda x: x["idx"])
            html_body = convert_md(body)
            if not fm:
                print(f"[warn] missing front matter in {md_file}", file=sys.stderr)
            questions = questions_by_section.get(sec_id, [])
            for q in questions:
                qkp = int(q.get("kp", 0))
                if kps and not any(k["idx"] == qkp for k in kps):
                    print(
                        f"[warn] {q['id']} references kp {qkp} "
                        f"but {md_file.name} has kps {[k['idx'] for k in kps]}",
                        file=sys.stderr,
                    )
            sections.append(
                {
                    "id": sec_id,
                    "num": sec_num,
                    "title": title,
                    "pages": pages,
                    "hours": hours,
                    "kps": kps,
                    "html": html_body,
                    "questions": questions,
                    "source": str(md_file.relative_to(ROOT)),
                }
            )
            total_hours += hours if isinstance(hours, (int, float)) else 0
            total_sections += 1
            total_questions += len(questions)

        sections.sort(key=lambda s: s["num"])
        chapters.append(
            {
                "id": slug,
                "num": ch_meta["num"],
                "title": ch_meta["title"],
                "pages": ch_meta.get("pages", ""),
                "hours": ch_meta.get("hours", 0),
                "sections": sections,
            }
        )

    data = {
        "meta": {
            "title": course.get("title", "线性代数学习平台"),
            "subtitle": course.get("subtitle", ""),
            "textbook": course.get("textbook", ""),
            "totalSections": total_sections,
            "totalHours": total_hours,
            "totalQuestions": total_questions,
        },
        "chapters": chapters,
    }

    OUT_FILE.parent.mkdir(parents=True, exist_ok=True)
    OUT_FILE.write_text(
        "window.COURSE_DATA = "
        + json.dumps(data, ensure_ascii=False, indent=2)
        + ";\n",
        encoding="utf-8",
    )
    print(
        f"Built {OUT_FILE.relative_to(ROOT)}: "
        f"{len(chapters)} chapters, {total_sections} sections, "
        f"{total_questions} questions, {total_hours}h"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
