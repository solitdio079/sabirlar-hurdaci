import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const dir=path.dirname(fileURLToPath(import.meta.url));
const root=path.dirname(dir);
const campaign='Sabırlar | Kastamonu Hurda | Search';
const origin='https://kastamonuhurdaci.sabirlar.com';
const common=['Sabırlar Hurda Alımı','Adresinizden Hurda Alımı','Tartım Sonrası Peşin Ödeme','WhatsApp’tan Fotoğraf Gönder','Hurdanız İçin Teklif Alın','Kuzeykent Sanayi’deyiz','Malzemenize Göre Teklif','Alımı Birlikte Planlayalım'];
const sharedDescriptions=[
'Kuzeykent Sanayi, Kastamonu Merkez’deyiz. Hurda türünüzü paylaşın, teklif isteyin.',
'Malzeme incelenir, tartılır; anlaşma sonrası peşin ödeme yapılır. Alım için bize ulaşın.'
];
const groups=[
{group:'01 | Kastamonu Hurdacı',path:'/',paths:['kastamonu','hurdaci'],headlines:['Kastamonu Hurdacı','Kastamonu Hurda Alımı','Kastamonu Merkez Hurdacı','Hurda Satmak mı İstiyorsunuz?','Hurdanızı Nakde Dönüştürün','Bakır, Demir ve Kablo Alımı','Ev ve İş Yeri Hurdası Alımı'],descriptions:[
'Kastamonu’da hurda mı satacaksınız? Bakır, demir, kablo ve metal için teklif alın.',
'Hurdanızın fotoğrafını, miktarını ve ilçenizi paylaşın. Adresten alımı görüşelim.',...sharedDescriptions],keywords:[
'kastamonu hurdacı','kastamonu hurda','kastamonu hurda alımı','kastamonu hurda alan yerler','kastamonu hurda alan firmalar','kastamonu hurda satmak','kastamonu hurdacı telefon','kastamonu merkez hurdacı','kuzeykent hurdacı','kastamonu kuzeykent hurdacı','kastamonu sanayi hurdacı','kuzeykent sanayi hurdacı','kastamonu adresten hurda alımı','kastamonu evden hurda alımı','kastamonu metal hurda alımı','yakınımdaki hurdacı']},
{group:'02 | Bakır Hurda',path:'/hizmetler/bakir-hurda/',paths:['kastamonu','bakir-hurda'],headlines:['Kastamonu Bakır Hurda Alımı','Bakır Hurdanızı Değerlendirin','Soyma Bakır Alımı','Bakır Tel ve Boru Alımı','Bakır Hurda İçin Teklif Alın','Hurda Bakır Alan Yer','Bakır Satmak mı İstiyorsunuz?'],descriptions:[
'Bakır tel, boru, lama ve soyma bakır hurdalarınız için Kastamonu’da teklif isteyin.',
'Bakırlarınızı türüne göre ayırın. Fotoğraf ve yaklaşık miktarla ön bilgi paylaşın.',...sharedDescriptions],keywords:['kastamonu bakır hurdası','kastamonu bakır hurda alımı','kastamonu hurda bakır alan','kastamonu bakır alan yerler','kastamonu soyma bakır alımı','kastamonu bakır tel hurdası','kastamonu bakır boru hurdası','kastamonu bakır hurda satmak']},
{group:'03 | Kablo Hurda',path:'/hizmetler/kablo-hurda/',paths:['kastamonu','kablo-hurda'],headlines:['Kastamonu Kablo Hurda Alımı','Kablo Hurdanıza Teklif Alın','Elektrik Kablosu Hurda Alımı','Tesisat Kablosu Alımı','Bakır Kablo Hurda Alımı','Hurda Kablo Alan Yer','Kablo Hurdalarınızı Satın'],descriptions:[
'Elektrik ve tesisat kablolarınızı değerlendirin. Kastamonu’da kablo hurda alımı.',
'İletken türü ve izolasyon oranına göre teklif. Fotoğraf ve miktarınızı paylaşın.',...sharedDescriptions],keywords:['kastamonu kablo hurdası','kastamonu kablo hurda alımı','kastamonu hurda kablo alan','kastamonu kablo alan yerler','kastamonu bakır kablo hurdası','kastamonu elektrik kablosu hurdası','kastamonu kablo hurdası satmak']},
{group:'04 | Demir Hurda',path:'/hizmetler/demir-hurda/',paths:['kastamonu','demir-hurda'],headlines:['Kastamonu Demir Hurda Alımı','Demir Hurdanıza Teklif Alın','Profil ve Sac Hurda Alımı','İnşaat Demiri Hurda Alımı','Hurda Demir Alan Yer','Demir Hurdalarınızı Satın','Atıl Demirleri Değerlendirin'],descriptions:[
'Profil, sac ve inşaat demiri hurdalarınız için Kastamonu’da alım koşullarını görüşün.',
'Miktarı, parça ölçülerini ve yükleme alanını paylaşın. Adresinize uygun alım planı.',...sharedDescriptions],keywords:['kastamonu demir hurdası','kastamonu demir hurda alımı','kastamonu hurda demir alan','kastamonu demir alan yerler','kastamonu inşaat demiri hurdası','kastamonu profil hurdası','kastamonu sac hurdası','kastamonu demir hurdası satmak']},
{group:'05 | Alüminyum Hurda',path:'/hizmetler/aluminyum-hurda/',paths:['kastamonu','aluminyum'],headlines:['Kastamonu Alüminyum Hurda','Alüminyum Hurda Alımı','Alüminyum Profil Alımı','Levha ve Jant Hurda Alımı','Alüminyum İçin Teklif Alın','Alüminyum Alan Yer','Alüminyumunuzu Değerlendirin'],descriptions:[
'Alüminyum profil, levha ve jant hurdalarınıza teklif. Kastamonu’da bize ulaşın.',
'Malzemenizin türünü ve yaklaşık miktarı paylaşın. Yerinde inceleme sonrası teklif.',...sharedDescriptions],keywords:['kastamonu alüminyum hurdası','kastamonu alüminyum hurda alımı','kastamonu alüminyum alan yerler','kastamonu alüminyum profil hurdası','kastamonu alüminyum jant hurdası','kastamonu alüminyum levha hurdası','kastamonu alüminyum hurdası satmak']},
{group:'06 | Sarı ve Pirinç Hurda',path:'/hizmetler/sari-hurda/',paths:['kastamonu','sari-pirinc'],headlines:['Kastamonu Sarı Hurda Alımı','Kastamonu Pirinç Hurda Alımı','Musluk ve Vana Hurda Alımı','Pirinç Parçalarınızı Satın','Sarı Hurda İçin Teklif Alın','Hurda Pirinç Alan Yer','Sarı Hurdanızı Değerlendirin'],descriptions:[
'Musluk, vana ve pirinç bağlantı parçalarınızı değerlendirin. Kastamonu sarı hurda alımı.',
'Alaşım ve karışık malzeme durumuna göre teklif. Fotoğrafla ön bilgi paylaşın.',...sharedDescriptions],keywords:['kastamonu sarı hurdası','kastamonu sarı hurda alımı','kastamonu pirinç hurdası','kastamonu pirinç hurda alımı','kastamonu sarı hurda alan','kastamonu musluk hurdası','kastamonu vana hurdası']},
{group:'07 | Toplu Hurda Alımı',path:'/hizmetler/toplu-hurda/',paths:['kastamonu','toplu-hurda'],headlines:['Kastamonu Toplu Hurda Alımı','İş Yeri Hurdalarını Satın','Atölye Hurdası Alımı','Depodaki Metallere Değer','Toplu Hurdanıza Teklif Alın','Planlı Yükleme ve Taşıma','Atıl Metal Stokunu Değerlendir'],descriptions:[
'İş yeri, atölye ve depolardaki toplu metal hurdalarınız için alım planı oluşturalım.',
'Metal türlerini, miktarı ve araç giriş koşullarını paylaşın. Teklif için bize ulaşın.',...sharedDescriptions],keywords:['kastamonu toplu hurda alımı','kastamonu iş yeri hurdası','kastamonu atölye hurdası','kastamonu depo hurda alımı','kastamonu fabrika metal hurdası','kastamonu toplu metal hurda satmak','kastamonu şantiye metal hurdası']},
{group:'08 | Hurda Fiyatı ve Teklif',path:'/hurda-fiyatlari/',paths:['kastamonu','hurda-fiyati'],headlines:['Kastamonu Hurda Fiyatları','Hurda Fiyatını Bizden Öğrenin','Bakır Hurda İçin Güncel Teklif','Demir Hurda İçin Güncel Teklif','Hurdanızın Değerini Öğrenin','Fotoğrafla Ön Bilgi Paylaşın','Satmadan Önce Teklif İsteyin'],descriptions:[
'Kastamonu hurda fiyatları için malzemenizi paylaşın. Tür ve miktarınıza göre teklif alın.',
'Fiyat; tür, saflık, miktar ve piyasaya göre değişir. Kesin teklif tartım sonrasında.',...sharedDescriptions],keywords:['kastamonu hurda fiyatları','kastamonu güncel hurda fiyatları','kastamonu hurda kilo fiyatı','kastamonu bakır hurda fiyatı','kastamonu demir hurda fiyatı','kastamonu kablo hurda fiyatı','kastamonu alüminyum hurda fiyatı','kastamonu sarı hurda fiyatı']}
];
const csv=(headers,rows)=>'\ufeff'+[headers,...rows].map(r=>r.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(',')).join('\n')+'\n';
const rsas=groups.map(g=>({campaign,adGroup:g.group,finalUrl:origin+g.path,path1:g.paths[0],path2:g.paths[1],headlines:[...g.headlines,...common],descriptions:g.descriptions,status:'Paused',pinning:'None'}));
for(const a of rsas){assert.equal(a.headlines.length,15);assert.equal(a.descriptions.length,4);assert.equal(new Set(a.headlines).size,15);for(const h of a.headlines)assert(h.length<=30,`${a.adGroup}: headline ${h.length}: ${h}`);for(const d of a.descriptions)assert(d.length<=90,`${a.adGroup}: description ${d.length}: ${d}`);for(const p of [a.path1,a.path2])assert(p.length<=15);assert(fs.existsSync(path.join(root,'dist',new URL(a.finalUrl).pathname,'index.html')));}
const rsaHeaders=['Campaign','Ad group','Ad type','Status','Final URL','Path 1','Path 2',...Array.from({length:15},(_,i)=>'Headline '+(i+1)),...Array.from({length:4},(_,i)=>'Description '+(i+1))];
fs.writeFileSync(path.join(dir,'responsive-search-ads.csv'),csv(rsaHeaders,rsas.map(a=>[a.campaign,a.adGroup,'Responsive search ad',a.status,a.finalUrl,a.path1,a.path2,...a.headlines,...a.descriptions])));
const keywordRows=[];
for(const g of groups)for(const keyword of g.keywords)for(const matchType of ['Exact','Phrase'])keywordRows.push([campaign,g.group,keyword,matchType,'Paused',origin+g.path]);
fs.writeFileSync(path.join(dir,'keywords.csv'),csv(['Campaign','Ad group','Keyword','Criterion Type','Status','Suggested landing page'],keywordRows));
const negatives=[
['iş ilanı','Phrase','İş arayanlar'],['iş ilanları','Phrase','İş arayanlar'],['eleman aranıyor','Phrase','İşe alım arayanlar'],['maaş','Phrase','İş arayanlar'],['staj','Phrase','İş arayanlar'],['hurdacı oyunu','Phrase','Oyun arayanlar'],['simülatör','Phrase','Oyun arayanlar'],['simulator','Phrase','Oyun arayanlar'],['hurda ihalesi','Phrase','İhale ve toplu satın alma arayanlar'],['hurda ihaleleri','Phrase','İhale ve toplu satın alma arayanlar'],['mke hurda','Phrase','MKE ihalesi arayanlar'],['ihale şartnamesi','Phrase','İhale arayanlar'],['hurdalık araba satın almak','Phrase','Hurda araç satın alma'],['hurda araç satın almak','Phrase','Hurda araç satın alma'],['hurda demir satın almak','Phrase','Metal satın alma niyeti'],['hurda bakır satın almak','Phrase','Metal satın alma niyeti'],['satılık hurda araba','Phrase','Araç satın alma'],['hurda teşviki','Phrase','Araç teşviki'],['ötv indirimi','Phrase','Araç teşviki'],['hurda araç yasası','Phrase','Araç mevzuatı'],['hurdacı nasıl olunur','Phrase','Meslek bilgisi'],['hurdacı açmak','Phrase','İş kurma bilgisi'],['hurda lisansı nasıl alınır','Phrase','Meslek bilgisi'],['hurda alım belgesi örneği','Phrase','Belge örneği arayanlar'],['hurda bakır','Exact','İl/niyet içermeyen genel araştırma; isteğe bağlı'],['hurda demir','Exact','İl/niyet içermeyen genel araştırma; isteğe bağlı']
];
fs.writeFileSync(path.join(dir,'negative-keywords.csv'),csv(['Campaign','Negative keyword','Match type','Reason'],negatives.map(r=>[campaign,...r])));
const optionalNegatives=['kağıt hurda','karton hurda','plastik hurda','hurda akü','elektronik atık','hurda araç','beyaz eşya hurdası'];
fs.writeFileSync(path.join(dir,'optional-exclusions.csv'),csv(['Negative phrase','Condition'],optionalNegatives.map(k=>[k,'Yalnız bu malzemeyi kabul etmiyorsanız ekleyin; hizmet kapsamını önce doğrulayın.'])));
const callouts=['Adresinizden Alım','Yerinde Değerlendirme','Tartım Sonrası Teklif','Anlaşma Sonrası Peşin','Kuzeykent Sanayi','Malzemeye Göre Teklif','WhatsApp ile İletişim','Planlı Hurda Alımı'];
for(const c of callouts)assert(c.length<=25);
fs.writeFileSync(path.join(dir,'callouts.csv'),csv(['Campaign','Callout text','Characters'],callouts.map(c=>[campaign,c,c.length])));
const snippets=['Bakır hurda alımı','Demir hurda alımı','Kablo hurda alımı','Alüminyum hurda alımı','Sarı / pirinç hurda','Toplu metal hurda alımı'];for(const s of snippets)assert(s.length<=25);
fs.writeFileSync(path.join(dir,'other-assets.json'),JSON.stringify({businessName:'Sabırlar',callAsset:{country:'TR',phoneNumber:'+905465106172',schedule:'Telefonun gerçekten yanıtlandığı saatlerde gösterilecek; saatler işletme tarafından girilmeli.'},structuredSnippet:{language:'Turkish',header:'Service catalog (Google Ads arayüzünde Türkçe karşılığını seçin)',values:snippets},sitelinksFile:'sitelinks.csv',location:'Kuzeykent Sanayi, Kastamonu Merkez',locationAsset:'Doğrulanmış Google Business Profile mevcutsa bağlanabilir; yeni bir harita kaydı oluşturulmadı.',campaignStatus:'Draft / Paused; nothing uploaded'},null,2)+'\n');
fs.copyFileSync(path.join(root,'ADS-SITELINKS.csv'),path.join(dir,'sitelinks.csv'));
let md='# Sabırlar · Kastamonu Search Reklam Metinleri\n\nTüm metinler Türkçedir. Başlıklar en fazla 30, açıklamalar en fazla 90 karakterdir. Görünen URL yolları en fazla 15 karakterdir. Her reklam grubunda 15 başlık ve 4 açıklama bulunur. Başlıklar sabitlenmemiştir. Tüm satırlar taslak/duraklatılmış olarak hazırlanmıştır.\n\n';
for(const a of rsas){md+=`## ${a.adGroup}\n\n**Hedef URL:** ${a.finalUrl}\n\n**Görünen yollar:** ${a.path1} / ${a.path2}\n\n### Başlıklar\n\n| No | Başlık | Karakter |\n| --- | --- | --- |\n`+a.headlines.map((h,i)=>`| ${i+1} | ${h} | ${h.length} |`).join('\n')+'\n\n### Açıklamalar\n\n'+a.descriptions.map((d,i)=>`${i+1}. ${d} (${d.length})`).join('\n')+'\n\n';}
fs.writeFileSync(path.join(dir,'AD-COPY-TR.md'),md);
fs.writeFileSync(path.join(dir,'campaign-assets.json'),JSON.stringify({campaign,origin,status:'Draft / Paused',keywordVolume:'Not measured. Candidate intent-based terms; verify volumes in Google Keyword Planner.',groups:rsas},null,2)+'\n');
console.log(`Created ${rsas.length} responsive search ads, ${rsas.length*15} headlines, ${rsas.length*4} descriptions, ${keywordRows.length} keyword rows, ${negatives.length} negatives, ${callouts.length} callouts, 6 sitelinks. All character limits and landing pages validated.`);
