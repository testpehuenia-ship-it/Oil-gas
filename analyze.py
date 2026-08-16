import glob
import re
import json
import os

files = [
    'www_novaservicios_com_ar_index_php.html',
    'www_novaservicios_com_ar_laempresa_php.html',
    'www_novaservicios_com_ar_servicios_php.html',
    'www_novaservicios_com_ar_meyer_php.html',
    'www_novaservicios_com_ar_nova-tree_php.html',
    'www_novaservicios_com_ar_contacto_php.html'
]

site_analysis = {}

for fpath in files:
    if not os.path.exists(fpath):
        continue
    with open(fpath, 'r', encoding='utf-8', errors='ignore') as f:
        content = f.read()
    
    # Extract meta tags
    title = re.findall(r'<title>(.*?)</title>', content, re.IGNORECASE | re.DOTALL)
    title_str = title[0].strip() if title else ""
    
    # Extract texts from main sections
    # Clean tags
    text_content = re.sub(r'<script.*?</script>', '', content, flags=re.DOTALL | re.IGNORECASE)
    text_content = re.sub(r'<style.*?</style>', '', text_content, flags=re.DOTALL | re.IGNORECASE)
    
    # Extract headings
    headings = re.findall(r'<h[1-6][^>]*>(.*?)</h[1-6]>', text_content, flags=re.DOTALL | re.IGNORECASE)
    headings = [re.sub(r'<[^>]+>', '', h).strip() for h in headings if re.sub(r'<[^>]+>', '', h).strip()]
    
    # Extract paragraphs
    paragraphs = re.findall(r'<p[^>]*>(.*?)</p>', text_content, flags=re.DOTALL | re.IGNORECASE)
    paragraphs = [re.sub(r'<[^>]+>', '', p).strip() for p in paragraphs if len(re.sub(r'<[^>]+>', '', p).strip()) > 15]
    
    # Extract images
    imgs = re.findall(r'<img[^>]+src=[\'"]([^\'"]+)[\'"]', content, flags=re.IGNORECASE)
    
    # Extract lists
    lis = re.findall(r'<li[^>]*>(.*?)</li>', text_content, flags=re.DOTALL | re.IGNORECASE)
    lis = [re.sub(r'<[^>]+>', '', li).strip() for li in lis if len(re.sub(r'<[^>]+>', '', li).strip()) > 10]
    
    site_analysis[fpath] = {
        'title': title_str,
        'headings': headings,
        'paragraphs': paragraphs,
        'images': list(set(imgs)),
        'key_items': lis[:30]
    }

with open('full_site_analysis.json', 'w', encoding='utf-8') as out:
    json.dump(site_analysis, out, ensure_ascii=False, indent=2)

print("Analysis saved to full_site_analysis.json")
