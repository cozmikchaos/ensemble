export type Language = { code:string; name:string; native:string };
/** The languages Google Translate offers, with its codes: code|English name|own name. */
const DATA=`ab|Abkhaz|Аԥсуа
ace|Acehnese|Bahsa Acèh
ach|Acholi|Acholi
aa|Afar|Afaraf
af|Afrikaans|Afrikaans
sq|Albanian|Shqip
alz|Alur|Alur
am|Amharic|አማርኛ
ar|Arabic|العربية
hy|Armenian|Հայերեն
as|Assamese|অসমীয়া
av|Avar|Авар мацӀ
awa|Awadhi|अवधी
ay|Aymara|Aymar aru
az|Azerbaijani|Azərbaycanca
ban|Balinese|Basa Bali
bal|Baluchi|بلۏچی
bm|Bambara|Bamanankan
bci|Baoulé|Baoulé
ba|Bashkir|Башҡортса
eu|Basque|Euskara
btx|Batak Karo|Batak Karo
bts|Batak Simalungun|Batak Simalungun
bbc|Batak Toba|Batak Toba
be|Belarusian|Беларуская
bem|Bemba|Ichibemba
bn|Bengali|বাংলা
bew|Betawi|Betawi
bho|Bhojpuri|भोजपुरी
bik|Bikol|Bikol
bs|Bosnian|Bosanski
br|Breton|Brezhoneg
bg|Bulgarian|Български
bua|Buryat|Buryat
yue|Cantonese|粵語
ca|Catalan|Català
ceb|Cebuano|Cebuano
ch|Chamorro|Chamoru
ce|Chechen|Нохчийн
ny|Chichewa|Chichewa
zh-CN|Chinese (Simplified)|简体中文
zh-TW|Chinese (Traditional)|繁體中文
chk|Chuukese|Chuukese
cv|Chuvash|Чӑвашла
co|Corsican|Corsu
crh|Crimean Tatar (Cyrillic)|Crimean Tatar (Cyrillic)
crh-Latn|Crimean Tatar (Latin)|Crimean Tatar (Latin)
hr|Croatian|Hrvatski
cs|Czech|Čeština
da|Danish|Dansk
fa-AF|Dari|Dari
dv|Dhivehi|ދިވެހި
din|Dinka|Dinka
doi|Dogri|डोगरी
dov|Dombe|Dombe
nl|Dutch|Nederlands
dyu|Dyula|Dyula
dz|Dzongkha|རྫོང་ཁ
en|English|English
eo|Esperanto|Esperanto
et|Estonian|Eesti
ee|Ewe|Eʋegbe
fo|Faroese|Føroyskt
fj|Fijian|Na Vosa Vakaviti
tl|Filipino|Filipino
fi|Finnish|Suomi
fon|Fon|Fon
fr|French|Français
fr-CA|French (Canada)|Français (Canada)
fy|Frisian|Frysk
fur|Friulian|Furlan
ff|Fulani|Fulfulde
gaa|Ga|Ga
gl|Galician|Galego
ka|Georgian|ქართული
de|German|Deutsch
el|Greek|Ελληνικά
gn|Guarani|Avañe’ẽ
gu|Gujarati|ગુજરાતી
ht|Haitian Creole|Kreyòl ayisyen
cnh|Hakha Chin|Hakha Chin
ha|Hausa|Hausa
haw|Hawaiian|ʻŌlelo Hawaiʻi
iw|Hebrew|עברית
hil|Hiligaynon|Hiligaynon
hi|Hindi|हिन्दी
hmn|Hmong|Hmoob
hu|Hungarian|Magyar
hrx|Hunsrik|Hunsrik
iba|Iban|Iban
is|Icelandic|Íslenska
ig|Igbo|Igbo
ilo|Ilocano|Ilokano
id|Indonesian|Bahasa Indonesia
iu-Latn|Inuktut (Latin)|Inuktut (Latin)
iu|Inuktut (Syllabics)|ᐃᓄᒃᑎᑐᑦ
ga|Irish|Gaeilge
it|Italian|Italiano
jam|Jamaican Patois|Patwa
ja|Japanese|日本語
jw|Javanese|Jawa
kac|Jingpo|Jingpo
kl|Kalaallisut|Kalaallisut
kn|Kannada|ಕನ್ನಡ
kr|Kanuri|Kanuri
pam|Kapampangan|Kapampangan
kk|Kazakh|Қазақ тілі
kha|Khasi|Khasi
km|Khmer|ខ្មែរ
cgg|Kiga|Kiga
kg|Kikongo|Kikongo
rw|Kinyarwanda|Ikinyarwanda
ktu|Kituba|Kituba
trp|Kokborok|Kokborok
kv|Komi|Коми кыв
gom|Konkani|Konkani
ko|Korean|한국어
kri|Krio|Krio
ku|Kurdish (Kurmanji)|Kurdî
ckb|Kurdish (Sorani)|کوردیی ناوەندی
ky|Kyrgyz|Кыргызча
lo|Lao|ລາວ
ltg|Latgalian|Latgalian
la|Latin|Latina
lv|Latvian|Latviešu
lij|Ligurian|Ligure
li|Limburgish|Limburgs
ln|Lingala|Lingála
lt|Lithuanian|Lietuvių
lmo|Lombard|Lombard
lg|Luganda|Luganda
luo|Luo|Dholuo
lb|Luxembourgish|Lëtzebuergesch
mk|Macedonian|Македонски
mad|Madurese|Madhurâ
mai|Maithili|मैथिली
mak|Makassar|Makassar
mg|Malagasy|Malagasy
ms|Malay|Bahasa Melayu
ms-Arab|Malay (Jawi)|Malay (Jawi)
ml|Malayalam|മലയാളം
mt|Maltese|Malti
mam|Mam|Mam
gv|Manx|Gaelg
mi|Maori|Māori
mr|Marathi|मराठी
mh|Marshallese|Kajin M̧ajeļ
mwr|Marwadi|Marwadi
mfe|Mauritian Creole|Mauritian Creole
chm|Meadow Mari|Meadow Mari
mni-Mtei|Meiteilon (Manipuri)|মৈতৈলোন্
min|Minang|Baso Minangkabau
lus|Mizo|Mizo ṭawng
mn|Mongolian|Монгол
my|Myanmar (Burmese)|မြန်မာ
nhe|Nahuatl (Eastern Huasteca)|Nahuatl (Eastern Huasteca)
ndc-ZW|Ndau|Ndau
nr|Ndebele (South)|isiNdebele (South Africa)
new|Nepalbhasa (Newari)|नेपाल भाषा
ne|Nepali|नेपाली
bm-Nkoo|NKo|NKo
no|Norwegian|Norsk
nus|Nuer|Nuer
oc|Occitan|Occitan
or|Odia (Oriya)|ଓଡ଼ିଆ
om|Oromo|Oromoo
os|Ossetian|Ирон
pag|Pangasinan|Pangasinan
pap|Papiamento|Papiamentu
ps|Pashto|پښتو
fa|Persian|فارسی
pl|Polish|Polski
pt|Portuguese (Brazil)|Português (Brasil)
pt-PT|Portuguese (Portugal)|Português (Portugal)
pa|Punjabi (Gurmukhi)|ਪੰਜਾਬੀ
pa-Arab|Punjabi (Shahmukhi)|Punjabi (Shahmukhi)
qu|Quechua|Runasimi
kek|Qʼeqchiʼ|Qʼeqchiʼ
rom|Romani|Romani ćhib
ro|Romanian|Română
rn|Rundi|Ikirundi
ru|Russian|Русский
se|Sami (North)|Davvisámegiella
sm|Samoan|Gagana Sāmoa
sg|Sango|Sängö
sa|Sanskrit|संस्कृतम्
sat-Latn|Santali (Latin)|Santali (Latin)
sat|Santali (Ol Chiki)|ᱥᱟᱱᱛᱟᱲᱤ
gd|Scots Gaelic|Gàidhlig
nso|Sepedi|Sesotho sa Leboa
sr|Serbian|Српски
st|Sesotho|Sesotho
crs|Seychellois Creole|Seychellois Creole
shn|Shan|လိၵ်ႈတႆး
sn|Shona|chiShona
scn|Sicilian|Sicilianu
szl|Silesian|Ślōnski
sd|Sindhi|سنڌي
si|Sinhala|සිංහල
sk|Slovak|Slovenčina
sl|Slovenian|Slovenščina
so|Somali|Soomaali
es|Spanish|Español
su|Sundanese|Basa Sunda
sus|Susu|Susu
sw|Swahili|Kiswahili
ss|Swati|siSwati
sv|Swedish|Svenska
ty|Tahitian|Reo Tahiti
tg|Tajik|Тоҷикӣ
ber-Latn|Tamazight|Tamazight
ber|Tamazight (Tifinagh)|Tamazight (Tifinagh)
ta|Tamil|தமிழ்
tt|Tatar|Татарча
te|Telugu|తెలుగు
tet|Tetum|Tetun
th|Thai|ไทย
bo|Tibetan|བོད་སྐད་
ti|Tigrinya|ትግርኛ
tiv|Tiv|Tiv
tpi|Tok Pisin|Tok Pisin
to|Tongan|Lea fakatonga
lua|Tshiluba|Tshiluba
ts|Tsonga|Xitsonga
tn|Tswana|Setswana
tcy|Tulu|Tulu
tum|Tumbuka|Chitumbuka
tr|Turkish|Türkçe
tk|Turkmen|Türkmençe
tyv|Tuvan|Tuvan
ak|Twi|Akan
udm|Udmurt|Udmurt
uk|Ukrainian|Українська
ur|Urdu|اردو
ug|Uyghur|ئۇيغۇرچە
uz|Uzbek|O‘zbek
ve|Venda|Tshivenḓa
vec|Venetian|Vèneto
vi|Vietnamese|Tiếng Việt
war|Waray|Winaray
cy|Welsh|Cymraeg
wo|Wolof|Wolof
xh|Xhosa|isiXhosa
sah|Yakut|Саха тыла
yi|Yiddish|ייִדיש
yo|Yoruba|Yorùbá
yua|Yucatec Maya|Màaya T’àan
zap|Zapotec|Zapotec
zu|Zulu|isiZulu`;
export const LANGUAGES:Language[]=DATA.split('\n').map(row=>{const [code,name,native]=row.split('|');return {code,name,native};});
const byCode=new Map(LANGUAGES.map(l=>[l.code,l]));
export const isLanguage=(code:unknown):code is string=>typeof code==='string'&&byCode.has(code);
export const languageOf=(code:string)=>byCode.get(code)??byCode.get('en')!;
const GOOGLE_CODES:Record<string,string>={he:'iw',jv:'jw',nb:'no',nn:'no',fil:'tl'};
/** Best match for a browser locale such as es-MX, zh-HK or he. */
export function matchLocale(locale:string):string|null {
  if(/^zh/i.test(locale))return /hant|tw|hk|mo/i.test(locale)?'zh-TW':'zh-CN';
  const exact=LANGUAGES.find(l=>l.code.toLowerCase()===locale.toLowerCase());if(exact)return exact.code;
  const base=locale.split('-')[0].toLowerCase();const code=GOOGLE_CODES[base]??base;return isLanguage(code)?code:null;
}
