import { lesson } from './schema.js';

export default [
  lesson({ id: 8, title: 'To, tamto i jeszcze dalej', goal: 'Wskaż konkretną rzecz w konbini.', jp: 'それは何ですか。',
    rule: 'これ・それ・あれ', grammar: 'Samodzielne これ oznacza to blisko ciebie, それ rzecz po stronie rozmówcy, a あれ to widoczna rzecz dalej od was obu.',
    contrast: 'これ może samo zastąpić nazwę. Jeśli chcesz dodać potem rzeczownik, następnego dnia użyjesz この, np. このお茶.',
    words: `これ|これ|to (tu)
それ|それ|to (po stronie rozmówcy)
あれ|あれ|tamto
お茶|おちゃ|herbata
水|みず|woda
コンビニ|こんびに|sklep convenience
おにぎり|おにぎり|kulka ryżowa
パン|ぱん|pieczywo
お菓子|おかし|słodycze, przekąski
牛乳|ぎゅうにゅう|mleko`,
    examples: `これはお茶です。|これはおちゃです。|To herbata.
それは何ですか。|それはなんですか。|Co to jest przy tobie?
あれはコンビニです。|あれはこんびにです。|Tamto to konbini.`,
    dialogue: `F:それは何ですか。|それはなんですか。|Co to jest przy panu?
M:これはおにぎりです。|これはおにぎりです。|To kulka ryżowa.
F:あれはお菓子ですか。|あれはおかしですか。|Czy tamto to przekąski?
M:はい、お菓子です。|はい、おかしです。|Tak, to przekąski.`,
    drills: `これは水です。|これはみずです。|To tutaj to woda.|これ は 水 です
それはパンですか。|それはぱんですか。|Czy to przy tobie jest pieczywem?|それ は パン です か
あれは何ですか。|あれはなんですか。|Co to jest tam dalej?|あれ は 何 です か`,
    mission: ['Towar leży po stronie sprzedawcy. Zapytaj, co to jest.', 'それは何ですか。|それはなんですか。|Co to jest po pana stronie?||||Sprzedawca podnosi przedmiot przy sobie.', 'これは何ですか。|これはなんですか。|Co to jest tutaj?||||Wskazuje rzecz przy tobie.', 'あれは何ですか。|あれはなんですか。|Co to jest tam dalej?||||Wskazuje rzecz w oddali.'],
    culture: ['Opakowania onigiri mają różne sposoby otwierania. Jeśli na opakowaniu są cyfry, prowadzą przez kolejne kroki.', 'konbini'], script: 'おちゃ',
  }),
  lesson({ id: 9, title: 'Która butelka?', goal: 'Doprecyzuj, która rzecz cię interesuje.', jp: 'このお茶です。',
    rule: 'この・その・あの + rzeczownik', grammar: 'この, その i あの stoją przed nazwą, np. この水. Pytanie o konkretny rodzaj można ułożyć, łącząc taką grupę z は.',
    contrast: 'この水です i これです są możliwe. Zestawienie これ水 miesza dwa wzorce i tutaj nie pełni funkcji określenia rzeczownika.',
    words: `この|この|ten blisko mnie (przed nazwą)
その|その|ten przy tobie (przed nazwą)
あの|あの|tamten (przed nazwą)
緑茶|りょくちゃ|zielona herbata
ラベル|らべる|etykieta
ペットボトル|ぺっとぼとる|butelka PET
無糖|むとう|bez cukru
小さい|ちいさい|mały
大きい|おおきい|duży
コーナー|こーなー|dział, kącik`,
    examples: `この水です。|このみずです。|Chodzi o tę wodę tutaj.
そのお茶は無糖ですか。|そのおちゃはむとうですか。|Czy ta herbata u pana jest bez cukru?
あの店はコンビニです。|あのみせはこんびにです。|Tamten sklep to konbini.`,
    dialogue: `F:すみません、そのお茶は無糖ですか。|すみません、そのおちゃはむとうですか。|Czy ta herbata u pana jest bez cukru?
M:はい、無糖です。|はい、むとうです。|Tak, jest bez cukru.
F:このお茶も無糖ですか。|このおちゃもむとうですか。|Czy ta herbata tutaj też jest bez cukru?
M:はい、こちらも無糖です。|はい、こちらもむとうです。|Tak, ta też.`,
    drills: `このお茶です。|このおちゃです。|Chodzi o tę herbatę tutaj.|この お茶 です
そのボトルは小さいです。|そのぼとるはちいさいです。|Ta butelka przy tobie jest mała.|その ボトル は 小さい です
あの店はホテルの近くです。|あのみせはほてるのちかくです。|Tamten sklep jest w pobliżu hotelu.|あの 店 は ホテル の 近く です`,
    mission: ['Chcesz nazwać wodę, którą trzymasz. Wskaż ją tak, żeby rozmówca wiedział, o którą chodzi.', 'この水です。|このみずです。|Ta woda tutaj.||||Twoja butelka jest wskazana.', 'その水です。|そのみずです。|Ta woda przy panu.||||Wskazuje napój przy rozmówcy.', 'あの水です。|あのみずです。|Tamta woda.||||Wskazuje napój w oddali.'],
    culture: ['Na etykietach 無糖 odnosi się do braku cukru w danym produkcie. Przy szczególnych potrzebach czytaj pełny skład, a nie tylko hasło z przodu opakowania.', 'starter'], script: 'むとう',
  }),
  lesson({ id: 10, title: 'Dwie herbaty, proszę', goal: 'Zamów konkretną rzecz i ilość.', jp: 'お茶を二つください。',
    rule: 'X を + liczba + ください', grammar: 'Po nazwie rzeczy możesz dać を, potem liczbę i ください. W prośbie o przedmiot を sygnalizuje, co chcesz otrzymać. W rozmowie często słychać krótsze お茶、二つお願いします.',
    contrast: 'W ćwiczeniu partykuły szukamy neutralnego を. W kontekście porównania napojów は może oznaczyć temat lub kontrast, a w mowie część wyrazów bywa pomijana.',
    words: `一つ|ひとつ|jedna sztuka
二つ|ふたつ|dwie sztuki
三つ|みっつ|trzy sztuki
ください|ください|proszę podać
コーヒー|こーひー|kawa
袋|ふくろ|torba, worek
箸|はし|pałeczki
弁当|べんとう|posiłek w pudełku
スプーン|すぷーん|łyżka
ストロー|すとろー|słomka`,
    examples: `お茶を二つください。|おちゃをふたつください。|Poproszę dwie herbaty.
コーヒーを一つお願いします。|こーひーをひとつおねがいします。|Poproszę jedną kawę.
袋をください。|ふくろをください。|Poproszę torbę.`,
    dialogue: `M:いらっしゃいませ。|いらっしゃいませ。|Witamy.
F:お茶を二つください。|おちゃをふたつください。|Poproszę dwie herbaty.
M:お茶は二つですね。|おちゃはふたつですね。|Dwie herbaty, zgadza się?
F:はい。袋もお願いします。|はい。ふくろもおねがいします。|Tak. Poproszę też torbę.`,
    drills: `お茶を二つください。|おちゃをふたつください。|Poproszę dwie herbaty.|お茶 を 二つ ください|お茶二つください~お茶を二つお願いします~お茶二つお願いします~お茶を2つください
お弁当を一つください。|おべんとうをひとつください。|Poproszę jedno bentō.|お弁当 を 一つ ください|弁当を一つください~お弁当を一つお願いします
お箸をください。|おはしをください。|Poproszę pałeczki.|お箸 を ください|箸をください~お箸をお願いします`,
    mission: ['Na tacce ma być dokładnie jedna kawa. Złóż zamówienie.', 'コーヒーを一つお願いします。|こーひーをひとつおねがいします。|Poproszę jedną kawę.||||Na tacce jest jedna kawa.', 'コーヒーを二つお願いします。|こーひーをふたつおねがいします。|Poproszę dwie kawy.||||Na tacce byłyby dwie kawy.', 'お茶を一つお願いします。|おちゃをひとつおねがいします。|Poproszę jedną herbatę.||||Napój jest inny.'],
    culture: ['Pałeczki mogą być podane do posiłku lub dostępne na prośbę. W restauracji nie wbija się ich pionowo w ryż.', 'eating'], script: 'ふたつ',
  }),
  lesson({ id: 11, title: 'Cena na tacce', goal: 'Zapytaj o cenę i sprawdź kwotę ze słuchu.', jp: 'いくらですか。',
    rule: 'いくら oraz setki i 円', grammar: 'いくらですか znaczy „ile to kosztuje?”. W odpowiedzi do liczby dodaje się 円 – えん. 300 to さんびゃく, 600 ろっぴゃく, 800 はっぴゃく.',
    contrast: 'Dla ceny pytamy いくら. Pytanie いくつ dotyczy ilości albo wieku w odpowiednim kontekście.',
    words: `いくら|いくら|ile kosztuje
円|えん|jen (waluta)
百|ひゃく|sto
三百|さんびゃく|trzysta
八百|はっぴゃく|osiemset
六百|ろっぴゃく|sześćset
千|せん|tysiąc
お釣り|おつり|reszta
硬貨|こうか|moneta
値段|ねだん|cena`,
    examples: `これはいくらですか。|これはいくらですか。|Ile to kosztuje?
三百円です。|さんびゃくえんです。|Trzysta jenów.
七百八十円です。|ななひゃくはちじゅうえんです。|Siedemset osiemdziesiąt jenów.`,
    dialogue: `F:すみません、これはいくらですか。|すみません、これはいくらですか。|Przepraszam, ile to kosztuje?
M:八百七十円です。|はっぴゃくななじゅうえんです。|Osiemset siedemdziesiąt jenów.
F:もう一度お願いします。|もういちどおねがいします。|Proszę jeszcze raz.
M:八百七十円です。|はっぴゃくななじゅうえんです。|Osiemset siedemdziesiąt jenów.`,
    drills: `八百円です。|はっぴゃくえんです。|Osiemset jenów.|八百 円 です|800円です
これはいくらですか。|これはいくらですか。|Ile to kosztuje?|これ は いくら です か|いくらですか
六百三十円です。|ろっぴゃくさんじゅうえんです。|Sześćset trzydzieści jenów.|六百 三十 円 です|630円です`,
    mission: ['Etykieta pokazuje ¥300. Powiedz cenę, żeby potwierdzić.', '三百円です。|さんびゃくえんです。|300 jenów.||||Cena się zgadza.', '六百円です。|ろっぴゃくえんです。|600 jenów.||||To dwukrotnie wyższa kwota.', '八百円です。|はっぴゃくえんです。|800 jenów.||||To inna kwota.'],
    culture: ['Obiegowe japońskie monety występują m.in. w nominałach 1, 5, 10, 50, 100 i 500 jenów. Bank Japonii pokazuje ich wygląd.', 'money'], script: '780',
  }),
  lesson({ id: 12, title: 'Przy kasie', goal: 'Rozpoznaj pytanie o torbę lub podgrzanie i odpowiedz.', jp: 'はい、お願いします。',
    rule: 'Uprzejme potwierdzenie i odmowa', grammar: 'はい、お願いします akceptuje ofertę. Gdy oferta jest jasna, いいえ、大丈夫です może być łagodnym „nie, dziękuję”. Zwróć uwagę na rzecz lub czynność, której dotyczy pytanie.',
    contrast: 'Samo 大丈夫です może brzmieć jako akceptacja albo odmowa zależnie od kontekstu. W ćwiczeniu poprzedź je いいえ, jeśli chcesz wyraźnie odmówić.',
    words: `温めます|あたためます|podgrzewać
要ります|いります|potrzebować
レジ|れじ|kasa
レシート|れしーと|paragon
ポイントカード|ぽいんとかーど|karta punktowa
支払い|しはらい|płatność
現金|げんきん|gotówka
クレジットカード|くれじっとかーど|karta kredytowa
こちらで|こちらで|tutaj (uprzejmie)
ありがとうございました|ありがとうございました|dziękuję (za zakończoną sprawę)`,
    examples: `袋は要りますか。|ふくろはいりますか。|Czy potrzebuje pani torby?
お弁当は温めますか。|おべんとうはあたためますか。|Podgrzać bentō?
いいえ、大丈夫です。|いいえ、だいじょうぶです。|Nie, dziękuję.`,
    dialogue: `M:お弁当は温めますか。|おべんとうはあたためますか。|Podgrzać bentō?
F:はい、お願いします。|はい、おねがいします。|Tak, poproszę.
M:袋は要りますか。|ふくろはいりますか。|Czy potrzebuje pani torby?
F:いいえ、大丈夫です。|いいえ、だいじょうぶです。|Nie, dziękuję.
M:七百円です。|ななひゃくえんです。|Siedemset jenów.`,
    drills: `袋は要りますか。|ふくろはいりますか。|Czy potrzebuje pani torby?|袋 は 要ります か
はい、お願いします。|はい、おねがいします。|Tak, poproszę.|はい お願いします|お願いします
いいえ、袋は要りません。|いいえ、ふくろはいりません。|Nie, nie potrzebuję torby.|いいえ 袋 は 要りません|いいえ、大丈夫です~袋は要りません`,
    mission: ['Chcesz podgrzać posiłek. Pracownik właśnie o to pyta. Odpowiedz.', 'はい、お願いします。|はい、おねがいします。|Tak, poproszę.||||Pracownik podgrzewa bentō.', 'いいえ、大丈夫です。|いいえ、だいじょうぶです。|Nie, dziękuję.||||Pracownik podaje zimne bentō.', 'いくらですか。|いくらですか。|Ile kosztuje?||||Wciąż trzeba ustalić, czy podgrzać posiłek.'],
    culture: ['W niektórych sklepach przy kasie pada pytanie o torbę lub o podgrzanie posiłku. Pytania zależą od towaru i sklepu.', 'konbini'], script: 'ふくろ',
  }),
  lesson({ id: 13, title: 'Etykiety w katakanie', goal: 'Poproś o napój i sprawdź, czy jest dostępny.', jp: 'ジュースはありますか。',
    rule: 'ありますか・あります・ありません', grammar: 'W sklepie X はありますか pyta o dostępność rzeczy. あります ją potwierdza, a ありません zaprzecza. W nowych kontekstach dla obiektu, który znajduje się gdzieś, często spotkasz X があります.',
    contrast: 'あります dotyczy przedmiotów i sytuacji. Do obecności osoby lub zwierzęcia wprowadzamy います jako odrębny wzorzec.',
    words: `ジュース|じゅーす|sok, napój owocowy
アイス|あいす|lody (w kontekście sklepu)
ミルク|みるく|mleko
カード|かーど|karta
あります|あります|jest (rzecz)
ありません|ありません|nie ma (rzeczy)
オレンジ|おれんじ|pomarańcza
チョコレート|ちょこれーと|czekolada
ミネラルウォーター|みねらるうぉーたー|woda mineralna
ソーダ|そーだ|soda, napój gazowany`,
    examples: `オレンジジュースはありますか。|おれんじじゅーすはありますか。|Czy jest sok pomarańczowy?
はい、あります。|はい、あります。|Tak, jest.
すみません、ありません。|すみません、ありません。|Przykro mi, nie ma.`,
    dialogue: `F:すみません、ジュースはありますか。|すみません、じゅーすはありますか。|Przepraszam, czy jest sok?
M:ジュースはありません。|じゅーすはありません。|Soku nie ma.
F:お茶はありますか。|おちゃはありますか。|Czy jest herbata?
M:はい、あります。|はい、あります。|Tak, jest.`,
    drills: `ジュースはありますか。|じゅーすはありますか。|Czy jest sok?|ジュース は あります か|ジュースありますか
カードはありません。|かーどはありません。|Nie ma karty.|カード は ありません|カードがありません
ミルクはありますか。|みるくはありますか。|Czy jest mleko?|ミルク は あります か|牛乳はありますか`,
    mission: ['Chcesz spytać o dostępność soku pomarańczowego.', 'オレンジジュースはありますか。|おれんじじゅーすはありますか。|Czy jest sok pomarańczowy?||||Możesz dowiedzieć się, czy sok jest.', 'オレンジジュースはありません。|おれんじじゅーすはありません。|Nie ma soku pomarańczowego.||||To informacja o braku.', 'オレンジジュースをください。|おれんじじゅーすをください。|Poproszę sok pomarańczowy.||||To zamówienie, bez pytania o dostępność.'],
    culture: ['W katakanie ー wydłuża poprzednią samogłoskę, np. w ジュース. W głosie sprawdź długość, a nie tylko brzmienie pierwszej sylaby.', 'kana'], script: 'ジュース',
  }),
  lesson({ id: 14, title: 'Gdy nie ma tego, co chcesz', goal: 'Zmień zamówienie i potwierdź cenę.', jp: 'じゃあ、これをください。', active: 0,
    rule: 'Powtórka · じゃあ przy zmianie planu', grammar: 'じゃあ poprzedza reakcję typu „w takim razie”. Najpierw sprawdź, czego nie ma, potem wybierz zastępstwo i podaj ilość.',
    contrast: 'はい w odpowiedzi na informację może potwierdzać, że ją rozumiesz. Z dodaniem konkretnej prośby sprzedawca dowiaduje się, co chcesz kupić.',
    words: `じゃあ|じゃあ|w takim razie
別の|べつの|inny
店員|てんいん|pracownik sklepu
品物|しなもの|towar
税込み|ぜいこみ|z podatkiem
割引|わりびき|zniżka
無料|むりょう|bezpłatny`,
    examples: `じゃあ、お茶を一つください。|じゃあ、おちゃをひとつください。|W takim razie poproszę jedną herbatę.
このパンはいくらですか。|このぱんはいくらですか。|Ile kosztuje to pieczywo?
三百五十円です。|さんびゃくごじゅうえんです。|Trzysta pięćdziesiąt jenów.`,
    dialogue: `F:このジュースはありますか。|このじゅーすはありますか。|Czy jest ten sok?
M:すみません、今日はありません。|すみません、きょうはありません。|Przykro mi, dzisiaj go nie ma.
F:じゃあ、このお茶をください。|じゃあ、このおちゃをください。|W takim razie poproszę tę herbatę.
M:はい。百八十円です。|はい。ひゃくはちじゅうえんです。|Dobrze. Sto osiemdziesiąt jenów.`,
    drills: `じゃあ、これをください。|じゃあ、これをください。|W takim razie poproszę to.|じゃあ これ を ください|じゃあ、これをお願いします
お茶はいくらですか。|おちゃはいくらですか。|Ile kosztuje herbata?|お茶 は いくら です か
百八十円です。|ひゃくはちじゅうえんです。|Sto osiemdziesiąt jenów.|百 八十 円 です|180円です`,
    mission: ['Soku nie ma. Chcesz w zamian wodę, którą trzymasz.', 'じゃあ、この水をください。|じゃあ、このみずをください。|W takim razie poproszę tę wodę.||||Na ladzie pojawia się woda.', 'じゃあ、そのジュースをください。|じゃあ、そのじゅーすをください。|W takim razie poproszę ten sok.||||Sok nadal jest niedostępny.', '水はありません。|みずはありません。|Wody nie ma.||||To oznajmienie, bez prośby.'],
    culture: ['Na japońskich letnich festiwalach często spotyka się stoiska z jedzeniem i napojami. Możesz przenieść dzisiejszy wzorzec z konbini na stoisko.', 'seasons'], script: 'カード',
  }),
];
