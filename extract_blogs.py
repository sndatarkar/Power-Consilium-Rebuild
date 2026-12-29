import re
import json

content = open('src/data/blogs.js').read()

# Find all blog entries - extract id, title, date, excerpt, category, image, readTime
# Use regex to find each blog object
blog_pattern = r"\{\s*\n\s*id:\s*'([^']+)'.*?\n\s*\}"
blogs = re.findall(blog_pattern, content, re.DOTALL)

results = []
for blog_text in blogs:
    blog = {}
    for field in ['id', 'title', 'excerpt', 'image', 'imageAlt', 'date', 'readTime', 'category']:
        m = re.search(r"" + field + r":\s*'([^']*)'", blog_text)
        if m:
            blog[field] = m.group(1)
    # Also check for order
    m = re.search(r"order:\s*(\d+)", blog_text)
    if m:
        blog['order'] = int(m.group(1))
    # Extract content (template literal)
    m = re.search(r"content:\s*`(.*?)`", blog_text, re.DOTALL)
    if m:
        blog['content'] = m.group(1).strip()
    else:
        blog['content'] = ''
    results.append(blog)

# Print summary
for b in results:
    print(f"{b.get('date', 'NO DATE')} | {b.get('id', 'NO ID')} | {b.get('title', 'NO TITLE')}")

print(f"\nTotal blogs: {len(results)}")

# Save to JSON for later use
with open('blogs_extracted.json', 'w', encoding='utf-8') as f:
    json.dump(results, f, indent=2, ensure_ascii=False)
print("Saved to blogs_extracted.json")