from pathlib import Path
import shutil, zipfile, re

base = Path("/mnt/data")
old_dir = base / "mariam-patrica-storybook"
new_dir = base / "mariam-patrica-storybook-aunts"

if new_dir.exists():
    shutil.rmtree(new_dir)
shutil.copytree(old_dir, new_dir)

# Update story source markdown
story_path = new_dir / "story-source.md"
story = story_path.read_text(encoding="utf-8")

replacements = {
    "We’re going to visit Sako’s house.": "We’re going to visit Aunt Sako’s house.",
    "And before we leave, we’ll visit Jood’s house to say goodbye.": "And before we leave, we’ll visit Aunt Jood’s house to say goodbye.",
    "3. Sako probably has cheese.": "3. Aunt Sako probably has cheese.",
    "6. Jood.": "6. Aunt Jood.",
    "## 🏠 The Disaster at Sako’s House": "## 🏠 The Disaster at Aunt Sako’s House",
    "Before entering Sako’s house, Mariam gave Patrica strict instructions.": "Before entering Aunt Sako’s house, Mariam gave Patrica strict instructions.",
    "Sako said, “Welcome!”": "Aunt Sako said, “Welcome!”",
    "Then Sako walked in.": "Then Aunt Sako walked in.",
    "Sako stared.": "Aunt Sako stared.",
    "Sako asked, “Is that my cake?”": "Aunt Sako asked, “Is that my cake?”",
    "## 💗 Goodbye, Jood": "## 💗 Goodbye, Aunt Jood",
    "It was time to visit Jood one last time and say goodbye.": "It was time to visit Aunt Jood one last time and say goodbye.",
    "At Jood’s house, they played, laughed and talked about everything that happened.": "At Aunt Jood’s house, they played, laughed and talked about everything that happened.",
    "Sako’s cake.": "Aunt Sako’s cake.",
    "Mariam hugged Jood.": "Mariam hugged Aunt Jood.",
    "Jood hugged Patrica.": "Aunt Jood hugged Patrica.",
    "“I’ll miss you too,” Jood said.": "“I’ll miss you too,” Aunt Jood said.",
    "Jood opened it.": "Aunt Jood opened it.",
    "I LEFT THEM AT JOOOOD’S!": "I LEFT THEM AT AUNT JOOOOD’S!",
}
for old, new in replacements.items():
    story = story.replace(old, new)

story_path.write_text(story, encoding="utf-8")

# Update index.html story text and chapter titles
index_path = new_dir / "index.html"
html = index_path.read_text(encoding="utf-8")

html_replacements = {
    "We’re going to visit Sako’s house.": "We’re going to visit Aunt Sako’s house.",
    "And before we leave, we’ll visit Jood’s house to say goodbye.": "And before we leave, we’ll visit Aunt Jood’s house to say goodbye.",
    "Sako probably has cheese.": "Aunt Sako probably has cheese.",
    "<li>Jood.</li>": "<li>Aunt Jood.</li>",
    "The Disaster at Sako’s House": "The Disaster at Aunt Sako’s House",
    "Before entering Sako’s house, Mariam gave Patrica strict instructions.": "Before entering Aunt Sako’s house, Mariam gave Patrica strict instructions.",
    "Sako said, “Welcome!”": "Aunt Sako said, “Welcome!”",
    "Then Sako walked in.": "Then Aunt Sako walked in.",
    "Sako stared.": "Aunt Sako stared.",
    "Sako asked, “Is that my cake?”": "Aunt Sako asked, “Is that my cake?”",
    "Goodbye, Jood": "Goodbye, Aunt Jood",
    "It was time to visit Jood one last time and say goodbye.": "It was time to visit Aunt Jood one last time and say goodbye.",
    "At Jood’s house, they played, laughed and talked about everything that happened.": "At Aunt Jood’s house, they played, laughed and talked about everything that happened.",
    "Sako’s cake.": "Aunt Sako’s cake.",
    "Mariam hugged Jood.": "Mariam hugged Aunt Jood.",
    "Jood hugged Patrica.": "Aunt Jood hugged Patrica.",
    "“I’ll miss you too,” Jood said.": "“I’ll miss you too,” Aunt Jood said.",
    "Jood opened it.": "Aunt Jood opened it.",
    "I LEFT THEM AT JOOOOD’S!": "I LEFT THEM AT AUNT JOOOOD’S!",
}
for old, new in html_replacements.items():
    html = html.replace(old, new)

# Add a small family note to contents intro
html = html.replace(
    '<p class="contents-intro">Mariam wants one normal day. Patrica has other plans.</p>',
    '<p class="contents-intro">Mariam wants one normal day. Patrica has other plans. Aunt Sako and Aunt Jood are part of the Dubai family adventure too.</p>'
)

index_path.write_text(html, encoding="utf-8")

# Update README package note
readme_path = new_dir / "README.md"
readme = readme_path.read_text(encoding="utf-8")
readme = readme.replace(
    "A playful interactive 9-chapter children's storybook website.",
    "A playful interactive 9-chapter children's storybook website. This version correctly identifies Sako and Jood as Mariam's aunts."
)
readme_path.write_text(readme, encoding="utf-8")

# Create updated ZIP
zip_path = base / "mariam-patrica-storybook-aunts-github.zip"
if zip_path.exists():
    zip_path.unlink()

with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as z:
    for file in new_dir.rglob("*"):
        if file.is_file():
            z.write(file, file.relative_to(new_dir.parent))

# Quick validation snippets
checks = [
    "Aunt Sako’s house",
    "Aunt Jood’s house",
    "The Disaster at Aunt Sako’s House",
    "Goodbye, Aunt Jood",
]
print("Created:", zip_path)
print("Updated:", all(c in html for c in checks))
print("Files:", sum(1 for p in new_dir.rglob("*") if p.is_file()))
