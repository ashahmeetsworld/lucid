"""folk.py · the people of the three havens, made with the shared people kit (art/folk). Working labels, not story."""
import sys, pathlib, json; sys.path.insert(0, str(pathlib.Path(__file__).parent.parent / 'art' / 'folk'))
from folkkit import Person as P, W as CW, H as CH
from PIL import Image
COLS = ['front', 'front_step', 'side', 'side_a', 'side_b', 'back', 'back_a', 'back_b', 'reach', 'carry_side', 'sit_side', 'sit_front', 'look_round', 'point', 'huddle', 'back_look', 'arms_up']
CITY = [
  P('yellow_mac', skin='#e9b890', hair='#3a2a34', style='bob', hat='hood', hatc='#f0c23c', hw=11, hh=10, sw=13, bw=13, th=10, lh=3, depth=8, coat='#e8b432', trim='#fff0c0', legs='#3a4468', boots='#c84a4a', wear='longcoat', under='#e8b432', lash=True),
  P('courier', skin='#a8704c', hair='#241c28', style='short', hat='cap', hatc='#2f9a90', band='#f4f0e0', hw=9, hh=10, sw=11, bw=9, th=9, lh=6, depth=6, coat='#2f9a90', under='#f0ece0', legs='#2c2c48', boots='#e8e0d8', wear='vest', bag='#e87a3a', sleeve='#2f9a90', trim='#f4f0e0'),
  P('night_clerk', skin='#efc8a4', hair='#6a3a68', style='side', glasses=True, hw=11, hh=10, sw=11, bw=11, th=8, lh=4, depth=6, coat='#4a9ac0', under='#f4f4f0', apron='#f4f4f0', legs='#3a3a58', boots='#2a2438', wear='tunic', trim='#f4f4f0'),
  P('long_shift', skin='#d8a684', hair='#4a4a58', style='part', hw=9, hh=11, sw=13, bw=9, th=11, lh=6, depth=6, coat='#4c5478', under='#f0ece8', trim='#c84a58', legs='#3a4060', boots='#241c28', wear='coat', stoop=1, bag='#6a4a40'),
  P('stall_cook', skin='#c98c62', hair='#2a2028', style='crop', hat='headband', hatc='#f4f0e4', beard='stubble', hw=13, hh=11, sw=15, bw=15, th=9, lh=3, depth=9, belly=2, coat='#d8584a', apron='#f0e8d8', legs='#3a3a4a', boots='#2a2024', wear='tunic', trim='#f0e8d8'),
  P('silver_bob', skin='#e8bc9c', hair='#d8dce8', style='bob', hw=11, hh=11, sw=9, bw=11, th=10, lh=4, depth=6, coat='#8a3a78', under='#2a2038', trim='#ff9ac8', legs='#2a2038', boots='#ff9ac8', wear='robe', lash=True),
  P('net_mender', skin='#8a5a40', hair='#a8a4a0', style='tufts', beard='full', beardc='#c8c4bc', hat='beanie', hatc='#4a6a8a', hw=13, hh=11, sw=13, bw=13, th=9, lh=3, depth=9, belly=1, coat='#c88a3a', under='#4a5a6a', legs='#4a5a6a', boots='#2f5a6a', wear='vest', sleeve='#8a9aa8'),
  P('pink_hood', skin='#f0c4a4', hair='#2a2430', style='short', hat='hood', hatc='#e87aa8', hw=11, hh=10, sw=11, bw=11, th=8, lh=4, depth=7, coat='#e87aa8', under='#e87aa8', legs='#4a4a70', boots='#f4f0f0', wear='tunic', trim='#c85a88', blush=True),
  P('station_guard', skin='#7a4e38', hair='#241c22', style='crop', hat='bowler', hatc='#2c3a6a', band='#e8b850', hw=11, hh=11, sw=13, bw=11, th=10, lh=5, depth=7, coat='#34488a', trim='#e8b850', under='#f0ece8', legs='#2c3a6a', boots='#241c28', wear='longcoat', beard='tache', beardc='#241c22'),
  P('lab_coat', skin='#e0b492', hair='#c8c0b8', style='mane', glasses=True, hw=11, hh=11, sw=11, bw=13, th=11, lh=3, depth=6, coat='#eef2f4', under='#5a9a8a', legs='#4a4a5a', boots='#3a2a34', wear='longcoat', stoop=2),
  P('lab_young', skin='#9a6448', hair='#2a1c24', style='topknot', hw=11, hh=10, sw=11, bw=11, th=9, lh=4, depth=6, coat='#e4ecee', under='#c8584a', legs='#3a4a6a', boots='#2a2430', wear='longcoat', lash=True),
  P('small_one', skin='#dca47c', hair='#7a3a2c', style='curls', hw=11, hh=10, sw=9, bw=9, th=6, lh=3, depth=6, coat='#4aa870', under='#f0e8d0', legs='#5a4a70', boots='#e85a4a', wear='tunic', trim='#f0d060', blush=True),
]
HEART = [
  P('gate_warden', skin='#c98f68', hair='#5a2c28', style='plait', hat='kettle', hatc='#a8a0a0', band='#a8343c', hw=11, hh=11, sw=15, bw=13, th=10, lh=4, depth=8, coat='#9a3440', trim='#e8c878', legs='#4a3a44', boots='#2f2228', wear='tunic', cape='#6a2434', badge='#f0d890'),
  P('gate_warden_b', skin='#e2b08a', hair='#8a7a70', style='crop', hat='kettle', hatc='#a8a0a0', band='#a8343c', beard='full', beardc='#9a8c80', hw=13, hh=11, sw=15, bw=13, th=11, lh=5, depth=9, coat='#9a3440', trim='#e8c878', legs='#4a3a44', boots='#2f2228', wear='tunic', cape='#6a2434', badge='#f0d890'),
  P('hedge_keeper', skin='#8a5a3e', hair='#3a2a26', style='short', hat='wide', hatc='#d8b878', band='#7a9a58', hw=11, hh=10, sw=13, bw=13, th=9, lh=4, depth=8, belly=1, coat='#6a8a58', apron='#d8ccb0', legs='#5a4a40', boots='#4a342a', wear='vest', sleeve='#e8e0cc'),
  P('sweeper', skin='#edc6a2', hair='#c8a878', style='bun', hw=11, hh=10, sw=11, bw=13, th=8, lh=3, depth=7, coat='#a85a68', apron='#f4ecdc', legs='#5a4a50', boots='#3a2a30', wear='skirt', sleeve='#f0e0d0', blush=True, lash=True),
  P('cup_lady', skin='#dca880', hair='#e4e0dc', style='bun', glasses=True, hw=11, hh=10, sw=11, bw=13, th=8, lh=3, depth=8, stoop=1, coat='#7a5a88', shawl='#e0c8a8', legs='#4a3a4a', boots='#3a2a30', wear='skirt'),
  P('reader', skin='#6a4434', hair='#241a20', style='curls', hw=11, hh=11, sw=11, bw=9, th=10, lh=5, depth=6, coat='#c8a058', under='#f4ecdc', scarf='#a8343c', legs='#5a4a48', boots='#3a2a28', wear='longcoat'),
  P('carrier', skin='#d89c74', hair='#a8502c', style='short', hw=11, hh=10, sw=13, bw=11, th=10, lh=5, depth=7, coat='#c86a4a', under='#f0e4cc', legs='#4a4a5a', boots='#3a2a28', wear='vest', sleeve='#f0e4cc', beard='stubble'),
  P('water_keeper', skin='#b87c58', hair='#2a2630', style='long', hw=9, hh=11, sw=11, bw=11, th=11, lh=4, depth=6, coat='#4a7a98', under='#e8ecec', trim='#d8ecf0', legs='#3a4a5a', boots='#2a3038', wear='robe', lash=True),
  P('twin_a', skin='#f0c8a4', hair='#5a3426', style='plait', hw=11, hh=10, sw=9, bw=9, th=6, lh=3, depth=6, coat='#c84a50', under='#f8f0e0', legs='#f0e4d0', boots='#5a3a34', wear='skirt', trim='#f8f0e0', blush=True, lash=True),
  P('twin_b', skin='#f0c8a4', hair='#5a3426', style='side', hw=11, hh=10, sw=9, bw=9, th=6, lh=3, depth=6, coat='#c84a50', under='#f8f0e0', legs='#5a4a50', boots='#5a3a34', wear='tunic', trim='#f8f0e0', blush=True),
  P('old_gent', skin='#e4b898', hair='#d8d4cc', style='tufts', beard='waxed', beardc='#d8d4cc', hw=11, hh=11, sw=11, bw=11, th=10, lh=5, depth=7, stoop=1, coat='#5a4a6a', under='#f0e8dc', trim='#e8c878', legs='#8a8088', boots='#2f2228', wear='longcoat'),
]
THROAT = [
  P('crier', skin='#c98c64', hair='#3a2426', style='mane', beard='full', beardc='#4a2c2a', hw=13, hh=11, sw=15, bw=15, th=9, lh=3, depth=10, belly=3, coat='#d8883a', under='#f4e8cc', trim='#f8e0a0', legs='#6a5a50', boots='#4a342c', wear='vest', sleeve='#f4e8cc', mouth='o'),
  P('scribe', skin='#efc8a4', hair='#6a4a34', style='part', glasses=True, hw=11, hh=11, sw=9, bw=9, th=10, lh=4, depth=6, stoop=1, coat='#e8dcc0', under='#c8a878', trim='#8a6a48', legs='#8a7a68', boots='#5a4438', wear='robe', bag='#a8703c'),
  P('courier_t', skin='#7a4c38', hair='#2a1c20', style='topknot', hw=11, hh=10, sw=11, bw=9, th=8, lh=6, depth=6, coat='#c8583a', under='#f4e8cc', scarf='#f0c050', legs='#e0d0b0', boots='#5a3a2c', wear='tunic', trim='#f0c050', bag='#8a5a38', lash=True),
  P('witness', skin='#dcae8c', hair='#c8c4c0', style='long', hw=11, hh=11, sw=11, bw=13, th=11, lh=3, depth=7, coat='#f0ece4', under='#d8d0c4', trim='#5ab0b0', legs='#d8d0c4', boots='#8a8480', wear='robe', lash=True),
  P('witness_b', skin='#8a5a44', hair='#3a2a30', style='bald', beard='long', beardc='#d8d4d0', hw=11, hh=12, sw=13, bw=13, th=12, lh=3, depth=8, coat='#f0ece4', under='#d8d0c4', trim='#5ab0b0', legs='#d8d0c4', boots='#8a8480', wear='robe'),
  P('whisperer', skin='#e4b490', hair='#5a3a5a', style='bob', hat='kerchief', hatc='#c89a48', band='#8a5a3a', hw=11, hh=10, sw=11, bw=13, th=8, lh=3, depth=8, stoop=1, coat='#9a6a48', shawl='#d8b878', legs='#5a4a48', boots='#4a342c', wear='skirt'),
  P('whisperer_b', skin='#d49a70', hair='#3a2a28', style='bun', hw=11, hh=10, sw=13, bw=13, th=8, lh=3, depth=8, belly=1, coat='#b8784a', apron='#ecdcb8', legs='#5a4a48', boots='#4a342c', wear='skirt', sleeve='#c89a68', mouth='o', lash=True),
  P('cloth_hanger', skin='#a86c4a', hair='#2c2024', style='crop', hat='headband', hatc='#e8a040', hw=11, hh=10, sw=13, bw=11, th=10, lh=5, depth=7, coat='#e8d4a8', legs='#8a6a48', boots='#5a4030', wear='tunic', trim='#c87a3a'),
  P('noodle_man', skin='#ecc09a', hair='#4a3a38', style='short', hat='flat', hatc='#8a6a48', beard='tache', hw=11, hh=10, sw=13, bw=13, th=9, lh=3, depth=8, belly=2, coat='#c87a48', apron='#f4e8d0', legs='#5a4a44', boots='#4a342c', wear='tunic', trim='#f4e8d0'),
  P('listener', skin='#f0c4a0', hair='#b85a30', style='curls', hw=11, hh=10, sw=9, bw=9, th=6, lh=3, depth=6, coat='#5a9a98', under='#f4e8cc', legs='#8a7058', boots='#5a4030', wear='tunic', trim='#f4e8cc', blush=True),
  P('page_carrier', skin='#d8a47c', hair='#d8a848', style='side', hw=9, hh=11, sw=11, bw=9, th=10, lh=6, depth=6, coat='#b8a888', under='#f8f4e8', legs='#6a5a58', boots='#3a2c2c', wear='coat', trim='#5a4a48'),
]
if __name__ == '__main__':
    for n, ps in (('city', CITY), ('heart', HEART), ('throat', THROAT)):
        im = Image.new('RGBA', (CW * len(COLS), CH * len(ps)))
        for r, p in enumerate(ps):
            for c, k in enumerate(COLS): im.paste(p.pose(k), (c * CW, r * CH))
        im.save(f'out/{n}-folk.png')
    json.dump(dict(cols=COLS, city=[p.name for p in CITY], heart=[p.name for p in HEART], throat=[p.name for p in THROAT]), open('out/folk.json', 'w'))
    a = Image.new('RGBA', (CW * 12, CH * 6), (70, 72, 104, 255))
    for k, n in enumerate(('city', 'heart', 'throat')):
        im = Image.open(f'out/{n}-folk.png')
        for r in range(im.height // CH): a.alpha_composite(im.crop((0, r * CH, CW, r * CH + CH)), (r * CW, k * 2 * CH)); a.alpha_composite(im.crop((2 * CW, r * CH, 3 * CW, r * CH + CH)), (r * CW, (k * 2 + 1) * CH))
    a.resize((a.width * 4, a.height * 4), 0).save('/tmp/h/folk.png')
