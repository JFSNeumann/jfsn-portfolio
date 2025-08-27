#!/usr/bin/env python3

import re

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

# Enhanced CSS for navbar
enhanced_css = '''        /* Mobile-specific navbar fixes */
        @media (max-width: 1174px) {
            /* Hide desktop navigation completely */
            .navbar-collapse.d-none.d-lg-flex {
                display: none !important;
                visibility: hidden !important;
                opacity: 0 !important;
                width: 0 !important;
                height: 0 !important;
                overflow: hidden !important;
            }
            
            /* Ensure mobile navigation is visible */
            .offcanvas {
                display: block !important;
            }
            
            /* Hide any dropdown menus on mobile */
            .dropdown-menu {
                display: none !important;
            }
            
            /* Additional mobile-specific hiding */
            .navbar-nav .dropdown-menu {
                display: none !important;
            }
            
            /* Force hide any duplicate navigation */
            .navbar-nav:not(.me-auto) {
                display: none !important;
            }
        }

        /* Ensure hamburger button has correct classes */
        .navbar-toggler {
            display: none !important;
        }
        
        @media (max-width: 1174px) {
            .navbar-toggler.d-lg-none {
                display: block !important;
            }
        }'''

def add_navbar_css(filename):
    print(f"Adding CSS to {filename}...")
    
    with open(filename, 'r') as f:
        content = f.read()
    
    # Look for existing mobile navbar CSS
    if "Mobile-specific navbar fixes" in content:
        print(f"  ✅ {filename} already has enhanced CSS")
        return True
    
    # Find the end of existing CSS and add enhanced CSS
    # Look for the closing </style> tag
    style_end_pattern = r'(\s*)(</style>)'
    match = re.search(style_end_pattern, content)
    
    if match:
        before_style_end = content[:match.start()]
        style_end = match.group()
        after_style_end = content[match.end():]
        
        new_content = before_style_end + '\n' + enhanced_css + '\n' + style_end + after_style_end
        
        with open(filename, 'w') as f:
            f.write(new_content)
        
        print(f"  ✅ Enhanced CSS added to {filename}")
        return True
    else:
        print(f"  ⚠️  Could not find </style> tag in {filename}")
        return False

def fix_navbar_toggler_class(filename):
    """Ensure navbar toggler has d-lg-none class"""
    print(f"Fixing navbar toggler in {filename}...")
    
    with open(filename, 'r') as f:
        content = f.read()
    
    # Add d-lg-none class to navbar-toggler if not present
    pattern = r'<button type="button" class="navbar-toggler(?! d-lg-none)"([^>]*?)>'
    replacement = r'<button type="button" class="navbar-toggler d-lg-none"\1>'
    
    new_content = re.sub(pattern, replacement, content)
    
    if new_content != content:
        with open(filename, 'w') as f:
            f.write(new_content)
        print(f"  ✅ Navbar toggler class fixed in {filename}")
    else:
        print(f"  ✅ Navbar toggler class already correct in {filename}")

def main():
    print("🎨 Adding enhanced navbar CSS to all HTML files...")
    print()
    
    css_added = 0
    for filename in html_files:
        try:
            if add_navbar_css(filename):
                css_added += 1
            fix_navbar_toggler_class(filename)
        except FileNotFoundError:
            print(f"  ⚠️  {filename} not found, skipping...")
        except Exception as e:
            print(f"  ❌ Error processing {filename}: {e}")
    
    print()
    print(f"✅ Enhanced CSS added to {css_added} files!")
    print("🚀 All navbars should now hide properly on mobile!")

if __name__ == "__main__":
    main()
