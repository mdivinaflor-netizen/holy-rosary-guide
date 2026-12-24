// Prayer text for the Rosary app. One line per memory step; "V:" = leader, "R:" = response (litany only).
const PRAYERS = {
sign: {
 en: ["Sign of the Cross", `In the name of the Father,
and of the Son,
and of the Holy Spirit.
Amen.`],
 tl: ["Tanda ng Krus", `Sa ngalan ng Ama,
ng Anak,
at ng Espiritu Santo.
Amen.`],
 ceb: ["Pagpanguros", `Sa ngalan sa Amahan,
sa Anak,
ug sa Espiritu Santo.
Amen.`],
 hil: ["Pagpanguros", `Sa ngalan sang Amay,
kag sang Anak,
kag sang Espiritu Santo.
Amen.`]},
creed: {
 en: ["Apostles' Creed", `I believe in God, the Father almighty,
Creator of heaven and earth,
and in Jesus Christ, His only Son, our Lord,
who was conceived by the Holy Spirit,
born of the Virgin Mary,
suffered under Pontius Pilate,
was crucified, died and was buried;
He descended into hell;
on the third day He rose again from the dead;
He ascended into heaven,
and is seated at the right hand of God the Father Almighty;
from there He will come to judge the living and the dead.
I believe in the Holy Spirit,
the Holy Catholic Church,
the communion of saints,
the forgiveness of sins,
the resurrection of the body,
and life everlasting.
Amen.`],
 tl: ["Sumasampalataya", `Sumasampalataya ako sa Diyos Amang makapangyarihan sa lahat,
na may gawa ng langit at lupa.
Sumasampalataya naman ako kay Jesukristo,
iisang Anak ng Diyos, Panginoon nating lahat.
Nagkatawang-tao siya lalang ng Espiritu Santo;
ipinanganak ni Santang Mariang Birhen.
Ipinagpakasakit ni Poncio Pilato;
ipinako sa krus, namatay at inilibing.
Nanaog sa kinaroroonan ng mga yumao.
Nang may ikatlong araw nabuhay na mag-uli.
Umakyat sa langit;
naluklok sa kanan ng Diyos Amang makapangyarihan sa lahat.
Doon magmumula't paririto at huhukom
sa nangabubuhay at nangamatay na tao.
Sumasampalataya naman ako sa Diyos Espiritu Santo,
sa Banal na Simbahang Katolika;
sa kasamahan ng mga banal,
sa kapatawaran ng mga kasalanan;
at sa pagkabuhay na mag-uli ng nangamatay na tao,
at sa buhay na walang hanggan.
Amen.`],
 ceb: ["Mitoo Ako", `Nagatoo ako sa Dios nga Amahan,
Makagagahum sa tanan,
Magbubuhat sa langit ug sa yuta.
Nagatoo ako kang Jesukristo,
iyang bugtong Anak nga atong Ginoo,
gipanamkon siya sa lalang sa Espiritu Santo,
ug natawo gikan ni Maria nga Ulay,
gisakit siya sa sugo ni Poncio Pilato,
gilansang sa krus, namatay ug gilubong.
Miadto siya sa mga nangamatay
ug sa ikatulo ka adlaw nabanhaw siya.
Misaka siya sa langit,
ug nagalingkod sa too sa Dios Amahan, Makagagahum sa tanan.
Gikan didto mobalik siya
aron paghukom sa mga buhi ug sa mga minatay.
Nagatoo ako sa Espiritu Santo,
sa santos ug Katoliko nga Simbahan,
sa panag-ambit sa mga Santos,
sa kapasayloan sa mga sala,
ug sa pagkabanhaw sa lawas
ug sa kinabuhing walay katapusan.
Amen.`],
 hil: ["Nagatuo Ako", `Nagatuo ako sa Dios nga Amay,
nga makagagahum sa tanan,
Magbubuhat sang langit kag sang duta.
Nagatuo ako kay Jesukristo,
Iya Anak nga bugtong nga aton Ginoo,
nga ginpanamkon sa lalang sang Espiritu Santo,
gin-anak ni Santa Maria nga Birhen,
ginsakit sa sugo ni Poncio Pilato,
ginlansang sa krus, napatay kag ginlubong.
Nanaug sa mga minatay,
sa ikatlo ka adlaw nabanhaw Siya nga naghalin sa mga minatay,
kumayab sa mga langit
kag naglingkod sa tuo sang Dios nga Amay nga makagagahum sang tanan.
Gikan didto magakari pa Siya liwat
sa paghukom sa mga buhi kag sa mga minatay.
Nagatuo ako sa Espiritu Santo,
sa Santa Iglesia Katolika,
sa ginka-updan sang mga Santos,
sa pagkawala sang mga sala,
sa pagkabanhaw sang mga lawas,
kag sa pagkabuhi nga wala sing katapusan.
Amen.`]},
father: {
 en: ["Our Father", `Our Father, Who art in heaven,
hallowed be Thy Name.
Thy Kingdom come.
Thy Will be done,
on earth as it is in heaven.
Give us this day our daily bread.
And forgive us our trespasses,
as we forgive those who trespass against us.
And lead us not into temptation,
but deliver us from evil.
Amen.`],
 tl: ["Ama Namin", `Ama namin, sumasalangit Ka.
Sambahin ang ngalan Mo.
Mapasaamin ang kaharian Mo.
Sundin ang loob Mo
dito sa lupa para nang sa langit.
Bigyan Mo kami ngayon ng aming kakanin sa araw-araw.
At patawarin Mo kami sa aming mga sala,
para nang pagpapatawad namin sa nagkakasala sa amin.
At huwag Mo kaming ipahintulot sa tukso.
At iadya Mo kami sa lahat ng masama.
Amen.`],
 ceb: ["Amahan Namo", `Amahan namo, nga anaa sa mga langit,
pagdaygon ang Imong Ngalan.
Moabot kanamo ang Imong gingharian,
matuman ang Imong pagbuot,
dinhi sa yuta maingon sa langit.
Ang kalan-on namo sa matag adlaw,
ihatag kanamo karong adlawa,
ug pasayloa kami sa among mga sala,
ingon nga nagapasaylo kami sa mga nakasala kanamo,
ug dili mo kami itugyan sa mga panulay,
hinonoa luwasa kami sa dautan.
Amen.`],
 hil: ["Amay Namon", `Amay namon nga yara ka sa mga langit,
pagdayawon ang Imo ngalan,
umabot sa amon ang Imo ginharian,
matuman ang Imo pagbuot
diri sa duta siling sang sa langit.
Hatagan Mo kami niyan sing kan-on namon sa matag-adlaw,
kag patawaron Mo kami sang mga sala namon,
siling nga ginapatawad namon ang mga nakasala sa amon,
kag dili Mo kami ipadaug sa mga panulay.
Hinonuo, luwason Mo kami sa kalaut.
Amen.`]},
mary: {
 en: ["Hail Mary", `Hail Mary, full of grace,
the Lord is with thee.
Blessed art thou among women,
and blessed is the fruit of thy womb, Jesus.
Holy Mary, Mother of God,
pray for us sinners,
now and at the hour of our death.
Amen.`],
 tl: ["Aba Ginoong Maria", `Aba Ginoong Maria, napupuno ka ng grasya,
ang Panginoong Diyos ay sumasaiyo.
Bukod kang pinagpala sa babaeng lahat
at pinagpala naman ang iyong Anak na si Jesus.
Santa Maria, Ina ng Diyos,
ipanalangin mo kaming makasalanan,
ngayon at kung kami'y mamamatay.
Amen.`],
 ceb: ["Maghimaya Ka Maria", `Maghimaya ka Maria,
napuno ka sa grasya,
ang Ginoo Dios anaa kanimo.
Bulahan ikaw sa mga babaye nga tanan,
ug bulahan man usab ang bunga sa tiyan mo nga si Hesus.
Santa Maria, Inahan ka sa Dios,
iampo mo kami nga mga makasasala,
karon ug sa oras sa among kamatayon.
Amen.`],
 hil: ["Maghimaya Ka Maria", `Maghimaya ka Maria, puno ka sing grasya,
ang Ginoong Dios yara sa imo.
Ginadayaw ka labi sa mga babayi nga tanan
kag ginadayaw man ang bunga sang imo tiyan nga si Hesus.
Santa Maria, Iloy sang Dios,
ig-ampo mo kami nga makasasala
niyan kag sa oras sang amon ikamatay.
Amen.`]},
glory: {
 en: ["Glory Be", `Glory be to the Father,
and to the Son,
and to the Holy Spirit;
as it was in the beginning,
is now and will be forever.
Amen.`],
 tl: ["Luwalhati", `Luwalhati sa Ama,
sa Anak,
at sa Espiritu Santo.
Kapara noong una,
ngayon at magpakailanman
at magpasawalang-hanggan.
Amen.`],
 ceb: ["Himaya sa Amahan", `Himaya sa Amahan,
ug sa Anak,
ug sa Espiritu Santo.
Maingon sa sinugdan
karon ug sa gihapon,
ug sa mga katuigan nga tanan.
Amen.`],
 hil: ["Himaya sa Amay", `Himaya sa Amay,
kag sa Anak,
kag sa Espiritu Santo.
Subong sang ginsuguran,
sa karon kag sa gihapon,
sa mga tuig sang katuigan nga tanan.
Amen.`]},
fatima: {
 en: ["Fatima Prayer", `O my Jesus,
forgive us our sins,
save us from the fires of hell,
and lead all souls to Heaven,
especially those in most need of Your Mercy.`],
 tl: ["Panalangin ng Fatima", `O Jesus ko,
patawarin Mo kami sa aming mga sala,
iligtas Mo kami sa apoy ng impiyerno,
dalhin Mo ang lahat ng kaluluwa sa langit,
lalong-lalo na ang higit na nangangailangan ng Iyong awa.`],
 ceb: ["O Hesus Ko", `O Hesus ko,
pasayloa kami sa among mga sala,
luwasa kami sa kalayo sa impierno,
ug dad-a ang tanang kalag diha sa Purgatoryo ngadto sa langit,
labi na kadtong nanginahanglan sa Imong kalooy ug panabang.`],
 hil: ["Palangadion sa Fatima", `O Hesus ko,
patawara kami sang amon mga sala nga tanan,
luwasa kami sa kalayo sang impiyerno,
dalha ang tanan nga mga kalag sa langit,
ilabi na gid yadtong may daku nga kinahanglan sang Imo Santos nga kaluoy.`]},
queen: {
 en: ["Hail Holy Queen", `Hail, Holy Queen, Mother of Mercy,
our life, our sweetness and our hope.
To you do we cry, poor banished children of Eve.
To you do we send up our sighs,
mourning and weeping in this valley of tears.
Turn then, most gracious advocate,
your eyes of mercy toward us,
and after this exile
show unto us the blessed fruit of thy womb, Jesus.
O clement, O loving, O sweet Virgin Mary.
Pray for us, O holy Mother of God,
that we may be made worthy of the promises of Christ.
Amen.`],
 tl: ["Aba Po, Santa Mariang Reyna", `Aba po Santa Mariang Reyna, Ina ng Awa,
ikaw ang kabuhayan at katamisan;
aba pinananaligan ka namin.
Ikaw nga ang tinatawag namin,
pinapanaw na taong anak ni Eva.
Ikaw rin ang pinagbubuntuhang-hininga namin
ng aming pagtangis dini sa lupang bayang kahapis-hapis.
Ay aba, pintakasi ka namin,
ilingon mo sa amin ang mga mata mong maawain,
at saka kung matapos yaring pagpanaw sa amin,
ipakita mo sa amin ang iyong Anak na si Jesus.
Santa Maria, Ina ng Diyos,
maawain, maalam at matamis na Birhen.
Ipanalangin mo kami, Reyna ng kasantu-santuhang Rosaryo,
nang kami'y maging dapat makinabang ng mga pangako ni Jesukristo.
Amen.`],
 ceb: ["Maghimaya Ka Rayna", `Maghimaya ka Rayna, Inahan sa kalooy,
kinabuhi, kinatam-is.
Ikaw gilauman namo, maghimaya ka.
Nagapanawag kami kanimo, mga hininginlan nga anak ni Eva.
Nagapanghupaw kami, nagaagulo,
ug nagapanghilak kami ning walog nga luhaan.
Nan, among mag-alampo,
ilingi mo kanamo kanang imong mga mata nga maloloy-on,
ug kun ubos na kining paghingilin,
ipakita mo kanamo kanang imong Anak nga si Jesus,
nga mahal nga bunga sa tiyan mo.
Ay maaghop, ay maloloy-on, ay matam-is nga Birhen Maria.
Ig-ampo mo kami, Santa nga Inahan sa Dios,
aron mahimo kaming takos sa mga saad ni Jesukristo.
Amen.`],
 hil: ["Maghimaya Ka Hari", `Maghimaya ka Hari, Iloy sang kaluoy,
kinabuhi, kinatam-is, kag ginalauman namon.
Maghimaya ka, nagapangalaba kami sa imo,
nga mga pinanubol nga mga anak ni Eva.
Nagapaninghakul kami, nagabakho
kag nagapanangis sa sining duta nga luhaan.
Gani, ig-alampo namon,
ilingig mo sa amon ang imo mga mata nga maluluy-on,
kag sa ubos nga matapos ang pagsubol sa amon,
ipakita mo sa amon si Hesus, nga bunga sang santos nga tiyan mo,
O maluluy-on, O mahinuklogon, O matam-is nga ulay Birhen Maria.
Iloy nga santos sang Dios, ig-ampo mo kami,
agud mangin takus kami nga panghatagan
ang mga pinanakda ni Hesukristo nga amon Ginuo.
Amen.`]},
closing: {
 en: ["Closing Prayer", `O God, whose only begotten Son,
by His life, death, and resurrection,
has purchased for us the rewards of eternal salvation,
grant, we beseech Thee,
that while meditating on these mysteries
of the most holy Rosary of the Blessed Virgin Mary,
we may both imitate what they contain
and obtain what they promise,
through Christ our Lord.
Amen.`],
 tl: ["Manalangin Tayo", `O Diyos, na ang kaisa-isa Mong Anak,
sa pamamagitan ng Kanyang buhay, pagkamatay, at pagkabuhay na mag-uli
ay ipinagtamo sa amin ang gantimpalang buhay na walang hanggan,
ipagkaloob Mo, isinasamo namin,
na sa pagninilay-nilay nitong mga misteryo
ng kabanal-banalang Rosaryo ng Pinagpalang Birhen Maria,
matularan namin ang kanilang nilalaman,
at makamtan namin ang kanilang ipinangangako.
Alang-alang kay Kristong aming Panginoon.
Amen.`],
 ceb: ["Mag-ampo Kita", `O Dios, kansang bugtong Anak,
pinaagi sa iyang kinabuhi, kamatayon, ug pagkabanhaw,
gilukat mo kami ngadto sa kinabuhing walay katapusan.
Itugot, nangamuyo kami kanimo,
uban sa pagpamalandong sa mga Misteryo
sa Santos uyamot nga Rosaryo sa mahal nga Birhen Maria,
makasunod unta kami sa ilang gipasabot
ug mahuptan namo ang mga gisaad niini,
pinaagi ni Kristo nga among Ginoo.
Amen.`],
 hil: ["Katapusan nga Pangamuyo", `O Dios, kay tungod sang Imo bugtong nga Anak
nga nag-antos sang kasakit, kamatayon kag pagkabanhaw,
nagapangamuyo kami sa Imo nga itugot Mo sa amon
nga nagapangamuyo sini nga misteryo
diri sa santos nga tuod nga Rosaryo,
nga masunod namon ang iya ginapanakda
kag madangat namon ang iya ginasaad.
Paagi kay Kristo nga amon Ginoo.
Kabay pa. Amen.`]}
};

const SETS = {
 joyful:   {days:[1,6], en:"Joyful Mysteries", tl:"Mga Misteryo ng Tuwa", ceb:"Mga Misteryo sa Kalipay", hil:"Mga Misteryo sang Kalipay"},
 sorrowful:{days:[2,5], en:"Sorrowful Mysteries", tl:"Mga Misteryo ng Hapis", ceb:"Mga Misteryo sa Kasakit", hil:"Mga Misteryo sang Kasakit"},
 glorious: {days:[3,0], en:"Glorious Mysteries", tl:"Mga Misteryo ng Luwalhati", ceb:"Mga Misteryo sa Himaya", hil:"Mga Misteryo sang Himaya"},
 luminous: {days:[4],   en:"Luminous Mysteries", tl:"Mga Misteryo ng Liwanag", ceb:"Mga Misteryo sa Kahayag", hil:"Mga Misteryo sang Kapawa"}
};
// [English, Tagalog, Bisaya, Hiligaynon, scripture]
const MYST = {
joyful: [
 ["The Annunciation","Ang Pagbabalita ng Anghel sa Mahal na Birhen","Ang Pagpanamkon sa Mahal nga Birhen Maria sa Anak sa Dios","Ang Pagtunda ni San Gabriel Arkanghel kay Maria Santisima","Luke 1:26-38"],
 ["The Visitation","Ang Pagdalaw ng Birheng Maria kay Santa Isabel","Ang Pagduaw ni Santa Maria kang Santa Isabel","Ang Pagduaw ni Maria Santisima sa iya pakaisa nga si Santa Isabel","Luke 1:39-47"],
 ["The Birth of our Lord","Ang Pagsilang sa Daigdig ng Panginoong Jesukristo","Ang Pagkatawo sa Anak sa Dios sa Pasongan sa Belen","Ang Pagkatawo kay Hesus sa Belen","Luke 2:1-7"],
 ["The Presentation of the Child Jesus in the Temple","Ang Paghahandog kay Jesus sa Templo","Ang Paghalad sa Diosnong Bata didto sa Templo sa Jerusalen","Ang Paghalad kay Hesus sa Templo","Luke 2:22-32"],
 ["The Finding of the Child Jesus in the Temple","Ang Pagkatagpo kay Jesus sa Templo ng Jerusalem","Ang Pagwala sa Diosnong Bata ug Paghikaplag Kaniya sa Templo taliwala sa mga makinaadmanon","Ang Pagkadula kag Pagkakita kay Hesus sa Templo","Luke 2:41-52"]],
sorrowful: [
 ["The Agony in the Garden","Ang Paghihirap ng Panginoon sa Halamanan ng Getsemane","Ang Pag-ampo sa atong Ginoo sa Tanaman sa Getsemani","Ang Pagpangamuyo ni Hesus sa Tanuman sang Getsemane","Mark 14:32-36"],
 ["The Scourging at the Pillar","Ang Paghampas kay Jesus na Nagagapos sa Haliging Bato","Ang Pagga-id ug Paghampak sa atong Manunubos","Ang Pagbunal kay Hesus nga nagaid sa Haligi nga bato","John 18:28-38; 19:1"],
 ["The Crowning with Thorns","Ang Pagpuputong ng Koronang Tinik kay Jesus","Ang Pagpurongpurong sa atong Ginoo sa Purongpurong nga Tunokon","Ang Pagpurong-purong sang Korona nga Tunukon sa Ulo ni Hesus","Mark 15:16-20"],
 ["The Carrying of the Cross","Ang Pagpasan ng Krus","Ang Pagpas-an sa Krus sa atong Ginoo","Ang Pagpas-an ni Hesus sang Krus Pakadto sa Bukid sang Kalbaryo","John 19:12-17"],
 ["The Crucifixion and Death of Jesus Christ","Ang Pagkapako at Pagkamatay ni Jesus sa Krus","Ang Paglansang ug Pagkamatay sa Krus sa atong Ginoo","Ang Paglansang kag Pagkamatay ni Hesus sa Krus","Luke 23:33-34, 39-46"]],
glorious: [
 ["The Resurrection of Jesus Christ","Ang Muling Pagkabuhay ng Panginoong Jesukristo","Ang Mahimayaong Pagkabanhaw sa atong Ginoo","Ang Pagkabanhaw sang Aton Ginoong Hesukristo","Luke 24:1-6"],
 ["The Ascension of Jesus","Ang Pag-akyat sa Langit ng Panginoong Jesukristo","Ang Pagsaka sa Langit sa Anak sa Dios","Ang Pagkayab ni Hesus sa Langit","Luke 24:50-53"],
 ["The Descent of the Holy Spirit","Ang Pagbaba ng Espiritu Santo sa mga Apostol","Ang Pagkunsad sa Espiritu Santo sa mga Apostoles ug kang Santa Maria","Ang Pagkunsad sang Espiritu Santo kay Maria Santisima kag sa mga Apostoles","Acts 2:1-4"],
 ["The Assumption of the Blessed Virgin Mary","Ang Pag-aakyat sa Langit ng Mahal na Birhen","Ang Pagpasaka sa Langit sa Mahal nga Birhen Maria","Ang Mahimayaon nga Pagdala kay Maria Santisima sa Langit","Song of Songs 2:8-14"],
 ["The Coronation of the Blessed Virgin Mary","Ang Pagpuputong ng Korona sa Mahal na Birhen","Ang Pagpurongpurong sa Mahal nga Birhen Maria nga Rayna sa mga Angheles ug mga Santos","Ang Pagkorona kay Maria Santisima nga Reyna sang Tanan nga mga Angheles kag mga Santos","Revelation 12:1-6"]],
luminous: [
 ["The Baptism of our Lord","Ang Pagbibinyag kay Kristo","Ang Pagbunyag kang Jesus sa Suba sa Jordan","Ang Pagbunyag kay Hesus sa Jordan","Matthew 3:13-17"],
 ["The Wedding at Cana","Ang Kasalan sa Cana","Ang Pagpaila ni Jesus sa Kasal sa Kana","Ang Pagpahayag sang Ginuo sang Iya Kaugalingon sa Cana","John 2:1-12"],
 ["The Proclamation of the Kingdom of God","Ang Pagpapahayag ng Paghahari ng Diyos","Ang Pagsangyaw sa Gingharian sa Dios","Ang Pagbantala sa pag-abot sang Ginharian sang Dios kag pagpanawag sa pagbag-o","Mark 1:15"],
 ["The Transfiguration","Ang Pagbabagong-Anyo ni Kristo","Ang Pagkausab sa Panagway ni Jesus","Ang Pagbalhin sang Dagway ni Hesus","Matthew 17:1-9"],
 ["The Institution of the Eucharist","Ang Pagtatatag ng Eukaristiya","Ang Pagtukod ni Jesus sa Santos nga Eukaristiya","Ang Pagtukod sang Santos nga Eukaristiya","Matthew 26:26-28"]]
};

// Litany: blocks of [response, [titles]]; "" response = line said as printed.
const LITANY = {
en: ["Litany of the Blessed Virgin Mary", [
 ["Lord, have mercy on us.",["Lord, have mercy on us."]],["Christ, have mercy on us.",["Christ, have mercy on us."]],["Christ, graciously hear us.",["Christ, hear us."]],
 ["Have mercy on us.",["God the Father of heaven","God the Son, Redeemer of the world","God the Holy Spirit","Holy Trinity, one God"]],
 ["Pray for us.",["Holy Mary","Holy Mother of God","Holy Virgin of virgins","Mother of Christ","Mother of the Church","Mother of mercy","Mother of divine grace","Mother of hope","Mother most pure","Mother most chaste","Mother inviolate","Mother undefiled","Mother most amiable","Mother most admirable","Mother of good counsel","Mother of our Creator","Mother of our Savior","Virgin most prudent","Virgin most venerable","Virgin most renowned","Virgin most powerful","Virgin most merciful","Virgin most faithful","Mirror of justice","Seat of wisdom","Cause of our joy","Spiritual vessel","Vessel of honor","Singular vessel of devotion","Mystical rose","Tower of David","Tower of ivory","House of gold","Ark of the covenant","Gate of heaven","Morning star","Health of the sick","Refuge of sinners","Comfort of migrants","Comforter of the afflicted","Help of Christians","Queen of Angels","Queen of Patriarchs","Queen of Prophets","Queen of Apostles","Queen of Martyrs","Queen of Confessors","Queen of Virgins","Queen of all Saints","Queen conceived without original sin","Queen assumed into heaven","Queen of the most holy Rosary","Queen of families","Queen of peace"]],
 ["Spare us, O Lord.",["Lamb of God, you take away the sins of the world"]],["Graciously hear us, O Lord.",["Lamb of God, you take away the sins of the world"]],["Have mercy on us.",["Lamb of God, you take away the sins of the world"]],
 ["That we may be made worthy of the promises of Christ.",["Pray for us, O holy Mother of God"]]]],
tl: ["Litanya sa Mahal na Birheng Maria", [
 ["Panginoon, maawa ka sa amin.",["Panginoon, maawa ka sa amin."]],["Kristo, maawa ka sa amin.",["Kristo, maawa ka sa amin."]],["Panginoon, maawa ka sa amin.",["Panginoon, maawa ka sa amin."]],["Kristo, paka-pakinggan mo kami.",["Kristo, pakinggan mo kami."]],
 ["Maawa ka sa amin.",["Diyos Ama sa langit","Diyos Anak na tumubos sa sanlibutan","Diyos Espiritu Santo","Santisima Trinidad na tatlong Persona at iisang Diyos"]],
 ["Ipanalangin mo kami.",["Santa Maria","Santang Ina ng Diyos","Santang Birhen ng mga Birhen","Ina ng Kristo","Ina ng grasya ng Diyos","Inang kasakdal-sakdalan","Inang walang malay sa kahalayan","Inang 'di malapitan ng masama","Inang kalinis-linisan","Inang ipinaglihi na walang kasalanan","Inang kaibig-ibig","Inang kataka-taka","Ina ng mabuting kahatulan","Ina ng may gawa sa lahat","Ina ng mapag-adya","Birheng kapaham-pahaman","Birheng dapat igalang","Birheng dapat ipagbantog","Birheng makapangyayari","Birheng maawain","Birheng matibay na loob sa magaling","Salamin ng katuwiran","Luklukan ng karunungan","Mula ng tuwa namin","Sisidlan ng kabanalan","Sisidlan ng bunyi at bantog","Sisidlan ng bukod-tanging katimtiman","Rosang bulaklak na 'di mapuspos ng bait ng tao ang halaga","Torre ni David","Torre na garing","Bahay na ginto","Kaban ng tipan","Pinto sa langit","Talang maliwanag","Mapagpagaling sa mga maysakit","Pagsasakdalan ng mga taong makasalanan","Mapang-aliw sa nangagdadalamhati","Mapag-ampon sa mga Kristiyano","Hari ng mga anghel","Hari ng mga patriarka","Hari ng mga propeta","Hari ng mga apostol","Hari ng mga martir","Hari ng mga kumpesor","Hari ng mga birhen","Hari ng lahat ng mga santo","Haring ipinaglihi na 'di nagmana ng salang orihinal","Haring iniakyat sa langit","Hari ng kasantu-santuhang Rosaryo","Hari ng kapayapaan"]],
 ["Patawarin mo po kami, Panginoon.",["Kordero ng Diyos na nakawawala ng kasalanan ng sanlibutan"]],["Paka-pakinggan mo po kami, Panginoon.",["Kordero ng Diyos na nakawawala ng kasalanan ng sanlibutan"]],["Maawa ka sa amin.",["Kordero ng Diyos na nakawawala ng kasalanan ng sanlibutan"]],
 ["Nang kami ay maging dapat makinabang ng mga pangako ni Hesukristong Panginoon.",["Ipanalangin mo kami, Santang Ina ng Diyos"]]]],
ceb: ["Litanya sa Mahal nga Birhen", [
 ["Ginoo, kaloy-i kami.",["Ginoo, kaloy-i kami."]],["Kristo, kaloy-i kami.",["Kristo, kaloy-i kami."]],["Ginoo, kaloy-i kami.",["Ginoo, kaloy-i kami."]],["Kristo, patalinghugi kami.",["Kristo, dungga kami."]],
 ["Kaloy-i kami.",["Dios, Amahan sa langit","Dios, Anak Manunubos sa kalibutan","Dios, Espiritu Santo","Santa Trinidad, Dios nga usa"]],
 ["Ig-ampo mo kami.",["Santa Maria","Santa nga Inahan sa Dios","Santa nga Birhen sa mga birhen","Inahan ni Kristo","Inahan sa grasya sa Dios","Inahan nga putli","Inahan nga wala hilabti","Inahan nga sa sala wala mabuling","Inahan nga buotan","Inahan nga takus dayegon","Inahan sa kanunayng panabang","Inahan sa Magbubuhat","Inahan sa Manluluwas","Birhen nga sa kaalam walay ingon","Birhen nga gitahud namo","Birhen kansang kadayganan giawit namo","Birhen nga gamhanan","Birhen nga maloloy-on","Birhen nga matoohon","Salamin sa katarungan","*Lingkoranan sa kinaadman","*Hinungdan sa among kalipay","*Kalis sa espirituhanon","*Kalis sa kadungganan","*Mabulokong kalis sa paghalad","Rosa nga dili matukib","Lantawan ni David","Lantawan nga garing","Balay nga bulawan","Arka sa kasabotan","Ganghaan sa langit","Bitoon sa kabuntagon","Kaayohan sa mga masakiton","*Dalangpanan sa mga makasasala","*Maglilipay sa mga nanagsubo","*Hinabang sa mga Kristiyanos","*Rayna sa mga Angheles","*Rayna sa mga Patriyarka","*Rayna sa mga Propeta","*Rayna sa mga Apostoles","*Rayna sa mga Martires","*Rayna sa mga Kompesores","*Rayna sa mga birhen","*Rayna sa mga Santos","*Rayna nga gipanamkon nga walay salang panulondon","~Rayna nga gipasaka sa langit","Rayna sa Santos uyamot nga Rosaryo","Rayna sa pamilya","Rayna sa kalinaw"]],
 ["*Pasayloa kami, Ginoo.",["Kordero sa Dios nga nagawagtang sa sala sa kalibutan"]],["*Pamatia kami, Ginoo.",["Kordero sa Dios nga nagawagtang sa sala sa kalibutan"]],["*Kaloy-i kami, Ginoo.",["Kordero sa Dios nga nagawagtang sa sala sa kalibutan"]],
 ["*Aron mahimo kaming takos sa mga saad ni Jesukristo. Amen.",["*Ig-ampo mo kami, Santa nga Inahan sa Dios"]]]],
hil: ["Litaniya sang Mahal nga Birhen", [
 ["Ginuo, maluoy Ka sa amon.",["Ginuo, maluoy Ka sa amon."]],["Kristo, maluoy Ka sa amon.",["Kristo, maluoy Ka sa amon."]],["Ginuo, maluoy Ka sa amon.",["Ginuo, maluoy Ka sa amon."]],["Kristo, pamatii kami.",["Kristo, pamatii kami."]],
 ["Maluoy Ka sa amon.",["O Dios, nga Amay sang kalangitan","O Dios nga Anak nga manunubos sang kalibutan","O Dios nga Espiritu Santo","O Santisima Trinidad nga isa lamang ka Dios"]],
 ["Ig-ampo mo kami.",["Santa Maria","Santos nga Iloy sang Dios","Iloy ni Kristo","Iloy sang grasya nga Diosnon","Iloy nga labing matinlo","Iloy nga labing putli","Iloy nga Birhen","Iloy nga dili masaway","Iloy nga mahigugmaon","Iloy nga makatilingala","Iloy sang maayo nga konseho","Iloy sang Magbubuhat","Iloy sang Mamamawi","Birhen nga labing but-anan","Birhen nga talahuron","Birhen nga takus bansagon","Birhen nga gamhanan","Birhen nga mahinuklugon","Birhen nga salaligan","Salamin sang katarungan","Lingkuran sang kaalam","Kabangdanan sang amon kalipay","Suludlan nga espirituhanon","Suludlan nga kadungganan sang debosyon","Rosas nga maamyon","Torre ni David","Torre nga tiposo","Balay nga bulawan","Arka sang kalig-unan","Ganhaan sang langit","Bitoon nga kabugwason","Bitoon sang pagbantala sang Maayong Balita","Kaayo sang mga masakiton","Dalangpan sang mga makasasala","Manuglipay sang mga nalisdan","Mananabang sang mga Kristyanos","Reyna sang mga Angheles","Reyna sang mga Patriarkas","Reyna sang mga Profetas","Reyna sang mga Apostoles","Reyna sang mga Martires","Reyna sang mga Kompesores","Reyna sang mga Birhenes","Reyna sang mga Santos nga tanan","Reyna nga ipinanamkon nga wala paghilabti sang sala nga panubli-on","Reyna nga gindala sa langit","Reyna sang Santos nga tuod nga Rosaryo","Reyna sang paghidaet"]],
 ["Patawara kami, Ginuo.",["Kordero sang Dios nga nagawala sang mga sala sang kalibutan"]],["Pamatii kami, Ginuo.",["Kordero sang Dios nga nagawala sang mga sala sang kalibutan"]],["Maluoy Ka sa amon.",["Kordero sang Dios nga nagawala sang mga sala sang kalibutan"]]]]
};
