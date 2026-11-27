import { lesson } from './schema.js';

export default [
  lesson({ id: 15, title: 'Stolik dla dwojga', goal: 'Powiedz, dla ilu osób jest stolik.', jp: '二人です。',
    rule: 'Licznik osób 〜人', grammar: 'Jedna osoba to 一人 (ひとり), dwie to 二人 (ふたり). Dalej spotkasz np. 三人 (さんにん). Przy wejściu obsługa może zapytać 何名様ですか. Własna krótka odpowiedź 二人です wystarczy.',
    contrast: '二つ liczy rzeczy jako sztuki. Dla osób użyj 二人. Uprzejma forma z 様 w pytaniu kelnera służy rozmówcy i nie jest konieczna w twojej odpowiedzi.',
    words: `一人|ひとり|jedna osoba
二人|ふたり|dwie osoby
三人|さんにん|trzy osoby
席|せき|miejsce do siedzenia
何名様|なんめいさま|ile osób? (uprzejmie)
テーブル|てーぶる|stół
カウンター|かうんたー|lada, miejsce przy barze
予約|よやく|rezerwacja
店|みせ|sklep, lokal
食券|しょっけん|bilet na danie`,
    examples: `二人です。|ふたりです。|Jesteśmy we dwoje.
一人です。|ひとりです。|Jestem sam / sama.
テーブル席はありますか。|てーぶるせきはありますか。|Czy jest miejsce przy stoliku?`,
    dialogue: `M:いらっしゃいませ。何名様ですか。|いらっしゃいませ。なんめいさまですか。|Witamy. Ile osób?
F:二人です。|ふたりです。|Dwie osoby.
M:テーブル席へどうぞ。|てーぶるせきへどうぞ。|Proszę do stolika.
F:ありがとうございます。|ありがとうございます。|Dziękuję.`,
    drills: `三人です。|さんにんです。|Jesteśmy w trójkę.|三 人 です|3人です
一人です。|ひとりです。|Jestem sam / sama.|一 人 です|1人です
テーブル席はありますか。|てーぶるせきはありますか。|Czy jest miejsce przy stoliku?|テーブル席 は あります か`,
    mission: ['Jesteś z Yui. Obsługa pyta, ile was jest.', '二人です。|ふたりです。|Dwie osoby.||||Obsługa szykuje dwa miejsca.', '二つください。|ふたつください。|Poproszę dwie sztuki.||||To prośba o rzeczy, nie odpowiedź o osobach.', '一人です。|ひとりです。|Jedna osoba.||||Obsługa szykowałaby jedno miejsce.'],
    culture: ['W części barów ramen danie wybiera się i opłaca w automacie przy wejściu. W innych zamówienie przyjmuje obsługa. Obejrzyj sposób obsługi w swoim lokalu.', 'ramen'], script: '二人',
  }),
  lesson({ id: 16, title: 'Jem i piję', goal: 'Powiedz, co robisz i czego nie robisz.', jp: '水を飲みます。',
    rule: 'Uprzejme ます／ません i obiekt を', grammar: '飲みます to uprzejma forma „piję / wypiję”, a 飲みません to „nie piję / nie wypiję”. Przedmiot czynności wskazuje を, jak w 水を飲みます.',
    contrast: 'ません zmienia polaryzację czynności. は ma funkcję tematu i może tworzyć kontrast, np. 肉は食べません, „mięsa nie jem”.',
    words: `食べます|たべます|jeść
飲みます|のみます|pić
買います|かいます|kupować
見ます|みます|oglądać, patrzeć
肉|にく|mięso
魚|さかな|ryba
野菜|やさい|warzywa
ご飯|ごはん|ryż, posiłek
ラーメン|らーめん|ramen
うどん|うどん|udon`,
    examples: `ラーメンを食べます。|らーめんをたべます。|Zjem ramen.
水を飲みます。|みずをのみます。|Napiję się wody.
肉は食べません。|にくはたべません。|Mięsa nie jem.`,
    dialogue: `M:何を食べますか。|なにをたべますか。|Co zjesz?
F:うどんを食べます。|うどんをたべます。|Zjem udon.
M:お茶を飲みますか。|おちゃをのみますか。|Napijesz się herbaty?
F:いいえ、水を飲みます。|いいえ、みずをのみます。|Nie, napiję się wody.`,
    drills: `水を飲みます。|みずをのみます。|Napiję się wody.|水 を 飲みます
肉は食べません。|にくはたべません。|Mięsa nie jem.|肉 は 食べません|肉を食べません
野菜を買います。|やさいをかいます。|Kupię warzywa.|野菜 を 買います`,
    mission: ['Wybierz odpowiedź, która mówi, że nie jesz ryb.', '魚は食べません。|さかなはたべません。|Ryb nie jem.||||Rozmówca rozumie, że nie jesz ryb.', '魚を食べます。|さかなをたべます。|Jem ryby.||||To odpowiedź dodatnia.', '水は飲みません。|みずはのみません。|Nie piję wody.||||To dotyczy innej rzeczy i innej czynności.'],
    culture: ['ご飯 może oznaczać gotowany ryż albo posiłek. Kontekst rozmowy mówi, czy chodzi o dodatek na talerzu, czy o jedzenie w ogóle.', 'starter'], script: 'みず',
  }),
  lesson({ id: 17, title: 'Ciepłe czy zimne?', goal: 'Opisz potrawę i ostrożnie zaprzecz jej cechom.', jp: '熱くないです。',
    rule: 'Przymiotniki い i przeczenie 〜くないです', grammar: 'Z 熱い robimy 熱くない, zamieniając końcowe い na くない. Uprzejma wypowiedź może kończyć się です. Wyjątek いい ma przeczenie よくないです.',
    contrast: 'W zdaniu おいしくないです przeczenie dotyczy „smaczny”. Rzeczownik wymaga innego wzorca, np. ラーメンじゃないです.',
    words: `おいしい|おいしい|smaczny
熱い|あつい|gorący (w dotyku, o potrawie)
冷たい|つめたい|zimny (o napoju, przedmiocie)
高い|たかい|drogi / wysoki
安い|やすい|tani
辛い|からい|ostry
甘い|あまい|słodki
いい|いい|dobry
塩|しお|sól
スープ|すーぷ|zupa, bulion`,
    examples: `このスープは熱いです。|このすーぷはあついです。|Ta zupa jest gorąca.
このお茶は甘くないです。|このおちゃはあまくないです。|Ta herbata nie jest słodka.
この店は高くないです。|このみせはたかくないです。|Ten lokal nie jest drogi.`,
    dialogue: `F:このラーメンは辛いですか。|このらーめんはからいですか。|Czy ten ramen jest ostry?
M:いいえ、辛くないです。|いいえ、からくないです。|Nie, nie jest ostry.
F:このスープは熱いですか。|このすーぷはあついですか。|Czy bulion jest gorący?
M:はい、熱いです。|はい、あついです。|Tak, jest gorący.`,
    drills: `このお茶は甘くないです。|このおちゃはあまくないです。|Ta herbata nie jest słodka.|この お茶 は 甘くない です|このお茶は甘くありません
このスープは熱いです。|このすーぷはあついです。|Ta zupa jest gorąca.|この スープ は 熱い です
この店は高くないです。|このみせはたかくないです。|Ten lokal nie jest drogi.|この 店 は 高くない です|この店は高くありません`,
    mission: ['Mówisz, że zupa nie jest gorąca. Wybierz właściwy opis.', 'このスープは熱くないです。|このすーぷはあつくないです。|Ta zupa nie jest gorąca.||||Rozmówca zna temperaturę.', 'このスープは辛くないです。|このすーぷはからくないです。|Ta zupa nie jest ostra.||||Ostrość to inna cecha.', 'このスープは熱いです。|このすーぷはあついです。|Ta zupa jest gorąca.||||W tym zdaniu nie ma przeczenia.'],
    culture: ['Wrażenia o jedzeniu często wyraża się krótkim おいしいです. Jeśli musisz dopytać o skład, podaj nazwę produktu zamiast polegać na smaku.', 'eating'], script: 'スープ',
  }),
  lesson({ id: 18, title: 'To lubię', goal: 'Powiedz, co lubisz i zapytaj o preferencję.', jp: 'うどんが好きです。',
    rule: 'X が好きです i temat は', grammar: 'W konstrukcji X が好きです X to to, co lubisz. Gdy chcesz powiedzieć, czyja to preferencja, temat możesz dodać na początku, np. 私はうどんが好きです.',
    contrast: 'Przy 飲みます zwykle używaliśmy を dla napoju. 好きです ma tu własny wzorzec. Nie wyprowadzaj z niego ogólnej reguły dla każdego czasownika.',
    words: `好き|すき|lubiany, ulubiony
何|なに|co
和食|わしょく|kuchnia japońska
そば|そば|makaron soba
寿司|すし|sushi
カレー|かれー|curry
餃子|ぎょうざ|pierogi gyōza
卵|たまご|jajko
豆腐|とうふ|tofu
味|あじ|smak`,
    examples: `うどんが好きです。|うどんがすきです。|Lubię udon.
私は和食が好きです。|わたしはわしょくがすきです。|Lubię kuchnię japońską.
何が好きですか。|なにがすきですか。|Co lubisz?`,
    dialogue: `F:何が好きですか。|なにがすきですか。|Co lubisz?
M:そばが好きです。|そばがすきです。|Lubię sobę.
F:私はうどんが好きです。|わたしはうどんがすきです。|Ja lubię udon.
M:じゃあ、うどんにしましょうか。|じゃあ、うどんにしましょうか。|W takim razie może udon?`,
    drills: `うどんが好きです。|うどんがすきです。|Lubię udon.|うどん が 好き です|私はうどんが好きです
何が好きですか。|なにがすきですか。|Co lubisz?|何 が 好き です か
私は豆腐が好きです。|わたしはとうふがすきです。|Lubię tofu.|私 は 豆腐 が 好き です|豆腐が好きです`,
    mission: ['Yui pyta, co lubisz. Powiedz, że lubisz sobę.', 'そばが好きです。|そばがすきです。|Lubię sobę.||||Yui zna twój wybór.', 'うどんが好きです。|うどんがすきです。|Lubię udon.||||To inny makaron.', 'そばを飲みます。|そばをのみます。|Wypiję sobę.||||W tym kontekście mówisz o preferencji, nie o piciu.'],
    culture: ['Udon i soba to różne rodzaje makaronu, podawane w różnych wersjach, również na zimno. Zapis z menu i zdjęcie ułatwiają wybór.', 'eating'], script: 'すし',
  }),
  lesson({ id: 19, title: 'Co jest w środku?', goal: 'Zapytaj o skład lub dostępność opcji.', jp: '卵は入っていますか。',
    rule: 'X は入っていますか jako gotowe pytanie', grammar: 'Zwrot 卵は入っていますか pyta, czy w środku jest jajko. Przy dostępności dania użyjesz znanego ありますか. To praktyczne frazy, więc formę ています analizujemy dokładniej w późniejszym kursie.',
    contrast: '卵はありますか pyta, czy jajka są dostępne. 卵は入っていますか pyta, czy jajko wchodzi w skład dania. Pytania mogą dać różne odpowiedzi.',
    words: `入っています|はいっています|jest w środku, zawiera
メニュー|めにゅー|menu
材料|ざいりょう|składnik, materiał
乳製品|にゅうせいひん|produkty mleczne
アレルギー|あれるぎー|alergia
出汁|だし|wywar dashi
小麦|こむぎ|pszenica
大豆|だいず|soja
別々に|べつべつに|osobno
おすすめ|おすすめ|polecenie`,
    examples: `卵は入っていますか。|たまごははいっていますか。|Czy w środku jest jajko?
野菜の料理はありますか。|やさいのりょうりはありますか。|Czy są dania warzywne?
メニューをお願いします。|めにゅーをおねがいします。|Poproszę menu.`,
    dialogue: `F:メニューをお願いします。|めにゅーをおねがいします。|Poproszę menu.
M:はい、どうぞ。|はい、どうぞ。|Proszę.
F:これに卵は入っていますか。|これにたまごははいっていますか。|Czy w tym jest jajko?
M:はい、入っています。|はい、はいっています。|Tak, jest.`,
    drills: `卵は入っていますか。|たまごははいっていますか。|Czy w daniu jest jajko?|卵 は 入っています か|卵が入っていますか
メニューをお願いします。|めにゅーをおねがいします。|Poproszę menu.|メニュー を お願いします|メニューをください~メニューお願いします
小麦は入っていますか。|こむぎははいっていますか。|Czy w daniu jest pszenica?|小麦 は 入っています か|小麦が入っていますか`,
    mission: ['Sprawdź, czy w pokazanym daniu jest mleko.', '牛乳は入っていますか。|ぎゅうにゅうははいっていますか。|Czy jest w tym mleko?||||Rozmówca sprawdza skład dania.', '牛乳はありますか。|ぎゅうにゅうはありますか。|Czy jest mleko?||||To może zostać zrozumiane jako pytanie, czy można dostać mleko.', '牛乳をください。|ぎゅうにゅうをください。|Poproszę mleko.||||To zamówienie.'],
    culture: ['Dashi bywa rybne, ale może mieć inny skład. Przy alergiach korzystaj z jasnej informacji od lokalu i ustal również, czy istnieje ryzyko kontaktu z alergenem.', 'ingredients'], script: 'メニュー',
  }),
  lesson({ id: 20, title: 'Rachunek, proszę', goal: 'Zakończ posiłek i powiedz krótko, jak było.', jp: 'お会計をお願いします。',
    rule: 'Czas przeszły ました i でした', grammar: '食べます zmieniamy na 食べました, gdy posiłek jest zakończony. Przy grupie z です formą przeszłą jest でした. Przymiotnik い tworzy osobną formę, np. おいしかったです.',
    contrast: 'おいしいでした miesza dwa wzorce. W tym ćwiczeniu właściwy wariant brzmi おいしかったです. Przy rzeczowniku użyj でした, np. 三百円でした.',
    words: `お会計|おかいけい|rachunek, rozliczenie
ごちそうさまでした|ごちそうさまでした|dziękuję za posiłek
食べました|たべました|zjadłam / zjadłem
飲みました|のみました|wypiłam / wypiłem
おいしかった|おいしかった|było smaczne
別会計|べつかいけい|osobne rachunki
全部で|ぜんぶで|łącznie
一緒に|いっしょに|razem
支払います|しはらいます|płacić
領収書|りょうしゅうしょ|pokwitowanie, rachunek`,
    examples: `お会計をお願いします。|おかいけいをおねがいします。|Poproszę rachunek.
ラーメンを食べました。|らーめんをたべました。|Zjadłam / zjadłem ramen.
おいしかったです。|おいしかったです。|Było smaczne.`,
    dialogue: `F:ごちそうさまでした。|ごちそうさまでした。|Dziękuję za posiłek.
M:ありがとうございます。|ありがとうございます。|Dziękuję.
F:お会計をお願いします。|おかいけいをおねがいします。|Poproszę rachunek.
M:全部で九百円です。|ぜんぶできゅうひゃくえんです。|Łącznie dziewięćset jenów.`,
    drills: `お会計をお願いします。|おかいけいをおねがいします。|Poproszę rachunek.|お会計 を お願いします|お会計お願いします
うどんを食べました。|うどんをたべました。|Zjadłam / zjadłem udon.|うどん を 食べました
おいしかったです。|おいしかったです。|Było smaczne.|おいしかった です`,
    mission: ['Posiłek skończony. Chcesz teraz zapłacić.', 'お会計をお願いします。|おかいけいをおねがいします。|Poproszę rachunek.||||Obsługa przygotowuje rachunek.', 'メニューをお願いします。|めにゅーをおねがいします。|Poproszę menu.||||To prośba o kartę dań.', 'お茶をお願いします。|おちゃをおねがいします。|Poproszę herbatę.||||To nowe zamówienie.'],
    culture: ['ごちそうさまでした to formuła po posiłku. Sposób opłacania rachunku zależy od lokalu. Rachunek można dostać przy stoliku i zapłacić przy kasie.', 'eating'], script: '700',
  }),
  lesson({ id: 21, title: 'Pomyłka w barze', goal: 'Zauważ różnicę w zamówieniu i poproś o poprawkę.', jp: 'すみません。お茶は二つです。', active: 0,
    rule: 'Powtórka · kontrast przy potwierdzaniu', grammar: 'Przy spokojnym sprostowaniu możesz najpierw powiedzieć すみません, potem wskazać właściwą rzecz i liczbę. W potwierdzeniu お茶は二つです temat mówi, której pozycji dotyczy liczba.',
    contrast: 'W neutralnej prośbie możesz powiedzieć お茶を二つください. W potwierdzeniu お茶は二つです odpowiadasz o ustalonej pozycji.',
    words: `注文|ちゅうもん|zamówienie
追加|ついか|dodanie, dodatkowe zamówienie
もう一つ|もうひとつ|jeszcze jedna sztuka
間違い|まちがい|pomyłka
温かい|あたたかい|ciepły
氷|こおり|lód`,
    examples: `すみません。お茶は二つです。|すみません。おちゃはふたつです。|Przepraszam. Herbaty są dwie.
水をもう一つお願いします。|みずをもうひとつおねがいします。|Poproszę jeszcze jedną wodę.
これは私の注文じゃないです。|これはわたしのちゅうもんじゃないです。|To nie jest moje zamówienie.`,
    dialogue: `M:お茶一つと水二つですね。|おちゃひとつとみずふたつですね。|Jedna herbata i dwie wody, zgadza się?
F:すみません。お茶は二つ、水は一つです。|すみません。おちゃはふたつ、みずはひとつです。|Przepraszam. Dwie herbaty i jedna woda.
M:お茶二つと水一つですね。|おちゃふたつとみずひとつですね。|Dwie herbaty i jedna woda, prawda?
F:はい、お願いします。|はい、おねがいします。|Tak, poproszę.`,
    drills: `水をもう一つお願いします。|みずをもうひとつおねがいします。|Poproszę jeszcze jedną wodę.|水 を もう一つ お願いします|水をもう一つください
お茶は二つです。|おちゃはふたつです。|Herbaty są dwie.|お茶 は 二つ です|お茶は2つです
これは私の注文じゃないです。|これはわたしのちゅうもんじゃないです。|To nie jest moje zamówienie.|これ は 私 の 注文 じゃないです|これは私の注文ではありません`,
    mission: ['Na tacy stoi jedna woda. Potrzebujesz łącznie dwóch wód. Poproś o brakującą sztukę.', '水をもう一つお願いします。|みずをもうひとつおねがいします。|Poproszę jeszcze jedną wodę.||||Na tacy są teraz dwie wody.', 'お茶をもう一つお願いします。|おちゃをもうひとつおねがいします。|Poproszę jeszcze jedną herbatę.||||Dostajesz napój innego rodzaju.', '水は要りません。|みずはいりません。|Nie potrzebuję wody.||||Woda nie zostanie dodana.'],
    culture: ['Dostępność potraw może zmieniać się z porą roku i lokalem. Spróbuj przenieść znany wzorzec zamawiania na inną pozycję z menu.', 'eating'], script: 'ちゅうもん',
  }),
];
