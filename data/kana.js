// Hiragana / Katakana. El katakana se deriva del hiragana (+0x60 en Unicode).
window.KANA_ROWS = [
  { id: 'a',  name: 'あ (vocales)', kana: 'あいうえお', r: ['a','i','u','e','o'] },
  { id: 'k',  name: 'か (k)', kana: 'かきくけこ', r: ['ka','ki','ku','ke','ko'] },
  { id: 's',  name: 'さ (s)', kana: 'さしすせそ', r: ['sa','shi','su','se','so'] },
  { id: 't',  name: 'た (t)', kana: 'たちつてと', r: ['ta','chi','tsu','te','to'] },
  { id: 'n',  name: 'な (n)', kana: 'なにぬねの', r: ['na','ni','nu','ne','no'] },
  { id: 'h',  name: 'は (h)', kana: 'はひふへほ', r: ['ha','hi','fu','he','ho'] },
  { id: 'm',  name: 'ま (m)', kana: 'まみむめも', r: ['ma','mi','mu','me','mo'] },
  { id: 'y',  name: 'や (y)', kana: 'や・ゆ・よ', r: ['ya',null,'yu',null,'yo'] },
  { id: 'r',  name: 'ら (r)', kana: 'らりるれろ', r: ['ra','ri','ru','re','ro'] },
  { id: 'w',  name: 'わ + ん', kana: 'わ・・をん', r: ['wa',null,null,'wo','n'] },
  { id: 'g',  name: 'が (g) ゛', kana: 'がぎぐげご', r: ['ga','gi','gu','ge','go'], extra: true },
  { id: 'z',  name: 'ざ (z) ゛', kana: 'ざじずぜぞ', r: ['za','ji','zu','ze','zo'], extra: true },
  { id: 'd',  name: 'だ (d) ゛', kana: 'だぢづでど', r: ['da','ji','zu','de','do'], extra: true },
  { id: 'b',  name: 'ば (b) ゛', kana: 'ばびぶべぼ', r: ['ba','bi','bu','be','bo'], extra: true },
  { id: 'p',  name: 'ぱ (p) ゜', kana: 'ぱぴぷぺぽ', r: ['pa','pi','pu','pe','po'], extra: true },
];

// Combinaciones (yōon): consonante + ゃ ゅ ょ pequeñas
window.KANA_COMBOS = (function () {
  const base = [
    ['き','k'],['し','sh'],['ち','ch'],['に','n'],['ひ','h'],['み','m'],['り','r'],
    ['ぎ','g'],['じ','j'],['び','b'],['ぴ','p']
  ];
  const smalls = [['ゃ','a'],['ゅ','u'],['ょ','o']];
  return base.map(([k, c]) => {
    const kana = smalls.map(([s]) => k + s);
    const r = smalls.map(([, v]) => (c === 'sh' || c === 'ch' || c === 'j') ? c + v : c + 'y' + v);
    return { id: 'c-' + k, name: k + 'ゃ', kana, r, combo: true };
  });
})();

// Utilidades kana
window.toKatakana = (s) => s.replace(/[ぁ-ゖ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));

// Mnemotécnicos breves en español: una sola imagen clara que une FORMA y SONIDO.
window.KANA_MNEMO = {
  h: {
    'あ': 'Esconde una «a» minúscula abajo, con una cruz encima.',
    'い': 'Dos letras «i» minúsculas una al lado de la otra.',
    'う': 'Una oreja de perfil con una rayita arriba: «¿Uh?».',
    'え': 'Un corredor enérgico hacia la derecha (el punto es la cabeza): «¡Eh!».',
    'お': 'Una gran barriga redonda como una «O», con una gotita de sorpresa: «¡Oh!».',
    'か': 'Un KArateka dando un golpe, con una gota de sudor a la derecha.',
    'き': 'Una llave antigua con dos dientes: «¿QUIén es?» (ki).',
    'く': 'El pico abierto de un CUco cantando «¡cu-cú!».',
    'け': 'Una «K» mayúscula con el palo separado a la izquierda (ke).',
    'こ': 'Dos peces KOi nadando uno encima del otro.',
    'さ': 'Una cara SAtisfecha con una raya arriba y una sonrisa abajo.',
    'し': 'Una caña con anzuelo: cuando pescas te mandan callar, «¡SHhh!» (shi).',
    'す': 'Una cuerda con un nudo en medio para agarrarte y SUbir.',
    'せ': 'Una boca abierta con colmillo largo: tiene SEd.',
    'そ': 'Una SOga que cae en zigzag y se curva abajo.',
    'た': 'Parece literalmente «t» + «a» escritas juntas: TA.',
    'ち': 'Parece un 5 barrigón: «CHInco» (chi).',
    'つ': 'Una ola gigante de TSUnami a punto de romper.',
    'て': 'Una mano tendida ofreciendo algo: «¡TEn!» (y て significa mano).',
    'と': 'Un TOrero con su capote y una banderilla clavada arriba.',
    'な': 'Una boya (cruz) y alguien NAdando al lado (cabeza y olas).',
    'に': 'Un palo y dos rayitas: el 2 en japonés se dice «ni» (二).',
    'ぬ': 'Unos fideos con un NUdo (el rizo pequeño abajo a la derecha).',
    'ね': 'Un gato (NEko) sentado con la cola enroscada abajo.',
    'の': 'Una señal de prohibido de un solo trazo: «¡NO!».',
    'は': 'Parece «Ha» a mano: palo + cruz (H) y lazo (a). Como partícula suena «wa».',
    'ひ': 'Una sonrisa gigante de oreja a oreja: «¡JI, ji!» (hi suave).',
    'ふ': 'El monte FUji en medio con una nubecita a cada lado.',
    'へ': 'Una colina que subes y gritas: «¡HE llegado!». Como partícula suena «e».',
    'ほ': 'Es は con tejado encima: cierra la casa y la vuelve un HOgar.',
    'ま': 'Un MÁstil con dos velas cruzadas y el nudo abajo.',
    'み': 'Un «21» escrito rápido: «MIra, ya tengo 21».',
    'む': 'Una vaca de perfil con cuerno (el punto) y cola: «¡MUUU!».',
    'め': 'Un ojo con una pestaña cruzada («me» significa ojo en japonés).',
    'も': 'Un anzuelo con dos rayas: un pez le dio un MOrdisco.',
    'や': 'Un arco tensado con una flecha larga atravesándolo: «¡YA!».',
    'ゆ': 'Un pez saltando del agua atravesado por un chorro: «¡YUju!».',
    'よ': 'Un YO-YO colgando de un dedo arriba con el nudo abajo.',
    'ら': 'Una RAna sentada de perfil: ojo arriba y barriga redonda abajo.',
    'り': 'Las dos orillas de un RÍo: la derecha baja muy larga.',
    'る': 'Un 3 que termina en una RUeda (rizo abajo).',
    'れ': 'Un pie que sale disparado hacia fuera en un REsbalón.',
    'ろ': 'Un 3 sin rueda abajo: se le cayó porque está ROto.',
    'わ': 'Un perro gordito de espalda redonda ladrando «¡GUAu!» (wa).',
    'を': 'Un surfista cayendo de la ola: «¡Wooo!». Se lee «o» y solo es partícula.',
    'ん': 'Literalmente una «n» minúscula escrita a mano con colita.',
  },
  k: {
    'ア': 'Un hacha o una «A» inclinada a la que le falta la pata derecha.',
    'イ': 'Alguien apoyado en un poste esperando: «i».',
    'ウ': 'Como う pero recto y angular: «u».',
    'エ': 'Una viga en forma de I de un Edificio en obras: «e».',
    'オ': 'Alguien corriendo con los brazos abiertos gritando «¡Oh!».',
    'カ': 'Igual que か en hiragana, pero recto y sin la gota: «ka».',
    'キ': 'Igual que き en hiragana, pero recto y sin la curva de abajo: «ki».',
    'ク': 'El pico afilado de un CUervo: «ku».',
    'ケ': 'Una «K» torcida hacia la izquierda: «ke».',
    'コ': 'Un COfre abierto visto de lado (dos esquinas): «ko».',
    'サ': 'Una mesa con dos patas y un plato de SAlsa: «sa».',
    'シ': 'Carita que mira hacia ARRIBA (rayas tumbadas, cola sube): «shi».',
    'ス': 'Alguien bajando en un tobogán o esquí: «su».',
    'セ': 'Igual que せ en hiragana, pero más recto y con dos trazos: «se».',
    'ソ': 'Una aguja que cae hacia ABAJO desde arriba: «so».',
    'タ': 'Como ク con una rayita cruzada dentro (una TAbla): «ta».',
    'チ': 'Un CHIco con los brazos en cruz y pelo de punta: «chi».',
    'ツ': 'Carita que mira hacia ABAJO (rayas de pie, cola baja): «tsu».',
    'テ': 'Un TElescopio apoyado en su pie: «te».',
    'ト': 'Un TÓtem vertical con una rama saliendo a la derecha: «to».',
    'ナ': 'Una NAvaja en forma de cruz: «na».',
    'ニ': 'Dos rayas horizontales: el 2 en japonés se dice «ni» (二).',
    'ヌ': 'Como ス con un palito que lo cruza formando un NUdo: «nu».',
    'ネ': 'Un nido o poste con sombrero: la parte izquierda de ね («ne»).',
    'ノ': 'Un solo trazo diagonal que corta y dice «¡NO!».',
    'ハ': 'Dos trazos abiertos como una carcajada: «¡HA, ha!».',
    'ヒ': 'Una persona sentada saludando: «¡Hi!».',
    'フ': 'La ladera inclinada del monte FUji: «fu».',
    'ヘ': 'Idéntico a へ en hiragana (la colina): «he».',
    'ホ': 'Una cruz de HOspital con dos patitas abajo: «ho».',
    'マ': 'Un MArtillo visto de lado: «ma».',
    'ミ': 'Tres líneas inclinadas: «MI tres rayas».',
    'ム': 'Un MUñeco o nariz triangular de perfil: «mu».',
    'メ': 'Una X de tachado: «ME equivoqué».',
    'モ': 'Igual que も en hiragana, pero recto: «mo».',
    'ヤ': 'Igual que や en hiragana, pero angular: «ya».',
    'ユ': 'Un gancho o «U» tumbada con base larga: «yu».',
    'ヨ': 'Una «E» al revés haciendo «YO-ga».',
    'ラ': 'Un RAyo con tapa encima: «ra».',
    'リ': 'Igual que り en hiragana: las dos orillas del RÍo.',
    'ル': 'Dos RaÍces abriéndose hacia abajo: «ru».',
    'レ': 'Una «L» inclinada (REgla): «re».',
    'ロ': 'La cabeza cuadrada de un RObot: «ro».',
    'ワ': 'Una copa de vino (WAin) vista de perfil: «wa».',
    'ヲ': 'Casi no se usa nunca (solo raro en cómics/títulos): «o».',
    'ン': 'Un solo trazo que SUBE desde abajo hacia arriba: «n».',
  },
};

// Palabra real de ejemplo para cada kana básico: da una segunda ancla a la memoria (forma + sonido + palabra).
window.KANA_EXAMPLE = {
  h: {
    'あ': ['あい', 'ai', 'amor'], 'い': ['いぬ', 'inu', 'perro'], 'う': ['うみ', 'umi', 'mar'],
    'え': ['えき', 'eki', 'estación'], 'お': ['おちゃ', 'ocha', 'té verde'],
    'か': ['かお', 'kao', 'cara'], 'き': ['きく', 'kiku', 'escuchar'], 'く': ['くつ', 'kutsu', 'zapatos'],
    'け': ['いけ', 'ike', 'estanque'], 'こ': ['こい', 'koi', 'carpa koi / amor'],
    'さ': ['さくら', 'sakura', 'cerezo en flor'], 'し': ['すし', 'sushi', 'sushi'], 'す': ['すき', 'suki', 'me gusta'],
    'せ': ['せんせい', 'sensei', 'profesor'], 'そ': ['そら', 'sora', 'cielo'],
    'た': ['たこ', 'tako', 'pulpo'], 'ち': ['いち', 'ichi', 'uno'], 'つ': ['つき', 'tsuki', 'luna'],
    'て': ['て', 'te', 'mano'], 'と': ['とり', 'tori', 'pájaro'],
    'な': ['なつ', 'natsu', 'verano'], 'に': ['にほん', 'nihon', 'Japón'], 'ぬ': ['いぬ', 'inu', 'perro'],
    'ね': ['ねこ', 'neko', 'gato'], 'の': ['のみもの', 'nomimono', 'bebida'],
    'は': ['はし', 'hashi', 'palillos'], 'ひ': ['ひと', 'hito', 'persona'], 'ふ': ['ふゆ', 'fuyu', 'invierno'],
    'へ': ['へや', 'heya', 'habitación'], 'ほ': ['ほし', 'hoshi', 'estrella'],
    'ま': ['まえ', 'mae', 'delante'], 'み': ['みみ', 'mimi', 'oreja'], 'む': ['むし', 'mushi', 'insecto'],
    'め': ['あめ', 'ame', 'lluvia'], 'も': ['もも', 'momo', 'melocotón'],
    'や': ['やま', 'yama', 'montaña'], 'ゆ': ['ゆき', 'yuki', 'nieve'], 'よ': ['よる', 'yoru', 'noche'],
    'ら': ['そら', 'sora', 'cielo'], 'り': ['とり', 'tori', 'pájaro'], 'る': ['さる', 'saru', 'mono'],
    'れ': ['これ', 'kore', 'esto'], 'ろ': ['いろ', 'iro', 'color'],
    'わ': ['わたし', 'watashi', 'yo'], 'を': ['すしを たべる', 'sushi o taberu', 'como sushi'], 'ん': ['ほん', 'hon', 'libro'],
  },
  k: {
    'ア': ['アイス', 'aisu', 'helado'], 'イ': ['トイレ', 'toire', 'baño'], 'ウ': ['ハウス', 'hausu', 'casa (house)'],
    'エ': ['エアコン', 'eakon', 'aire acondicionado'], 'オ': ['カラオケ', 'karaoke', 'karaoke'],
    'カ': ['カメラ', 'kamera', 'cámara'], 'キ': ['スキー', 'sukii', 'esquí'], 'ク': ['クラス', 'kurasu', 'clase'],
    'ケ': ['ケーキ', 'keeki', 'tarta'], 'コ': ['コーヒー', 'koohii', 'café'],
    'サ': ['サラダ', 'sarada', 'ensalada'], 'シ': ['タクシー', 'takushii', 'taxi'], 'ス': ['スマホ', 'sumaho', 'móvil'],
    'セ': ['セール', 'seeru', 'rebajas'], 'ソ': ['ソース', 'soosu', 'salsa'],
    'タ': ['タクシー', 'takushii', 'taxi'], 'チ': ['チケット', 'chiketto', 'entrada, billete'], 'ツ': ['シャツ', 'shatsu', 'camisa'],
    'テ': ['テスト', 'tesuto', 'examen'], 'ト': ['トイレ', 'toire', 'baño'],
    'ナ': ['バナナ', 'banana', 'plátano'], 'ニ': ['アニメ', 'anime', 'anime'], 'ヌ': ['ヌードル', 'nuudoru', 'fideos (noodle)'],
    'ネ': ['ネクタイ', 'nekutai', 'corbata'], 'ノ': ['ノート', 'nooto', 'cuaderno'],
    'ハ': ['ハンバーガー', 'hanbaagaa', 'hamburguesa'], 'ヒ': ['ヒント', 'hinto', 'pista'], 'フ': ['カフェ', 'kafe', 'cafetería'],
    'ヘ': ['ヘルメット', 'herumetto', 'casco'], 'ホ': ['ホテル', 'hoteru', 'hotel'],
    'マ': ['マンガ', 'manga', 'manga'], 'ミ': ['ミルク', 'miruku', 'leche'], 'ム': ['ゲーム', 'geemu', 'videojuego'],
    'メ': ['メニュー', 'menyuu', 'menú'], 'モ': ['メモ', 'memo', 'nota, apunte'],
    'ヤ': ['タイヤ', 'taiya', 'neumático'], 'ユ': ['メニュー', 'menyuu', 'menú'], 'ヨ': ['ヨーグルト', 'yooguruto', 'yogur'],
    'ラ': ['ラーメン', 'raamen', 'ramen'], 'リ': ['アプリ', 'apuri', 'app'], 'ル': ['ルール', 'ruuru', 'regla'],
    'レ': ['レストラン', 'resutoran', 'restaurante'], 'ロ': ['ロボット', 'robotto', 'robot'],
    'ワ': ['ワイン', 'wain', 'vino'], 'ヲ': ['ヲタク', 'otaku', 'otaku (uso raro)'], 'ン': ['パン', 'pan', 'pan'],
  },
};

// Diferencias por parejas de letras parecidas: así solo comparas con letras que YA conoces,
// y cuando fallas en un test te explica justo la diferencia entre la que elegiste y la correcta.
window.KANA_PAIRS = {
  h: [
    ['あ', 'お', 'あ lleva una cruz arriba y sin punto; お lleva un puntito arriba a la derecha.'],
    ['い', 'り', 'En い los dos trazos miden parecido; en り el derecho baja mucho más largo.'],
    ['い', 'こ', 'い va de pie (vertical); こ es lo mismo pero tumbado (horizontal).'],
    ['こ', 'に', 'に es こ con un palo vertical delante; こ va solo.'],
    ['こ', 'た', 'た lleva una cruz delante de こ; こ va solo.'],
    ['に', 'た', 'に empieza con un palo; た empieza con una cruz («t»).'],
    ['さ', 'き', 'さ tiene 1 raya arriba; き tiene 2 rayas arriba.'],
    ['さ', 'ち', 'La barriga de さ mira a la izquierda y va suelta; la de ち mira a la derecha y va unida (como un 5).'],
    ['し', 'つ', 'し baja de arriba abajo (anzuelo); つ va tumbado en horizontal (ola).'],
    ['う', 'つ', 'う va de pie y lleva una rayita encima; つ va tumbado y sin rayita.'],
    ['う', 'ら', 'ら tiene un palo que baja a la izquierda; う es solo rayita + curva.'],
    ['く', 'へ', 'く apunta a la izquierda (pico); へ apunta hacia arriba (colina).'],
    ['け', 'は', 'け es poste + cruz sin lazo; は acaba en lazo abajo.'],
    ['は', 'ほ', 'は tiene 1 raya a la derecha; ほ tiene 2 (tejado).'],
    ['ほ', 'ま', 'ほ lleva un poste a la izquierda; ま no tiene poste.'],
    ['ま', 'よ', 'ま tiene 2 rayas cruzando el palo; よ solo tiene 1 rayita a la derecha.'],
    ['ま', 'も', 'ま acaba en lazo; も acaba en gancho hacia arriba (como し).'],
    ['の', 'め', 'の es un remolino limpio; め lleva un palito que lo cruza.'],
    ['め', 'ぬ', 'め acaba limpio; ぬ acaba en un rizo (nudo) abajo a la derecha.'],
    ['の', 'ぬ', 'の es un solo remolino; ぬ lleva palito cruzado y rizo al final.'],
    ['す', 'む', 'す baja recto y sin punto; む saca la cola a la derecha y lleva un puntito.'],
    ['お', 'む', 'お se cierra redondo; む saca la cola hacia la derecha.'],
    ['れ', 'わ', 'Misma pierna izquierda: れ sale disparada hacia fuera; わ se cierra redonda.'],
    ['れ', 'ね', 'Misma pierna izquierda: れ sale hacia fuera; ね acaba en rizo (cola de gato).'],
    ['ね', 'わ', 'Misma pierna izquierda: ね acaba en rizo; わ se cierra redonda sin rizo.'],
    ['ぬ', 'ね', 'ね tiene un palo vertical recto a la izquierda; ぬ no tiene palo vertical.'],
    ['ろ', 'る', 'ろ acaba abierto sin rueda (ROto); る acaba en un rizo (RUeda).'],
    ['た', 'な', 'た lleva こ a la derecha; な lleva puntito y lazo.'],
    ['か', 'や', 'En か la rayita va suelta a un lado; en や la raya larga cruza el gancho.'],
    ['て', 'と', 'て es 1 solo trazo; と son 2 trazos (palito arriba + curva).'],
    ['て', 'そ', 'て es una curva limpia; そ hace zigzag arriba antes de bajar.'],
    ['そ', 'ん', 'そ empieza con zigzag arriba; ん baja inclinado y hace una «n».'],
    ['え', 'そ', 'え lleva un puntito arriba y cola larga; そ no tiene punto.'],
    ['え', 'ん', 'え lleva punto arriba y zigzag; ん no tiene punto y parece una «n».'],
    ['ひ', 'ふ', 'ひ es una sonrisa de un trazo; ふ son 4 piezas sueltas.'],
    ['お', 'を', 'Suenan igual («o»): お se usa en palabras normales y を solo como partícula.'],
    ['せ', 'さ', 'せ tiene dos palos verticales cruzando la raya; さ solo tiene uno en diagonal.'],
    ['ゆ', 'よ', 'ゆ es un lazo grande cruzado por un palo; よ tiene el lazo abajo y una rayita.'],
    ['み', 'む', 'み parece un 21 cruzado por un palo a la derecha; む lleva un puntito arriba.'],
  ],
  k: [
    ['シ', 'ツ', 'シ mira hacia ARRIBA (rayas tumbadas, la cola sube); ツ mira hacia ABAJO (rayas de pie, la cola baja).'],
    ['ソ', 'ン', 'ソ baja desde ARRIBA; ン sube desde ABAJO (como シ).'],
    ['ク', 'タ', 'タ es ク con una rayita cruzada dentro.'],
    ['ク', 'ケ', 'ケ lleva un palo izquierdo que baja en curva; ク solo tiene el pico arriba.'],
    ['ク', 'ワ', 'ク tiene una patita arriba a la izquierda; ワ empieza con un palo vertical limpio.'],
    ['ウ', 'ワ', 'ウ es ワ con un sombrero (rayita arriba).'],
    ['ウ', 'フ', 'フ es solo la curva; ウ lleva palo izquierdo y rayita arriba.'],
    ['コ', 'ユ', 'コ cierra arriba y abajo igual; ユ tiene la base de abajo mucho más larga.'],
    ['コ', 'ヨ', 'コ tiene 2 rayas horizontales; ヨ tiene 3 (como una E al revés).'],
    ['コ', 'ロ', 'コ está abierto por la izquierda; ロ es un cuadrado cerrado (robot).'],
    ['ス', 'ヌ', 'ヌ es ス con un palito que lo cruza por el medio.'],
    ['ア', 'マ', 'ア tiene un palo que baja en curva; マ acaba en un trazo corto hacia abajo a la derecha.'],
    ['ル', 'レ', 'ル son dos raíces separadas; レ es un solo trazo como una «L».'],
    ['チ', 'テ', 'チ tiene techo inclinado y palo curvo; テ tiene dos rayas rectas arriba.'],
    ['ニ', 'ミ', 'ニ son 2 rayas horizontales; ミ son 3 rayas inclinadas.'],
    ['キ', 'チ', 'キ tiene dos rayas cruzadas en diagonal; チ empieza con techo y palo que baja en curva.'],
    ['ノ', 'メ', 'ノ es 1 solo trazo diagonal; メ son 2 trazos en X.'],
    ['ナ', 'メ', 'ナ es una cruz recta (+); メ es una X inclinada.'],
    ['オ', 'ホ', 'オ cruza hacia la izquierda desde el palo; ホ tiene dos patitas simétricas abajo.'],
    ['セ', 'ヒ', 'セ tiene raya arriba con gancho; ヒ tiene la raya pequeña a la derecha del palo.'],
  ],
};

// Contraste exacto entre dos letras concretas (ideal cuando fallas eligiendo una por otra)
window.kanaPairDiff = function (sc, a, b) {
  if (!a || !b || a === b) return '';
  const hit = (window.KANA_PAIRS[sc] || []).find(([x, y]) => (x === a && y === b) || (x === b && y === a));
  return hit ? hit[2] : '';
};

// Diferencias de `ch` solo frente a letras en `known` (si `known` es null, devuelve todas)
window.kanaDiffFor = function (sc, ch, known = null) {
  const list = (window.KANA_PAIRS[sc] || []).filter(([x, y]) => (x === ch || y === ch) && (!known || known.has(x === ch ? y : x)));
  if (!list.length) return '';
  return list.slice(0, 2).map(([, , msg]) => msg).join(' ');
};

// Compatibilidad: mapa completo de diferencias por hiragana básico (usado en referencia y tests)
window.KANA_DIFF = {};
window.KANA_ROWS.filter((r) => !r.extra).flatMap((r) => [...r.kana]).filter((c) => c !== '・').forEach((ch) => {
  window.KANA_DIFF[ch] = window.kanaDiffFor('h', ch, null) || 'Forma propia: fíjate bien en su truco visual.';
});

// Ruta lógica por filas del gojūon (a-i-u-e-o → ka-ki-ku-ke-ko → ...), igual para Hiragana y Katakana.
// Separa las letras parecidas en lecciones distintas para no confundirlas al principio y da palabras reales desde la lección 1.
const ROW_META = {
  a: { title: 'Las 5 vocales', key: 'a · i · u · e · o. Base de todo el japonés: cada fila repite estas 5 vocales.' },
  k: { title: 'Fila K', key: 'ka · ki · ku · ke · ko. Siempre suena fuerte (k).' },
  s: { title: 'Fila S', key: 'sa · shi · su · se · so. Ojo: no existe «si», se dice «shi».' },
  t: { title: 'Fila T', key: 'ta · chi · tsu · te · to. Dos excepciones: «chi» y «tsu».' },
  n: { title: 'Fila N', key: 'na · ni · nu · ne · no. Cinco sonidos regulares sin sorpresas.' },
  h: { title: 'Fila H', key: 'ha · hi · fu · he · ho. La h suena suave y «fu» se sopla.' },
  m: { title: 'Fila M', key: 'ma · mi · mu · me · mo. Las cinco siguen el patrón a-i-u-e-o.' },
  y: { title: 'Fila Y', key: 'ya · yu · yo. ¡Solo 3 letras! Muy usadas en combinaciones.' },
  r: { title: 'Fila R', key: 'ra · ri · ru · re · ro. Suena como nuestra r suave (como en «caro»).' },
  w: { title: 'Fila W y N', key: 'wa · o (partícula) · n. ¡Últimas 3 letras y ya tienes las 46 básicas!' },
};

window.kanaLessons = function (sc = 'h') {
  const tr = (s) => (sc === 'k' ? window.toKatakana(s) : s);
  const basics = window.KANA_ROWS.filter((r) => !r.extra).map((row) => ({
    id: sc + '-' + row.id,
    row: row.id,
    script: sc,
    title: ROW_META[row.id].title,
    kana: tr(row.kana.replace(/・/g, '')),
    key: ROW_META[row.id].key,
  }));
  const dak = tr('がぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽ');
  return [
    ...basics,
    {
      id: sc + '-dakuten', script: sc, rule: 'dakuten', kana: dak,
      title: 'Comillas ゛ y círculo ゜',
      key: 'No hay letras nuevas: ゛ y ゜ cambian el sonido de las filas K, S, T y H que ya sabes.',
    },
    {
      id: sc + '-combo', script: sc, rule: 'combo', combos: true,
      title: sc === 'k' ? 'Combinaciones (キャ, シュ…)' : 'Combinaciones (きゃ, しゅ…)',
      key: sc === 'k'
        ? 'Una ャ, ュ o ョ pequeña se pega a la columna «i» y forman una sola sílaba.'
        : 'Una ゃ, ゅ o ょ pequeña se pega a la columna «i» y forman una sola sílaba.',
    },
    {
      id: sc + '-read', script: sc, rule: 'read',
      title: 'Leer de verdad',
      key: sc === 'k'
        ? 'La raya ー alarga la vocal, ッ hace una pausa doble y las vocales pequeñas crean sonidos extranjeros.'
        : 'La っ pequeña, las vocales largas y las tres partículas que se leen distinto (は, へ, を).',
    },
  ];
};
window.KANA_LESSONS = window.kanaLessons('h');
window.KANA_LESSONS_K = window.kanaLessons('k');

// Explicaciones de las lecciones de reglas: [título, texto, ejemplos [kana, romaji, significado]]
window.KANA_RULES = {
  dakuten: [
    ['゛ ensucia el sonido', 'Las comillas ゛ hacen vibrar la garganta en las filas que ya conoces: k → g, s → z, t → d, h → b.', [['か → が', 'ka → ga', ''], ['さ → ざ', 'sa → za', ''], ['た → だ', 'ta → da', ''], ['は → ば', 'ha → ba', '']]],
    ['゜ hace explotar la h', 'El circulito ゜ solo va con la fila H y la convierte en p: piensa en una pompa que explota, «¡p!».', [['は → ぱ', 'ha → pa', ''], ['ほ → ぽ', 'ho → po', '']]],
    ['Las especiales: じ, ぢ y づ', 'し + ゛ = じ (ji). ぢ y づ suenan como じ y ず y casi no se usan.', [['ごはん', 'gohan', 'arroz, comida'], ['だいじょうぶ', 'daijoubu', 'está bien']]],
  ],
  combo: [
    ['La pequeña se pega', 'Una ゃ, ゅ, ょ pequeña se pega a una letra acabada en «i» y forman UNA sílaba: き + ゃ = きゃ (kya).', [['きゃ', 'kya', ''], ['りゅ', 'ryu', ''], ['ひょ', 'hyo', '']]],
    ['Mira el tamaño', 'Grande son dos sílabas; pequeña, una: きや = ki-ya, きゃ = kya.', [['びょういん', 'byouin', 'hospital'], ['びよういん', 'biyouin', 'peluquería']]],
    ['Las especiales', 'Con し, ち y じ no se escribe la y: しゃ = sha, ちゃ = cha, じゃ = ja.', [['しゃしん', 'shashin', 'foto'], ['おちゃ', 'ocha', 'té verde'], ['じゃあね', 'jaane', '¡nos vemos!']]],
  ],
  read: [
    ['っ pequeña: una pausa', 'La っ pequeña no suena: haces una pausa cortita y la consonante siguiente sale doble. きって = ki-t-te.', [['きって', 'kitte', 'sello (de correos)'], ['ちょっと', 'chotto', 'un poco, espera'], ['いっしょ', 'issho', 'juntos']]],
    ['Vocales largas', 'Dos vocales seguidas se alargan: おかあさん = okaasan. Y ojo: おう suena «oo» y えい suena «ee».', [['おかあさん', 'okaasan', 'madre'], ['ありがとう', 'arigatou', 'gracias'], ['せんせい', 'sensei', 'profesor']]],
    ['Tres partículas que engañan', 'Como partícula, は se lee «wa», へ se lee «e» y を se lee «o». En palabras normales se leen normal.', [['こんにちは', 'konnichiwa', 'hola (de día)'], ['わたしは', 'watashi wa', 'yo… (tema)'], ['すしを たべる', 'sushi o taberu', 'como sushi']]],
  ],
};

window.KANA_RULES_K = {
  dakuten: [
    ['゛ ensucia el sonido', 'Igual que en hiragana: カ→ガ (g), サ→ザ (z), タ→ダ (d), ハ→バ (b).', [['カ → ガ', 'ka → ga', ''], ['サ → ザ', 'sa → za', ''], ['タ → ダ', 'ta → da', ''], ['ハ → バ', 'ha → ba', '']]],
    ['゜ convierte H en P', 'El circulito ゜ solo va en la fila H y la vuelve P.', [['ハ → パ', 'ha → pa', ''], ['ホ → ポ', 'ho → po', ''], ['パン', 'pan', 'pan']]],
    ['Ejemplos de a diario', 'Verás estas letras en todas partes en Japón.', [['ビール', 'biiru', 'cerveza'], ['ゲーム', 'geemu', 'videojuego'], ['コンビニ', 'konbini', 'tienda 24 h']]],
  ],
  combo: [
    ['La pequeña se pega', 'ャ, ュ, ョ pequeñas se pegan a la columna «i» igual que en hiragana: キャ = kya, シュ = shu, チョ = cho.', [['キャ', 'kya', ''], ['シュ', 'shu', ''], ['チョ', 'cho', '']]],
    ['Préstamos comunes', 'Fíjate en cómo suenan en palabras que ya conoces.', [['ジュース', 'juusu', 'zumo, refresco'], ['チョコレート', 'chokoreeto', 'chocolate'], ['マンション', 'manshon', 'piso']]],
  ],
  read: [
    ['La raya ー alarga la vocal', 'En katakana la vocal larga es facilísima: una raya ー repite la vocal anterior. コーヒー = koohii.', [['コーヒー', 'koohii', 'café'], ['スーパー', 'suupaa', 'supermercado'], ['ラーメン', 'raamen', 'ramen']]],
    ['ッ pequeña: pausa doble', 'Igual que っ en hiragana: pausa cortita antes de la consonante siguiente.', [['チケット', 'chiketto', 'entrada, billete'], ['サッカー', 'sakkaa', 'fútbol'], ['バッテリー', 'batterii', 'batería']]],
    ['Vocales pequeñas para sonidos extranjeros', 'Para sonidos que no existen en japonés (ti, fa, wa, che…) se pega una ァィゥェォ pequeña.', [['シャワー', 'shawaa', 'ducha'], ['ワイファイ', 'waifai', 'wifi'], ['パーティー', 'paatii', 'fiesta']]],
  ],
};

window.kanaRules = (sc, rule) => ((sc === 'k' ? window.KANA_RULES_K : window.KANA_RULES)[rule] || []);

// Palabras en hiragana para leer desde la lección 1 (vocales): cada una se desbloquea cuando conoces sus letras.
// [kana, romaji, significado, nota opcional]
window.HIRAGANA_WORDS = [
  ['あい','ai','amor'], ['いい','ii','bien, bueno'], ['あう','au','quedar, encontrarse'], ['いう','iu','decir'], ['いいえ','iie','no'], ['おい','oi','¡oye!'],
  ['こい','koi','carpa koi','También significa "amor" (恋).'], ['にこにこ','nikoniko','sonriendo'], ['いけ','ike','estanque'], ['はこ','hako','caja'],
  ['はい','hai','sí'], ['こけ','koke','musgo'], ['いま','ima','ahora'], ['ここ','koko','aquí'], ['よこ','yoko','al lado'],
  ['もも','momo','melocotón'], ['もり','mori','bosque'], ['いち','ichi','uno'], ['さけ','sake','sake','También "salmón": el contexto lo aclara.'],
  ['きもち','kimochi','sentimiento'], ['ちいさい','chiisai','pequeño'], ['いき','iki','aliento'], ['くち','kuchi','boca'], ['くつ','kutsu','zapatos'],
  ['つき','tsuki','luna'], ['はし','hashi','palillos','También "puente": cambia la entonación.'], ['しま','shima','isla'], ['ほし','hoshi','estrella'],
  ['いく','iku','ir'], ['きく','kiku','escuchar'], ['くさい','kusai','apesta'], ['いぬ','inu','perro'], ['きのこ','kinoko','seta'],
  ['もの','mono','cosa'], ['こめ','kome','arroz (sin cocer)'], ['まめ','mame','alubia, judía'], ['あさ','asa','la mañana'], ['あお','ao','azul'],
  ['あき','aki','otoño'], ['すし','sushi','sushi'], ['すき','suki','me gusta'], ['いす','isu','silla'], ['むし','mushi','insecto, bicho'],
  ['あし','ashi','pie, pierna'], ['あめ','ame','lluvia','También "caramelo" (飴).'], ['おいしい','oishii','¡qué rico!'], ['あつい','atsui','hace calor'],
  ['さむい','samui','hace frío'], ['おおきい','ookii','grande'], ['すこし','sukoshi','un poco'], ['あまい','amai','dulce'], ['むすめ','musume','hija'],
  ['ねこ','neko','gato'], ['これ','kore','esto'], ['あれ','are','aquello'], ['ねむい','nemui','tengo sueño'], ['にわ','niwa','jardín'],
  ['いろ','iro','color'], ['くるま','kuruma','coche'], ['さる','saru','mono (animal)'], ['うし','ushi','vaca'], ['くろい','kuroi','negro'],
  ['しろい','shiroi','blanco'], ['ある','aru','hay (cosas)'], ['いる','iru','hay (personas, animales)'], ['うるさい','urusai','¡qué ruido!, pesado'],
  ['さくら','sakura','cerezo en flor'], ['はる','haru','primavera'], ['よる','yoru','la noche'], ['くすり','kusuri','medicina'], ['うち','uchi','mi casa'],
  ['ろく','roku','seis'], ['たかい','takai','caro, alto'], ['やすい','yasui','barato'], ['なつ','natsu','verano'], ['なか','naka','dentro'],
  ['かさ','kasa','paraguas'], ['あなた','anata','tú'], ['わたし','watashi','yo'], ['した','shita','abajo'], ['やま','yama','montaña'],
  ['かお','kao','cara'], ['はやい','hayai','rápido'], ['おかし','okashi','dulces, chuches'], ['さかな','sakana','pescado'], ['たこ','tako','pulpo'],
  ['からい','karai','picante'], ['かわいい','kawaii','mono, adorable'], ['あたらしい','atarashii','nuevo'], ['たのしい','tanoshii','divertido'],
  ['なに','nani','¿qué?'], ['やさい','yasai','verdura'], ['へや','heya','habitación'], ['あした','ashita','mañana (el día)'], ['あかい','akai','rojo'],
  ['そと','soto','fuera'], ['おとこ','otoko','hombre'], ['おんな','onna','mujer'], ['ほん','hon','libro'], ['にほん','nihon','Japón'],
  ['てんき','tenki','el tiempo (clima)'], ['とり','tori','pájaro, pollo'], ['そら','sora','cielo'], ['うそ','uso','¡mentira!'], ['とても','totemo','muy'],
  ['いくら','ikura','¿cuánto cuesta?'], ['すてき','suteki','precioso'], ['ひと','hito','persona'], ['ふね','fune','barco'], ['ひる','hiru','mediodía'],
  ['みみ','mimi','oreja'], ['うみ','umi','mar'], ['みち','michi','calle, camino'], ['のみもの','nomimono','bebida'], ['ひとつ','hitotsu','uno (cosa)'],
  ['ふたつ','futatsu','dos (cosas)'], ['おふろ','ofuro','bañera, baño caliente'], ['さいふ','saifu','cartera'], ['ふく','fuku','ropa'], ['みなみ','minami','sur'],
  ['えき','eki','estación'], ['みせ','mise','tienda'], ['ゆき','yuki','nieve'], ['ふゆ','fuyu','invierno'], ['なまえ','namae','nombre'],
  ['うえ','ue','arriba'], ['まえ','mae','delante'], ['いえ','ie','casa (edificio)'], ['せんせい','sensei','profesor'], ['ゆめ','yume','sueño (lo que sueñas)'],
  ['せかい','sekai','mundo'], ['おかね','okane','dinero'], ['すみません','sumimasen','perdón, disculpe'], ['おゆ','oyu','agua caliente'],
  ['ともだち','tomodachi','amigo'], ['ひだり','hidari','izquierda'], ['みぎ','migi','derecha'], ['ごはん','gohan','arroz, comida'], ['たまご','tamago','huevo'],
  ['かぞく','kazoku','familia'], ['でんわ','denwa','teléfono'], ['どこ','doko','¿dónde?'], ['だれ','dare','¿quién?'], ['みず','mizu','agua'],
  ['かぜ','kaze','viento, resfriado'], ['ちず','chizu','mapa'], ['かばん','kaban','bolso, mochila'], ['えんぴつ','enpitsu','lápiz'], ['さんぽ','sanpo','paseo'],
  ['てんぷら','tenpura','tempura'], ['わさび','wasabi','wasabi'], ['いただきます','itadakimasu','¡que aproveche! (antes de comer)'], ['ごめんなさい','gomennasai','lo siento'],
  ['おはよう','ohayou','¡buenos días!'], ['ありがとう','arigatou','gracias'], ['えいご','eigo','inglés (idioma)'], ['くうこう','kuukou','aeropuerto'], ['ぎんこう','ginkou','banco'],
  ['きょう','kyou','hoy'], ['しゃしん','shashin','foto'], ['ちょっと','chotto','un poco, espera'], ['いしゃ','isha','médico'], ['おちゃ','ocha','té verde'],
  ['びょういん','byouin','hospital'], ['りょこう','ryokou','viaje'], ['でんしゃ','densha','tren'], ['じゃあね','jaane','¡nos vemos!'], ['だいじょうぶ','daijoubu','está bien, no pasa nada'],
  ['かいしゃ','kaisha','empresa'], ['としょかん','toshokan','biblioteca'], ['ぎゅうにゅう','gyuunyuu','leche'], ['しゅくだい','shukudai','deberes'], ['きって','kitte','sello (de correos)'],
  ['がっこう','gakkou','colegio'], ['ざっし','zasshi','revista'], ['いっしょ','issho','juntos'], ['おかあさん','okaasan','madre'], ['おとうさん','otousan','padre'],
  ['こんにちは','konnichiwa','hola (de día)','Aquí は es partícula: se lee "wa".'], ['こんばんは','konbanwa','buenas noches (al llegar)','は se lee "wa".'],
];

// Palabras en katakana para practicar la lectura desde las primeras filas: préstamos cotidianos.
// [kana, romaji, significado, nota opcional (falsos amigos, uso)]
window.KATAKANA_WORDS = [
  ['エコ','eko','ecológico'], ['キー','kii','llave, tecla'], ['カー','kaa','coche'], ['カカオ','kakao','cacao'],
  ['スキー','sukii','esquí'], ['キス','kisu','beso'], ['コース','koosu','curso, menú cerrado'], ['ソース','soosu','salsa'], ['ケース','keesu','funda, estuche'],
  ['サイト','saito','sitio web'], ['カット','katto','corte (de pelo)'], ['セット','setto','menú, conjunto'], ['テキスト','tekisuto','libro de texto'],
  ['テニス','tenisu','tenis'], ['ニット','nitto','jersey de punto'], ['ネクタイ','nekutai','corbata'],
  ['ヒント','hinto','pista'], ['メモ','memo','nota, apunte'], ['マイク','maiku','micrófono'], ['チーム','chiimu','equipo'], ['タイム','taimu','tiempo'],
  ['タイヤ','taiya','neumático'], ['カメラ','kamera','cámara'], ['カラー','karaa','color'], ['ルール','ruuru','regla'],
  ['ワイン','wain','vino'], ['コイン','koin','moneda'], ['サイン','sain','firma, autógrafo'], ['ライン','rain','línea, LINE'],
  ['コンビニ','konbini','tienda 24 h (konbini)'], ['トイレ','toire','baño'], ['レジ','reji','caja (para pagar)'],
  ['レシート','reshiito','ticket de compra'], ['カード','kaado','tarjeta'], ['ポイントカード','pointo kaado','tarjeta de puntos'],
  ['スーパー','suupaa','supermercado'], ['デパート','depaato','grandes almacenes'], ['セール','seeru','rebajas'],
  ['サイズ','saizu','talla'], ['メニュー','menyuu','carta, menú'], ['ビール','biiru','cerveza'],
  ['コーヒー','koohii','café'], ['ジュース','juusu','zumo, refresco'], ['ラーメン','raamen','ramen'],
  ['カレー','karee','curry'], ['パン','pan','pan','Viene del portugués "pão".'], ['ケーキ','keeki','tarta, pastel'],
  ['アイス','aisu','helado','No es "hielo": hielo es 氷 (koori).'], ['チキン','chikin','pollo (frito)'], ['サラダ','sarada','ensalada'],
  ['タクシー','takushii','taxi'], ['バス','basu','autobús','También "baño" (bath): el contexto lo aclara.'], ['ホーム','hoomu','andén','En la estación, ホーム es el andén, no "casa".'],
  ['チケット','chiketto','entrada, billete'], ['ホテル','hoteru','hotel'], ['エレベーター','erebeetaa','ascensor'],
  ['スマホ','sumaho','móvil'], ['パソコン','pasokon','ordenador'], ['アプリ','apuri','app'],
  ['パスワード','pasuwaado','contraseña'], ['ワイファイ','waifai','wifi'], ['バッテリー','batterii','batería'],
  ['アルバイト','arubaito','trabajo a tiempo parcial','Viene del alemán "Arbeit". Abreviado: バイト.'], ['アパート','apaato','piso (edificio bajo)'], ['マンション','manshon','piso (edificio alto)','Falso amigo: no es una mansión, es un piso normal.'],
  ['テスト','tesuto','examen'], ['レポート','repooto','trabajo escrito (uni)'], ['ゼミ','zemi','seminario (uni)'],
  ['サークル','saakuru','club de la uni'], ['ノート','nooto','cuaderno','No es "nota": es la libreta.'], ['ペン','pen','bolígrafo'],
  ['シャワー','shawaa','ducha'], ['エアコン','eakon','aire acondicionado'], ['テレビ','terebi','tele'],
  ['カラオケ','karaoke','karaoke'], ['ゲーム','geemu','videojuego'], ['アニメ','anime','anime'],
  ['サッカー','sakkaa','fútbol'], ['スペイン','supein','España'], ['モロッコ','morokko','Marruecos'],
  ['レストラン','resutoran','restaurante'], ['ハンバーガー','hanbaagaa','hamburguesa'], ['チョコレート','chokoreeto','chocolate'],
];

// Kana que se confunden entre sí: salen juntos como opciones cuando ya los conoces
window.KANA_CONFUSE = {
  h: [['い','り','こ','に'], ['け','は','ほ'], ['ま','よ','も','ほ'], ['さ','き','ち'], ['し','つ','く','へ'], ['の','め','ぬ'], ['あ','お','め'],
    ['す','む','お'], ['れ','ね','わ','ぬ'], ['う','ら','つ'], ['ろ','る','ら'], ['た','な','に','こ'], ['か','や'], ['て','と','そ','ん'],
    ['ひ','ふ'], ['え','そ','ん'], ['せ','さ','き'], ['ゆ','よ','る'], ['を','お'], ['み','む','も']],
  k: [['シ','ツ'], ['ソ','ン'], ['ノ','メ','ナ'], ['ク','タ','ケ','ワ'], ['ウ','ワ','フ','ラ'], ['コ','ユ','ヨ','ロ'], ['チ','テ','ナ'],
    ['ス','ヌ'], ['ア','マ','ヤ'], ['セ','ヒ'], ['ル','レ','ハ'], ['ニ','ミ','エ'], ['キ','チ','テ'], ['オ','ホ']],
};
window.kanaConfusables = function (ch, script) {
  const out = new Set();
  (window.KANA_CONFUSE[script] || []).forEach((g) => { if (g.includes(ch)) g.forEach((x) => { if (x !== ch) out.add(x); }); });
  return [...out];
};

// ¿Se puede leer esta palabra solo con los kana que ya conoces? (ー, っ y los pequeños ゃゅょ no cuentan)
window.KANA_EXTRAS = /[ーっッゃゅょぁぃぅぇぉャュョァィゥェォ\s、。！？!?…・]/;
window.kanaReadable = function (word, known) {
  for (const c of word) { if (window.KANA_EXTRAS.test(c)) continue; if (!known.has(c)) return false; }
  return true;
};

// Lista plana de todos los kana: [{key, ch, r, row, script}]
window.allKana = function (script) {
  const out = [];
  const rows = [...window.KANA_ROWS, ...window.KANA_COMBOS];
  rows.forEach((row) => {
    const chars = Array.isArray(row.kana) ? row.kana : [...row.kana];
    chars.forEach((h, i) => {
      if (!row.r[i] || h === '・') return;
      const ch = script === 'k' ? window.toKatakana(h) : h;
      out.push({ key: script + ':' + ch, ch, r: row.r[i], row: row.id, script });
    });
  });
  return out;
};

// Migración de lecciones antiguas (h1..h16 por familias) al orden lógico por filas (h-a..h-read):
// solo marca una fila como hecha si el usuario ya practicó todas sus letras.
window.migrateKanaLessons = function (doneList, kanaMap) {
  const list = Array.isArray(doneList) ? doneList : [];
  const validIds = new Set([...window.kanaLessons('h'), ...window.kanaLessons('k')].map((L) => L.id));
  const out = new Set(list.filter((id) => validIds.has(id)));
  const hasLegacy = list.some((id) => /^h\d+$/.test(id));
  if (hasLegacy) {
    const allH = window.allKana('h');
    window.kanaLessons('h').forEach((L) => {
      if (L.rule) return;
      const ks = [...L.kana].map((ch) => allH.find((k) => k.ch === ch)).filter(Boolean);
      if (ks.length && ks.every((k) => kanaMap && kanaMap[k.key])) out.add(L.id);
    });
    if (list.includes('h14')) out.add('h-dakuten');
    if (list.includes('h15')) out.add('h-combo');
    if (list.includes('h16')) out.add('h-read');
  }
  return [...out];
};

// Planificación FSRS para kana:
// - Un kana recién aprendido (día 0) SIEMPRE vuelve mañana (due = today + 1) si aciertas, o queda hoy si fallas.
// - Repetirlo varias veces el mismo día NO infla la estabilidad ni lo empuja a 3-4 días vista.
// - Solo al recordarlo en un día posterior (elapsed >= 1) crece el intervalo con FSRS.
window.stepKanaFSRS = function (prev, ok, slow, today, retention, fsrs) {
  const grade = !ok ? 0 : slow ? 1 : 2;
  if (!prev || prev.s == null) {
    const f = fsrs.options({ s: null, d: null }, today, retention)[grade];
    f.due = ok ? today + 1 : today;
    f.ivl = ok ? 1 : 0;
    return f;
  }
  if (prev.last === today) {
    if (!ok) {
      const f = fsrs.options(prev, today, retention)[0];
      f.due = today; f.ivl = 0;
      return f;
    }
    return prev.due <= today ? { ...prev, due: today + 1, ivl: Math.max(1, prev.ivl || 1) } : prev;
  }
  const f = fsrs.options(prev, today, retention)[grade];
  f.due = ok ? today + f.ivl : today;
  return f;
};
