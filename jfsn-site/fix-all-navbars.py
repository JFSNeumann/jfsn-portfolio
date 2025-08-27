#!/usr/bin/env python3

import re
import glob

# List of main HTML files to fix
html_files = [
    'index.html',
    'about.html', 
    'studies.html',
    'ai.html',
    'contact.html',
    'design.html',
    'portfolio.html',
    'websites.html'
]

# Clean offcanvas content
clean_offcanvas = '''                <div id="navbarNav" class="offcanvas offcanvas-end">
                    <div class="offcanvas-header border-bottom">
                        <h5 class="offcanvas-title">Menu</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                    </div>
                    <div class="offcanvas-body">
                        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                            <!-- Mobile Navigation Links -->
                            <li class="nav-item">
                                <a href="about.html" class="nav-link{about_active}">About</a>
                            </li>
                            <li class="nav-item">
                                <a href="portfolio.html" class="nav-link{portfolio_active}">Portfolio</a>
                            </li>
                            <li class="nav-item">
                                <a href="studies.html" class="nav-link{studies_active}">Case Study</a>
                            </li>
                            <li class="nav-item">
                                <a href="ai.html" class="nav-link{ai_active}">AI/UX</a>
                            </li>
                            <li class="nav-item">
                                <a href="contact.html" class="nav-link{contact_active}">Contact</a>
                            </li>
                            <li class="nav-item">
                                <a href="design.html" class="nav-link{design_active}">Design</a>
                            </li>
                        </ul>
                    </div>
                </div>'''

def fix_navbar(filename):
    print(f"Fixing {filename}...")
    
    # Create backup
    with open(f'{filename}.backup.fixall', 'w') as backup:
        with open(filename, 'r') as original:
            backup.write(original.read())
    
    # Read the file
    with open(filename, 'r') as f:
        content = f.read()
    
    # Determine which page is active
    active_page = ""
    if "about.html" in filename:
        active_page = "about"
    elif "portfolio.html" in filename:
        active_page = "portfolio"
    elif "studies.html" in filename:
        active_page = "studies"
    elif "ai.html" in filename:
        active_page = "ai"
    elif "contact.html" in filename:
        active_page = "contact"
    elif "design.html" in filename:
        active_page = "design"
    elif "index.html" in filename:
        active_page = "home"
    elif "websites.html" in filename:
        active_page = "websites"
    
    # Create the clean offcanvas with correct active state
    current_clean_offcanvas = clean_offcanvas.format(
        about_active=" active" if active_page == "about" else "",
        portfolio_active=" active" if active_page == "portfolio" else "",
        studies_active=" active" if active_page == "studies" else "",
        ai_active=" active" if active_page == "ai" else "",
        contact_active=" active" if active_page == "contact" else "",
        design_active=" active" if active_page == "design" else ""
    )
    
    # Pattern to match the entire offcanvas section and any corrupted content after it
    # This pattern looks for the opening of offcanvas and everything until the next major section
    pattern = r'<div id="navbarNav" class="offcanvas offcanvas-end">.*?</div>\s*(?:</div>\s*)?(?:<div class="form-check|<button type="button" class="navbar-toggler")'
    
    # Find the match
    match = re.search(pattern, content, re.DOTALL)
    if match:
        # Replace everything except the closing tag that starts the next element
        before_match = content[:match.start()]
        after_match_start = match.group().rfind('<div class="form-check')
        if after_match_start == -1:
            after_match_start = match.group().rfind('<button type="button" class="navbar-toggler"')
        
        if after_match_start != -1:
            after_match = match.group()[after_match_start:]
            after_rest = content[match.end():]
            new_content = before_match + current_clean_offcanvas + '\n\n                ' + after_match + after_rest
        else:
            # Fallback - just replace the offcanvas
            new_content = re.sub(pattern, current_clean_offcanvas + '\n\n                \\g<0>', content, flags=re.DOTALL)
    else:
        print(f"  Warning: Could not find offcanvas pattern in {filename}")
        return False
    
    # Write the fixed content
    with open(filename, 'w') as f:
        f.write(new_content)
    
    print(f"  ✅ {filename} fixed!")
    return True

def main():
    print("🔧 Fixing navbar structure in all HTML files...")
    print()
    
    fixed_count = 0
    for filename in html_files:
        try:
            if fix_navbar(filename):
                fixed_count += 1
        except FileNotFoundError:
            print(f"  ⚠️  {filename} not found, skipping...")
        except Exception as e:
            print(f"  ❌ Error fixing {filename}: {e}")
    
    print()
    print(f"✅ Fixed {fixed_count} out of {len(html_files)} files!")
    print("🚀 All navbars should now work properly!")

if __name__ == "__main__":
    main()
