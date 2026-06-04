import urllib.request
from pathlib import Path
import imghdr

# Map company keys used in public/logos to probable domains to try
domains = {
    'oracle': ['oracle.com'],
    'zepto': ['zepto.co', 'zepto.in', 'zepto.com'],
    'blinkit': ['blinkit.com'],
    'flipkart': ['flipkart.com'],
    'aditya-birla': ['adityabirla.com', 'adityabirlacorp.com'],
    'radicle-minds': ['radicleminds.com', 'radicleminds.co'],
    'rapido': ['rapido.bike', 'rapido.com'],
    'myntra': ['myntra.com'],
    'amazon': ['amazon.com', 'amazon.in'],
    'matrimony': ['matrimony.com'],
    'unilet': ['unilet.com', 'unilet.in'],
    'capgemini': ['capgemini.com'],
    'tech-mahindra': ['techmahindra.com'],
    'cognizant': ['cognizant.com'],
    'startek': ['startek.com'],
    'ibm': ['ibm.com'],
    'foxconn': ['foxconn.com'],
    'lic': ['licindia.in'],
    'jpmorgan-chase': ['jpmorganchase.com', 'jpmorgan.com'],
    'bajaj-finance': ['bajajfinserv.in', 'bajajfinance.in', 'bajajfinance.com'],
    'muthoot-finance': ['muthootfinance.com'],
    'teleperformance': ['teleperformance.com'],
    'hgs': ['hgsinc.com', 'hgservices.com'],
}

out_dir = Path(__file__).resolve().parents[1] / 'public' / 'logos'
out_dir.mkdir(parents=True, exist_ok=True)

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
}

# Helper to save bytes to file and verify type
def save_bytes(name, data, default_ext='png'):
    # Try to detect image type
    ext = None
    try:
        kind = imghdr.what(None, h=data)
        if kind:
            ext = kind
    except Exception:
        ext = None
    if not ext:
        ext = default_ext
    path = out_dir / f"{name}.{ext}"
    path.write_bytes(data)
    print('Saved', path)
    return path

# Try Clearbit logo service first
for key, doms in domains.items():
    fetched = False
    for domain in doms:
        try:
            url = f'https://logo.clearbit.com/{domain}?size=256'
            print('Trying Clearbit for', key, 'via', url)
            req = urllib.request.Request(url, headers=headers)
            with urllib.request.urlopen(req, timeout=15) as resp:
                data = resp.read()
                if data and len(data) > 200:
                    save_bytes(key, data, default_ext='png')
                    fetched = True
                    break
        except Exception as e:
            # print('Clearbit failed for', domain, e)
            pass
    if fetched:
        continue
    # Try common paths on the domain
    for domain in doms:
        paths_to_try = [
            f'https://{domain}/favicon.ico',
            f'https://{domain}/favicon.png',
            f'https://{domain}/favicon.ico?size=256',
            f'https://{domain}/logo.svg',
            f'https://{domain}/assets/logo.svg',
            f'https://{domain}/images/logo.svg',
            f'https://{domain}/assets/img/logo.svg',
        ]
        for url in paths_to_try:
            try:
                print('Trying', url)
                req = urllib.request.Request(url, headers=headers)
                with urllib.request.urlopen(req, timeout=12) as resp:
                    data = resp.read()
                    if data and len(data) > 100:
                        # If svg (starts with <svg), save as svg
                        text_start = data[:50].decode('utf-8', errors='ignore').lower()
                        if '<svg' in text_start:
                            path = out_dir / f"{key}.svg"
                            path.write_bytes(data)
                            print('Saved', path)
                        else:
                            save_bytes(key, data)
                        fetched = True
                        break
            except Exception as e:
                # print('failed', url, e)
                pass
        if fetched:
            break

print('Fetch-more script complete')
