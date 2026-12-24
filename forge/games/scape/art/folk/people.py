from folkkit import Person as P
GUARDS = [
  # the older of the two on the gate: broad, square, a big grey moustache
  P('guard_a', skin='#d9a47c', hair='#8c8880', style='crop', hat='kettle', hatc='#7d8894', band='#8a6a3a', beard='tache', beardc='#a8a49a', hw=11, hh=11, sw=15, bw=13, th=10, lh=4, depth=9, belly=1, coat='#4d6150', trim='#b08a48', legs='#3f3a3c', boots='#3a2a24', wear='tunic', cape='#3c4c60', badge='#e8cf86'),
  # the one who looks away: tall, thin, stooped, a tin hat a size too big
  P('guard_kind', skin='#d9a27e', hair='#3a2620', style='short', hat='kettle', hatc='#8b949c', band='#8a6a3a', hw=11, hh=11, sw=9, bw=9, th=10, lh=6, depth=6, stoop=1, coat='#54684f', trim='#b08a48', legs='#4a4038', boots='#33241f', wear='tunic', cape='#44546a', badge='#e8cf86', mouth='dot'),
  # the third lamp inside: a stout woman with a plait
  P('guard_c', skin='#e9bd94', hair='#a5562e', style='plait', hat='kettle', hatc='#76818d', band='#8a6a3a', hw=11, hh=10, sw=13, bw=13, th=9, lh=4, depth=8, coat='#4d6150', trim='#b08a48', legs='#3f3a3c', boots='#3a2a24', wear='tunic', cape='#3c4c60', badge='#e8cf86', lash=True),
]
KW1 = [
  P('host', skin='#eab68e', hair='#9a9088', style='tufts', beard='tache', beardc='#b9b0a4', hw=13, hh=11, sw=13, bw=13, th=9, lh=3, depth=9, belly=3, coat='#a37a3a', under='#e4d8bc', sleeve='#d9cdb2', trim='#f0cf78', legs='#3d4356', boots='#33262a', wear='vest', blush=True),
  P('bun_seller', skin='#d99c74', hair='#6a3a2c', style='bun', hw=11, hh=10, sw=13, bw=13, th=9, lh=3, depth=8, belly=1, coat='#6a7f96', apron='#e6dcc6', legs='#3a3a48', boots='#4a342a', wear='skirt', blush=True, lash=True, sleeve='#7d91a6', mouth='smile'),
  P('lamplighter', skin='#8f5f45', hair='#2a2028', style='plait', hat='cap', hatc='#2f3c58', band='#d8a848', hw=9, hh=11, sw=11, bw=9, th=10, lh=5, depth=6, coat='#34456a', under='#c8b28a', trim='#e0b450', legs='#2a2c3c', boots='#2a2022', wear='longcoat', lash=True),
  P('old_glasses', skin='#e6bd9c', hair='#e2ddd4', style='tufts', glasses=True, hw=11, hh=11, sw=11, bw=11, th=8, lh=3, depth=7, stoop=2, coat='#7a5b4a', under='#c9bfa6', scarf='#5e7486', legs='#5a5650', boots='#3a2c28', wear='longcoat'),
  P('mother', skin='#efc6a2', hair='#8a4a2e', style='long', hat='kerchief', hatc='#5a7a94', band='#dfe4e0', hw=11, hh=10, sw=11, bw=11, th=9, lh=4, depth=6, coat='#70566a', shawl='#b7a88c', legs='#3a3a48', boots='#3a2a26', wear='skirt', lash=True),
  P('papers', skin='#e8bd98', hair='#4a4048', style='side', hat='bowler', hatc='#4a4c58', band='#8a4038', hw=9, hh=11, sw=9, bw=9, th=9, lh=5, depth=5, coat='#6c7078', under='#ece6d6', trim=None, legs='#4c4e58', boots='#28222a', wear='coat', bag='#a07a4a', beard='tache', beardc='#5a4a48'),
  P('tall_man', skin='#6f4a38', hair='#241c22', style='crop', hw=9, hh=12, sw=11, bw=9, th=12, lh=6, depth=6, coat='#465064', under='#a8a294', legs='#2c2e3a', boots='#221c20', wear='longcoat', beard='stubble', scarf='#8e7a4a'),
  P('red_hat', skin='#d8a27c', hair='#2e2630', style='bob', hat='wide', hatc='#a83a34', band='#5a2430', hw=11, hh=10, sw=11, bw=9, th=9, lh=4, depth=6, coat='#7e7c84', under='#d8d0c0', trim='#a83a34', legs='#3a3440', boots='#4a2a2c', wear='robe', lash=True),
  P('stall_keeper', skin='#c98f68', hair='#5c3a24', style='short', beard='full', hat='beanie', hatc='#a8885a', hw=13, hh=11, sw=15, bw=13, th=10, lh=4, depth=9, belly=1, coat='#58707a', apron='#8a6a48', legs='#44403e', boots='#33241f', wear='tunic', trim='#8a6a48'),
  P('show_leader', skin='#efc4a0', hair='#3a2434', style='side', hat='plume', hatc='#6c3560', band='#e0b450', beard='waxed', beardc='#3a2434', hw=9, hh=11, sw=11, bw=9, th=9, lh=5, depth=6, coat='#7a3e62', under='#efe2c4', trim='#e8bf5c', legs='#d8c8a4', boots='#2c2028', wear='longcoat'),
]
BLANKET = {}
LANTERN = ['lantern', 'lantern_a', 'lantern_b', 'lantern_away', 'lantern_brim']                 # 26-30: the lamp itself is drawn by the game at the hand (x 9 out, y 12 up)
SHEETS = {'guards': (GUARDS, LANTERN), 'kw1': (KW1, [])}
LYING = {}
# ---- the valley: the farm people asleep against their own front doors, and awake
VALLEY = [
  # the drover who brought the doors: big, bald on top, grey beard, sheepskin
  P('drover', skin='#c78a62', hair='#7a6a5c', style='tufts', beard='full', beardc='#8a7a6a', hw=13, hh=11, sw=15, bw=13, th=10, lh=4, depth=9, belly=1, coat='#8a6f4e', under='#d9ccb0', legs='#4a4438', boots='#33261f', wear='coat', sleeve='#c9b892'),
  # the woman from the bus: silver plait, cardigan, long skirt
  P('bus_woman', skin='#e2ae88', hair='#b8b2b0', style='plait', hw=11, hh=10, sw=11, bw=13, th=9, lh=3, depth=8, coat='#6d7f5a', shawl='#c9856a', trim='#d9b45c', legs='#3a3a40', boots='#4a342a', wear='skirt'),
  # the beekeeper: straw hat, thin, white shirt
  P('beekeeper', skin='#b87a56', hair='#4a3428', style='short', hat='wide', hatc='#c9a860', band='#6a5a3c', hw=9, hh=11, sw=9, bw=9, th=10, lh=5, depth=6, coat='#cdc4ae', under='#cdc4ae', legs='#5c6a52', boots='#4a3426', wear='vest', sleeve='#d8d0bc', beard='stubble'),
  # a young mother with a kerchief
  P('farm_woman', skin='#d79e76', hair='#3a2a28', style='bob', hat='kerchief', hatc='#a4504a', band='#e0c89a', hw=11, hh=10, sw=11, bw=11, th=9, lh=4, depth=7, coat='#8c7a96', apron='#d6cab0', legs='#3a3440', boots='#3f2e28', wear='skirt', lash=True),
  # the grandfather: tiny, long white beard, nightcap-soft beanie
  P('grandfather', skin='#e4b592', hair='#e8e2d6', style='tufts', hat='beanie', hatc='#4f7480', beard='long', beardc='#e8e2d6', hw=11, hh=10, sw=11, bw=11, th=8, lh=2, depth=7, stoop=2, coat='#7a4f44', under='#cabfa4', legs='#4a4a54', boots='#33262a', wear='longcoat'),
  # the lanky one with curls, dungarees
  P('farmhand', skin='#8a5a40', hair='#2c2024', style='curls', hw=11, hh=10, sw=11, bw=9, th=10, lh=6, depth=6, coat='#4f6684', under='#c99a5a', legs='#4f6684', boots='#5a3c28', wear='vest', sleeve='#c98f4e'),
]
BLANKET.update(drover='#7a5a48', bus_woman='#5f7a86', beekeeper='#a8823e', farm_woman='#7c5670', grandfather='#54745c', farmhand='#96584a')
ASLEEP = ['sleep_front', 'sleep_side']                                                            # 26, 27: sat down and gone
SHEETS['valley'] = (VALLEY, ASLEEP); LYING['valley-asleep'] = VALLEY
# ---- Kindlewick's crowd: slate, stone and lamp gold, no two the same outline
KW2 = [
  P('cw_cook', skin='#e2ad86', hair='#5a4038', style='tufts', hat='headband', hatc='#d9d2c2', hw=13, hh=10, sw=13, bw=13, th=9, lh=3, depth=9, belly=2, coat='#8d8f98', apron='#ddd4c0', legs='#3c4050', boots='#2e262a', wear='tunic', beard='tache'),
  P('cw_widow', skin='#e8c0a0', hair='#55485a', style='bob', hat='hood', hatc='#3e4458', hw=11, hh=11, sw=11, bw=11, th=9, lh=4, depth=7, coat='#4a5068', legs='#2c2c3a', boots='#24202a', wear='robe', stoop=1),
  P('cw_student', skin='#b07a58', hair='#30242a', style='topknot', glasses=True, hw=11, hh=10, sw=9, bw=9, th=8, lh=5, depth=5, coat='#5a7088', under='#e0d8c4', scarf='#c89a4a', legs='#4a4450', boots='#33282c', wear='coat', bag='#7a5a40'),
  P('cw_mason', skin='#c08a66', hair='#6b625c', style='crop', hw=11, hh=11, sw=17, bw=13, th=10, lh=4, depth=9, coat='#8a8578', legs='#4c5260', boots='#3a2e2a', wear='tunic', trim='#5a4634', beard='stubble', sleeve='#c08a66'),
  P('cw_grandma', skin='#e6b898', hair='#d6d2d0', style='bob', hat='kerchief', hatc='#6c5a78', band='#c9c0d0', hw=11, hh=9, sw=11, bw=13, th=7, lh=2, depth=8, stoop=2, coat='#56607a', shawl='#c4a25c', legs='#3a3a48', boots='#2e262a', wear='skirt'),
  P('cw_clerk', skin='#efcbaa', hair='#b98a4a', style='side', hw=9, hh=11, sw=11, bw=9, th=9, lh=5, depth=6, coat='#3f4c68', under='#e6e0d0', trim='#c9a04e', legs='#6a6c78', boots='#28222a', wear='coat'),
  P('cw_curls', skin='#7d5240', hair='#2a1f26', style='curls', hw=11, hh=10, sw=11, bw=11, th=9, lh=4, depth=7, coat='#9a7440', under='#d8cbb0', legs='#3a3440', boots='#33262a', wear='skirt', trim='#e0c070', lash=True),
  P('cw_coalman', skin='#a87858', hair='#3a3236', style='short', hat='flat', hatc='#4c4a50', hw=11, hh=10, sw=13, bw=11, th=9, lh=4, depth=8, coat='#5a5560', under='#8a8480', legs='#36343e', boots='#241e24', wear='coat', scarf='#8a4a42', beard='full', beardc='#4a3e40'),
  P('cw_redhair', skin='#f0caa8', hair='#a8583a', style='mane', hw=11, hh=10, sw=9, bw=11, th=10, lh=5, depth=6, coat='#52707a', under='#e0d8c4', legs='#3a3a48', boots='#4a342a', wear='skirt', lash=True),
  P('cw_tophat', skin='#dba982', hair='#8a8488', style='side', hat='top', hatc='#38384a', band='#a8864a', hw=9, hh=10, sw=11, bw=11, th=9, lh=4, depth=7, belly=1, coat='#4a4a60', under='#d8d0bc', trim='#c9a04e', legs='#5c5c6a', boots='#241e28', wear='longcoat', beard='waxed', beardc='#8a8488'),
  P('cw_washer', skin='#cf9670', hair='#4a342c', style='bob', hat='kerchief', hatc='#b89a5c', band='#7a6238', hw=11, hh=10, sw=13, bw=15, th=9, lh=3, depth=9, belly=1, coat='#77848e', apron='#a9b3b6', legs='#3a3a48', boots='#3a2a26', wear='skirt', lash=True),
  P('cw_hooded', skin='#936a52', hair='#2c2228', style='short', hat='hood', hatc='#6e5a44', hw=11, hh=10, sw=13, bw=11, th=10, lh=5, depth=7, coat='#7c6850', legs='#3c4456', boots='#2e2628', wear='longcoat', cape='#4c4638'),
]
# ---- the travellers' room, and the rest of Kindlewick
KW3 = [
  P('trav_pedlar', skin='#cc9068', hair='#5a463a', style='short', beard='full', hw=11, hh=11, sw=13, bw=13, th=10, lh=4, depth=8, belly=1, coat='#6a7a5e', under='#d8cbb0', legs='#4c4440', boots='#3a2a24', wear='coat', scarf='#b0703c'),
  P('trav_pilgrim', skin='#8a5e46', hair='#c9c2bc', style='crop', hw=9, hh=11, sw=11, bw=9, th=10, lh=5, depth=6, coat='#a08c68', legs='#5a4c40', boots='#3f3028', wear='robe', trim='#6c5638', beard='long', beardc='#c9c2bc'),
  P('trav_girl', skin='#e9bd98', hair='#6c3c34', style='long', hw=11, hh=10, sw=9, bw=9, th=9, lh=5, depth=6, coat='#5f6f94', under='#e2dac6', legs='#3f3a48', boots='#4a342a', wear='coat', lash=True),
]
KW4 = [
  P('kid_small', skin='#efc39c', hair='#c98f4a', style='bun', hw=11, hh=9, sw=9, bw=9, th=5, lh=2, depth=5, coat='#b8894a', legs='#4a4456', boots='#5a3a30', wear='skirt', blush=True, trim='#e6cc88'),
  P('kid_tall', skin='#a86f50', hair='#2e2228', style='topknot', hw=11, hh=9, sw=9, bw=9, th=6, lh=4, depth=5, coat='#5c7c86', under='#e0d8c4', legs='#5a4a40', boots='#3a2a2a', wear='vest', sleeve='#d9cfb8', scarf='#a8483e'),
  P('lamp_maker', skin='#d8a47e', hair='#8f8a8c', style='mane', glasses=True, hat='headband', hatc='#d8a848', hw=11, hh=11, sw=11, bw=11, th=10, lh=4, depth=7, stoop=1, coat='#54586c', apron='#7a5638', legs='#3a3a48', boots='#2c2428', wear='tunic', trim='#7a5638', sleeve='#c8bca4'),
  P('smug_nan', skin='#d49c78', hair='#cfc8c4', style='mane', hat='flat', hatc='#4a3e3a', hw=11, hh=10, sw=13, bw=13, th=8, lh=3, depth=9, belly=1, stoop=1, coat='#54424a', shawl='#7a6a4a', legs='#3a3238', boots='#2a2024', wear='longcoat'),
  P('smug_oar', skin='#85593f', hair='#221a20', style='crop', hat='beanie', hatc='#6e3a3a', hw=11, hh=11, sw=17, bw=13, th=11, lh=5, depth=9, coat='#6a6656', legs='#3a3640', boots='#241e22', wear='tunic', trim='#8a6a3c', sleeve='#4c5c60', beard='tache', beardc='#2e2428'),
  P('smug_rope', skin='#dca680', hair='#8c4a30', style='topknot', hw=9, hh=10, sw=9, bw=9, th=9, lh=6, depth=5, coat='#7c4a3c', under='#c8b48c', legs='#4c5058', boots='#2c2226', wear='vest', sleeve='#b8a88c', scarf='#3f5a64', lash=True),
  P('smug_tea', skin='#c58e6a', hair='#4a3a34', style='tufts', beard='waxed', hat='kerchief', hatc='#5a6a4c', hw=13, hh=10, sw=11, bw=13, th=9, lh=3, depth=9, belly=2, coat='#6c5a48', under='#cbbfa2', legs='#3c3a40', boots='#2a2024', wear='coat'),
  P('smug_net', skin='#e6b996', hair='#3c3036', style='short', hat='hood', hatc='#44505c', hw=9, hh=10, sw=11, bw=9, th=10, lh=5, depth=6, coat='#4c5a68', legs='#3a3640', boots='#28222a', wear='longcoat', beard='stubble'),
]
BLANKET.update(trav_pedlar='#7a5046', trav_pilgrim='#5a6a80', trav_girl='#8a7a4c')
SHEETS.update(kw2=(KW2, []), kw3=(KW3, ASLEEP), kw4=(KW4, [])); LYING['kw3-asleep'] = KW3
PUSH = ['push_back', 'push_back_b', 'push_side', 'push_side_b']                                # 28-31: their weight against the mud
VALLEY2 = [
  # the night man: small, wiry, wild white hair, a nightshirt under an old army coat
  P('night_man', skin='#d9a888', hair='#ded8d0', style='curls', hw=11, hh=10, sw=11, bw=9, th=9, lh=4, depth=6, stoop=1, coat='#5a5f48', under='#e6dfcc', legs='#d8d0bc', boots='#5a3c30', wear='longcoat', beard='stubble'),
  # the joiner: a pencil-thin, worried man in a leather apron
  P('joiner', skin='#dba783', hair='#6a5040', style='side', hw=9, hh=11, sw=11, bw=9, th=10, lh=5, depth=6, coat='#7f8a94', apron='#8a5f3c', legs='#4a4a54', boots='#3a2c28', wear='tunic', trim='#6a4a30', beard='stubble', sleeve='#b8b4a6'),
  # the comfortable one: round, good plum waistcoat, white sideburns, bowler
  P('townsman', skin='#ecbb98', hair='#d8cfc2', style='side', hat='bowler', hatc='#6a5048', band='#c9a04e', hw=13, hh=10, sw=13, bw=13, th=9, lh=3, depth=9, belly=3, coat='#74485a', under='#e8dfc8', trim='#e0b85c', sleeve='#8a7266', legs='#5a5058', boots='#2e2228', wear='vest', blush=True, beard='tache', beardc='#d8cfc2'),
  # the trader: long teal coat, rust scarf, headwrap, gold trim
  P('trader', skin='#8c5c42', hair='#2a2024', style='bob', hat='beanie', hatc='#b0603a', hw=11, hh=10, sw=13, bw=11, th=10, lh=5, depth=7, coat='#3d7278', under='#e0cfa2', trim='#d8a24c', scarf='#c0643c', legs='#4a3a3c', boots='#3a2622', wear='longcoat', beard='waxed', beardc='#2a2024', bag='#7a4a34'),
  # the market seller: sleeves up, green apron, sunhat
  P('market_seller', skin='#c98c66', hair='#5a3428', style='plait', hat='wide', hatc='#d8bd7c', band='#5f8a5c', hw=11, hh=10, sw=11, bw=13, th=9, lh=4, depth=8, coat='#c98a72', apron='#6f9468', trim='#5f8a5c', legs='#3a3a40', boots='#4a342a', wear='skirt', lash=True, mouth='smile', sleeve='#e2d6bc'),
]
BLANKET.update(night_man='#6a5a78')
SHEETS['valley'] = (VALLEY, ASLEEP + PUSH); SHEETS['valley2'] = (VALLEY2, ASLEEP + PUSH); LYING['valley2-asleep'] = VALLEY2
# ---- the cliffs: wool, rope, lamp soot. Rows: old miner, cook, man by the fire, cliff kid, goat woman, mushroom woman, woman with the bundle, two more for the log
CLIFF = [
  P('old_miner', skin='#c08a6a', hair='#cfc6ba', style='short', hat='bowler', hatc='#7f7a6c', band='#e8bd58', beard='long', beardc='#cfc6ba', hw=11, hh=10, sw=13, bw=11, th=9, lh=3, depth=8, stoop=1, coat='#6a5648', under='#a89878', legs='#44403c', boots='#2e2622', wear='coat', scarf='#8a4438'),
  P('cliff_cook', skin='#a87250', hair='#3a2a2a', style='bun', hw=13, hh=10, sw=15, bw=15, th=9, lh=3, depth=9, belly=1, coat='#8a5444', apron='#c9b48c', legs='#3a3438', boots='#3a2a26', wear='skirt', sleeve='#c9b48c', lash=True, blush=True),
  P('quiet_man', skin='#d2a080', hair='#54443c', style='mane', hw=11, hh=11, sw=17, bw=13, th=10, lh=4, depth=9, coat='#4c5450', legs='#3c3a3c', boots='#2a2422', wear='tunic', cape='#7a6a54', beard='full', trim='#4a3628'),
  P('cliff_kid', skin='#c8906a', hair='#4a3028', style='bob', hat='beanie', hatc='#b0683c', hw=11, hh=9, sw=9, bw=9, th=6, lh=3, depth=6, coat='#6a7a68', legs='#5a4638', boots='#33261f', wear='tunic', trim='#c89a50', scarf='#c89a50'),
  P('goat_woman', skin='#dcae8c', hair='#a8a09a', style='plait', hat='flat', hatc='#6c5a44', hw=9, hh=11, sw=11, bw=9, th=10, lh=6, depth=6, coat='#b8a88c', legs='#54483e', boots='#4a3426', wear='vest', sleeve='#7a8478', scarf='#7a8478', trim='#6c5a44', lash=True),
  P('mush_woman', skin='#e0bfa0', hair='#7a6c78', style='long', hat='wide', hatc='#9a5048', band='#e6d8c0', hw=11, hh=10, sw=11, bw=13, th=8, lh=3, depth=8, stoop=1, coat='#6a5a6c', shawl='#8a8a68', legs='#3a3438', boots='#33282a', wear='skirt', lash=True),
  P('bundle_woman', skin='#a06a4c', hair='#2e2226', style='bob', hat='hood', hatc='#7c4a48', hw=11, hh=10, sw=11, bw=11, th=9, lh=4, depth=7, coat='#74685c', legs='#3a3438', boots='#4a342a', wear='skirt', cape='#7c4a48'),
  P('log_brother', skin='#c8946e', hair='#8a5a3c', style='tufts', beard='full', hw=11, hh=11, sw=13, bw=11, th=11, lh=6, depth=7, coat='#7a7458', under='#b8a888', legs='#4c4650', boots='#33261f', wear='vest', sleeve='#b06a44'),
  P('log_sister', skin='#c8946e', hair='#9a6242', style='topknot', hw=11, hh=10, sw=11, bw=11, th=8, lh=3, depth=7, coat='#56645e', under='#cbbfa2', legs='#5a4a40', boots='#33261f', wear='coat', scarf='#c08a48', lash=True),
]
# ---- the port: sun, salt, borrowed clothes. Everybody from somewhere else, so nobody matches
PORT = [
  P('boat_hand', skin='#7a4e38', hair='#241c20', style='mane', hat='headband', hatc='#c0503e', hw=11, hh=10, sw=13, bw=9, th=9, lh=5, depth=7, coat='#d8d0b8', legs='#4a6078', boots='#5a3c2a', wear='tunic', trim='#34506a', pattern='stripe'),
  P('forger', skin='#e8c2a2', hair='#b8a8a0', style='side', glasses=True, hw=9, hh=11, sw=9, bw=9, th=9, lh=5, depth=5, stoop=1, coat='#4a5a54', under='#ece4cc', legs='#4a4448', boots='#2e2626', wear='longcoat', scarf='#7a4a68', trim='#7a4a68'),
  P('ship_cook', skin='#d79468', hair='#3a2a28', style='tufts', beard='waxed', hat='beanie', hatc='#e6dec8', hw=13, hh=11, sw=15, bw=15, th=9, lh=3, depth=9, belly=3, coat='#c87a4a', apron='#e6dec8', legs='#5a5048', boots='#3a2a24', wear='tunic', sleeve='#d79468', blush=True),
  P('net_mender', skin='#c88e68', hair='#e0dad0', style='bun', hw=11, hh=9, sw=11, bw=13, th=8, lh=2, depth=8, stoop=2, coat='#3f6470', shawl='#d8b46a', legs='#3a3a44', boots='#4a342a', wear='skirt', lash=True),
  P('hauler', skin='#a86c4a', hair='#2a2022', style='bald', beard='full', beardc='#33262a', hw=11, hh=11, sw=17, bw=13, th=11, lh=5, depth=9, coat='#c9a05a', legs='#3f5468', boots='#3a2a24', wear='tunic', trim='#6a3e2c', sleeve='#a86c4a'),
  P('old_sailor', skin='#cf9672', hair='#e8e4da', style='short', hat='cap', hatc='#2f4560', band='#e0b85c', beard='full', beardc='#e8e4da', hw=11, hh=10, sw=13, bw=11, th=9, lh=4, depth=8, belly=1, stoop=1, coat='#35506c', under='#d8ccb0', trim='#e0b85c', legs='#4c4a50', boots='#2c2426', wear='coat'),
  P('tall_hauler', skin='#5e3e30', hair='#1f191e', style='topknot', hw=9, hh=11, sw=13, bw=9, th=11, lh=7, depth=7, coat='#4f8078', legs='#c8b48c', boots='#5a3c2a', wear='vest', sleeve='#5e3e30', trim='#d8a24c', under='#5e3e30'),
  P('port_kid', skin='#d8a078', hair='#b06a3a', style='curls', hw=11, hh=9, sw=9, bw=9, th=5, lh=3, depth=5, coat='#e0c070', legs='#46627a', boots='#d8a078', wear='tunic', trim='#46627a', blush=True),
  P('washer', skin='#b57c58', hair='#33262c', style='mane', hat='headband', hatc='#e0b85c', hw=11, hh=10, sw=13, bw=13, th=10, lh=4, depth=8, coat='#8a4658', apron='#d8ccb0', legs='#3a3a44', boots='#5a3c2a', wear='skirt', sleeve='#c8788a', lash=True),
  P('rope_porter', skin='#eab890', hair='#c98a48', style='crop', hw=11, hh=10, sw=11, bw=11, th=10, lh=5, depth=7, coat='#b45a40', legs='#4a4a58', boots='#3a2a26', wear='tunic', trim='#e8d8b0', pattern='stripe', beard='tache', beardc='#c98a48', bag='#8a6a44'),
]
SHEETS.update(cliffs=(CLIFF, ASLEEP), port=(PORT, ASLEEP)); LYING.update({'cliffs-asleep': CLIFF})
