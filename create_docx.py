import json
from docx import Document
from docx.shared import Pt, Inches, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
import re
import html

data = json.load(open('older_blogs.json'))

doc = Document()

# Set default font
style = doc.styles['Normal']
style.font.name = 'Calibri'
style.font.size = Pt(11)

# Title
title = doc.add_heading('Archived Blogs - July and Earlier', level=0)
title.alignment = WD_ALIGN_PARAGRAPH.CENTER

intro = doc.add_paragraph()
intro.add_run('This document contains all blog posts published in July 2025 and earlier. ').bold = True
intro.add_run('These blogs have been archived from the public blog listing page but their individual pages remain accessible.')
intro.alignment = WD_ALIGN_PARAGRAPH.CENTER

doc.add_paragraph('')

for i, blog in enumerate(data):
    # Blog title
    doc.add_heading(f"{i+1}. {blog.get('title', 'Untitled')}", level=1)
    
    # Metadata
    meta = doc.add_paragraph()
    meta.add_run('Publication Date: ').bold = True
    meta.add_run(blog.get('date', 'N/A'))
    meta.add_run('  |  Category: ').bold = True
    meta.add_run(blog.get('category', 'N/A'))
    meta.add_run('  |  Read Time: ').bold = True
    meta.add_run(blog.get('readTime', 'N/A'))
    
    if blog.get('excerpt'):
        excerpt_p = doc.add_paragraph()
        excerpt_p.add_run('Excerpt: ').bold = True
        excerpt_p.add_run(blog['excerpt'])
    
    doc.add_paragraph('')
    
    # Content - parse HTML
    content = blog.get('content', '')
    if content:
        # Simple HTML to text conversion
        # Replace <h2> with heading
        # Replace <h3> with sub-heading
        # Replace <p> with paragraph
        # Replace <ul>/<li> with bullet list
        # Replace <strong> with bold
        # Strip remaining tags
        
        # Split by tags
        tokens = re.split(r'(<[^>]+>)', content)
        
        current_para = None
        in_list = False
        list_items = []
        
        for token in tokens:
            token = token.strip()
            if not token:
                continue
            
            if token.startswith('<h2>'):
                if current_para:
                    doc.add_paragraph(current_para)
                    current_para = None
                h2_text = re.sub(r'<[^>]+>', '', token)
                if h2_text.strip():
                    doc.add_heading(h2_text.strip(), level=2)
            elif token.startswith('<h3>'):
                if current_para:
                    doc.add_paragraph(current_para)
                    current_para = None
                h3_text = re.sub(r'<[^>]+>', '', token)
                if h3_text.strip():
                    doc.add_heading(h3_text.strip(), level=3)
            elif token.startswith('<p>'):
                if current_para:
                    doc.add_paragraph(current_para)
                    current_para = None
                p_text = re.sub(r'<[^>]+>', '', token)
                if p_text.strip():
                    p = doc.add_paragraph()
                    # Handle bold
                    parts = re.split(r'(<strong>.*?</strong>)', p_text, flags=re.DOTALL)
                    for part in parts:
                        if part.startswith('<strong>'):
                            bold_text = re.sub(r'<[^>]+>', '', part)
                            run = p.add_run(bold_text)
                            run.bold = True
                        else:
                            clean = re.sub(r'<[^>]+>', '', part)
                            if clean:
                                p.add_run(clean)
            elif token.startswith('<li>'):
                li_text = re.sub(r'<[^>]+>', '', token)
                if li_text.strip():
                    p = doc.add_paragraph(style='List Bullet')
                    p.add_run(li_text.strip())
            elif token.startswith('</ul>'):
                pass
            elif token.startswith('<ul'):
                pass
            elif token.startswith('<') and token.endswith('>'):
                pass
            else:
                # Text content between tags
                clean = re.sub(r'<[^>]+>', '', token)
                if clean.strip():
                    if current_para is None:
                        current_para = clean.strip()
                    else:
                        current_para += ' ' + clean.strip()
        
        if current_para:
            doc.add_paragraph(current_para)
    else:
        doc.add_paragraph('[No content provided for this blog post]')
    
    # Add separator
    doc.add_paragraph('')
    doc.add_paragraph('_' * 80)
    doc.add_paragraph('')

doc.save('Archived_Blogs_July_and_Earlier.docx')
print(f"Created Archived_Blogs_July_and_Earlier.docx with {len(data)} blogs")