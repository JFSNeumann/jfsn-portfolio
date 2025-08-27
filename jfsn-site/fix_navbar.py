#!/usr/bin/env python3

import re

# Read the current about.html file
with open('about.html', 'r') as f:
    content = f.read()

# Read the clean offcanvas content
with open('clean-offcanvas.html', 'r') as f:
    clean_offcanvas = f.read()

# Create backup
with open('about.html.backup.python', 'w') as f:
    f.write(content)

# Replace the entire offcanvas section
# Pattern matches from the opening div to the closing div
pattern = r'<div id="navbarNav" class="offcanvas offcanvas-end">.*?</div>\s*</div>'
replacement = clean_offcanvas

# Use DOTALL flag to match across newlines
new_content = re.sub(pattern, replacement, content, flags=re.DOTALL)

# Write the fixed content back
with open('about.html', 'w') as f:
    f.write(new_content)

print("✅ Navbar fixed in about.html!")
print("The duplicate navigation links should now be removed.")
print("The toggle and hamburger button should now be visible and working.")
