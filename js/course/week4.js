import { lesson } from './schema.js';

export default [
  lesson({ id: 22, title: 'Szyldy na dworcu', goal: 'Znajdź wyjście, wejście i właściwe miejsce na stacji.', jp: '出口はどこですか。',
    rule: 'Lokalizacja w pytaniu i odpowiedzi', grammar: 'W napisie 出口 znajdziesz 出 „wychodzić” i 口 „otwór”. Całe słowo czyta się でぐち. Pytając użyj 出口はどこですか, a odpowiadając np. 左です.',
    contrast: '入口 (いりぐち) prowadzi do środka, 出口 na zewnątrz. Po samym kształcie 口 nie poznasz kierunku.',
    words: `駅|えき|stacja
改札口|かいさつぐち|bramki biletowe
ホーム|ほーむ|peron
北口|きたぐち|wyjście północne
南口|みなみぐち|wyjście południowe
東口|ひがしぐち|wyjście wschodnie
西口|にしぐち|wyjście zachodnie
階段|かいだん|schody
エレベーター|えれべーたー|winda
まっすぐ|まっすぐ|prosto`,
    examples: `出口はどこですか。|でぐちはどこですか。|Gdzie jest wyjście?
北口は右です。|きたぐちはみぎです。|Wyjście północne jest po prawej.
改札口はあそこです。|かいさつぐちはあそこです。|Bramki są tam dalej.`,
    dialogue: `F:すみません、南口はどこですか。|すみません、みなみぐちはどこですか。|Przepraszam, gdzie jest wyjście południowe?
M:南口は左です。|みなみぐちはひだりです。|Wyjście południowe jest po lewej.
F:北口は右ですか。|きたぐちはみぎですか。|Czy wyjście północne jest po prawej?
M:はい、右です。|はい、みぎです。|Tak, po prawej.`,
    drills: `北口はどこですか。|きたぐちはどこですか。|Gdzie jest wyjście północne?|北口 は どこ です か|すみません、北口はどこですか
南口は左です。|みなみぐちはひだりです。|Wyjście południowe jest po lewej.|南口 は 左 です
ホームはあそこです。|ほーむはあそこです。|Peron jest tam dalej.|ホーム は あそこ です`,
    mission: ['Chcesz wyjść od strony wschodniej. Zapytaj o właściwe wyjście.', '東口はどこですか。|ひがしぐちはどこですか。|Gdzie jest wyjście wschodnie?||||Obsługa kieruje cię do 東口.', '西口はどこですか。|にしぐちはどこですか。|Gdzie jest wyjście zachodnie?||||To przeciwna strona.', '入口はどこですか。|いりぐちはどこですか。|Gdzie jest wejście?||||Szukasz wyjścia, nie wejścia.'],
    culture: ['Większe stacje mogą mieć wyjścia opisane kierunkami i numerami. Przy spotkaniu zapisz dokładne oznaczenie wyjścia.', 'transport'], script: '出口',
  }),
  lesson({ id: 23, title: 'Dokąd i czym?', goal: 'Powiedz, gdzie i jak jedziesz.', jp: '電車で京都に行きます。',
    rule: 'Cel に／へ i środek transportu で', grammar: 'W 京都に行きます に wskazuje cel. 京都へ行きます również kieruje do Kioto, a へ jako partykułę czytamy e. 電車で wskazuje środek. Przy opisie czynności で może też wskazać miejsce jej wykonania.',
    contrast: '京都で食べます oznacza jedzenie w Kioto. 京都に行きます to ruch do Kioto. Zobacz, jak czasownik zmienia interpretację partykuły.',
    words: `電車|でんしゃ|pociąg
バス|ばす|autobus
タクシー|たくしー|taksówka
行きます|いきます|jechać, iść
京都|きょうと|Kioto
東京|とうきょう|Tokio
帰ります|かえります|wracać
地下鉄|ちかてつ|metro
徒歩|とほ|pieszo
新幹線|しんかんせん|Shinkansen`,
    examples: `電車で京都に行きます。|でんしゃできょうとにいきます。|Jadę pociągiem do Kioto.
バスで駅へ行きます。|ばすでえきへいきます。|Jadę autobusem na stację.
京都でラーメンを食べます。|きょうとでらーめんをたべます。|Zjem ramen w Kioto.`,
    dialogue: `M:京都へ何で行きますか。|きょうとへなんでいきますか。|Czym jedziesz do Kioto?
F:電車で行きます。|でんしゃでいきます。|Jadę pociągiem.
M:京都で何をしますか。|きょうとでなにをしますか。|Co zrobisz w Kioto?
F:ラーメンを食べます。|らーめんをたべます。|Zjem ramen.`,
    drills: `電車で京都に行きます。|でんしゃできょうとにいきます。|Jadę pociągiem do Kioto.|電車 で 京都 に 行きます|電車で京都へ行きます~京都に電車で行きます~京都へ電車で行きます
バスで駅に行きます。|ばすでえきにいきます。|Jadę autobusem na stację.|バス で 駅 に 行きます|バスで駅へ行きます
京都でお茶を飲みます。|きょうとでおちゃをのみます。|W Kioto napiję się herbaty.|京都 で お茶 を 飲みます|お茶を京都で飲みます`,
    mission: ['Wybierasz autobus do Kioto. Powiedz, jak i dokąd pojedziesz.', 'バスで京都に行きます。|ばすできょうとにいきます。|Jadę autobusem do Kioto.||||Na mapie wybierasz autobus do Kioto.', '電車で京都に行きます。|でんしゃできょうとにいきます。|Jadę pociągiem do Kioto.||||Cel jest dobry, pojazd inny.', '京都でお茶を飲みます。|きょうとでおちゃをのみます。|W Kioto napiję się herbaty.||||To czynność na miejscu, nie droga do celu.'],
    culture: ['Karty IC często ułatwiają lokalne przejazdy. Zakres akceptacji i zasady użycia zależą od operatora i trasy.', 'rail'], script: 'バス',
  }),
  lesson({ id: 24, title: 'Godzina odjazdu', goal: 'Zrozum godzinę i potwierdź ją na głos.', jp: '四時十分です。',
    rule: '〜時・〜分 oraz に przy godzinie', grammar: '四時 czytamy よじ, 七時 しちじ, 九時 くじ. W 分 odczyt zależy od liczby: 三分 (さんぷん), 五分 (ごふん), 十分 (じゅっぷん lub じっぷん). Przy konkretnej porze czynności użyj に, jak w 四時に出ます.',
    contrast: '四時十分です nazywa godzinę. 四時十分に出ます mówi o zdarzeniu o tej porze. Dlatego に pojawia się w drugim wzorcu.',
    words: `時|じ|godzina (po liczbie)
分|ふん|minuta (forma zależna od liczby)
半|はん|wpół, połowa
午前|ごぜん|przed południem
午後|ごご|po południu
四時|よじ|czwarta godzina
九時|くじ|dziewiąta godzina
出発|しゅっぱつ|odjazd
到着|とうちゃく|przyjazd
今|いま|teraz`,
    examples: `四時十分です。|よじじゅっぷんです。|Jest czwarta dziesięć.
九時半に出ます。|くじはんにでます。|Odjeżdża o wpół do dziesiątej.
午後七時です。|ごごしちじです。|Jest siódma wieczorem.`,
    dialogue: `F:何時に出ますか。|なんじにでますか。|O której odjeżdża?
M:四時十分に出ます。|よじじゅっぷんにでます。|Odjeżdża o czwartej dziesięć.
F:よじじゅっぷんですね。|よじじゅっぷんですね。|Czwarta dziesięć, tak?
M:はい、そうです。|はい、そうです。|Tak, zgadza się.`,
    drills: `四時十分に出ます。|よじじゅっぷんにでます。|Odjeżdża o czwartej dziesięć.|四時 十分 に 出ます|4時10分に出ます~よじじっぷんにでます
九時半です。|くじはんです。|Jest wpół do dziesiątej.|九時 半 です|9時半です
何時に出発しますか。|なんじにしゅっぱつしますか。|O której odjeżdża?|何時 に 出発します か|何時に出ますか`,
    mission: ['Rozkład pokazuje 04:10. Wybierz formę, którą potwierdzisz czas.', '四時十分です。|よじじゅっぷんです。|Czwarta dziesięć.||||Godzina zgadza się z tablicą.', '九時十分です。|くじじゅっぷんです。|Dziewiąta dziesięć.||||To inna godzina.', '四時半です。|よじはんです。|Czwarta trzydzieści.||||Minuty się różnią.'],
    culture: ['Tablice mogą pokazywać porę w systemie 24-godzinnym. W kursie łączymy taki zapis z pytaniem i wypowiadanym odczytem.', 'transport'], script: '410',
  }),
  lesson({ id: 25, title: 'Bilet do Kioto', goal: 'Kup bilet do celu i potwierdź kierunek.', jp: '京都までの切符を一枚ください。',
    rule: 'まで wskazuje granicę; 枚 liczy płaskie przedmioty', grammar: '京都まで to „do Kioto” jako kres drogi. 京都までの切符 to bilet do tego celu. Bilet można policzyć przez 一枚 (いちまい).',
    contrast: 'まで wskazuje punkt końcowy, から początek drogi. Nie dodawaj まで do środka transportu. Wczoraj poznane 電車で zachowuje inną rolę.',
    words: `切符|きっぷ|bilet
まで|まで|do (granica)
一枚|いちまい|jedna sztuka (płaski przedmiot)
片道|かたみち|w jedną stronę
往復|おうふく|tam i z powrotem
乗り場|のりば|miejsce odjazdu
番線|ばんせん|tor / numer peronu
行き|ゆき|w kierunku (w oznaczeniu pociągu)
指定席|していせき|miejsce rezerwowane
自由席|じゆうせき|miejsce bez rezerwacji`,
    examples: `京都までの切符を一枚ください。|きょうとまでのきっぷをいちまいください。|Poproszę jeden bilet do Kioto.
片道でお願いします。|かたみちでおねがいします。|Poproszę w jedną stronę.
この電車は京都に行きますか。|このでんしゃはきょうとにいきますか。|Czy ten pociąg jedzie do Kioto?`,
    dialogue: `F:京都までの切符を一枚ください。|きょうとまでのきっぷをいちまいください。|Poproszę jeden bilet do Kioto.
M:片道ですか。|かたみちですか。|W jedną stronę?
F:はい、片道でお願いします。|はい、かたみちでおねがいします。|Tak, proszę w jedną stronę.
M:はい、どうぞ。|はい、どうぞ。|Proszę.`,
    drills: `京都までの切符を一枚ください。|きょうとまでのきっぷをいちまいください。|Poproszę jeden bilet do Kioto.|京都 まで の 切符 を 一枚 ください|京都まで一枚お願いします~京都までの切符を1枚ください
片道でお願いします。|かたみちでおねがいします。|Poproszę w jedną stronę.|片道 で お願いします|片道をお願いします
この電車は京都に行きますか。|このでんしゃはきょうとにいきますか。|Czy ten pociąg jedzie do Kioto?|この 電車 は 京都 に 行きます か|この電車は京都へ行きますか`,
    mission: ['Szukasz biletu tylko w jedną stronę. Pracownik właśnie to sprawdza.', 'はい、片道でお願いします。|はい、かたみちでおねがいします。|Tak, proszę w jedną stronę.||||Otrzymujesz bilet w jedną stronę.', '往復でお願いします。|おうふくでおねがいします。|Poproszę tam i z powrotem.||||Otrzymałabyś bilet powrotny.', '改札口はどこですか。|かいさつぐちはどこですか。|Gdzie są bramki?||||To inne pytanie.'],
    culture: ['Na kolei mogą występować różne rodzaje biletów i miejsc. Na Shinkansen zobacz, czy połączenie przewiduje miejsce z rezerwacją albo bez rezerwacji.', 'trains'], script: 'きっぷ',
  }),
  lesson({ id: 26, title: 'Chcę pojechać', goal: 'Wyraź zamiar i doprecyzuj cel.', jp: '京都に行きたいです。',
    rule: 'Chęć działania 〜たいです', grammar: 'Usuń ます z 行きます i dodaj たいです, aby powiedzieć 行きたいです. W zdaniu o podróży cel zachowuje に lub へ.',
    contrast: '行きます opisuje zamiar lub zdarzenie. 行きたいです wyraża chęć. Przy czasownikach przechodnich mogą występować różne podziały z を i が. Ćwiczymy je tylko w sprawdzonych zdaniach.',
    words: `行きたい|いきたい|chcę iść / jechać
見たい|みたい|chcę zobaczyć
食べたい|たべたい|chcę zjeść
公園|こうえん|park
お寺|おてら|świątynia buddyjska
神社|じんじゃ|chram
散歩|さんぽ|spacer
庭|にわ|ogród
橋|はし|most
山|やま|góra`,
    examples: `京都に行きたいです。|きょうとにいきたいです。|Chcę pojechać do Kioto.
お寺を見たいです。|おてらをみたいです。|Chcę zobaczyć świątynię.
そばが食べたいです。|そばがたべたいです。|Mam ochotę na sobę.`,
    dialogue: `M:どこに行きたいですか。|どこにいきたいですか。|Dokąd chcesz pojechać?
F:京都に行きたいです。|きょうとにいきたいです。|Chcę pojechać do Kioto.
M:京都で何が見たいですか。|きょうとでなにがみたいですか。|Co chcesz zobaczyć w Kioto?
F:お寺が見たいです。|おてらがみたいです。|Chcę zobaczyć świątynię.`,
    drills: `京都に行きたいです。|きょうとにいきたいです。|Chcę pojechać do Kioto.|京都 に 行きたい です|京都へ行きたいです
お寺を見たいです。|おてらをみたいです。|Chcę zobaczyć świątynię.|お寺 を 見たい です|お寺が見たいです
そばが食べたいです。|そばがたべたいです。|Mam ochotę na sobę.|そば が 食べたい です|そばを食べたいです`,
    mission: ['Powiedz, że chcesz odwiedzić park. To życzenie, a nie zaplanowany fakt.', '公園に行きたいです。|こうえんにいきたいです。|Chcę iść do parku.||||Rozmówca zna twoje życzenie.', '公園に行きました。|こうえんにいきました。|Poszłam do parku.||||Mówisz o przeszłości.', '公園に行きます。|こうえんにいきます。|Idę do parku.||||Opisujesz działanie lub plan bez wyrażenia chęci.'],
    culture: ['Na mapach możesz wypatrywać 神社 dla chramów shintō i 寺 dla świątyń buddyjskich. Kieruj się oznaczeniami konkretnego miejsca.', 'seasons'], script: '山川',
  }),
  lesson({ id: 27, title: 'Może razem?', goal: 'Zaproponuj spotkanie i ustal porę.', jp: '一緒に行きませんか。',
    rule: 'Zaproszenie 〜ませんか i sugestia 〜ましょう', grammar: '一緒に行きませんか jest zaproszeniem, chociaż forma zawiera ません. 行きましょう sugeruje wykonanie czynności razem. Pytanie o godzinę doprecyzowuje plan.',
    contrast: '行きません w zdaniu oznajmującym może znaczyć „nie pójdę”. W pytaniu wyrażającym zaproszenie pomaga 一緒に oraz sytuacja rozmowy.',
    words: `明日|あした|jutro
今日|きょう|dzisiaj
会います|あいます|spotkać się
待ちます|まちます|czekać
駅前|えきまえ|przed stacją
朝|あさ|rano
昼|ひる|południe, dzień
夜|よる|wieczór, noc
休み|やすみ|wolne, odpoczynek
約束|やくそく|umowa, spotkanie`,
    examples: `一緒に行きませんか。|いっしょにいきませんか。|Może pójdziemy razem?
四時に駅前で会いましょう。|よじにえきまえであいましょう。|Spotkajmy się o czwartej przed stacją.
何時に会いますか。|なんじにあいますか。|O której się spotkamy?`,
    dialogue: `F:明日、一緒に公園に行きませんか。|あした、いっしょにこうえんにいきませんか。|Może pójdziemy jutro razem do parku?
M:いいですね。何時に会いますか。|いいですね。なんじにあいますか。|Dobry pomysł. O której się spotkamy?
F:四時に駅前で会いましょう。|よじにえきまえであいましょう。|Spotkajmy się o czwartej przed stacją.
M:はい。また明日。|はい。またあした。|Dobrze. Do jutra.`,
    drills: `一緒に行きませんか。|いっしょにいきませんか。|Może pójdziemy razem?|一緒に 行きません か
四時に駅前で会いましょう。|よじにえきまえであいましょう。|Spotkajmy się o czwartej przed stacją.|四時 に 駅前 で 会いましょう|駅前で四時に会いましょう
明日、会いましょう。|あした、あいましょう。|Spotkajmy się jutro.|明日 会いましょう`,
    mission: ['Chcesz zaprosić Yui na wspólne wyjście. Przećwicz zdanie, które jest zaproszeniem.', '一緒に行きませんか。|いっしょにいきませんか。|Może pójdziemy razem?||||Yui odpowiada na zaproszenie.', '一緒に行きません。|いっしょにいきません。|Nie pójdę razem.||||Brakuje pytania.', '何時に会いましたか。|なんじにあいましたか。|O której się spotkaliśmy?||||To pytanie o przeszłość.'],
    culture: ['Przy spotkaniach na dużej stacji doprecyzuj bramki lub konkretne wyjście. Samo 駅前 może być zbyt ogólne.', 'transport'], script: 'あした',
  }),
  lesson({ id: 28, title: 'Zmiana na tablicy', goal: 'Znajdź właściwy peron po zmianie rozkładu.', jp: '二番線から出ます。', active: 0,
    rule: 'Powtórka · wyłapywanie godziny, celu i numeru', grammar: 'Nazwa miejsca przed 行き wskazuje kierunek pociągu. Numer przed 番線 wskazuje tor lub oznaczenie peronu. から informuje, skąd wyrusza połączenie.',
    contrast: '三番線 to inna informacja niż 三時. Słowo po liczbie rozstrzyga, czy chodzi o miejsce, czy o porę.',
    words: `変更|へんこう|zmiana
次|つぎ|następny
遅れ|おくれ|opóźnienie
終電|しゅうでん|ostatni pociąg
乗り換え|のりかえ|przesiadka
運休|うんきゅう|odwołanie kursu
発車|はっしゃ|odjazd pojazdu`,
    examples: `電車は二番線から出ます。|でんしゃはにばんせんからでます。|Pociąg odjeżdża z toru drugiego.
京都行きです。|きょうとゆきです。|Kierunek Kioto.
次の電車は七時です。|つぎのでんしゃはしちじです。|Następny pociąg jest o siódmej.`,
    dialogue: `M:京都行きは二番線から出ます。|きょうとゆきはにばんせんからでます。|Pociąg do Kioto odjedzie z toru drugiego.
F:すみません、もう一度お願いします。|すみません、もういちどおねがいします。|Przepraszam, proszę jeszcze raz.
M:京都行きは二番線です。|きょうとゆきはにばんせんです。|Pociąg do Kioto jest przy torze drugim.
F:二番線ですね。ありがとうございます。|にばんせんですね。ありがとうございます。|Tor drugi, tak. Dziękuję.`,
    drills: `電車は二番線から出ます。|でんしゃはにばんせんからでます。|Pociąg odjedzie z toru drugiego.|電車 は 二番線 から 出ます|電車は2番線から出ます
次の電車は七時です。|つぎのでんしゃはしちじです。|Następny pociąg jest o siódmej.|次 の 電車 は 七時 です|次の電車は7時です
京都行きは何番線ですか。|きょうとゆきはなんばんせんですか。|Z którego toru odjeżdża pociąg do Kioto?|京都行き は 何番線 です か`,
    mission: ['Usłyszałaś, że pociąg odjeżdża z 二番線. Potwierdź właściwą informację.', '二番線ですね。|にばんせんですね。|Tor drugi, tak?||||Sprawdzasz właściwe oznaczenie.', '二時ですね。|にじですね。|Druga godzina, tak?||||Komunikat dotyczył toru.', '三番線ですね。|さんばんせんですね。|Tor trzeci, tak?||||To inny tor.'],
    culture: ['Gdy komunikat i zapamiętany rozkład się różnią, sprawdź bieżącą tablicę albo zapytaj obsługę o konkretne połączenie.', 'trains'], script: '二番線',
  }),
];
