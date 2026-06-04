import urllib.request
from pathlib import Path

mapping = {
    "phonepe": "phonepe",
    "paytm": "paytm",
    "oracle": "oracle",
    "swiggy": "swiggy",
    "zepto": "zepto",
    "zomato": "zomato",
    "blinkit": "blinkit",
    "flipkart": "flipkart",
    "hdfc": "hdfcbank",
    "aditya-birla": "adityabirla",
    "radicle-minds": "radicle-minds",
    "rapido": "rapido",
    "myntra": "myntra",
    "amazon": "amazon",
    "tcs": "tcs",
    "infosys": "infosys",
    "matrimony": "matrimony",
    "apple": "apple",
    "unilet": "unilet",
    "capgemini": "capgemini",
    "tech-mahindra": "techmahindra",
    "wipro": "wipro",
    "hcl": "hcl",
    "cognizant": "cognizant",
    "google": "google",
    "startek": "startek",
    "ibm": "ibm",
    "foxconn": "foxconn",
    "lic": "lic",
    "jpmorgan-chase": "jpmorganchase",
    "bajaj-finance": "bajaj-finance",
    "muthoot-finance": "muthoot",
    "accenture": "accenture",
    "teleperformance": "teleperformance",
    "hgs": "hgs",
}

out_dir = Path(__file__).resolve().parents[1] / 'public' / 'logos'
out_dir.mkdir(parents=True, exist_ok=True)

base = 'https://cdn.simpleicons.org/'

for name, slug in mapping.items():
    url = f'{base}{slug}'
    try:
        print('Trying', name, '->', url)
        req = urllib.request.Request(url, headers={
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
        })
        with urllib.request.urlopen(req, timeout=15) as resp:
            data = resp.read()
            if data:
                path = out_dir / f'{name}.svg'
                path.write_bytes(data)
                print('Saved', path)
            else:
                print('No data for', name)
    except Exception as e:
        print('Failed:', name, e)

print('Done')
