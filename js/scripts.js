const basicRows = [
  ['あいうえお', 'a i u e o'], ['かきくけこ', 'ka ki ku ke ko'], ['さしすせそ', 'sa shi su se so'],
  ['たちつてと', 'ta chi tsu te to'], ['なにぬねの', 'na ni nu ne no'], ['はひふへほ', 'ha hi fu he ho'],
  ['まみむめも', 'ma mi mu me mo'], ['やゆよ', 'ya yu yo'], ['らりるれろ', 'ra ri ru re ro'],
  ['わをん', 'wa wo n'],
];
const extensionRows = [
  ['がぎぐげご', 'ga gi gu ge go'], ['ざじずぜぞ', 'za ji zu ze zo'], ['だぢづでど', 'da di du de do'],
  ['ばびぶべぼ', 'ba bi bu be bo'], ['ぱぴぷぺぽ', 'pa pi pu pe po'], ['ぁぃぅぇぉゃゅょっゔ', 'xa xi xu xe xo xya xyu xyo xtsu vu'],
];
const hiraWords = [
  'あめ|あめ|deszcz','いぬ|いぬ|pies','うみ|うみ|morze','えき|えき|stacja','おちゃ|おちゃ|herbata',
  'かさ|かさ|parasol','きっぷ|きっぷ|bilet','くに|くに|kraj','けさ|けさ|dziś rano','こえ|こえ|głos',
  'さかな|さかな|ryba','しお|しお|sól','すし|すし|sushi','せき|せき|miejsce','そば|そば|soba',
  'たまご|たまご|jajko','ちず|ちず|mapa','つき|つき|księżyc','て|て|ręka','ともだち|ともだち|przyjaciel',
  'なまえ|なまえ|imię','にほん|にほん|Japonia','いぬ|いぬ|pies','ねこ|ねこ|kot','のみます|のみます|pić',
  'はし|はし|pałeczki','ひと|ひと|osoba','ふくろ|ふくろ|torba','へや|へや|pokój','ほん|ほん|książka',
  'まち|まち|miasteczko','みず|みず|woda','むとう|むとう|bez cukru','め|め|oko','もも|もも|brzoskwinia',
  'やま|やま|góra','ゆき|ゆき|śnieg','よる|よる|noc','さくら|さくら|wiśnia','りょこう|りょこう|podróż',
  'はる|はる|wiosna','れきし|れきし|historia','ろく|ろく|sześć','わたし|わたし|ja','みずをのみます|みずをのみます|piję wodę','ほん|ほん|książka',
];
const kataWords = [
  'アイス|あいす|lody','インク|いんく|atrament','ウール|うーる|wełna','エリア|えりあ|obszar','オレンジ|おれんじ|pomarańcza',
  'カード|かーど|karta','キロ|きろ|kilo','クラス|くらす|klasa','ケーキ|けーき|ciasto','コーヒー|こーひー|kawa',
  'サラダ|さらだ|sałatka','シャツ|しゃつ|koszula','スープ|すーぷ|zupa','セット|せっと|zestaw','ソーダ|そーだ|napój gazowany',
  'タクシー|たくしー|taksówka','チーズ|ちーず|ser','シャツ|しゃつ|koszula','テーブル|てーぶる|stół','トイレ|といれ|toaleta',
  'ナイフ|ないふ|nóż','ニュース|にゅーす|wiadomości','イヌ|いぬ|pies','ネクタイ|ねくたい|krawat','ノート|のーと|zeszyt',
  'ハム|はむ|szynka','ヒント|ひんと|wskazówka','フォーク|ふぉーく|widelec','ヘルプ|へるぷ|pomoc','ホテル|ほてる|hotel',
  'マイク|まいく|mikrofon','ミルク|みるく|mleko','ゲーム|げーむ|gra','メニュー|めにゅー|menu','モニター|もにたー|monitor',
  'タイヤ|たいや|opona','ユーモア|ゆーもあ|humor','ヨーグルト|よーぐると|jogurt','ラーメン|らーめん|ramen','リモコン|りもこん|pilot',
  'ミルク|みるく|mleko','レシート|れしーと|paragon','ロッカー|ろっかー|szafka','ワイン|わいん|wino','ヲ|を|wo (rzadka forma w katakanie)','パン|ぱん|pieczywo',
];

export const toKatakana = value => value.replace(/[ぁ-ゖ]/g, char => String.fromCodePoint(char.codePointAt(0) + 0x60));
export const toHiragana = value => value.replace(/[ァ-ヶ]/g, char => String.fromCodePoint(char.codePointAt(0) - 0x60));

export function kanaRows(script = 'hiragana', extended = false) {
  return (extended ? [...basicRows, ...extensionRows] : basicRows).map(([letters, sounds]) =>
    [...(script === 'katakana' ? toKatakana(letters) : letters)].map((char, i) => ({ char, roma: sounds.split(' ')[i] })));
}

function makeKana(script, examples) {
  return kanaRows(script, true).flat().map(({ char, roma }, index) => {
    const [example, reading, pl] = (examples[index] ?? '').split('|');
    const base = index < 46;
    const hira = toHiragana(char);
    const sound = { 'ぢ': 'ji', 'づ': 'zu', 'を': 'o / wo', 'っ': 'podwojenie', 'ゔ': 'vu', 'ん': 'n' }[hira] ?? roma.replace(/^x/, '');
    return { char, reading: hira, roma, pl: sound, example, exampleReading: reading, examplePl: pl, base, writeFirst: true };
  });
}

const kanjiRows = `一|jeden|一つ|ひとつ|jedna sztuka
二|dwa|二人|ふたり|dwie osoby
三|trzy|三百円|さんびゃくえん|trzysta jenów
四|cztery|四時|よじ|czwarta godzina
五|pięć|五分|ごふん|pięć minut
六|sześć|六百円|ろっぴゃくえん|sześćset jenów
七|siedem|七時|しちじ|siódma godzina
八|osiem|八百円|はっぴゃくえん|osiemset jenów
九|dziewięć|九時|くじ|dziewiąta godzina
十|dziesięć|十分|じゅっぷん|dziesięć minut
百|sto|百円|ひゃくえん|sto jenów
千|tysiąc|千円|せんえん|tysiąc jenów
万|dziesięć tysięcy|一万円|いちまんえん|dziesięć tysięcy jenów
円|jen, okrąg|五円|ごえん|pięć jenów
人|osoba|一人|ひとり|jedna osoba
日|dzień, słońce|日曜日|にちようび|niedziela
月|miesiąc, księżyc|月曜日|げつようび|poniedziałek
年|rok|一年|いちねん|jeden rok
時|godzina, czas|四時|よじ|czwarta godzina
分|minuta, część|三分|さんぷん|trzy minuty
半|połowa|九時半|くじはん|dziewiąta trzydzieści
今|teraz|今|いま|teraz
上|góra, nad|上|うえ|nad, góra
下|dół, pod|下|した|pod, dół
左|lewa strona|左|ひだり|lewo
右|prawa strona|右|みぎ|prawo
中|środek, wewnątrz|中|なか|środek, w środku
外|zewnątrz|外|そと|na zewnątrz
入|wchodzić|入口|いりぐち|wejście
口|usta, otwór|北口|きたぐち|wyjście północne
出|wychodzić|出口|でぐち|wyjście
駅|stacja|駅前|えきまえ|przed stacją
電|elektryczność|電車|でんしゃ|pociąg
車|pojazd|車|くるま|samochód
東|wschód|東口|ひがしぐち|wyjście wschodnie
西|zachód|西口|にしぐち|wyjście zachodnie
南|południe|南口|みなみぐち|wyjście południowe
北|północ|北口|きたぐち|wyjście północne
大|duży|大きい|おおきい|duży
小|mały|小さい|ちいさい|mały
山|góra|山|やま|góra
川|rzeka|川|かわ|rzeka
水|woda|水|みず|woda
火|ogień|火曜日|かようび|wtorek
木|drzewo|木曜日|もくようび|czwartek
土|ziemia, gleba|土曜日|どようび|sobota
金|złoto, pieniądze|金曜日|きんようび|piątek
男|mężczyzna|男の人|おとこのひと|mężczyzna
女|kobieta|女の人|おんなのひと|kobieta
休|odpoczynek|休み|やすみ|wolne, odpoczynek`;
const writeFirst = new Set('一二三四五六七八九十円人日月上下左右中入口出車大小山川水火木土');

export const tracks = {
  hiragana: { title: 'Hiragana', label: 'ひらがな', theme: 'rose', description: 'Podstawa japońskiej pisowni. Czytaj, słuchaj i zapisuj sylaby.', items: makeKana('hiragana', hiraWords),
    rules: ['Dakuten ゛ zmienia dźwięk, np. か → が. Handakuten ゜ tworzy np. は → ぱ.', 'Małe ゃ・ゅ・ょ łączą się z poprzednią sylabą: きゃ (kya), しゅ (shu), ちょ (cho).', 'Małe っ oznacza krótką przerwę przed spółgłoską, np. きって. Długość samogłoski może zmieniać znaczenie: おばさん / おばあさん.', 'Partykuły は i へ czytamy wa i e. を jako partykułę wymawia się zwykle o.'] },
  katakana: { title: 'Katakana', label: 'カタカナ', theme: 'blue', description: 'Przydatna w menu, na opakowaniach i w nazwach obcych.', items: makeKana('katakana', kataWords),
    rules: ['Znak ー wydłuża poprzednią samogłoskę, np. コーヒー.', 'Małe ッ robi krótką przerwę przed spółgłoską, np. カップ.', 'Połączenia シェ, ティ, フォ i ウォ pomagają oddawać dźwięki zapożyczeń. Małą kana poprzedź x w klawiaturze romaji.', 'シ / ツ oraz ソ / ン rozróżniaj także po kierunku ostatniej kreski, sprawdzając animację.'] },
  kanji: { title: 'Kanji', label: '漢字', theme: 'moss', description: '50 znaków w cenach, na tablicach i w codziennych słowach.', items: kanjiRows.split('\n').map(row => {
    const [char, pl, example, exampleReading, examplePl] = row.split('|');
    return { char, pl, example, exampleReading, examplePl, reading: example === char ? exampleReading : '', base: true, writeFirst: writeFirst.has(char) };
  }), rules: ['Znak może mieć kilka odczytów. Uczymy się całych słów, np. 四時 (よじ), a w liczeniu 四 można czytać よん.', 'W zestawieniach dźwięk może się zmienić, np. 口 (くち) w 出口 (でぐち).', 'Przy szyldach najpierw połącz znak ze znaczeniem, a zapis ćwicz w osobnym trybie.'] },
};

export const writingWords = {
  hiragana: ['あめ', 'いぬ', 'すし', 'おちゃ', 'きっぷ', 'でんしゃ', 'みず', 'ゆっくり', 'にほん', 'こんにちは', 'あした', 'ふくろ'],
  katakana: ['コーヒー', 'パン', 'バス', 'トイレ', 'カード', 'ジュース', 'ホテル', 'アイス', 'メニュー', 'レシート', 'フォーク', 'ラーメン', 'ソーダ', 'ミルク', 'テーブル'],
  kanji: ['入口', '出口', '北口', '二人', '百円', '四時', '水', '電車', '駅前', '山川'],
  numbers: ['0','1','2','3','4','5','6','7','8','9','180','410','780','1200'],
};
