import urllib.request
import urllib.parse
import os
import json

with open('full_site_analysis.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

all_images = set()
for page, val in data.items():
    for img in val.get('images', []):
        if img:
            all_images.add(img)

# Also let's find all images directly from raw html files
import glob, re
for h in glob.glob('*.html'):
    if 'assets' in h: continue
    with open(h, 'r', encoding='utf-8', errors='ignore') as f:
        content = f.read()
        found = re.findall(r'src=[\'"]([^\'"]+\.(?:png|jpg|jpeg|svg|webp|gif))[\'"]', content, re.IGNORECASE)
        for img in found:
            all_images.add(img)
        bg_found = re.findall(r'url\([\'"]?([^\'")\s]+\.(?:png|jpg|jpeg|svg|webp|gif))[\'"]?\)', content, re.IGNORECASE)
        for img in bg_found:
            all_images.add(img)

print(f"Total unique images found: {len(all_images)}")
base_url = "http://www.novaservicios.com.ar/"

for img_rel in sorted(list(all_images)):
    if img_rel.startswith('http'):
        url = img_rel
        rel_path = urllib.parse.urlparse(url).path.lstrip('/')
    else:
        url = urllib.parse.urljoin(base_url, img_rel)
        rel_path = img_rel.lstrip('/')
    
    local_path = os.path.join('public_assets', rel_path)
    os.makedirs(os.path.dirname(local_path), exist_ok=True)
    
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req, timeout=10) as resp:
            with open(local_path, 'wb') as out:
                out.write(resp.read())
            print(f"Downloaded: {img_rel} -> {local_path}")
    except Exception as e:
        print(f"Failed {img_rel}: {e}")

print("Download complete.")
