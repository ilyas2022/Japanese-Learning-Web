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

// Mnemotécnicos en español (truco visual para recordar cada carácter)
window.KANA_MNEMO = {
  // Hiragana: cada truco une la FORMA con el SONIDO. Las diferencias con sus parecidos están en KANA_DIFF.
  h: {
    'い': 'Dos letras i minúsculas sin punto, una al lado de la otra: i + i. La izquierda lleva un ganchito y la derecha es más cortita. い = i.',
    'り': 'Las dos orillas de un RÍo: la derecha es larguísima y se va corriente abajo. り = ri.',
    'こ': 'Dos carpas KOi (los peces de colores de los estanques japoneses) nadando una encima de la otra, cada una con su colita. こ = ko.',
    'に': 'Un palo y, a su lado, dos rayitas: esas dos rayitas son el 2 en japonés (二, que se dice "ni"). に = ni.',
    'け': 'Una K mayúscula con el palo separado: el poste de la izquierda es el palo de la K y la cruz de la derecha, sus brazos. K + e = KE. け = ke.',
    'は': 'Escribe "Ha" a mano: el poste y la cruz son la H, y el nudo de abajo es la a. は = ha. Cuando es partícula (わたしは…) se lee "wa".',
    'ほ': 'Es は con tejado: la raya de arriba cierra la casa y la convierte en un HOgar. ほ = ho.',
    'ま': 'El MÁstil de un barco: un palo con dos velas cruzadas y la cuerda atada abajo con un nudo. ま = ma.',
    'よ': 'Un YO-YO: el hilo baja, abajo da la vuelta (el nudo) y la rayita es el dedo que lo sujeta. よ = yo.',
    'も': 'Un anzuelo con dos gusanos atravesados: el pez ya le ha dado un MOrdisco. も = mo.',
    'さ': 'Un SAltador de trampolín: la cruz es el trampolín y la curva de abajo es él cayendo al agua, ya separado (no toca la cruz). さ = sa.',
    'き': 'Una llave antigua: las dos rayas son los dientes. Llamas a la puerta y abres con ella: "¿QUIén hay en casa?". き = ki.',
    'ち': 'Un CHIco barrigón: brazos en cruz arriba y la barriga sale hacia la derecha, todo de un trazo. ち = chi.',
    'し': 'Una caña con su anzuelo. Cuando pescas, todos te mandan callar: "¡SHHH!". し = shi (suena casi "si").',
    'つ': 'Una ola de TSUnami a punto de romper. つ = tsu.',
    'く': 'El pico abierto de un CUco cantando "¡cu-cú!". く = ku.',
    'へ': 'Una colina pequeñita. Subes en dos pasos y gritas arriba: "¡HE llegado!". へ = he (la h suena suave, casi "je"). Como partícula de dirección se lee "e".',
    'の': 'Una señal de prohibido dibujada de un solo trazo: "¡NO!". の = no.',
    'め': 'Un ojo con una pestaña que lo cruza. Y en japonés "ojo" se dice め (me). め = me.',
    'ぬ': 'Es め con un NUdo al final: el rizo pequeño de abajo a la derecha. ぬ = nu.',
    'あ': 'Abajo hay un lazo que parece una "a" minúscula escrita a mano, y encima una cruz: cruz + a = あ (a). Su gemela お lleva un puntito en vez de cruz.',
    'お': 'La barriga redonda de la derecha es una gran O, y el puntito es la gota de sorpresa: "¡OH!". お = o.',
    'す': 'Una cuerda colgada de una barra, con un nudo en medio para agarrarte y SUbir. す = su.',
    'む': 'Una vaca de perfil: el lazo es la cabeza, la cola se va a la derecha y el puntito es el cuerno. "¡MUUU!". む = mu.',
    'れ': 'La pierna izquierda es igual que en ね y わ; la otra sale disparada hacia fuera: un REsbalón. れ = re.',
    'ね': 'Un gato (en japonés ねこ, "neko") con la cola enroscada al final. ね = ne.',
    'わ': 'La espalda redonda de un perro que ladra "¡GUAU!" (suena "wa"). わ = wa.',
    'う': 'Una oreja con una rayita encima: oye algo raro y dice "¿UH?". う = u.',
    'ら': 'Una RAna sentada de perfil: el ojo saltón arriba (la rayita) y la barriga redonda abajo. ら = ra.',
    'ろ': 'Un 3 sin rueda al final: se le ha caído porque está ROto. ろ = ro. (Con rueda es る.)',
    'る': 'Un 3 que acaba en una RUeda (el rizo de abajo). る = ru. (Sin rueda es ろ.)',
    'た': 'La cruz es una "t" y las dos rayitas de al lado, una "a" a medio escribir: t + a = TA. た = ta.',
    'な': 'Una boya (la cruz) y alguien NAdando al lado: el puntito es su cabeza y el lazo, las olas. な = na.',
    'か': 'Un KArateka dando un golpe (el gancho) con una gota de sudor al lado (la rayita). か = ka.',
    'や': 'Un arco tensado y una flecha larga que lo atraviesa: "¡YA, dispara!". や = ya.',
    'て': 'Un brazo con la mano abierta ofreciéndote algo: "¡TEn, toma!". Y "mano" en japonés es て (te). て = te.',
    'と': 'Un TOrero: la curva es el capote y el palito de arriba, la banderilla. と = to.',
    'そ': 'Una SOga que baja en zigzag y se enrosca en el suelo. そ = so.',
    'ん': 'Una "n" escrita a mano con su colita. ん = n. Es la única consonante sola y nunca empieza una palabra.',
    'ひ': 'Una sonrisa de oreja a oreja: "¡JI, JI!" (suena "hi", con la h suave). ひ = hi.',
    'ふ': 'El monte FUji: la cumbre arriba, la montaña en medio y una nubecita a cada lado. ふ = fu (sopla al decirlo).',
    'み': 'Parece un 21 escrito deprisa: un 2 con lazo abajo y un 1 que lo cruza. "MIra, ya tengo 21 años". み = mi.',
    'え': 'Un EMÚ (el pájaro grande que corre) visto de lado: el puntito es su copete, el zigzag son el cuello y las patas, y la cola sale a la derecha. え = e.',
    'せ': 'La boca abierta de un vampiro con un colmillo largo que baja y se curva: tiene SEd de sangre. せ = se.',
    'ゆ': 'Un pez gordo saltando del agua: el lazo es su cuerpo y la raya que lo atraviesa es el chorro de agua. Salta gritando "¡YUJU!". ゆ = yu.',
    'を': 'Un surfista cayendo de la ola con la boca abierta: "¡WOOO!". Se lee "o" y solo es partícula: marca lo que comes, compras, ves… (すしを たべる = como sushi).',
  },
  k: {
    'ア': 'Una "A" a la que le falta la pierna derecha: a.',
    'イ': 'Un hombre apoyado en un poste esperando el bus: "i".',
    'ウ': 'Una "u" con sombrero: u.',
    'エ': 'Una viga en forma de I, como en un Edificio en obras: e.',
    'オ': 'Alguien corriendo con los brazos abiertos: "¡Oh!"',
    'カ': 'Como か pero sin la gota de sudor: ka.',
    'キ': 'Como き pero recta, sin la curva de abajo: ki.',
    'ク': 'El pico de un CUervo: ku.',
    'ケ': 'Una "K" torcida: ke.',
    'コ': 'Un COfre abierto visto de lado (dos esquinas). Si tiene la raya larga abajo, es ユ.',
    'サ': 'Una mesa con un plato de SAlsa: sa.',
    'シ': 'Carita que mira hacia ARRIBA: las rayas son casi horizontales y la cola sube desde abajo. Es shi. Ojo con ツ.',
    'ス': 'Alguien columpiándose: su. Si le cruzan un palito, es ヌ.',
    'セ': 'Como せ pero más recto: se.',
    'ソ': 'Una aguja que cose HACIA ABAJO: so. Ojo con ン (el trazo sube).',
    'タ': 'Como ク con una rayita dentro: ta.',
    'チ': 'Un CHIco con los brazos en cruz y el pelo de punta: chi.',
    'ツ': 'Carita que mira hacia ABAJO: las rayas son verticales y la cola baja desde arriba. Es tsu. Ojo con シ.',
    'テ': 'Un TElescopio en su trípode: te.',
    'ト': 'Un TÓtem con una rama: to.',
    'ナ': 'Una NAvaja en cruz: na.',
    'ニ': 'Dos líneas: ni (ni = 2 en japonés).',
    'ヌ': 'Unos palillos que cruzan los fideos: NUdo. Sin el palito cruzado es ス.',
    'ネ': 'La parte izquierda de ね (ne), con su sombrero: ne.',
    'ノ': 'Un solo trazo que dice: "¡NO!"',
    'ハ': 'Dos líneas abiertas como una carcajada: "ha".',
    'ヒ': 'Una persona sentada saludando: "¡Hi!"',
    'フ': 'La ladera del monte FUji: fu.',
    'ヘ': 'Idéntico a へ: he.',
    'ホ': 'Una cruz de HOspital con dos patitas: ho.',
    'マ': 'Un MArtillo visto de lado: ma.',
    'ミ': 'Tres líneas: "MI tres rayas".',
    'ム': 'Un MUñeco de perfil: mu.',
    'メ': 'Una X: "ME he equivocado".',
    'モ': 'Como un anzuelo con MÁS rayas: mo.',
    'ヤ': 'Un yak con un cuerno largo: ya.',
    'ユ': 'Una U de lado: yu.',
    'ヨ': 'Una E al revés: "YO-ga".',
    'ラ': 'Un RAyo con tapa: ra.',
    'リ': 'Igual que り: ri.',
    'ル': 'Dos RaÍces: ru.',
    'レ': 'Una "L" inclinada: re.',
    'ロ': 'La cabeza cuadrada de un RObot: ro.',
    'ワ': 'Una copa de vino vista de lado: "¡wa!"',
    'ヲ': 'Casi no se usa nunca: wo.',
    'ン': 'Persona dormida; el trazo largo va de ABAJO hacia ARRIBA: n. Ojo con ソ.',
  }
};

// Cómo distinguir cada hiragana de sus parecidos (sale en la presentación y cuando fallas)
window.KANA_DIFF = {
  'い': 'En い los dos palos miden casi lo mismo. Si el derecho baja mucho más, es り. Tumbado, es こ.',
  'り': 'En り el palo derecho es mucho más largo que el izquierdo. En い miden casi lo mismo.',
  'こ': 'Es い tumbado. Con un palo delante es に; con una cruz delante, た.',
  'に': 'Palo + こ. Sin el palo es こ; si en vez de palo hay una cruz, es た.',
  'け': 'Poste + cruz, sin nudo. Con nudo abajo es は; con nudo y tejado, ほ.',
  'は': 'Una raya a la derecha y nudo. Sin nudo es け; con dos rayas (tejado), ほ.',
  'ほ': 'Cuenta las rayas de la derecha: は tiene una, ほ dos. Sin el poste de la izquierda es ま.',
  'ま': 'Dos rayas y nudo. よ tiene una sola rayita; も acaba en anzuelo, no en nudo; ほ lleva poste delante.',
  'よ': 'Una sola rayita, que sale hacia la derecha. ま tiene dos rayas que cruzan el palo.',
  'も': 'Acaba en gancho hacia arriba, como し. ま acaba en nudo.',
  'さ': 'Barriga hacia la izquierda y suelta. ち: barriga hacia la derecha y unida. き: como さ pero con dos rayas.',
  'き': 'Dos rayas arriba. Con una sola raya es さ.',
  'ち': 'Barriga hacia la derecha y unida. La de さ mira a la izquierda y va suelta.',
  'し': 'Baja de arriba y se curva a la derecha. つ es una ola tumbada; も es し con dos rayas.',
  'つ': 'Horizontal, como una ola. し va de arriba abajo. う es つ de pie con una rayita encima.',
  'く': 'Pico que apunta a la izquierda. へ es una colina que apunta hacia arriba.',
  'へ': 'Punta hacia arriba (colina). く tiene la punta a la izquierda (pico).',
  'の': 'Un solo remolino. Con un palito que lo cruza es め; con palito y rizo final, ぬ.',
  'め': 'Remolino cruzado, sin rizo al final. Con rizo es ぬ; sin palito, の.',
  'ぬ': 'Busca el rizo abajo a la derecha: con rizo, ぬ; sin rizo, め.',
  'あ': 'あ tiene una cruz completa y no tiene puntito. お: sin cruz y con puntito arriba a la derecha.',
  'お': 'Puntito y sin cruz. あ: cruz y sin puntito. む también tiene puntito, pero su cola se va a la derecha.',
  'す': 'Nudo en medio y la cuerda sigue hacia abajo, sin puntito. む tiene puntito y la cola se va a la derecha.',
  'む': 'Cola hacia la derecha y puntito. す no tiene puntito y su cuerda baja recta.',
  'れ': 'Mira solo el final: れ sale hacia fuera; わ se cierra redonda; ね acaba en rizo.',
  'ね': 'Acaba en rizo (la cola del gato). Sin rizo y redonda es わ; si sale hacia fuera, れ. No confundas con ぬ: ぬ no tiene palo vertical.',
  'わ': 'Se cierra redonda y sin rizo. ね tiene rizo; れ sale hacia fuera.',
  'う': 'Rayita tumbada + curva. ら tiene un palo que baja a la izquierda; つ es la curva sin rayita.',
  'ら': 'Rayita, palo que baja y barriga. う no tiene ese palo. ろ y る empiezan con una raya y zigzag, sin rayita suelta.',
  'ろ': 'Sin rueda al final. Si acaba en rizo, es る.',
  'る': 'Con rueda (rizo) al final. Sin rizo es ろ.',
  'た': 'Cruz + こ. Con palo en vez de cruz es に. な lleva puntito y lazo en vez de こ.',
  'な': 'Cruz + puntito + lazo. た lleva こ.',
  'か': 'La rayita va suelta a la derecha. En や la raya larga cruza el gancho.',
  'や': 'La raya larga cruza el gancho. En か la rayita va suelta a un lado.',
  'て': 'Un solo trazo: raya y curva hacia abajo. そ zigzaguea antes de bajar.',
  'と': 'Dos trazos: el palito arriba y la curva debajo. て es un solo trazo.',
  'そ': 'Zigzag arriba y curva abajo. て no hace zigzag; ん empieza con una raya inclinada.',
  'ん': 'Raya inclinada y luego una "n" con colita hacia arriba. そ empieza en zigzag.',
  'ひ': 'Una sola sonrisa. ふ son cuatro piezas sueltas.',
  'ふ': 'Cuatro piezas: una arriba, una en medio y dos a los lados.',
  'み': 'Lazo y un palito que cruza a la derecha. む y も no tienen ese palito cruzado.',
  'え': 'Puntito arriba y zigzag con cola. ん no tiene punto; そ no tiene punto y su zigzag es más pequeño.',
  'せ': 'Raya larga cruzada por dos palos; el de la izquierda baja y se curva hacia la derecha. さ y き no tienen ese palo largo.',
  'ゆ': 'Un lazo grande cruzado por un palo vertical. よ tiene el nudo abajo y una rayita.',
  'を': 'Suena igual que お, pero お es para palabras y を solo une la cosa con el verbo.',
};

// Hiragana por familias de letras que se parecen (no por el orden del abecedario). Cada lección
// enseña la diferencia entre ellas.
window.KANA_LESSONS = [
  { id: 'h1', title: 'Dos rayas', kana: 'いりこに', key: 'Todas son dos trazos casi paralelos: い y り de pie, こ tumbado, に con un palo delante.' },
  { id: 'h2', title: 'El poste', kana: 'けはほ', key: 'Un poste a la izquierda. Se van añadiendo cosas: け (cruz) → は (+ nudo) → ほ (+ tejado).' },
  { id: 'h3', title: 'Rayas con nudo', kana: 'まよも', key: 'ま es ほ sin el poste. よ tiene una sola rayita. も cambia el nudo por un anzuelo.' },
  { id: 'h4', title: 'El espejo', kana: 'さきち', key: 'さ y ち son espejos: mira hacia dónde va la barriga. き es さ con una raya más.' },
  { id: 'h5', title: 'Un solo trazo', kana: 'しつくへ', key: 'Las más fáciles: cada una se escribe sin levantar el dedo.' },
  { id: 'h6', title: 'El remolino', kana: 'のめぬ', key: 'Se construyen una sobre otra: の → め (+ palito que cruza) → ぬ (+ rizo al final).' },
  { id: 'h7', title: 'Lazos y puntitos', kana: 'あおすむ', key: 'Dos parejas: あ/お (¿cruz o puntito?) y す/む (¿la cola baja o se va a la derecha?).' },
  { id: 'h8', title: 'Misma pierna, tres finales', kana: 'れねわ', key: 'La parte izquierda es idéntica. Mira solo cómo acaba: fuera (れ), redonda (わ) o con rizo (ね).' },
  { id: 'h9', title: 'Orejas y treses', kana: 'うらろる', key: 'う y ら llevan rayita arriba; ろ y る son un 3, y る acaba en rueda.' },
  { id: 'h10', title: 'Cruz o gancho a la izquierda', kana: 'たなかや', key: 'た y な empiezan con una cruz; か y や con un gancho. Lo que cambia es lo de la derecha.' },
  { id: 'h11', title: 'Curvas con rayita', kana: 'てとそん', key: 'Curvas sueltas: て de un trazo, と con palito arriba, そ en zigzag y ん como una "n".' },
  { id: 'h12', title: 'Caras y montes', kana: 'ひふみ', key: 'Tres que no se parecen a nada; cada una es un dibujo: una sonrisa (ji, ji), el monte Fuji y un 21.' },
  { id: 'h13', title: 'Las últimas', kana: 'えせゆを', key: 'Con estas ya tienes los 46 básicos. を solo se usa como partícula y se lee "o".' },
  { id: 'h14', title: 'Comillas ゛ y círculo ゜', rule: 'dakuten', kana: 'がぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽ', key: 'No hay letras nuevas: unas marquitas cambian el sonido de las que ya sabes.' },
  { id: 'h15', title: 'Combinaciones (きゃ, しゅ…)', rule: 'combo', combos: true, key: 'Una ゃ, ゅ o ょ pequeña se pega a la letra de antes y forman una sola sílaba.' },
  { id: 'h16', title: 'Leer de verdad', rule: 'read', key: 'La っ pequeña, las vocales largas y las tres partículas que se leen distinto. Después de esto, lees cualquier hiragana.' },
];

// Explicaciones de las lecciones de reglas: [título, texto, ejemplos [kana, romaji, significado]]
window.KANA_RULES = {
  dakuten: [
    ['゛ ensucia el sonido', 'Las comillas ゛ son dos gotas de barro: el sonido se "ensucia" y vibra la garganta. k → g, s → z, t → d, h → b.', [['か → が', 'ka → ga', ''], ['さ → ざ', 'sa → za', ''], ['た → だ', 'ta → da', ''], ['は → ば', 'ha → ba', '']]],
    ['゜ hace explotar la h', 'El circulito ゜ solo va con la fila de は, y la convierte en p: es una pompa que explota, "¡p!".', [['は → ぱ', 'ha → pa', ''], ['ほ → ぽ', 'ho → po', '']]],
    ['Las raras: じ, ぢ y づ', 'し + ゛ = じ (ji). ぢ y づ suenan como じ y ず y casi no se usan: si oyes "ji" o "zu", escribe じ o ず.', [['ごはん', 'gohan', 'arroz, comida'], ['だいじょうぶ', 'daijoubu', 'está bien']]],
  ],
  combo: [
    ['La pequeña se pega', 'Una ゃ, ゅ, ょ pequeña se pega a la letra de antes (siempre una que acaba en i) y forman UNA sílaba: き + ゃ = きゃ (kya).', [['きゃ', 'kya', ''], ['りゅ', 'ryu', ''], ['ひょ', 'hyo', '']]],
    ['Mira el tamaño', 'Grande, son dos sílabas; pequeña, una: きや = ki-ya, きゃ = kya. びよういん (bi-you-in) es la peluquería y びょういん (byou-in), el hospital.', [['びょういん', 'byouin', 'hospital'], ['びよういん', 'biyouin', 'peluquería']]],
    ['Las especiales', 'Con し, ち y じ no se escribe la y: しゃ = sha, ちゃ = cha, じゃ = ja (suena como la "y" fuerte de "yo").', [['しゃしん', 'shashin', 'foto'], ['おちゃ', 'ocha', 'té verde'], ['じゃあね', 'jaane', '¡nos vemos!']]],
  ],
  read: [
    ['っ pequeña: una pausa', 'La っ pequeña no suena: haces una pausa cortita y la consonante siguiente sale doble. きって = ki-t-te.', [['きって', 'kitte', 'sello (de correos)'], ['ちょっと', 'chotto', 'un poco, espera'], ['いっしょ', 'issho', 'juntos']]],
    ['Vocales largas', 'Dos vocales seguidas se alargan: おかあさん = okaasan. Y ojo: おう suena "oo" y えい suena "ee".', [['おかあさん', 'okaasan', 'madre'], ['ありがとう', 'arigatou', 'gracias'], ['せんせい', 'sensei', 'profesor']]],
    ['Tres partículas que engañan', 'Como partícula, は se lee "wa", へ se lee "e" y を se lee "o". En las demás palabras se leen normal.', [['こんにちは', 'konnichiwa', 'hola (de día)'], ['わたしは', 'watashi wa', 'yo… (tema)'], ['すしを たべる', 'sushi o taberu', 'como sushi']]],
  ],
};
// Palabras en hiragana para leer desde la primera lección: cada una se desbloquea cuando conoces todas sus letras.
// [kana, romaji, significado, nota opcional]
window.HIRAGANA_WORDS = [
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

// Palabras en katakana para practicar la lectura: préstamos que vas a ver a diario en Japón.
// [kana, romaji, significado, nota opcional (falsos amigos, uso)]
window.KATAKANA_WORDS = [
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

// Kana que se confunden entre sí: salen juntos como opciones para entrenar justo esa diferencia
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

// Utilidades kana
window.toKatakana = (s) => s.replace(/[ぁ-ゖ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));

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
