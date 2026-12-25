"""Puts the titles on the thumbnails and joins the five planets into one picture. Called by tools/thumbs.sh.
python3 -I tools/thumbs.py <folder with the drawn pictures> <store folder> <fonts folder>"""
import json
import pathlib
import sys

from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont

work, store, fonts = (pathlib.Path(a) for a in sys.argv[1:4])
W, H = 1920, 1080
DARK = (11, 16, 48)


def load(name):
    image = Image.open(work / name).convert('RGB').resize((W, H), Image.LANCZOS)
    return ImageEnhance.Color(ImageEnhance.Contrast(image).enhance(1.06)).enhance(1.12)


def gradient(size, colors):
    """left to right through the colours"""
    line = Image.new('RGB', (len(colors), 1))
    line.putdata(colors)
    return line.resize(size, Image.BICUBIC)


def words(image, text, size, centre, colors, turn=0):
    """big rounded letters with a dark edge, a glow and a shadow"""
    font = ImageFont.truetype(str(fonts / 'FredokaOne-Regular.ttf'), size)
    edge = round(size * 0.1)
    box = font.getbbox(text, stroke_width=edge)
    pad = size
    w, h = box[2] - box[0] + pad * 2, box[3] - box[1] + pad * 2
    at = (pad - box[0], pad - box[1])
    fill, stroke = Image.new('L', (w, h)), Image.new('L', (w, h))
    ImageDraw.Draw(fill).text(at, text, font=font, fill=255)
    ImageDraw.Draw(stroke).text(at, text, font=font, fill=255, stroke_width=edge, stroke_fill=255)
    layer = Image.new('RGBA', (w, h))
    glow = stroke.filter(ImageFilter.GaussianBlur(size * 0.2)).point(lambda v: v * 0.75)
    layer.paste((*colors[0], 255), (0, 0), glow)
    layer.paste((*DARK, 255), (0, round(size * 0.06)), stroke)
    layer.paste((*DARK, 255), (0, 0), stroke)
    layer.paste(gradient((w, h), colors), (0, 0), fill)
    layer = layer.rotate(turn, Image.BICUBIC, expand=True)
    image.paste(layer, (centre[0] - layer.width // 2, centre[1] - layer.height // 2), layer)


def save(image, name, text):
    image.save(store / f'{name}.png', optimize=True)
    size = (store / f'{name}.png').stat().st_size
    if size > 2_900_000:  # Roblox takes at most 3 MB
        (store / f'{name}.png').unlink()
        name += '.jpg'
        image.save(store / name, quality=92, optimize=True)
        size = (store / name).stat().st_size
    else:
        name += '.png'
    texts[name] = text
    print(name, image.size, f'{size / 1e6:.2f} MB')


for old in store.glob('thumbnail-*'):
    old.unlink()
texts = {}
CYAN, VIOLET, PINK, WHITE, GOLD = (92, 225, 255), (143, 123, 255), (255, 107, 214), (255, 255, 255), (255, 200, 61)

picture = load('liftoff1/liftoff_b.png')
words(picture, 'STARLIFT', 176, (1458, 165), [CYAN, VIOLET, PINK], 4)
words(picture, 'FACTORY', 128, (1482, 318), [WHITE, WHITE], 4)
save(picture, 'thumbnail-1-launch', 'A rocket lifts off from a floating island with a glowing factory behind it')

save(load('store1/store_side.png'), 'thumbnail-2-factory', 'Machines, belts and pipes of a big factory around a shining core')

# five planets, each in a slanted strip
picture = Image.new('RGB', (W, H), DARK)
strip, lean, gap = W / 5, 110, 7
for i in range(5):
    name = f'store{i + 1}/store{"" if i == 0 else i + 1}_front.png'
    view = load(name)
    zoom = 1.12
    view = view.resize((round(W * zoom), round(H * zoom)), Image.LANCZOS)
    middle = strip * (i + 0.5)
    mask = Image.new('L', (W * 2, H * 2))
    left, right = strip * i, strip * (i + 1)
    a = -400 if i == 0 else left + gap
    b = W + 400 if i == 4 else right - gap
    ImageDraw.Draw(mask).polygon([(2 * (a + lean / 2), 0), (2 * (b + lean / 2), 0), (2 * (b - lean / 2), H * 2), (2 * (a - lean / 2), H * 2)], fill=255)
    mask = mask.resize((W, H), Image.LANCZOS)
    layer = Image.new('RGB', (W, H))
    layer.paste(view, (round(middle - view.width / 2), round((H - view.height) * 0.75)))
    picture.paste(layer, (0, 0), mask)
words(picture, '5 PLANETS', 200, (W // 2, 165), [GOLD, PINK, CYAN], 0)
save(picture, 'thumbnail-3-planets', 'The same factory on five planets: green, lava, ice, gold and night')

save(load('store5/store5_side.png'), 'thumbnail-4-night', 'A neon factory at night on the last planet')
save(load('liftoff5/liftoff5_b.png'), 'thumbnail-5-starlifter', 'The biggest rocket takes off into a purple sky')
(store / 'thumbnails.json').write_text(json.dumps(texts, indent='\t') + '\n')
