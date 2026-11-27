import { lesson } from './schema.js';

export default [
  lesson({ id: 29, title: 'Wielka podróż', goal: 'Połącz zakup, posiłek, prośbę o pomoc i przejazd.', jp: '今日は電車で行きます。', active: 0,
    rule: 'Przeniesienie wzorców między sytuacjami', grammar: 'W sklepie użyj ください lub お願いします. Gdy chcesz dotrzeć do celu, połącz miejsce z に lub へ, a środek z で. Na końcu porównaj warunki w pytaniu i odpowiedzi.',
    contrast: 'いくら dotyczy ceny, 何時 pory, a どこ miejsca. Wszystkie da się zakończyć ですか, ale przydadzą się w innych sytuacjach.',
    words: `駅弁|えきべん|pudełko z posiłkiem sprzedawane np. na stacji
旅行者|りょこうしゃ|podróżnik
行き先|いきさき|cel podróży
切符売り場|きっぷうりば|punkt sprzedaży biletów
忘れ物|わすれもの|zgubiona rzecz
荷物|にもつ|bagaż
近道|ちかみち|skrót
売店|ばいてん|sklepik`,
    examples: `駅弁を一つお願いします。|えきべんをひとつおねがいします。|Poproszę jeden ekiben.
切符売り場はどこですか。|きっぷうりばはどこですか。|Gdzie jest kasa biletowa?
今日は電車で行きます。|きょうはでんしゃでいきます。|Dzisiaj jadę pociągiem.`,
    dialogue: `F:駅弁を一つお願いします。|えきべんをひとつおねがいします。|Poproszę jeden ekiben.
M:はい。六百円です。|はい。ろっぴゃくえんです。|Dobrze. Sześćset jenów.
F:ありがとうございます。切符売り場はどこですか。|ありがとうございます。きっぷうりばはどこですか。|Dziękuję. Gdzie jest kasa biletowa?
M:右です。|みぎです。|Po prawej.
F:すみません、京都まで一枚お願いします。|すみません、きょうとまでいちまいおねがいします。|Przepraszam, poproszę jeden bilet do Kioto.
M:はい、どうぞ。|はい、どうぞ。|Proszę.`,
    drills: `駅弁を一つお願いします。|えきべんをひとつおねがいします。|Poproszę jeden ekiben.|駅弁 を 一つ お願いします|駅弁を一つください
六百円です。|ろっぴゃくえんです。|Sześćset jenów.|六百 円 です|600円です
切符売り場はどこですか。|きっぷうりばはどこですか。|Gdzie jest kasa biletowa?|切符売り場 は どこ です か|すみません、切符売り場はどこですか
京都に電車で行きます。|きょうとにでんしゃでいきます。|Jadę do Kioto pociągiem.|京都 に 電車 で 行きます|電車で京都に行きます~京都へ電車で行きます`,
    mission: ['Kupiłaś jedzenie, teraz czas znaleźć miejsce sprzedaży biletów. Wybierz właściwy zwrot.', '切符売り場はどこですか。|きっぷうりばはどこですか。|Gdzie jest kasa biletowa?||||Odnajdujesz kasę i kontynuujesz podróż.', '駅弁はいくらですか。|えきべんはいくらですか。|Ile kosztuje ekiben?||||Jedzenie masz już w torbie.', 'トイレはどこですか。|といれはどこですか。|Gdzie jest toaleta?||||To pytanie o inne miejsce.'],
    culture: ['Ekiben to posiłek związany z podróżą koleją. Rodzaje i dostępność zależą od stacji oraz regionu.', 'ekiben'], script: '入口出口',
  }),
  lesson({ id: 30, title: 'Własne światło', goal: 'Załatw nową sprawę i zobacz, co potrafisz bez podpowiedzi.', jp: 'また会いましょう。', active: 0,
    rule: 'Powtórka końcowa · wybór informacji', grammar: 'Przed odpowiedzią nazwij cel: powitanie, zakup, wskazówka, czas, ruch, zaproszenie. Potem ułóż krótkie zdanie według znanego wzorca. Możesz użyć kilku poprawnych form.',
    contrast: 'Rozpoznanie napisu jest przydatne. Osobnym dowodem jest wypowiedzenie zdania i osobnym zapisanie go z pamięci.',
    words: `また|また|znowu, ponownie
できました|できました|udało się
勉強|べんきょう|nauka
練習|れんしゅう|ćwiczenie
復習|ふくしゅう|powtórka
旅|たび|podróż
灯り|あかり|światło
思い出|おもいで|wspomnienie`,
    examples: `また会いましょう。|またあいましょう。|Spotkajmy się znów.
明日、駅前で会いませんか。|あした、えきまえであいませんか。|Może spotkamy się jutro przed stacją?
公園でお茶を飲みました。|こうえんでおちゃをのみました。|Wypiłam herbatę w parku.`,
    dialogue: `M:今日は何をしましたか。|きょうはなにをしましたか。|Co robiłaś dzisiaj?
F:公園に行きました。お茶を飲みました。|こうえんにいきました。おちゃをのみました。|Poszłam do parku. Wypiłam herbatę.
M:明日、また会いませんか。|あした、またあいませんか。|Może zobaczymy się jutro?
F:いいですね。駅前で会いましょう。|いいですね。えきまえであいましょう。|Chętnie. Spotkajmy się przed stacją.`,
    drills: `公園でお茶を飲みました。|こうえんでおちゃをのみました。|Wypiłam herbatę w parku.|公園 で お茶 を 飲みました|お茶を公園で飲みました
明日、駅前で会いませんか。|あした、えきまえであいませんか。|Może spotkamy się jutro przed stacją?|明日 駅前 で 会いません か|駅前で明日会いませんか
また会いましょう。|またあいましょう。|Spotkajmy się znów.|また 会いましょう
水を三つお願いします。|みずをみっつおねがいします。|Poproszę trzy wody.|水 を 三つ お願いします|水を三つください~水を3つお願いします`,
    mission: ['Umów kolejne spotkanie o dziewiątej przed stacją.', '九時に駅前で会いましょう。|くじにえきまえであいましょう。|Spotkajmy się o dziewiątej przed stacją.||||Spotkanie jest ustalone.', '四時に駅前で会いましょう。|よじにえきまえであいましょう。|Spotkajmy się o czwartej przed stacją.||||Pora jest inna.', '九時に公園で会いましょう。|くじにこうえんであいましょう。|Spotkajmy się o dziewiątej w parku.||||Miejsce jest inne.'],
    culture: ['Zwracaj uwagę na formy, których faktycznie używasz podczas rozmowy. W kursie liczy się wykonanie konkretnej sprawy i samodzielny powrót do niej z pamięci.', 'starter'], script: '日本',
  }),
];
