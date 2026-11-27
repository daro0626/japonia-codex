import { lesson } from './schema.js';

export default [
  lesson({ id: 1, title: 'Pierwsze światło', goal: 'Przywitaj się i poproś o powtórzenie.', jp: 'もう一度お願いします。',
    rule: 'Powitanie i naprawa rozmowy',
    grammar: 'こんにちは to neutralne powitanie w ciągu dnia. すみません pozwala uprzejmie zwrócić czyjąś uwagę. Fraza もう一度 często poprzedza prośbę o ponowienie wypowiedzi.',
    contrast: 'Na „do widzenia” potrzeba innego zwrotu. Samo もう一度 nie określa tempa. Jeśli zależy ci na wolniejszym powtórzeniu, dodaj ゆっくり.',
    words: `こんにちは|こんにちは|dzień dobry
おはようございます|おはようございます|dzień dobry (rano)
こんばんは|こんばんは|dobry wieczór
すみません|すみません|przepraszam (zwrócenie uwagi)
もう一度|もういちど|jeszcze raz
お願いします|おねがいします|proszę (prośba)
ありがとうございます|ありがとうございます|dziękuję uprzejmie
ゆっくり|ゆっくり|powoli
じゃあ、また|じゃあ、また|no to do zobaczenia
お先に失礼します|おさきにしつれいします|przepraszam, że wychodzę wcześniej`,
    examples: `すみません。もう一度お願いします。|すみません。もういちどおねがいします。|Przepraszam. Proszę jeszcze raz.
こんばんは。|こんばんは。|Dobry wieczór.
もう少しゆっくりお願いします。|もうすこしゆっくりおねがいします。|Proszę trochę wolniej.`,
    dialogue: `F:こんにちは。|こんにちは。|Dzień dobry.
M:あ、こんにちは。|あ、こんにちは。|O, dzień dobry.
F:すみません。もう一度お願いします。|すみません。もういちどおねがいします。|Przepraszam. Proszę jeszcze raz.
M:はい。ゆっくり話しますね。|はい。ゆっくりはなしますね。|Jasne. Powiem powoli.
F:ありがとうございます。|ありがとうございます。|Dziękuję.`,
    drills: `もう一度お願いします。|もういちどおねがいします。|Proszę jeszcze raz.|もう 一度 お願いします|すみません、もう一度お願いします
ゆっくりお願いします。|ゆっくりおねがいします。|Proszę powoli.|ゆっくり お願いします
あ、ありがとうございます。|あ、ありがとうございます。|O, dziękuję.|あ ありがとう ございます`,
    mission: ['Rozmówca powiedział coś zbyt szybko. Poproś, żeby powtórzył.', 'もう一度お願いします。|もういちどおねがいします。|Proszę jeszcze raz.||||Rozmówca powtarza wiadomość.', 'こんばんは。|こんばんは。|Dobry wieczór.||||To powitanie.', 'じゃあ、また。|じゃあ、また。|No to do zobaczenia.||||Tak kończy się rozmowę.'],
    culture: ['Zwrot おはようございます jest typowy rano. To, jak długo jest używany, zależy także od miejsca i środowiska, np. w pracy.', 'starter'], script: 'あいう',
  }),
  lesson({ id: 2, title: 'Poznajemy Yui', goal: 'Przedstaw się przy nowym spotkaniu.', jp: 'はじめまして。',
    rule: 'Temat は i uprzejme です',
    grammar: 'W zdaniu X は Y です część X jest tematem. Partykułę は po temacie czytamy wa. Jeśli rozmówca wie, o kim mowa, można powiedzieć samo Y です.',
    contrast: 'Samo はじめまして sygnalizuje pierwsze spotkanie. W odpowiedzi na pytanie o imię można pominąć わたしは. Wypowiedź z わたしは pozostaje poprawna, gdy temat trzeba wyraźnie ustalić.',
    words: `はじめまして|はじめまして|miło poznać (pierwsze spotkanie)
名前|なまえ|imię
私|わたし|ja
学生|がくせい|uczeń / student
よろしくお願いします|よろしくおねがいします|miło mi (formuła po przedstawieniu)
先生|せんせい|nauczyciel / nauczycielka
友達|ともだち|znajomy, przyjaciel
会社員|かいしゃいん|pracownik firmy
こちら|こちら|tutaj / ta osoba (uprzejmie)
お名前|おなまえ|imię rozmówcy (uprzejmie)`,
    examples: `私はユイです。|わたしはゆいです。|Jestem Yui.
学生です。|がくせいです。|Jestem studentką / studentem.
こちらは山田さんです。|こちらはやまださんです。|To pani / pan Yamada.`,
    dialogue: `F:はじめまして。ユイです。|はじめまして。ゆいです。|Miło poznać. Jestem Yui.
M:山田です。よろしくお願いします。|やまだです。よろしくおねがいします。|Jestem Yamada. Miło mi.
F:山田さんは先生ですか。|やまださんはせんせいですか。|Czy jest pan nauczycielem?
M:はい、先生です。|はい、せんせいです。|Tak, jestem nauczycielem.`,
    drills: `私は学生です。|わたしはがくせいです。|Jestem studentką / studentem.|私 は 学生 です|学生です
こちらはユイさんです。|こちらはゆいさんです。|To Yui.|こちら は ユイさん です
名前はユイです。|なまえはゆいです。|Mam na imię Yui.|名前 は ユイ です|ユイです`,
    mission: ['Ktoś pyta, jak masz na imię. Odegraj odpowiedź Yui.', 'ユイです。|ゆいです。|Jestem Yui.||||Imię identyfikuje cię w tym kontekście.', '先生です。|せんせいです。|Jestem nauczycielem.||||To mówi o zawodzie.', 'お名前は？|おなまえは？|Jak się nazywasz?||||To pytanie o imię, a nie odpowiedź.'],
    culture: ['さん po imieniu lub nazwisku bywa uprzejmym zwrotem do rozmówcy. W przedstawieniu się zwykle pomija się さん przy własnym imieniu.', 'starter'], script: 'かきく',
  }),
  lesson({ id: 3, title: 'Skąd przyjeżdżasz?', goal: 'Powiedz, skąd jesteś i do kogo coś należy.', jp: 'ポーランドから来ました。',
    rule: 'Pochodzenie から i połączenie przez の',
    grammar: 'から po nazwie miejsca wskazuje punkt wyjścia. の łączy rzeczowniki. W ポーランドの友達 pierwszy rzeczownik opisuje, że chodzi o znajomego związanego z Polską.',
    contrast: 'Przedmiot należący do Yui to ユイさんのかばん. Punkt wyjścia w zdaniu o przyjeździe oznaczamy から, np. ポーランドから来ました.',
    words: `ポーランド|ぽーらんど|Polska
日本|にほん|Japonia
来ました|きました|przyjechałam / przyjechałem
から|から|z, od (punkt wyjścia)
かばん|かばん|torba
国|くに|kraj
町|まち|miasto, miasteczko
旅行|りょこう|podróż
写真|しゃしん|zdjęcie
地図|ちず|mapa`,
    examples: `日本から来ました。|にほんからきました。|Przyjechałam / przyjechałem z Japonii.
これは私の地図です。|これはわたしのちずです。|To moja mapa.
これは町の写真です。|これはまちのしゃしんです。|To zdjęcie miasteczka.`,
    dialogue: `M:どちらから来ましたか。|どちらからきましたか。|Skąd pani przyjechała?
F:ポーランドから来ました。|ぽーらんどからきました。|Przyjechałam z Polski.
M:これはユイさんの地図ですか。|これはゆいさんのちずですか。|Czy to mapa Yui?
F:はい、私の地図です。|はい、わたしのちずです。|Tak, to moja mapa.`,
    drills: `ポーランドから来ました。|ぽーらんどからきました。|Przyjechałam / przyjechałem z Polski.|ポーランド から 来ました
ユイさんのかばんです。|ゆいさんのかばんです。|To torba Yui.|ユイさん の かばん です
これは日本の地図です。|これはにほんのちずです。|To mapa Japonii.|これ は 日本 の 地図 です`,
    mission: ['Gospodarz pyta, skąd przyjechałaś. Powiedz, że z Polski.', 'ポーランドから来ました。|ぽーらんどからきました。|Przyjechałam z Polski.||||Gospodarz wie, skąd przybywasz.', '日本から来ました。|にほんからきました。|Przyjechałam z Japonii.||||Inny kraj.', '私のかばんです。|わたしのかばんです。|To moja torba.||||To odpowiedź o właścicielu torby.'],
    culture: ['Nazwy wielu krajów zapisuje się katakaną. Polska to ポーランド. 日本 ma zapis kanji i w kursie używamy odczytu にほん.', 'kana'], script: 'さしす',
  }),
  lesson({ id: 4, title: 'Uprzejme sprostowanie', goal: 'Zadaj pytanie i sprostuj pomyłkę.', jp: '学生ですか。',
    rule: 'Pytania か i przeczenie じゃないです',
    grammar: 'Na końcu uprzejmej wypowiedzi か sygnalizuje pytanie. Przy zaprzeczaniu nazwie lub roli używamy potoczniejszego, ale wciąż uprzejmego じゃないです.',
    contrast: 'はい i いいえ wygodnie ćwiczyć przy pytaniach dodatnich. W prawdziwej rozmowie do odpowiedzi dopowiadamy informację, jeśli krótkie „tak” mogłoby być niejasne.',
    words: `はい|はい|tak
いいえ|いいえ|nie
本|ほん|książka
鍵|かぎ|klucz
ホテル|ほてる|hotel
手帳|てちょう|notes, terminarz
受付|うけつけ|recepcja
大丈夫です|だいじょうぶです|w porządku
違います|ちがいます|to coś innego
確認|かくにん|sprawdzenie, potwierdzenie`,
    examples: `これは鍵ですか。|これはかぎですか。|Czy to klucz?
いいえ、本じゃないです。|いいえ、ほんじゃないです。|Nie, to nie książka.
はい、ホテルです。|はい、ほてるです。|Tak, to hotel.`,
    dialogue: `M:ユイさんは先生ですか。|ゆいさんはせんせいですか。|Czy Yui jest nauczycielką?
F:いいえ、先生じゃないです。|いいえ、せんせいじゃないです。|Nie, nie jestem nauczycielką.
M:学生ですか。|がくせいですか。|Jesteś studentką?
F:はい、学生です。|はい、がくせいです。|Tak, jestem studentką.`,
    drills: `ここはホテルですか。|ここはほてるですか。|Czy tu jest hotel?|ここ は ホテル です か
学生じゃないです。|がくせいじゃないです。|Nie jestem studentką / studentem.|学生 じゃ ない です|学生ではありません
いいえ、私の本じゃないです。|いいえ、わたしのほんじゃないです。|Nie, to nie moja książka.|いいえ 私 の 本 じゃないです`,
    mission: ['Recepcja bierze Yui za nauczycielkę. Uprzejmie sprostuj jako Yui.', 'いいえ、先生じゃないです。|いいえ、せんせいじゃないです。|Nie jestem nauczycielką.||||Rozmówca rozumie sprostowanie.', 'はい、先生です。|はい、せんせいです。|Tak, jestem nauczycielką.||||To potwierdza pomyłkę.', '先生ですか。|せんせいですか。|Czy jest pani nauczycielką?||||To pytanie do innej osoby.'],
    culture: ['Formuła そうですか może być krótką reakcją sygnalizującą, że słuchamy. Rozmowa nie zawsze wymaga kolejnego równie długiego zdania.', 'starter'], script: 'たちつ',
  }),
  lesson({ id: 5, title: 'Towary policzone', goal: 'Rozróżnij podstawowe liczby w praktyce.', jp: '一、二、三。',
    rule: 'Liczby i odczyty zależne od kontekstu',
    grammar: 'Do liczenia po kolei zacznij od いち、に、さん、よん、ご、ろく、なな、はち、きゅう、じゅう. 11 to じゅういち, a 20 to にじゅう.',
    contrast: '四、七、九 mają więcej niż jeden odczyt. Zachowaj znane formy dla liczenia. W godzinach i licznikach pojawią się gotowe wyjątki.',
    words: `一|いち|jeden
二|に|dwa
三|さん|trzy
四|よん|cztery
五|ご|pięć
六|ろく|sześć
七|なな|siedem
八|はち|osiem
九|きゅう|dziewięć
十|じゅう|dziesięć
十一|じゅういち|jedenaście
番号|ばんごう|numer`,
    examples: `番号は七です。|ばんごうはななです。|Numer to siedem.
番号は二十です。|ばんごうはにじゅうです。|Numer to dwadzieścia.
三と四です。|さんとよんです。|Trzy i cztery.`,
    dialogue: `M:番号は何ですか。|ばんごうはなんですか。|Jaki jest numer?
F:六です。|ろくです。|Sześć.
M:八ですか。|はちですか。|Osiem?
F:いいえ、六です。|いいえ、ろくです。|Nie, sześć.`,
    drills: `番号は九です。|ばんごうはきゅうです。|Numer to dziewięć.|番号 は 九 です|九です
番号は十一です。|ばんごうはじゅういちです。|Numer to jedenaście.|番号 は 十一 です|十一です
五と七です。|ごとななです。|Pięć i siedem.|五 と 七 です`,
    mission: ['Przy odbiorze bagażu wywołano numer 8. Potwierdź właściwą liczbę.', '八です。|はちです。|Osiem.||||Zgadza się numer etykiety.', '六です。|ろくです。|Sześć.||||To inny numer.', '四です。|よんです。|Cztery.||||To inny numer.'],
    culture: ['Na wielu oznaczeniach, zegarach i cennikach spotkasz cyfry arabskie. W ćwiczeniu łączymy je z czytaniem i kanji.', 'money'], script: '123',
  }),
  lesson({ id: 6, title: 'Gdzie jest toaleta?', goal: 'Zapytaj o miejsce i zrozum krótką wskazówkę.', jp: 'トイレはどこですか。',
    rule: 'どこ, ここ i そこ',
    grammar: 'Po nazwie miejsca dajemy は, potem pytamy どこですか. ここ wskazuje „tu” blisko mówiącego. そこ wskazuje miejsce bliżej rozmówcy lub wskazane w rozmowie.',
    contrast: 'どこ pyta o miejsce, co odróżnia je od これ („to”). W tym zadaniu pytasz o lokalizację. Zdanie トイレです opisuje, czym coś jest.',
    words: `トイレ|といれ|toaleta
どこ|どこ|gdzie
ここ|ここ|tu (blisko mówiącego)
そこ|そこ|tam (blisko rozmówcy)
あそこ|あそこ|tam dalej
案内所|あんないじょ|informacja
右|みぎ|prawo
左|ひだり|lewo
近く|ちかく|w pobliżu
階|かい|piętro (przy liczbie)`,
    examples: `案内所はどこですか。|あんないじょはどこですか。|Gdzie jest informacja?
トイレはあそこです。|といれはあそこです。|Toaleta jest tam dalej.
ここです。|ここです。|To tutaj.`,
    dialogue: `F:すみません、トイレはどこですか。|すみません、といれはどこですか。|Przepraszam, gdzie jest toaleta?
M:あそこです。|あそこです。|Tam dalej.
F:右ですか。|みぎですか。|Po prawej?
M:はい、右です。|はい、みぎです。|Tak, po prawej.`,
    drills: `トイレはどこですか。|といれはどこですか。|Gdzie jest toaleta?|トイレ は どこ です か|すみません、トイレはどこですか
ホテルはそこです。|ほてるはそこです。|Hotel jest tam.|ホテル は そこ です
案内所は右です。|あんないじょはみぎです。|Informacja jest po prawej.|案内所 は 右 です`,
    mission: ['Szukasz toalety. Wybierz pełną, uprzejmą prośbę.', 'すみません、トイレはどこですか。|すみません、といれはどこですか。|Przepraszam, gdzie jest toaleta?||||Obsługa może wskazać kierunek.', 'トイレはここです。|といれはここです。|Toaleta jest tutaj.||||Zdanie oznajmujące.', 'お名前はどこですか。|おなまえはどこですか。|Gdzie jest imię?||||Imię nie jest tu miejscem.'],
    culture: ['W publicznych budynkach wypatruj piktogramów i napisu トイレ. Praktykujmy odczyt szyldu wraz ze wskazaniem drogi.', 'transport'], script: 'なにぬ',
  }),
  lesson({ id: 7, title: 'Pierwszy wieczór', goal: 'Załatw pierwszą sprawę z pomocą poznanych zwrotów.', jp: 'これは私のかばんです。', active: 0,
    rule: 'Powtórka · kolejność intencji',
    grammar: 'Zacznij od すみません, użyj pytania z か, potem słuchaj kluczowego słowa. Możesz naprawić rozmowę prośbą o powtórzenie. W szyldzie lub odpowiedzi krótka forma jest normalna.',
    contrast: '„Czy to moja torba?” i „Gdzie jest moja torba?” to dwa różne cele. W drugim zdaniu potrzebujesz どこ.',
    words: `入口|いりぐち|wejście
出口|でぐち|wyjście
こちらこそ|こちらこそ|wzajemnie, to ja również
紺|こん|granat (kolor)
ピンク|ぴんく|różowy
お忘れ物|おわすれもの|pozostawiona zguba`,
    examples: `すみません、私のかばんはどこですか。|すみません、わたしのかばんはどこですか。|Przepraszam, gdzie jest moja torba?
そこは出口です。|そこはでぐちです。|Tam jest wyjście.
これはユイさんのかばんです。|これはゆいさんのかばんです。|To torba Yui.`,
    dialogue: `M:このかばんはユイさんのですか。|このかばんはゆいさんのですか。|Czy ta torba należy do Yui?
F:すみません、もう一度お願いします。|すみません、もういちどおねがいします。|Przepraszam, proszę jeszcze raz.
M:これはユイさんのかばんですか。|これはゆいさんのかばんですか。|Czy to torba Yui?
F:はい、私のかばんです。ありがとうございます。|はい、わたしのかばんです。ありがとうございます。|Tak, to moja torba. Dziękuję.`,
    drills: `私の地図はどこですか。|わたしのちずはどこですか。|Gdzie jest moja mapa?|私 の 地図 は どこ です か
これは私のかばんです。|これはわたしのかばんです。|To moja torba.|これ は 私 の かばん です|私のかばんです
これは私の鍵じゃないです。|これはわたしのかぎじゃないです。|To nie mój klucz.|これ は 私 の 鍵 じゃないです`,
    mission: ['Yui widzi własną torbę u obsługi. Potwierdź to i odbierz ją.', 'はい、私のかばんです。|はい、わたしのかばんです。|Tak, to moja torba.||||Obsługa oddaje Yui torbę.', 'いいえ、かばんじゃないです。|いいえ、かばんじゃないです。|Nie, to nie torba.||||To przeczy temu, co widać.', '入口はどこですか。|いりぐちはどこですか。|Gdzie jest wejście?||||To inne zadanie.'],
    culture: ['Hanami to oglądanie kwitnących drzew. Termin kwitnienia zmienia się w zależności od miejsca i roku.', 'hanami'], script: 'ねの',
  }),
];
