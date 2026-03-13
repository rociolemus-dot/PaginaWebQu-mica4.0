elements_raw = """
1 H Hidrógeno
2 He Helio
3 Li Litio
4 Be Berilio
5 B Boro
6 C Carbono
7 N Nitrógeno
8 O Oxígeno
9 F Flúor
10 Ne Neón
11 Na Sodio
12 Mg Magnesio
13 Al Aluminio
14 Si Silicio
15 P Fósforo
16 S Azufre
17 Cl Cloro
18 Ar Argón
19 K Potasio
20 Ca Calcio
21 Sc Escandio
22 Ti Titanio
23 V Vanadio
24 Cr Cromo
25 Mn Manganeso
26 Fe Hierro
27 Co Cobalto
28 Ni Níquel
29 Cu Cobre
30 Zn Zinc
31 Ga Galio
32 Ge Germanio
33 As Arsénico
34 Se Selenio
35 Br Bromo
36 Kr Kriptón
37 Rb Rubidio
38 Sr Estroncio
39 Y Itrio
40 Zr Circonio
41 Nb Niobio
42 Mo Molibdeno
43 Tc Tecnecio
44 Ru Rutenio
45 Rh Rodio
46 Pd Paladio
47 Ag Plata
48 Cd Cadmio
49 In Indio
50 Sn Estaño
51 Sb Antimonio
52 Te Telurio
53 I Yodo
54 Xe Xenón
55 Cs Cesio
56 Ba Bario
57 La Lantano
58 Ce Cerio
59 Pr Praseodimio
60 Nd Neodimio
61 Pm Prometio
62 Sm Samario
63 Eu Europio
64 Gd Gadolinio
65 Tb Terbio
66 Dy Disprosio
67 Ho Holmio
68 Er Erbio
69 Tm Tulio
70 Yb Iterbio
71 Lu Lutecio
72 Hf Hafnio
73 Ta Tántalo
74 W Wolframio
75 Re Renio
76 Os Osmio
77 Ir Iridio
78 Pt Platino
79 Au Oro
80 Hg Mercurio
81 Tl Talio
82 Pb Plomo
83 Bi Bismuto
84 Po Polonio
85 At Astato
86 Rn Radón
87 Fr Francio
88 Ra Radio
89 Ac Actinio
90 Th Torio
91 Pa Protactinio
92 U Uranio
93 Np Neptunio
94 Pu Plutonio
95 Am Americio
96 Cm Curio
97 Bk Berkelio
98 Cf Californio
99 Es Einstenio
100 Fm Fermio
101 Md Mendelevio
102 No Nobelio
103 Lr Laurencio
104 Rf Rutherfordio
105 Db Dubnio
106 Sg Seaborgio
107 Bh Bohrio
108 Hs Hassio
109 Mt Meitnerio
110 Ds Darmstadtio
111 Rg Roentgenio
112 Cn Copernicio
113 Nh Nihonio
114 Fl Flerovio
115 Mc Moscovio
116 Lv Livermorio
117 Ts Teneso
118 Og Oganesón
"""

def get_group_period(num):
    if num <= 2:
        return (1 if num==1 else 18, 1)
    if num <= 10:
        return (num-2 if num<=4 else num+8, 2)
    if num <= 18:
        return (num-10 if num<=12 else num+8, 3) # Wait! Group for 13-18. If num is 13 (Al), 13-10+8? No. 13 -> group 13.
    # Actually, simpler explicit map for periods 1-3.
    
    # 4 (Be) -> group 2. 5 (B) -> group 13.
    
    # Let's fix group logic.
    if num <= 2:
        return (1 if num==1 else 18, 1)
    if num <= 10:
        return (num-2 if num<=4 else num+8, 2)
    if num <= 18:
        return (num-10 if num<=12 else num+8-10, 3) # Wait, Al is 13. 13-10=3. 3+10=13. So num is correct. Al is group 13.

# Better yet, list groups:
groups = {
    1: 1, 2: 18,
    3: 1, 4: 2, 5: 13, 6: 14, 7: 15, 8: 16, 9: 17, 10: 18,
    11: 1, 12: 2, 13: 13, 14: 14, 15: 15, 16: 16, 17: 17, 18: 18
}

for i in range(19, 37): groups[i] = i - 18
for i in range(37, 55): groups[i] = i - 36
for i in range(55, 87):
    if 57 <= i <= 71:
        groups[i] = i - 57 + 4
    elif i > 71:
        groups[i] = i - 71 + 3
    else:
        groups[i] = i - 54

for i in range(87, 119):
    if 89 <= i <= 103:
        groups[i] = i - 89 + 4
    elif i > 103:
        groups[i] = i - 103 + 3
    else:
        groups[i] = i - 86

def get_period(num):
    if num <= 2: return 1
    if num <= 10: return 2
    if num <= 18: return 3
    if num <= 36: return 4
    if num <= 54: return 5
    if num <= 86:
        if 57 <= num <= 71: return 9 # Lanthanides below
        return 6
    if num <= 118:
        if 89 <= num <= 103: return 10 # Actinides below
        return 7
    return 7

def get_cat(num):
    nonmetals = {1, 6, 7, 8, 9, 10, 15, 16, 17, 18, 34, 35, 36, 53, 54, 86, 117, 118}
    metalloids = {5, 14, 32, 33, 51, 52, 84, 85}
    if num in nonmetals: return 'nonmetal'
    if num in metalloids: return 'metalloid'
    return 'metal'

lines = []
lines.append("const periodicData = [")
for line in elements_raw.strip().split('\n'):
    parts = line.split(' ')
    num = int(parts[0])
    sym = parts[1]
    name = parts[2]
    g = groups[num]
    p = get_period(num)
    cat = get_cat(num)
    en = "-"
    rad = "-"
    # Handcode a few for those already in script.js
    if num == 1: en, rad = 2.20, 53
    if num == 2: rad = 31
    if num == 3: en, rad = 0.98, 167
    if num == 4: en, rad = 1.57, 112
    if num == 5: en, rad = 2.04, 87
    if num == 6: en, rad = 2.55, 67
    if num == 7: en, rad = 3.04, 56
    if num == 8: en, rad = 3.44, 48
    if num == 9: en, rad = 3.98, 42
    if num == 10: rad = 38
    if num == 11: en, rad = 0.93, 190
    if num == 12: en, rad = 1.31, 145
    if num == 13: en, rad = 1.61, 118
    if num == 14: en, rad = 1.90, 111
    if num == 15: en, rad = 2.19, 98
    if num == 16: en, rad = 2.58, 88
    if num == 17: en, rad = 3.16, 79
    if num == 18: rad = 71
    if num == 19: en, rad = 0.82, 243
    if num == 20: en, rad = 1.00, 194

    # Format output precisely
    enf = f'"{en}"' if en == "-" else str(en)
    radf = f'"{rad}"' if rad == "-" else str(rad)
    
    lines.append(f'    [{num}, "{sym}", "{name}", {g}, {p}, "{cat}", {enf}, {radf}],')
lines[-1] = lines[-1].replace('],', ']')
lines.append("];")

with open("out.js", "w", encoding="utf-8") as f:
    f.write('\n'.join(lines))
