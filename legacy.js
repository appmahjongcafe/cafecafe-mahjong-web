{
const CLOUD=!!(window.CMB&&window.CMB.cloud),CMB=window.CMB||{};
let tTypes=[],BUN=[];
const _n0=new Date(),D0=[_n0.getFullYear(),_n0.getMonth(),_n0.getDate()],p2=n=>String(n).padStart(2,'0');
const isoD=(o=0)=>{const x=new Date(D0[0],D0[1],D0[2]+o);return x.getFullYear()+'-'+p2(x.getMonth()+1)+'-'+p2(x.getDate())};
const DM=()=>p2(D0[2])+'/'+p2(D0[1]+1),DMY=()=>DM()+'/'+D0[0];
const rp=n=>'Rp'+Math.round(n).toLocaleString('id-ID');
const $=s=>document.querySelector(s);
const ico={check:'M4 12l5 5L20 6',home:'M3 11l9-8 9 8v10H3z',cal:'M4 5h16v16H4zM4 10h16M9 3v4M15 3v4',grid:'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',bag:'M5 8h14l-1 13H6zM9 8a3 3 0 0 1 6 0',star:'M12 3l2.7 6 6.3.6-4.8 4.3 1.4 6.4L12 17l-5.6 3.3 1.4-6.4L3 9.6 9.3 9z',box:'M3 7l9-4 9 4-9 4zM3 7v10l9 4 9-4V7M12 11v10',chart:'M4 20V10M10 20V4M16 20v-7M22 20H2',user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21a8 8 0 0 1 16 0'};
Object.assign(ico,{clock:'M12 3a9 9 0 1 1-.01 0M12 7v5l3 2',tag:'M3 12V4h8l10 10-8 8zM7.5 7.5h.01',seat:'M5 11h14v3H5zM7 14v6M17 14v6M7 11V6h10v5'});
const svg=(k,s=20)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="${ico[k]}"/></svg>`;
const views=[
 {id:'beranda',t:'Beranda',s:'Harga & promo',i:'home',r:['tamu','user','spv','admin','dapur'],g:'Utama'},
 {id:'akun',t:'Akun',s:'Daftar & masuk',i:'user',r:['tamu'],g:'Utama'},
 {id:'booking',t:'Booking',s:'Jadwal meja',i:'cal',r:['tamu','user','spv','admin'],g:'Operasional'},
 {id:'verif',t:'Verifikasi DP',s:'Bukti transfer',i:'check',r:['spv','admin'],g:'Operasional'},
 {id:'kasir',t:'Kasir',s:'Meja & tagihan',i:'grid',r:['user','spv','admin'],g:'Operasional'},
 {id:'pesan',t:'Pesan',s:'Menu F&B',i:'bag',r:['tamu','user','spv','admin'],g:'Operasional'},
 {id:'dapur',t:'Pesanan dapur',s:'Antrian & bahan',i:'box',r:['dapur','spv','admin'],g:'Operasional'},
 {id:'skor',t:'Skor',s:'Hitung & peringkat',i:'star',r:['tamu','user','spv','admin'],g:'Operasional'},
 {id:'hargamenu',t:'Harga menu',s:'Nama & harga jual',i:'bag',r:['spv','admin'],g:'Menu & stok'},
 {id:'resep',t:'Resep',s:'Takaran & bahan',i:'box',r:['spv','admin'],g:'Menu & stok'},
 {id:'gudang',t:'Gudang',s:'Stok & resep',i:'box',r:['spv','admin'],g:'Menu & stok'},
 {id:'mutasi',t:'Mutasi stok harian',s:'Awal, masuk, terpakai, akhir',i:'box',r:['spv','admin'],g:'Menu & stok'},
 {id:'rekap',t:'Rekap bahan',s:'Pemakaian dari pesanan',i:'chart',r:['spv','admin'],g:'Menu & stok'},
 {id:'refund',t:'Refund',s:'Pengembalian dana',i:'check',r:['user','spv','admin'],g:'Keuangan'},
 {id:'shift',t:'Shift kas',s:'Buka, tutup & selisih',i:'chart',r:['user','spv','admin'],g:'Keuangan'},
 {id:'keuangan',t:'Keuangan',s:'Laba & COGS',i:'chart',r:['spv','admin'],g:'Keuangan'},
 {id:'biaya',t:'Biaya operasional',s:'Gaji, listrik, sewa',i:'box',r:['admin'],g:'Keuangan'},
 {id:'profilcafe',t:'Profil cafe',s:'Nama, alamat & telepon',i:'home',r:['admin'],g:'Pengaturan cafe'},
 {id:'tarif',t:'Meja & tarif',s:'Tipe meja & harga',i:'chart',r:['spv','admin'],g:'Pengaturan cafe'},
 {id:'promo',t:'Promo',s:'Happy hour & member',i:'star',r:['spv','admin'],g:'Pengaturan cafe'},
 {id:'pengguna',t:'Pengguna',s:'Kasir, spv & dapur',i:'user',r:['admin'],g:'Pengaturan cafe'},
 {id:'member',t:'Kelola member',s:'Profil & export Excel',i:'user',r:['admin','owner'],g:()=>role()==='owner'&&!ownerIn?'Kelola platform':'Pengaturan cafe'},
 {id:'tampilan',t:'Tampilan',s:'Logo, warna & alamat',i:'home',r:['admin'],g:'Pengaturan cafe'},
 {id:'langganan',t:'Langganan',s:'Paket & tagihan',i:'chart',r:['owner','admin'],g:()=>role()==='owner'?'Kelola platform':'Pengaturan cafe'},
 {id:'tenant',t:'Tenant',s:'Cafe & admin',i:'grid',r:['owner'],g:'Kelola platform'},
 {id:'akunstaf',t:'Akun staf',s:'Username & password',i:'user',r:['owner'],g:'Kelola platform'},
 {id:'validasi',t:'Validasi langganan',s:'Bukti transfer tenant',i:'check',r:['owner'],g:'Kelola platform'},
 {id:'bookingsaya',t:'Booking saya',s:'',i:'cal',r:['tamu'],hide:true},
 {id:'riwayatskor',t:'Riwayat skor',s:'',i:'star',r:['tamu'],hide:true},
 {id:'lihatskor',t:'Skor meja',s:'Lewat QR kursi',i:'star',r:['tamu','user','spv','admin','dapur','owner'],hide:true}];

/* data contoh */
const MIN=60000,T0=Date.now();
const tables=[
 {n:'Meja 1',type:'Reguler',rate:15000,wk:18000,st:'play',el:95,plan:180,who:'Budi + 3',bk:'BK-101',dp:31500,fb:[['Es teh manis',4,12000],['Nasi goreng ayam',1,32000]]},
 {n:'Meja 2',type:'Reguler',rate:15000,wk:18000,st:'play',el:44,plan:60,who:'Walk-in (Rudi)',pl:3,dp:0,fb:[['Kopi susu aren',2,25000]]},
 {n:'Meja 3',type:'Reguler',rate:15000,wk:18000,st:'free'},
 {n:'Meja 4',type:'Reguler',rate:15000,wk:18000,st:'book',at:'19.00',plan:180,who:'Dimas Pratama',bk:'BK-104',dp:31500},
 {n:'VIP 1',type:'VIP',rate:25000,wk:30000,st:'bill',el:180,plan:180,who:'Hendra + 3',bk:'BK-099',dp:54000,fb:[['Kopi susu aren',2,25000],['Mie goreng',2,28000],['Kentang goreng',1,22000]]},
 {n:'VIP 2',type:'VIP',rate:25000,wk:30000,st:'free'},
 {n:'Private',type:'Private room',rate:35000,wk:40000,st:'book',at:'20.00',plan:240,who:'Komunitas Bambu',bk:'BK-106',dp:108000}];
tables.forEach(t=>{if(t.el!=null){t.startMs=T0-t.el*MIN;t.planMin=t.plan;t.extra=0;t.warned=false;t.fb=t.fb||[];if(t.st==='bill')t.endEl=t.el}});
const elapsed=t=>(Date.now()-t.startMs)/MIN+(t.skip||0);
const remain=t=>t.planMin-elapsed(t);
const stock={beras:{n:'Beras',u:'g',q:5200,min:3000,c:14},mie:{n:'Mie telur',u:'g',q:1450,min:1500,c:30},ayam:{n:'Daging ayam',u:'g',q:3800,min:2000,c:42},
 telur:{n:'Telur',u:'pcs',q:26,min:20,c:2200},kopi:{n:'Biji kopi',u:'g',q:900,min:500,c:220},susu:{n:'Susu UHT',u:'ml',q:2600,min:3000,c:19},
 teh:{n:'Teh celup',u:'pcs',q:80,min:40,c:350},gula:{n:'Gula aren cair',u:'ml',q:1200,min:500,c:45},kentang:{n:'Kentang beku',u:'g',q:2100,min:1500,c:38},minyak:{n:'Minyak goreng',u:'ml',q:4000,min:2000,c:18}};
const menu=[
 {id:1,n:'Nasi goreng ayam',c:'Makanan',p:32000,r:{beras:150,ayam:80,telur:1,minyak:20}},
 {id:2,n:'Mie goreng',c:'Makanan',p:28000,r:{mie:120,telur:1,ayam:40,minyak:20}},
 {id:3,n:'Kentang goreng',c:'Camilan',p:22000,r:{kentang:150,minyak:30}},
 {id:4,n:'Kopi susu aren',c:'Minuman',p:25000,r:{kopi:18,susu:150,gula:25}},
 {id:5,n:'Es teh manis',c:'Minuman',p:12000,r:{teh:1,gula:20}},
 {id:6,n:'Cafe latte',c:'Minuman',p:28000,r:{kopi:18,susu:200}},
 {id:7,n:'Paket main 4 orang',c:'Paket',p:150000,r:{kentang:300,teh:4,gula:80,minyak:60}}];
const hpp=m=>Object.entries(rOf(m)).reduce((a,[k,v])=>a+v*(stock[k]?stock[k].c:0),0);
const can=m=>Object.entries(rOf(m)).every(([k,v])=>stock[k]&&stock[k].q>=v);
const low=()=>Object.values(stock).filter(s=>s.q<=s.min);
let cart={},cat='Semua',bookSel=null,dayI=0,selTable=4;
const players=CLOUD?['Pemain 1','Pemain 2','Pemain 3','Pemain 4']:['Sinta','Budi','Rudi','Dimas'];
const RULES={
 sederhana:{n:'Sederhana (aturan rumah)',u:'Jumlah fan',d:'1 fan = 1.000 poin. Zimo: ketiga lawan bayar 1× nilai. Dari buangan: pembuang bayar 3× nilai.',start:0,
  sample:[{w:0,how:'zimo',d:null,f:3},{w:2,how:'buang',d:1,f:5},{w:1,how:'buang',d:3,f:2}]},
 hk:{n:'Hong Kong (tabel fan)',u:'Jumlah fan',d:'Fan diubah lewat tabel resmi: 0 fan = 1, 1 = 2, 2 = 4, 3 = 8, 4 sampai 6 = 16, 7 sampai 9 = 32, 10 fan ke atas (batas) = 64 poin. Zimo: tiap lawan bayar 2× poin. Dari buangan: pembuang bayar 2×, dua pemain lain 1×. Minimal 3 fan (pemula 1 fan). Dealer tetap kalau dealer menang atau seri; 4 ronde angin, minimal 16 tangan.',start:0,
  sample:[{w:0,how:'zimo',d:null,f:4},{w:2,how:'buang',d:1,f:6},{w:1,how:'buang',d:3,f:3}]},
 tw:{n:'Taiwan (poin pola)',u:'Jumlah poin',min:5,d:'Mengikuti Taiwanese Mahjong (San Diego Mahjong Club): 16 ubin, 5 set + 1 pasang. Poin pola dijumlah, minimal 5 poin untuk menang. Zimo: ketiga lawan bayar nilai tangan. Dari buangan: hanya pembuang yang bayar. Dealer tetap kalau dealer menang.',start:0,
  sample:[{w:0,how:'zimo',d:null,f:11},{w:2,how:'buang',d:1,f:20},{w:1,how:'buang',d:3,f:6}]},
 riichi:{n:'Riichi Jepang',u:'Nilai tangan (poin)',d:'Semua mulai dari 25.000. Masukkan nilai ron dari tabel (non-dealer misalnya 3.900, dealer 1,5× misalnya 5.800). Ron dibayar penuh oleh pembuang. Zimo non-dealer: dealer bayar setengah, dua lainnya seperempat. Zimo dealer: dibagi rata ke tiga lawan. Dealer tetap kalau menang atau seri. Skor akhir = (poin − 30.000) ÷ 1.000 + uma (+15, +5, −5, −15), juara dapat oka +20.',start:25000,
  sample:[{w:0,how:'zimo',d:null,f:3900},{w:2,how:'buang',d:1,f:8000},{w:1,how:'buang',d:3,f:2000}]},
 trad:{n:'Traditional Chinese (poin + double)',u:'',d:'Traditional Chinese-Style Mah Jong. Tiap pemain menghitung skor tangannya sendiri: poin pung/kong/pasangan/bunga (pemenang +20 Mah Jong), lalu digandakan sesuai daftar double. Semua pemain bayar pemenang sebesar skor pemenang, lalu yang kalah saling bayar selisih skornya. Dealer selalu bayar atau terima 2×. Dealer pindah tiap tangan: 4 ronde angin × 4 tangan = 16 tangan.',start:0,
  sample:[{w:0,how:'zimo',d:null,f:84,ls:[84,16,8,0],dl:0},{w:2,how:'zimo',d:null,f:40,ls:[12,4,40,24],dl:1}]},
 menang:{n:'Hitung menang saja',u:'',d:'Tanpa fan. Menang dari buangan +2, zimo +3, pembuang −1. Paling mudah untuk pemula atau turnamen santai.',start:0,
  sample:[{w:0,how:'zimo',d:null,f:0},{w:2,how:'buang',d:1,f:0},{w:1,how:'buang',d:3,f:0}]},
 orama:{n:'ORAMA 108 (PB ORAMA)',u:'Total poin tangan',d:'Peraturan Poin 108 PB ORAMA (Versi Kejuaraan 2026). 1 babak = 8 permainan, dealer pindah ke kanan. Poin kombinasi dijumlah, minimal 5 untuk Hu (tingkat pemula tanpa minimum). Skor tanpa minus: zimo, pemenang dapat poin × 8. Hu dari buangan, pemenang dapat poin × 6, pembuang 0, dua pemain lain masing-masing poin × 1. Kuartet langsung dicatat walau tidak menang: tertutup +6, terbuka +3. Sanksi pelanggaran: tiap pemain lain +5.',start:0,
  sample:[{w:0,how:'zimo',d:null,f:10},{k:2,v:6},{w:1,how:'buang',d:2,f:5},{w:3,how:'buang',d:0,f:6}]}};
let oramaPemula=false,oSel={},oJk=0,tQ={},trPre=[0,0,0,0];
function dealerInfo(){let d=0,p=0;rounds.forEach(r=>{if(r.k!=null||r.pen!=null)return;if(rule==='orama'||rule==='trad'||(r.w!=null&&r.w!==d)){d=(d+1)%4;p++}});return {d,p}}
function curDealer(){return dealerInfo().d}
// Pilihan ronde: jumlah ronde/permainan sesi (0 = bebas) dan angin ronde (-1 = otomatis dari perpindahan dealer).
let rCfg={n:null,rw:-1};
// Histori permainan per tenant (ikut tersinkron ke server untuk staf, cadangan di perangkat).
const SKHIST={},hKey=()=>'cm-skhist-'+(curT||'x');let rstArm=0,savedLen=-1;
const histOf=()=>{if(!SKHIST[curT]){let L=[];try{L=JSON.parse(localStorage.getItem(hKey())||'[]')}catch(_){}SKHIST[curT]=Array.isArray(L)?L:[]}return SKHIST[curT]};
const histPut=L=>{SKHIST[curT]=L;try{localStorage.setItem(hKey(),JSON.stringify(L))}catch(_){}};
const DEALER_RULES=['hk','tw','riichi','orama','trad'];
const ORAMA_MIN=5,ORAMA_GAMES=8,isEv=r=>r.k!=null||r.pen!=null,games=()=>rounds.filter(r=>!isEv(r)).length;
const W4=['Timur','Selatan','Barat','Utara'],gTarget=()=>rCfg.n!=null?rCfg.n:rule==='orama'?ORAMA_GAMES:rule==='trad'?16:0;
const roundWind=()=>rCfg.rw>=0?rCfg.rw:Math.floor(dealerInfo().p/4)%4,seatW=i=>DEALER_RULES.includes(rule)?(i-curDealer()+4)%4:i;
// Panduan Ringkas Peraturan Poin 108 PB ORAMA. f = poin tanpa joker (atau satu-satunya), fj = poin dengan joker, x = nomor yang tidak dijumlah bersamanya.
const OR35=[
 {no:1,g:'Struktur utama',n:'4 Deret Urut',en:'All Sequences',f:2,d:'4 kelompok deret urut. Tidak boleh ada angin meja/angin duduk pemain itu dan tidak boleh ada surat.',h:'1w2w3w 4t5t6t 7s8s9s 2w3w4w 5s5s'},
 {no:2,g:'Struktur utama',n:'4 Trio',en:'All Triplets',f:3,d:'Empat kelompok trio. Kuartet juga dihitung sebagai trio.',h:'2w2w2w 5t5t5t 8s8s8s EEE 9w9w'},
 {no:3,g:'Struktur utama',n:'Setengah Seragam',en:'Mixed Flush',f:3,d:'Satu motif saja (aksara, bambu, atau koin) ditambah angin dan/atau surat.',h:'1t2t3t 5t5t5t 7t8t9t FFF NN'},
 {no:4,g:'Struktur utama',n:'Urutan Lengkap',en:'Pure Sequence',f:3,d:'Tiga deret urut 1 sampai 9 motif sama, satu kelompok lain bebas.',h:'1w2w3w 4w5w6w 7w8w9w 5s5s5s 2t2t'},
 {no:5,g:'Struktur utama',n:'Campuran Terminal',en:'Mixed Terminals',f:3,d:'Hanya ubin 1 dan/atau 9, ditambah angin dan/atau surat.',h:'1w1w1w 9t9t9t 1s1s1s EEE PP'},
 {no:6,g:'Struktur utama',n:'Tiga Surat Kecil',en:'Small 3 Dragons',f:3,d:'Dua trio/kuartet surat dan sepasang surat ketiga.',h:'CCC FFF PP 1w2w3w 5t6t7t'},
 {no:7,g:'Struktur utama',n:'Tujuh Pasangan',en:'Seven Pairs',fj:10,f:20,x:[24],d:'7 pasangan. Poin tanpa joker tidak dijumlah dengan Tanpa Joker (no. 26). Tidak dijumlah dengan no. 24.',h:'1w1w 4w4w 3t3t 8t8t 2s2s EE CC'},
 {no:8,g:'Struktur utama',n:'Seragam Lengkap',en:'All Flush',fj:15,f:25,d:'Hanya satu motif yang sama.',h:'1s2s3s 3s4s5s 6s6s6s 7s8s9s 9s9s'},
 {no:9,g:'Struktur utama',n:'Tiga Surat Besar',en:'Big 3 Dragons',fj:20,f:30,x:[20,21],d:'3 trio/kuartet surat. Tidak dijumlah dengan no. 20/21.',h:'CCC FFF PPP 2s3s4s 7w7w'},
 {no:10,g:'Struktur utama',n:'Semua Angin/Surat',en:'All Honors',fj:20,f:30,x:[2,20,21,22,23],d:'Hanya angin dan surat. Tidak dijumlah dengan no. 2, 20 sampai 23.',h:'EEE SSS CCC FFF NN'},
 {no:11,g:'Struktur utama',n:'Semua Terminal',en:'All Terminals',fj:20,f:30,d:'Hanya ubin bernomor 1 dan/atau 9.',h:'1w1w1w 9w9w9w 1t1t1t 9s9s9s 1s1s'},
 {no:12,g:'Struktur utama',n:'Empat Angin Kecil',en:'Small 4 Winds',fj:25,f:35,x:[22,23],d:'3 trio/kuartet angin dan sepasang angin keempat. Tidak dijumlah dengan no. 22/23.',h:'EEE SSS WWW NN 2w3w4w'},
 {no:13,g:'Struktur utama',n:'Empat Angin Besar',en:'Big 4 Winds',fj:30,f:40,x:[2,22,23],d:'4 trio/kuartet angin. Tidak dijumlah dengan no. 2, 22, 23.',h:'EEE SSS WWW NNN 5t5t'},
 {no:14,g:'Struktur utama',n:'13 Pusaka',en:'13 Orphans',fj:30,f:40,d:'Ubin 1 dan 9 tiap motif, ketiga surat, keempat angin, plus satu ubin kembar.',h:'1w9w1t9t1s9s ESWN CFP 1w'},
 {no:15,g:'Struktur utama',n:'9 Pintu',en:'9 Gates',fj:30,f:40,x:[8],d:'1-1-1, 2 sampai 8, 9-9-9 satu motif, plus satu ubin motif sama. Tidak dijumlah dengan no. 8.',h:'1t1t1t 2t3t4t5t6t7t8t 9t9t9t 5t'},
 {no:16,g:'Struktur utama',n:'Semua Kuartet',en:'All Quads',fj:40,f:50,x:[2],d:'4 kelompok kuartet. Tidak dijumlah dengan no. 2.'},
 {no:17,g:'Cara kemenangan',n:'Menang Sendiri',en:'Zi-Mo',f:1,auto:'zimo',d:'Ubin kemenangan diambil sendiri dari dinding. Otomatis saat cara menang Zimo.'},
 {no:18,g:'Cara kemenangan',n:'Tangan Tertutup',en:'Closed Hand',f:1,d:'Tidak pernah mengambil buangan pemain lain, kecuali ubin kemenangan terakhir.'},
 {no:19,g:'Cara kemenangan',n:'Menang dari Dinding Seluruhnya',en:'Pure Win from Wall',f:3,x:[17,18],d:'Seluruh tangan didapat dari dinding. Tidak dijumlah dengan no. 17 dan 18.'},
 {no:20,g:'Kelompok khusus',n:'Trio/Kuartet Surat Merah',en:'中',f:2,h:'CCC'},
 {no:21,g:'Kelompok khusus',n:'Trio/Kuartet Surat Lainnya',en:'Putih atau hijau',f:1,max:2,d:'Per trio/kuartet surat putih atau hijau.',h:'FFF'},
 {no:22,g:'Kelompok khusus',n:'Trio/Kuartet Angin Meja',en:'Round wind',f:1},
 {no:23,g:'Kelompok khusus',n:'Trio/Kuartet Angin Duduk',en:'Seat wind',f:1,d:'Dapat dijumlah dengan no. 22.'},
 {no:24,g:'Kelompok khusus',n:'Pasangan Angka 2 atau 8',en:'Pair of 2 or 8',f:1,h:'8s8s'},
 {no:25,g:'Joker',n:'Setiap Joker',en:'Per joker',f:1,auto:'joker',d:'+1 untuk tiap joker. Otomatis dari jumlah joker.'},
 {no:26,g:'Joker',n:'Tanpa Joker',en:'No joker',f:2,auto:'nojoker',d:'Tidak ada joker di tangan. Otomatis saat joker 0.'},
 {no:27,g:'Joker',n:'Pasangan Joker',en:'2 jokers as a pair',f:10,x:[24,25],jk:2,d:'2 joker dipakai sebagai pasangan. Tidak dijumlah dengan no. 24 dan 25.'},
 {no:28,g:'Joker',n:'Trio Joker',en:'3 jokers as a triplet',f:20,x:[25],jk:3,d:'3 joker dipakai sebagai trio. Tidak dijumlah dengan no. 25.'},
 {no:29,g:'Joker',n:'4 Joker',en:'4 jokers',f:10,x:[25],jk:4,d:'Boleh langsung deklarasi menang tanpa struktur, hanya di giliran sendiri. Tidak dijumlah dengan no. 25.'},
 {no:30,g:'Bunga',n:'Bunga Merah',en:'Red flower',f:1,max:4,d:'Per bunga merah.'},
 {no:31,g:'Bunga',n:'Bunga Nomor Sesuai Tempat Duduk',en:'Seat flower',f:1,max:2,d:'Bunga dengan nomor sesuai angin kursi. Dapat dijumlah dengan no. 30.'},
 {no:32,g:'Bunga',n:'4 Bunga Hitam',en:'4 black flowers',f:3,x:[31],d:'Tidak dijumlah dengan no. 31.'},
 {no:33,g:'Bunga',n:'4 Bunga Merah',en:'4 red flowers',f:7,x:[30,31],d:'Tidak dijumlah dengan no. 30 dan 31.'},
 {no:34,g:'Bunga',n:'8 Bunga Lengkap',en:'All 8 flowers',f:10,x:[30,31,32,33],d:'Boleh langsung deklarasi menang tanpa struktur, hanya di giliran sendiri. Tidak dijumlah dengan no. 30 sampai 33.'},
 {no:35,g:'Bunga',n:'Tanpa Bunga, Surat, dan Angin',en:'No flowers, dragons, winds',f:2,d:'Tidak pernah dapat bunga dan tidak ada angin maupun surat di tangan.'}];
const oCalc=()=>{const jk=oJk,sel={};Object.entries(oSel).forEach(([k,v])=>{if(v>0)sel[k]=v});if(cHow==='zimo')sel[17]=1;if(jk>0)sel[25]=jk;else sel[26]=1;
 const bl=new Map();OR35.forEach(c=>{if(sel[c.no]&&!bl.has(c.no)){(c.x||[]).forEach(x=>{if(!bl.has(x))bl.set(x,c.no)});if(c.no===7&&jk===0&&!bl.has(26))bl.set(26,7)}});
 const pv=c=>jk>0&&c.fj!=null?c.fj:c.f,lines=OR35.filter(c=>sel[c.no]&&!bl.has(c.no)).map(c=>[c,sel[c.no],pv(c)*sel[c.no]]);
 return {jk,sel,bl,pv,lines,tot:lines.reduce((a,l)=>a+l[2],0)}};
let rule='sederhana',rounds=CLOUD?[]:RULES[rule].sample.map(r=>({...r}));

function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),2600)}
function bell(){const n=member?mnUnread():low().length,b=$('#bellN');b.textContent=n;b.style.display=member&&!n?'none':'';$('#bell').setAttribute('aria-label',member?'Notifikasi promo':'Peringatan stok')}
let curRole='tamu',staff=null;const role=()=>curRole;
const RL={user:'Kasir',spv:'Supervisor',admin:'Admin tenant',tamu:'Pelanggan',owner:'Owner',dapur:'Dapur'};
const ACCS=[{u:'sinta',email:'sinta@contoh.id',pw:'sinta123',role:'tamu',nama:'Sinta Wijaya',hp:'0812 3456 7890'},{u:'budi.h',email:'budi.h@contoh.id',pw:'budi1234',role:'tamu',nama:'Budi Hartono',hp:'0813 7777 1212'},{u:'owner',email:'owner@mahjongcloud.id',pw:'owner123',role:'owner',nama:'Hendra Gunawan'},
 {u:'admin.kemang',email:'admin@cafemahjong.id',pw:'admin123',role:'admin',nama:'Andi Pratama',t:'kmg'},{u:'spv.kemang',email:'spv@cafemahjong.id',pw:'spv12345',role:'spv',nama:'Rina Susanti',t:'kmg'},{u:'kasir.kemang',email:'kasir@cafemahjong.id',pw:'kasir123',role:'user',nama:'Dewi Lestari',t:'kmg'},
 {u:'admin.gading',email:'admin.gading@cafemahjong.id',pw:'admin123',role:'admin',nama:'Maria Tan',t:'kgd'},{u:'dapur.kemang',email:'dapur@cafemahjong.id',pw:'dapur123',role:'dapur',nama:'Sari Wulandari',t:'kmg'},{u:'kasir.gading',email:'kasir.gading@cafemahjong.id',pw:'kasir123',role:'user',nama:'Joko Santoso',t:'kgd'}];
const uNorm=v=>v.trim().toLowerCase(),uOk=v=>/^[a-z0-9._]{4,20}$/.test(v),uTaken=(v,ex)=>ACCS.some(a=>a.u===v&&a!==ex),eTaken=(v,ex)=>ACCS.some(a=>a.email===v&&a!==ex);
const U_HINT='4-20 karakter: huruf kecil, angka, titik, atau garis bawah';
const HOME={user:'beranda',spv:'beranda',admin:'beranda',owner:'beranda',dapur:'beranda',tamu:'beranda'};
function nav(cur){views.forEach(x=>{if(x.id==='akun'){x.t=member?'Profil':'Akun';x.s=member?'Data & riwayat':'Daftar & masuk'}});const v=views.filter(x=>x.id!=='akun'&&!x.hide&&canSee(x)),tm=role()==='tamu';if(tm){const O=['beranda','booking','antrian','skor','panggil','pesan','poinsaya','turnamen'],ix=x=>{const i=O.indexOf(x.id);return i<0?99:i};v.sort((a,b)=>ix(a)-ix(b))}brand();
 const nP=typeof INV!=='undefined'?INV.filter(q=>q.k==='menunggu').length:0,bd=x=>x.id==='validasi'&&nP?` <b class="nbs">${nP}</b>`:x.id==='layan'&&typeof lyN==='function'&&lyN()?` <b class="nbs">${lyN()}</b>`:x.id==='tugas'&&typeof tgN==='function'&&tgN()?` <b class="nbs">${tgN()}</b>`:'';const gOf=x=>tm?'Utama':typeof x.g==='function'?x.g():(x.g||'');let _pg=null;const _sd=$('#side'),_st=_sd.scrollTop;$('#side').innerHTML=v.map(x=>{const g=gOf(x),h=g!==_pg&&g?`<div class="sideg">${g}</div>`:'';_pg=g;return h+`<a href="#${x.id}" class="${x.id===cur?'on':''}">${svg(x.i)}<div>${x.t}${bd(x)}<small>${x.s}</small></div></a>`}).join('');_sd.scrollTop=_st;{const on=_sd.querySelector('a.on');if(on){const r=on.getBoundingClientRect(),R=_sd.getBoundingClientRect();if(r.top<R.top||r.bottom>R.bottom)on.scrollIntoView({block:'nearest'})}}
 {const many=v.length>5,B=many?v.slice(0,4):v,rest=many?v.slice(4):[],inRest=rest.some(x=>x.id===cur);$('#bot').innerHTML=B.map(x=>`<a href="#${x.id}" class="${x.id===cur?'on':''}">${svg(x.i)}${x.t}</a>`).join('')+(many?`<button type="button" class="bm ${inRest?'on':''}" data-act="botmore" aria-expanded="false" aria-controls="botMore">${svg('grid')}Lainnya</button>`:'');let bm=$('#botMore');if(!bm){bm=document.createElement('div');bm.id='botMore';bm.className='botmore';document.body.appendChild(bm)}bm.classList.remove('open');bm.innerHTML=`<div class="bmg">${rest.map(x=>`<a href="#${x.id}" class="${x.id===cur?'on':''}">${svg(x.i)}<div>${x.t}<small>${x.s}</small></div></a>`).join('')}</div>`}
 $('#bell').classList.toggle('hide',member?false:['tamu','user','owner','dapur'].includes(role()));const ts=$('#tenSel');ts.classList.add('hide');ts.innerHTML=TEN.filter(t=>t.on).map(t=>`<option value="${t.id}" ${t.id===curT?'selected':''}>${xe(t.n)}</option>`).join('');const who=staff||member,on=!!who;$('#whoW').classList.toggle('hide',!on);$('#loginBtn').classList.toggle('hide',on);$('#whoMenu').classList.add('hide');if(on){const av=$('#whoAv');if(!staff&&member.foto){av.innerHTML=`<img src="${sImg(member.foto)}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:50%">`}else av.textContent=who.nama.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();$('#whoN').textContent=who.nama.split(' ')[0]+(staff?' · '+RL[curRole]:'');const un=staff?0:(notifs[member.nama]||[]).filter(n=>!n.read).length;$('#whoB').textContent=un;$('#whoB').classList.toggle('hide',!un);
 $('#whoMenu').innerHTML=staff?`<div style="padding:10px 12px 6px"><b>${xe(staff.nama)}</b><br><small style="color:var(--mut)">@${xe(staff.u)}<br>${RL[curRole]}${staff.t?' · '+xe(tName(staff.t)):' · semua tenant'}</small></div><button type="button" data-updsw="1">Update software</button><button data-act="logout">Keluar</button>`:`<a href="#akun">Profil saya</a><a href="#bookingsaya">Booking saya</a><a href="#riwayatskor">Riwayat skor</a><button type="button" data-updsw="1">Update software</button><button data-act="logout">Keluar</button>`}}

const vCmp=(a,b)=>{const A=String(a||'').split('.').map(n=>parseInt(n,10)||0),B=String(b||'').split('.').map(n=>parseInt(n,10)||0);for(let i=0;i<Math.max(A.length,B.length);i++){const d=(A[i]||0)-(B[i]||0);if(d)return d}return 0};
let updInfo=null,updBusy=false,updLast=0;
const updSkipK='cm_upd_skip',updSkipped=v=>{try{const[s,t]=(localStorage.getItem(updSkipK)||'').split('|');return s===v&&Date.now()-(+t||0)<12*36e5}catch(_){return false}};
async function updLatestApk(){if(window.APP_TENANT){const t=TEN.find(x=>x.slug===window.APP_TENANT);return t&&t.apk&&t.apk.url?{ver:t.apk.ver,url:t.apk.url}:null}return window.CMB&&CMB.latestApp?await CMB.latestApp().catch(()=>null):null}
async function updWebNew(){try{const h=await(await fetch('./index.html?_='+Date.now(),{cache:'no-store'})).text();const m=h.match(/assets\/index-[\w-]+\.js/),cur=[...document.scripts].map(s=>s.getAttribute('src')||'').find(s=>/assets\/index-/.test(s));return !!(m&&cur&&!cur.includes(m[0]))}catch(_){return false}}
async function updReload(){try{if(window.caches)for(const k of await caches.keys())await caches.delete(k);if(navigator.serviceWorker)for(const r of await navigator.serviceWorker.getRegistrations())await r.unregister()}catch(_){}location.reload()}
async function updCheck(manual){if(updBusy)return;updBusy=true;updLast=Date.now();try{
 const nat=window.CMB&&CMB.appInfo?await CMB.appInfo():null;
 if(nat){const lat=await updLatestApk();if(lat&&lat.url&&vCmp(lat.ver,nat.ver)>0){updInfo={kind:'apk',cur:nat.ver,ver:lat.ver,url:lat.url};if(manual||!updSkipped(lat.ver))updDlg();return}if(manual)openDlg(`<h2>Update software</h2><p style="margin:0 0 12px">Aplikasi sudah versi terbaru (<b>${xe(nat.ver)}</b>). Kalau owner baru saja memperbaiki sesuatu, versi APK barunya biasanya siap 10 sampai 60 menit kemudian.</p><div class="row" style="justify-content:flex-end"><button type="button" class="btn" data-act="dlgx">Tutup</button></div>`);return}
 const nw=await updWebNew();if(nw){updInfo={kind:'web'};if(manual)return updReload();if(!updSkipped('web'))updDlg();return}
 if(manual){toast('Memuat ulang versi terbaru...');setTimeout(updReload,600)}
}finally{updBusy=false}}
function updDlg(){const u=updInfo;if(!u)return;if(u.kind==='web'){openDlg(`<h2>Versi baru tersedia</h2><p style="margin:0 0 12px">Owner sudah memperbarui aplikasi. Tekan <b>Update sekarang</b> untuk memakai versi terbaru. Data tidak hilang.</p><div class="row" style="gap:8px;justify-content:flex-end"><button type="button" class="btn ghost" data-updlater="web">Nanti</button><button type="button" class="btn red" data-updgo="1">Update sekarang</button></div>`);return}
 openDlg(`<h2>Update software</h2><p style="margin:0 0 8px">Versi baru <b>${xe(u.ver)}</b> sudah tersedia. Versi di HP ini <b>${xe(u.cur)}</b>.</p><ol style="margin:0 0 12px;padding-left:20px;font-size:14px;line-height:1.5"><li>Tekan <b>Update sekarang</b>, file APK akan diunduh.</li><li>Buka file yang selesai diunduh, lalu tekan <b>Perbarui</b> atau <b>Instal</b>.</li><li>Data dan akun tidak hilang. Tidak perlu hapus aplikasi lama.</li></ol><div class="row" style="gap:8px;justify-content:flex-end"><button type="button" class="btn ghost" data-updlater="${xe(u.ver)}">Nanti</button><button type="button" class="btn red" data-updgo="1">Update sekarang</button></div>`)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-updsw],[data-updgo],[data-updlater]');if(!b)return;e.preventDefault();const d=b.dataset;
 if(d.updsw){const m=$('#whoMenu');m&&m.classList.remove('on');updCheck(true);return}
 if(d.updlater){try{localStorage.setItem(updSkipK,d.updlater+'|'+Date.now())}catch(_){}closeDlg();return}
 if(d.updgo){closeDlg();if(!updInfo||updInfo.kind==='web'){updReload();return}toast('Mengunduh APK versi '+updInfo.ver+'...');location.href=updInfo.url}});
window.CMUpd={check:updCheck,reset:()=>{updLast=0}};setTimeout(()=>updCheck(false),9000);setInterval(()=>{if(Date.now()-updLast>3*36e5)updCheck(false)},6e5);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&Date.now()-updLast>36e5)updCheck(false)});
const V={};
let member=null,authStep='daftar',authMode='daftar',pend={},gateTo='',posMeja='',skTab='papan',prefFan=null,scan=null,photoURL='';
const OTP='482913';
const pw=(id,label,ac,extra='')=>`<label class="f"><span>${label}</span><div class="pw"><input id="${id}" type="password" minlength="8" required autocomplete="${ac}" ${extra}><button type="button" class="eye" data-act="pw" aria-label="Tampilkan password">Lihat</button></div></label>`;
V.akun=()=>{if(member){return profHtml()}
 const gate=gateTo?`<div class="alert">${svg('user')}<div><b>Buat akun dulu.</b> Halaman ${views.find(v=>v.id===gateTo).t} hanya untuk pengunjung yang sudah terdaftar dan masuk.</div></div>`:'';
 if(authStep==='otp')return `<h1>Verifikasi email <span class="code">P-03</span></h1>${gate}<form class="card" id="otpF" style="max-width:460px"><p style="margin-top:0">Kode OTP 6 angka sudah dikirim ke <b>${xe(pend.email)}</b>. Kode berlaku 5 menit.</p>
 <label class="f"><span>Kode OTP</span><input id="otpIn" class="otp" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}" required placeholder="______"></label>
 <button class="btn red" style="width:100%">Verifikasi & masuk</button><div class="row" style="margin-top:10px;justify-content:space-between"><button type="button" class="btn ghost" data-act="resend">Kirim ulang kode</button><button type="button" class="btn ghost" data-auth="${authMode}">Ganti email</button></div>
 ${CLOUD?'<p class="note">Tidak menerima email? Cek folder spam, atau tekan Kirim ulang kode.</p>':`<p class="note">Prototipe: kode demo ${OTP}.</p>`}</form>`;
 const tabs=`<div class="tabs">${[['daftar','Daftar akun baru'],['masuk','Sudah punya akun']].map(([k,l])=>`<button class="cat ${authStep===k?'on':''}" data-auth="${k}">${l}</button>`).join('')}</div>`;
 return `<h1>${authStep==='daftar'?'Daftar akun':'Masuk'} <span class="code">${authStep==='daftar'?'P-02':'P-03'}</span></h1><p class="sub">Akun wajib untuk booking meja, pesan makanan, dan menyimpan skor. Akun pelanggan dikonfirmasi dengan kode OTP ke email; staf masuk dengan akun dari admin.</p>${gate}${tabs}
 ${authStep==='daftar'?`<form class="card" id="regF" style="max-width:520px">
 <label class="f"><span>Nama lengkap</span><input id="rgN" required autocomplete="name" value="${CLOUD?'':'Budi Santoso'}"></label>
 <label class="f"><span>Username</span><input id="rgU" required autocomplete="username" autocapitalize="none" spellcheck="false" value="${CLOUD?'':'budi.santoso'}"><small style="color:var(--mut);font-size:13px">Dipakai untuk masuk. ${U_HINT}.</small></label>
 <label class="f"><span>Email</span><input id="rgE" type="email" required autocomplete="email" value="${CLOUD?'':'budi@contoh.id'}"><small style="color:var(--mut);font-size:13px">Wajib. Kode OTP dan link atur ulang password dikirim ke sini.</small></label>
 <label class="f"><span>No HP</span><input id="rgH" type="tel" inputmode="tel" required pattern="[0-9 +]{9,16}" value="${CLOUD?'':'0813 2222 4545'}"></label>
 ${pw('rgP','Password (min. 8 karakter)','new-password')}${pw('rgP2','Ulangi password','new-password')}
 <label class="cbl"><input type="checkbox" required> <span>Saya setuju dengan syarat & ketentuan cafe</span></label>
 <button class="btn red" style="width:100%;margin-top:12px">Daftar & kirim OTP ke email</button></form>`
 :`<form class="card" id="loginF" style="max-width:520px"><label class="f"><span>Username</span><input id="lgE" required autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="contoh: kasir.kemang"></label>
 ${pw('lgP','Password','current-password','minlength="1"')}
 <button class="btn red" style="width:100%">Masuk</button><button type="button" class="btn ghost" style="width:100%;margin-top:10px" data-act="forgot">Lupa password</button>
</form>
 ${CLOUD?'':`<div class="card scroll" style="max-width:760px;margin-top:14px"><h2 style="margin-bottom:4px">Akun contoh untuk mencoba</h2><p style="margin-top:0;color:var(--mut);font-size:14px">Hanya ada di prototipe. Tekan Pakai untuk mengisi form, lalu Masuk. Setiap cafe punya alamat sendiri: ${TEN.map(t=>`<a href="#${t.slug}">#${t.slug}</a>`).join(', ')}. Staf yang masuk dari alamat cafe lain dialihkan ke alamat cafenya.</p>
 <table class="t2" style="width:100%"><thead><tr><th>Level</th><th>Tenant</th><th>Username</th><th>Password</th><th></th></tr></thead><tbody>${ACCS.map((a,i)=>`<tr><td><b>${RL[a.role]}</b></td><td style="font-size:14px">${a.t?xe(tName(a.t).replace('Cafe Mahjong ','')):a.role==='owner'?'Semua':'-'}</td><td style="font-size:14px;overflow-wrap:anywhere">${xe(a.u)}</td><td style="font-size:14px">${xe(a.pw)}</td><td><button type="button" class="btn ghost" style="padding:6px 12px;min-height:38px" data-demo="${i}">Pakai</button></td></tr>`).join('')}</tbody></table></div>`}`}`};
const TN={E:'東',S:'南',W:'西',N:'北',C:'中',F:'發',P:'白'},SU={w:'萬',t:'筒',s:'條'};
const TILE_RE=/\d[wts]|[ESWNCFPJ]|[fg][1-4]/g;
const tile=(c,low)=>c==='J'?`<span class="tt jk ${low?'low':''}"><b>★</b><i>joker</i></span>`:c[0]==='f'||c[0]==='g'?`<span class="tt fl ${c[0]} ${low?'low':''}"><b>${c[1]}</b><i>${c[0]==='f'?'花':'季'}</i></span>`:TN[c]?`<span class="tt ${c==='C'?'r':c==='F'?'g':''} ${low?'low':''}">${TN[c]}</span>`:`<span class="tt s-${c[1]} ${low?'low':''}"><b>${c[0]}</b><i>${SU[c[1]]}</i></span>`;
const hand=(str,lowAt=-1,lg)=>{let k=0;const L=Array.isArray(lowAt)?lowAt:[lowAt];return `<div class="hand ${lg?'lg':''}">${str.trim().split(/\s+/).filter(Boolean).map(g=>`<span class="grp ${g[0]==='+'?'op':''}">${(g.match(TILE_RE)||[]).map(c=>{const fl=/^[fg]/.test(c),lw=!fl&&L.includes(k);if(!fl)k++;return tile(c,lw)}).join('')}</span>`).join('')}</div>`};
const COMBOS={
 hk:[
 {n:'Tangan campuran (chicken hand)',f:0,d:'Tidak ada pola. Banyak aturan melarangnya (minimal 3 fan).',h:'1w2w3w 5t5t5t 7s8s9s 3w4w5w 8t8t'},
 {n:'Semua urutan (chow hand)',f:1,d:'Empat chow dan satu pasang.',h:'1w2w3w 4t5t6t 7s8s9s 2w3w4w 5s5s'},
 {n:'Pung/kong naga',f:1,max:3,d:'1 fan untuk tiap pung atau kong naga.',h:'CCC'},
 {n:'Pung/kong angin sendiri',f:1,d:'Pung atau kong angin kursi pemain.',h:'EEE'},
 {n:'Pung/kong angin ronde',f:1,d:'Pung atau kong angin ronde. Bisa dijumlah dengan angin sendiri.',h:'EEE'},
 {n:'Bunga sesuai angin sendiri',f:1,d:'Bunga bernomor sama dengan angin kursi.',h:''},
 {n:'Musim sesuai angin sendiri',f:1,d:'Musim bernomor sama dengan angin kursi.',h:''},
 {n:'Tanpa bunga dan musim',f:1,d:'Tidak punya satu pun bunga atau musim.',h:''},
 {n:'Empat bunga lengkap',f:2,d:'Keempat bunga.',h:''},
 {n:'Empat musim lengkap',f:2,d:'Keempat musim.',h:''},
 {n:'Zimo (ambil sendiri)',f:1,d:'Ubin terakhir diambil sendiri dari tembok.',h:''},
 {n:'Menang ubin terakhir tembok',f:1,d:'Menang dengan ubin terakhir di tembok.',h:''},
 {n:'Menang buangan terakhir',f:1,d:'Menang dari buangan terakhir.',h:''},
 {n:'Merampok kong',f:1,d:'Menang dari ubin yang dipakai lawan untuk menambah pung jadi kong.',h:''},
 {n:'Menang ubin pengganti',f:1,d:'Menang dengan ubin pengganti setelah kong atau bunga.',h:''},
 {n:'Semua pung (pung hand)',f:3,d:'Empat pung/kong ditambah satu pasang.',h:'2w2w2w 5t5t5t 8s8s8s EEE 9w9w'},
 {n:'Satu suit dan honor (half flush)',f:3,d:'Satu jenis suit dicampur angin/naga.',h:'1t2t3t 5t5t5t 7t8t9t CCC WW'},
 {n:'Tujuh pasang',f:4,d:'Tujuh pasang berbeda, plus fan komponen lain.',h:'1w1w 4w4w 3t3t 8t8t 2s2s EE CC'},
 {n:'Tiga naga kecil',f:4,d:'Dua pung/kong naga dan sepasang naga ketiga.',h:'CCC FFF PP 1w2w3w 5t6t7t'},
 {n:'Satu suit saja (full flush)',f:6,d:'Semua 14 ubin dari satu suit, tanpa honor.',h:'1s2s3s 3s4s5s 6s6s6s 7s8s9s 9s9s'},
 {n:'Tiga naga besar (Three Great Scholars)',f:10,d:'Pung/kong ketiga naga. Nilai batas.',h:'CCC FFF PPP 2s3s4s 7w7w'},
 {n:'Empat angin kecil',f:10,d:'Tiga pung/kong angin dan sepasang angin keempat. Nilai batas.',h:'EEE SSS WWW NN 2w3w4w'},
 {n:'Empat angin besar',f:10,d:'Pung/kong keempat angin. Nilai batas.',h:'EEE SSS WWW NNN 5t5t'},
 {n:'Semua honor',f:10,d:'Hanya angin dan naga. Nilai batas.',h:'EEE SSS CCC FFF NN'},
 {n:'Semua terminal (1 dan 9)',f:10,d:'Empat pung/kong dan pasangan 1 atau 9. Nilai batas.',h:'1w1w1w 9w9w9w 1t1t1t 9s9s9s 1s1s'},
 {n:'Sembilan pintu',f:10,d:'1-1-1, 2 sampai 8, 9-9-9 satu suit, plus satu ubin suit sama. Harus tertutup. Nilai batas.',h:'1t1t1t 2t3t4t5t6t7t8t 9t9t9t 5t'},
 {n:'Tiga belas yatim',f:10,d:'1 dan 9 tiap suit, semua angin dan naga, plus satu kembar. Harus tertutup. Nilai batas.',h:'1w9w1t9t1s9s ESWN CFP 1w'},
 {n:'Semua kong',f:10,d:'Empat kong dan satu pasang. Nilai batas.',h:''},
 {n:'Harta tersembunyi',f:10,d:'Empat pung tertutup dan pasangan, menang zimo. Nilai batas.',h:'2w2w2w 5t5t5t 8s8s8s EEE 9w9w'},
 {n:'Naga giok / rubi / mutiara',f:10,d:'Pung bambu + pung naga hijau, karakter + naga merah, atau bulatan + naga putih. Nilai batas.',h:'2s2s2s 4s5s6s 7s7s7s FFF 9s9s'},
 {n:'Tangan surga / tangan bumi',f:10,d:'Dealer menang dari ubin awal, atau non-dealer menang dari buangan pertama dealer. Nilai batas.',h:''}],
 tw:[
 {n:'Tiap ubin bunga',f:1,max:8,d:'1 poin untuk tiap bunga yang dibuka.',h:''},
 {n:'Tanpa bunga',f:1,d:'Tidak punya ubin bunga.',h:''},
 {n:'Honor bernilai',f:1,max:4,d:'Pung/kong naga atau angin kursi sendiri, 1 poin per set.',h:'CCC'},
 {n:'Tanpa honor',f:1,d:'Tidak ada naga dan angin.',h:''},
 {n:'Zimo (ambil sendiri)',f:1,d:'Ubin kemenangan diambil dari tembok.',h:''},
 {n:'Kong terbuka',f:1,max:4,d:'Per kong terbuka.',h:''},
 {n:'Merampok kong',f:1,d:'Menang dari ubin yang dipakai lawan untuk menambah kong.',h:''},
 {n:'Ubin terakhir tembok',f:1,d:'Menang saat mengambil ubin terakhir.',h:''},
 {n:'Tangan tertutup',f:1,d:'Semua set tertutup, pasangan dari buangan.',h:''},
 {n:'Kong tertutup',f:2,max:4,d:'Per kong tertutup.',h:''},
 {n:'Tunggu tunggal (pasangan)',f:2,d:'Ubin terakhir melengkapi pasangan.',h:''},
 {n:'Tunggu tengah',f:2,d:'Ubin terakhir di tengah chow, misalnya 5 di 4-5-6.',h:''},
 {n:'Dua pung tertutup',f:2,d:'Dua pung/kong tertutup.',h:''},
 {n:'Tanpa bunga dan tanpa honor',f:3,d:'Menggantikan Tanpa bunga dan Tanpa honor.',h:''},
 {n:'Tangan tertutup penuh',f:3,d:'Semua set tertutup, pasangan dari zimo.',h:''},
 {n:'Semua chow dengan bunga/honor',f:3,d:'Hanya chow.',h:'1w2w3w 4t5t6t 7s8s9s 2w3w4w 3t4t5t CC'},
 {n:'Tiga pung tertutup',f:5,d:'',h:''},
 {n:'Menang dalam 5 sampai 10 buangan',f:5,d:'',h:''},
 {n:'Urutan lurus (1 sampai 9)',f:5,d:'Tiga chow 1 sampai 9 satu suit.',h:'1s2s3s 4s5s6s 7s8s9s'},
 {n:'Tiga angin kecil',f:5,d:'Dua pung/kong angin dan sepasang angin.',h:'EEE SSS NN'},
 {n:'Setengah warna (half flush)',f:10,d:'Satu suit dan honor.',h:'1t2t3t 4t5t6t 7t7t7t 8t8t8t NNN CC'},
 {n:'Semua pung',f:10,d:'Hanya pung/kong.',h:'2w2w2w 5t5t5t 8s8s8s EEE 7w7w7w 9t9t'},
 {n:'Semua chow tanpa honor dan bunga',f:10,d:'Hanya chow, pasangan bukan honor, tanpa bunga.',h:'1w2w3w 4w5w6w 3t4t5t 6s7s8s 7t8t9t 2s2s'},
 {n:'Tangan terbuka penuh',f:10,d:'Semua set dan pasangan dari buangan lawan.',h:''},
 {n:'Menang dalam 5 buangan',f:10,d:'',h:''},
 {n:'Tiga naga kecil',f:10,d:'Dua pung/kong naga dan sepasang naga.',h:'CCC FFF PP'},
 {n:'Riichi',f:10,d:'Deklarasi siap menang sebelum ambilan pertama, tangan tertutup.',h:''},
 {n:'Tiga angin besar',f:10,d:'Pung/kong tiga angin.',h:'EEE SSS WWW'},
 {n:'Empat pung tertutup',f:10,d:'',h:''},
 {n:'Merampok bunga',f:20,d:'Punya 7 bunga lalu merebut bunga ke-8. Langsung menang, pola lain tidak dihitung.',h:''},
 {n:'Semua bunga (8)',f:30,d:'Langsung menang, pola lain tidak dihitung.',h:''},
 {n:'Empat angin kecil',f:30,d:'Tiga pung/kong angin dan sepasang angin keempat.',h:'EEE SSS WWW NN'},
 {n:'Tiga naga besar',f:30,d:'Pung/kong ketiga naga.',h:'CCC FFF PPP'},
 {n:'Tujuh pasang dan satu pung',f:30,d:'',h:''},
 {n:'Empat angin besar',f:40,d:'Pung/kong keempat angin.',h:'EEE SSS WWW NNN'},
 {n:'Satu suit penuh (full flush)',f:40,d:'Hanya satu suit.',h:'1s2s3s 2s3s4s 5s5s5s 6s7s8s 9s9s9s 4s4s'},
 {n:'Berkah surga / berkah bumi',f:40,d:'Dealer menang dari 14 ubin awal, atau non-dealer menang dari buangan pertama dealer.',h:''},
 {n:'Lima pung tertutup',f:40,d:'',h:''}],
 riichi:[
 {n:'Riichi',f:1,d:'Deklarasi siap menang dengan tangan tertutup.',h:''},
 {n:'Menzen tsumo',f:1,d:'Zimo dengan tangan tertutup.',h:''},
 {n:'Tanyao (semua tile 2 sampai 8)',f:1,d:'Tanpa tile 1, 9, dan honor.',h:'2w3w4w 5t6t7t 3s4s5s 6s6s6s 8t8t'},
 {n:'Pinfu',f:1,d:'Empat urutan, pasangan bukan yakuhai, tunggu dua sisi.',h:'1w2w3w 4t5t6t 7s8s9s 2w3w4w 5s5s'},
 {n:'Yakuhai (pung naga / angin)',f:1,max:4,d:'1 han untuk tiap pung naga atau angin yang berlaku.',h:'CCC'},
 {n:'Iipeikou (dua urutan kembar)',f:1,d:'Dua urutan identik di suit yang sama.',h:'2t3t4t 2t3t4t 6w7w8w 4s5s6s 9s9s'},
 {n:'Sanshoku (urutan sama 3 suit)',f:2,d:'Urutan angka yang sama di ketiga suit.',h:'3w4w5w 3t4t5t 3s4s5s 7w8w9w EE'},
 {n:'Ittsu (1 sampai 9 satu suit)',f:2,d:'Urutan 123, 456, 789 dari satu suit.',h:'1t2t3t 4t5t6t 7t8t9t 5s6s7s WW'},
 {n:'Chiitoitsu (tujuh pasang)',f:2,d:'Tujuh pasang berbeda.',h:'1w1w 4w4w 3t3t 8t8t 2s2s EE CC'},
 {n:'Toitoi (semua pung)',f:2,d:'Empat pung dan satu pasang.',h:'2w2w2w 5t5t5t 8s8s8s EEE 9w9w'},
 {n:'Honitsu (setengah warna)',f:3,d:'Satu suit dicampur honor.',h:'1t2t3t 5t5t5t 7t8t9t CCC WW'},
 {n:'Chinitsu (satu warna)',f:6,d:'Semua tile dari satu suit.',h:'1s2s3s 3s4s5s 6s6s6s 7s8s9s 9s9s'},
 {n:'Daisangen (tiga naga besar)',f:13,d:'Yakuman.',h:'CCC FFF PPP 2s3s4s 7w7w'},
 {n:'Kokushi musou (tiga belas yatim)',f:13,d:'Yakuman.',h:'1w9w1t9t1s9s ESWN CFP 1w'}],
 menang:[],trad:[]};
// Traditional Chinese-Style Mah Jong: poin dasar (p) dan double (2× tiap item).
const TRP=[
 {id:'mj',n:'Mah Jong (khusus pemenang)',p:20,max:1},
 {id:'ps0',n:'Pung simples (2 sampai 8) terbuka',p:2,max:4},{id:'ps1',n:'Pung simples tertutup',p:4,max:4},
 {id:'pt0',n:'Pung terminal/honor terbuka',p:4,max:4},{id:'pt1',n:'Pung terminal/honor tertutup',p:8,max:4},
 {id:'ks0',n:'Kong simples terbuka',p:8,max:4},{id:'ks1',n:'Kong simples tertutup',p:16,max:4},
 {id:'kt0',n:'Kong terminal/honor terbuka',p:16,max:4},{id:'kt1',n:'Kong terminal/honor tertutup',p:32,max:4},
 {id:'pr',n:'Pasangan angin sendiri, naga, atau angin ronde',p:2,max:1},
 {id:'fl',n:'Bunga',p:4,max:4},{id:'se',n:'Musim',p:4,max:4}];
const TRD=[
 {id:'d1',n:'Mah Jong semua chow',max:1},{id:'d2',n:'Mah Jong tanpa chow',max:1},{id:'d3',n:'Mah Jong tertutup',max:1},
 {id:'d4',n:'Pung/kong angin sendiri',max:1},{id:'d5',n:'Pung/kong angin ronde',max:1},{id:'d6',n:'Pung/kong naga (per set)',max:3},
 {id:'d7',n:'Semua pung/kong 1 dan 9',max:1},{id:'d8',n:'Semua pung/kong honor',max:1},{id:'d9',n:'Pung/kong 1, 9 dan honor saja',max:1},
 {id:'d10',n:'Satu suit (dengan atau tanpa honor)',max:1},{id:'d11',n:'Bunga atau musim sendiri (per ubin)',max:2},{id:'d12',n:'Bouquet: 4 bunga atau 4 musim (per set)',max:2}];
const tCalc=()=>{const base=TRP.reduce((a,c)=>a+(tQ[c.id]||0)*c.p,0),dbl=TRD.reduce((a,c)=>a+(tQ[c.id]||0),0);return {base,dbl,tot:base*2**dbl}};
const fam=()=>rule==='sederhana'||rule==='hk'?'hk':rule;
const UNIT={hk:'fan',tw:'poin',riichi:'han',menang:'',orama:'poin',trad:'poin'};
const rP=h=>h>=13?32000:h>=11?24000:h>=8?16000:h>=6?12000:h>=5?8000:[0,1000,2000,3900,7700][h];
const toF=t=>rule==='riichi'?rP(t):t;
const ptsTxt=t=>rule==='sederhana'?(t*1000).toLocaleString('id-ID')+' poin':rule==='hk'?hkT(Math.min(t,10))+' poin':rule==='tw'?(t<5?'kurang dari minimal 5':'sah untuk menang'):rule==='riichi'?rP(t).toLocaleString('id-ID')+' poin':rule==='orama'?`zimo ${8*t} · hu ${6*t} skor`:'';
let cSel={},cP=0,cHow='zimo',cD=1,scanP=0,scanN=0,scanStr='',scanUnc=[],scanNote='',scanEv=null;
// Contoh tangan per aturan untuk mencoba tab Foto tile tanpa kamera. Dihitung oleh pengenal yang sama dengan foto asli.
const SCANS={hk:[['1t2t3t 5t5t5t 7t8t9t CCC WW f2',7],['2w2w2w 5t5t5t 8s8s8s EEE 9w9w',4],['1w2w3w 4t5t6t 7s8s9s 2w3w4w 5s5s',10]],
 tw:[['1t2t3t 4t5t6t 7t7t7t 8t8t8t CCC NN f1',9],['1w2w3w 4w5w6w 3t4t5t 6s7s8s 7t8t9t 2s2s',3]],
 trad:[['2w2w2w 5t5t5t 8s8s8s EEE 9w9w',4]],
 riichi:[['2w3w4w 5t6t7t 3s4s5s 6s6s6s 8t8t',5],['1t2t3t 5t5t5t 7t8t9t CCC WW',7]],
 menang:[['1w2w3w 5t5t5t 7s8s9s 3w4w5w 8t8t',2]],
 orama:[['1t2t3t 5t5t5t 7t8t9t FFF NN',7],['2w2w2w 5t5t5t 8s8s8s CCC 9w9w f1 g3',4],['1s2s3s 4sJ6s 7s7s7s 9s9s9s 2s2s',4]]};
const curScan=()=>{const L=SCANS[fam()];return L[(scanN-1+L.length)%L.length]};
/* ===== Pengenal tangan: kode tile -> pola tiap aturan. Hasilnya mengisi kalkulator Kombinasi, jadi angka Foto tile = angka Kombinasi ===== */
const TI=c=>/^\d[wts]$/.test(c)?'wts'.indexOf(c[1])*9+(+c[0]-1):27+'ESWNCFP'.indexOf(c);
const isH=i=>i>=27,isDr=i=>i>=31,isWd=i=>i>=27&&i<31,isTe=i=>i>=0&&i<27&&(i%9===0||i%9===8),isTH=i=>isH(i)||isTe(i),suitOf=i=>i>=0&&i<27?Math.floor(i/9):-1;
function parseHand(str){const H={fix:[],c:Array(34).fill(0),j:0,fl:{f:[],g:[]},n:0,open:false};
 (str||'').trim().split(/\s+/).filter(Boolean).forEach(g0=>{const op=g0[0]==='+',t=[];(g0.match(TILE_RE)||[]).forEach(x=>{if(x[0]==='f'||x[0]==='g')H.fl[x[0]].push(+x[1]);else t.push(x)});if(!t.length)return;
  const real=t.filter(x=>x!=='J').map(TI),jk=t.length-real.length,same=real.every(x=>x===real[0]),r=[...real].sort((a,b)=>a-b);let set=null;H.n+=t.length;if(op)H.open=true;
  if(t.length===4&&same)set={k:'kong',i:r.length?r[0]:-1,jk,op};
  else if(op&&t.length===3){if(same)set={k:'pung',i:r.length?r[0]:-1,jk,op};else if(r.every(x=>x<27&&suitOf(x)===suitOf(r[0]))&&new Set(r).size===r.length&&r[r.length-1]-r[0]<=2)set={k:'chow',i:Math.min(r[0],suitOf(r[0])*9+6),jk,op}}
  if(set)H.fix.push(set);else{real.forEach(x=>H.c[x]++);H.j+=jk}});
 return H}
function decomp(c0,j0,sN){const c=c0.slice(),out=[],sets=[];let j=j0,pair=null;
 const rec=()=>{if(out.length>300)return;const i=c.findIndex(x=>x>0);
  if(i<0){if(j!==(pair?0:2)+3*(sN-sets.length))return;const S=sets.slice();while(S.length<sN)S.push({k:'pung',i:-1,jk:3});out.push({sets:S,pair:pair||{i:-1,jk:2}});return}
  if(sets.length<sN){for(const r of[3,2,1])if(c[i]>=r&&j>=3-r){c[i]-=r;j-=3-r;sets.push({k:'pung',i,jk:3-r});rec();sets.pop();c[i]+=r;j+=3-r}
   if(i<27){const s9=Math.floor(i/9)*9;for(let st=Math.max(s9,i-2);st<=Math.min(i,s9+6);st++){let nj=0;const use=[];for(let q=st;q<st+3;q++){if(q>=i&&c[q]>0)use.push(q);else nj++}if(nj>j||nj>2)continue;use.forEach(q=>c[q]--);j-=nj;sets.push({k:'chow',i:st,jk:nj});rec();sets.pop();use.forEach(q=>c[q]++);j+=nj}}}
  if(!pair)for(const r of[2,1])if(c[i]>=r&&j>=2-r){c[i]-=r;j-=2-r;pair={i,jk:2-r};rec();pair=null;c[i]+=r;j+=2-r}};
 rec();return out}
const TH13=[0,8,9,17,18,26,27,28,29,30,31,32,33];
function handForms(H){const nk=H.fix.filter(x=>x.k==='kong').length,tot=H.n-nk,sT=tot===14?4:tot===17?5:0,F=[];
 if(sT&&H.fix.length<=sT)decomp(H.c,H.j,sT-H.fix.length).forEach(d=>F.push({form:'std',sets:[...H.fix,...d.sets.map(x=>({...x,op:false}))],pair:d.pair}));
 if(tot===14&&!H.fix.length){const odd=H.c.reduce((a,x)=>a+x%2,0);if(H.j>=odd&&(H.j-odd)%2===0)F.push({form:'7p',sets:[],pair:null});
  if(H.c.every((x,i)=>!x||TH13.includes(i))){const miss=TH13.filter(i=>!H.c[i]).length,ex=TH13.reduce((a,i)=>a+Math.max(0,H.c[i]-1),0);if(ex<=1&&H.c.every(x=>x<=2)&&H.j===1+miss-ex)F.push({form:'13o',sets:[],pair:null})}}
 return {F,tot}}
function feat(D,H,X){const S=D.sets,P=S.filter(x=>x.k!=='chow'),Ch=S.filter(x=>x.k==='chow'),real=[];H.c.forEach((n,i)=>{for(let k=0;k<n;k++)real.push(i)});
 H.fix.forEach(x=>{if(x.k==='chow')real.push(x.i,x.i+1,x.i+2);else if(x.i>=0)real.push(x.i,x.i,x.i)});
 const su=new Set(real.filter(i=>i<27).map(suitOf)),hasH=real.some(isH),seatT=27+X.seat,rwT=27+X.rw,pr=D.pair,std=D.form==='std',nT=n=>H.fl.f.concat(H.fl.g).filter(x=>x===n).length;
 const dr=su.size===1?[31,33,32][[...su][0]]:-1,hT=new Set(real.filter(isH));
 return {P,Ch,su,hasH,seatT,rwT,anyTH:real.some(isTH),allTH:real.length>0&&real.every(isTH),allH:real.length>0&&real.every(isH),allTe:real.length>0&&real.every(isTe),anyTe:real.some(isTe),
  dP:P.filter(x=>isDr(x.i)).length,wP:P.filter(x=>isWd(x.i)).length,seatP:P.some(x=>x.i===seatT),rwP:P.some(x=>x.i===rwT),pDr:!!pr&&isDr(pr.i),pWd:!!pr&&isWd(pr.i),
  closed:!H.open,full:su.size===1&&!hasH,half:su.size===1&&hasH,allP:std&&!Ch.length,allC:std&&Ch.length===S.length,
  ittsu:[0,1,2].some(q=>[0,3,6].every(o=>Ch.some(x=>x.i===q*9+o))),sanshoku:[0,1,2,3,4,5,6].some(n=>[0,1,2].every(q=>Ch.some(x=>x.i===q*9+n))),
  iipeikou:!H.open&&Ch.some((x,k)=>Ch.findIndex(y=>y.i===x.i)!==k),kongs:P.filter(x=>x.k==='kong').length,kO:P.filter(x=>x.k==='kong'&&x.op).length,kC:P.filter(x=>x.k==='kong'&&!x.op).length,
  cP:P.filter(x=>!x.op).length,jade:std&&dr>=0&&hT.size===1&&hT.has(dr)&&P.some(x=>x.i===dr),
  nine:std&&!H.open&&!H.j&&su.size===1&&!hasH&&(q=>H.c[q]>=3&&H.c[q+8]>=3&&[1,2,3,4,5,6,7].every(o=>H.c[q+o]>=1))([...su][0]*9),
  nF:H.fl.f.length+H.fl.g.length,seatFl:nT(X.seat+1)}}
function scoreD(D,H,X){const f=feat(D,H,X),fl=H.fl;
 if(rule==='orama'){const o={},B=(no,n=1)=>{if(n>0)o[no]=n},pr=D.pair;
  if(D.form==='13o')B(14);else if(D.form==='7p')B(7);else if(D.form==='std'){if(f.nine)B(15);if(f.kongs===4)B(16);
   if(f.allC&&pr&&!isDr(pr.i)&&pr.i!==f.seatT&&pr.i!==f.rwT)B(1);if(f.allP)B(2);if(f.ittsu)B(4);
   if(f.dP===3)B(9);else if(f.dP===2&&f.pDr)B(6);if(f.wP===4)B(13);else if(f.wP===3&&f.pWd)B(12);
   B(20,f.P.some(x=>x.i===31)?1:0);B(21,f.P.filter(x=>x.i===32||x.i===33).length);if(f.rwP)B(22);if(f.seatP)B(23);
   if(pr&&pr.i>=0&&pr.i<27&&(pr.i%9===1||pr.i%9===7))B(24);if(pr&&pr.i===-1)B(27);if(D.sets.some(x=>x.i===-1&&x.k!=='chow'))B(28)}
  if(D.form!=='none'){if(f.allH)B(10);else if(f.allTe)B(11);else if(f.allTH&&f.hasH&&f.anyTe)B(5);if(f.full)B(8);else if(f.half)B(3);if(f.closed)B(18)}
  if(H.j===4)B(29);if(f.nF===8)B(34);else{if(fl.f.length===4)B(33);else B(30,fl.f.length);if(fl.g.length===4)B(32);B(31,Math.min(2,f.seatFl))}
  if(!f.nF&&!f.hasH)B(35);return {o,jk:H.j}}
 if(rule==='trad'){const t={},T=(id,n=1)=>{if(n>0)t[id]=(t[id]||0)+n},pr=D.pair,ok=D.form!=='none';if(ok)T('mj');
  f.P.forEach(x=>{if(x.i<0)return;T((x.k==='kong'?'k':'p')+(isTH(x.i)?'t':'s')+(x.op?'0':'1'))});
  if(pr&&pr.i>=0&&(isDr(pr.i)||pr.i===f.seatT||pr.i===f.rwT))T('pr');T('fl',fl.f.length);T('se',fl.g.length);
  if(ok&&D.form==='std'){if(f.allC)T('d1');if(f.allP)T('d2')}if(ok&&f.closed)T('d3');
  if(f.seatP)T('d4');if(f.rwP)T('d5');T('d6',f.dP);
  if(f.allP&&f.P.every(x=>isTe(x.i)))T('d7');else if(f.allP&&f.allH)T('d8');else if(f.allP&&f.allTH)T('d9');
  if(f.su.size===1)T('d10');T('d11',Math.min(2,f.seatFl));T('d12',(fl.f.length===4)+(fl.g.length===4));return {t}}
 const L=COMBOS[fam()],c={},A=(p,n=1)=>{const i=L.findIndex(x=>x.n.startsWith(p));if(i>=0&&n>0)c[i]=Math.min(L[i].max||1,(c[i]||0)+n)};
 if(rule==='menang')return {c};
 if(fam()==='hk'){const lim=D.form==='13o'?'Tiga belas yatim':f.nine?'Sembilan pintu':f.dP===3?'Tiga naga besar':f.wP===4?'Empat angin besar':f.wP===3&&f.pWd?'Empat angin kecil':f.allH?'Semua honor':f.allP&&f.allTe?'Semua terminal':f.kongs===4?'Semua kong':f.allP&&f.closed&&X.zimo&&f.cP===4?'Harta tersembunyi':f.jade?'Naga giok':'';
  if(lim){A(lim);return {c}}
  if(D.form==='7p')A('Tujuh pasang');if(f.allC)A('Semua urutan');if(f.allP)A('Semua pung');
  if(f.dP===2&&f.pDr)A('Tiga naga kecil');else A('Pung/kong naga',f.dP);if(f.seatP)A('Pung/kong angin sendiri');if(f.rwP)A('Pung/kong angin ronde');
  if(f.full)A('Satu suit saja');else if(f.half)A('Satu suit dan honor');
  if(!f.nF)A('Tanpa bunga dan musim');if(fl.f.includes(X.seat+1))A('Bunga sesuai');if(fl.g.includes(X.seat+1))A('Musim sesuai');if(fl.f.length===4)A('Empat bunga lengkap');if(fl.g.length===4)A('Empat musim lengkap');
  if(X.zimo)A('Zimo');if(!Object.keys(c).length)A('Tangan campuran');return {c}}
 if(rule==='tw'){if(f.nF===8){A('Semua bunga');return {c}}
  A('Tiap ubin bunga',f.nF);A('Honor bernilai',f.dP+(f.seatP?1:0));
  if(f.allC&&!f.nF&&!f.hasH)A('Semua chow tanpa');else{if(f.allC)A('Semua chow dengan');if(!f.nF&&!f.hasH)A('Tanpa bunga dan tanpa honor');else{if(!f.nF)A('Tanpa bunga');if(!f.hasH)A('Tanpa honor')}}
  if(f.closed&&X.zimo)A('Tangan tertutup penuh');else{if(X.zimo)A('Zimo');if(f.closed)A('Tangan tertutup')}
  A('Kong terbuka',f.kO);A('Kong tertutup',f.kC);
  if(f.cP>=5)A('Lima pung tertutup');else if(f.cP===4)A('Empat pung tertutup');else if(f.cP===3)A('Tiga pung tertutup');else if(f.cP===2)A('Dua pung tertutup');
  if(f.ittsu)A('Urutan lurus');
  if(f.wP===4)A('Empat angin besar');else if(f.wP===3&&f.pWd)A('Empat angin kecil');else if(f.wP===3)A('Tiga angin besar');else if(f.wP===2&&f.pWd)A('Tiga angin kecil');
  if(f.dP===3)A('Tiga naga besar');else if(f.dP===2&&f.pDr)A('Tiga naga kecil');
  if(f.full)A('Satu suit penuh');else if(f.half)A('Setengah warna');if(f.allP)A('Semua pung');return {c}}
 if(rule==='riichi'){if(D.form==='13o'){A('Kokushi');return {c}}if(f.dP===3){A('Daisangen');return {c}}
  if(f.closed&&X.zimo)A('Menzen tsumo');if(!f.anyTH)A('Tanyao');
  if(f.closed&&f.allC&&D.pair&&!isDr(D.pair.i)&&D.pair.i!==f.seatT&&D.pair.i!==f.rwT)A('Pinfu');
  A('Yakuhai',f.dP+(f.seatP?1:0)+(f.rwP?1:0));if(f.iipeikou)A('Iipeikou');if(f.sanshoku)A('Sanshoku');if(f.ittsu)A('Ittsu');
  if(D.form==='7p')A('Chiitoitsu');if(f.allP)A('Toitoi');if(f.full)A('Chinitsu');else if(f.half)A('Honitsu');return {c}}
 return {c}}
const autoApply=S=>{if(rule==='orama'){oSel=S.o||{};oJk=S.jk||0}else if(rule==='trad')tQ=S.t||{};else cSel=S.c||{}};
const kTot=()=>rule==='orama'?oCalc().tot:rule==='trad'?tCalc().tot:Object.entries(cSel).reduce((a,[i,n])=>a+(COMBOS[fam()][i]?COMBOS[fam()][i].f*n:0),0);
const ctxX=()=>({zimo:cHow==='zimo',seat:seatW(cP),rw:roundWind()});
// Cari susunan set terbaik dari kode tile, isi kalkulator dengan pola yang ditemukan.
function evalScan(){const H=parseHand(scanStr),X=ctxX(),{F,tot}=handForms(H);let forms=F;
 if(!forms.length&&(rule==='trad'||(rule==='orama'&&(H.j===4||H.fl.f.length+H.fl.g.length===8)))){const ps=[];H.c.forEach((n,i)=>{if(n>=3)ps.push({k:'pung',i,jk:0,op:false})});forms=[{form:'none',sets:[...H.fix,...ps],pair:null}]}
 scanEv={ok:forms.length>0,win:F.length>0,tot,H};
 if(!forms.length){autoApply({jk:H.j});return}
 let best=null,bt=-1;forms.forEach(D=>{const S=scoreD(D,H,X);autoApply(S);const t=kTot();if(t>bt){bt=t;best=S}});autoApply(best)}
const shrinkImg=f=>new Promise((ok,no)=>{const im=new Image();im.onload=()=>{const k=Math.min(1,1600/Math.max(im.width,im.height)),cv=document.createElement('canvas');cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);ok(cv.toDataURL('image/jpeg',.85).split(',')[1])};im.onerror=()=>no(new Error('Foto tidak bisa dibuka'));im.src=URL.createObjectURL(f)});
const ruleSel=()=>`<label class="f" style="max-width:420px;margin:0"><span>Aturan skor</span><select id="ruleSel">${Object.entries(RULES).map(([k,x])=>`<option value="${k}" ${k===rule?'selected':''}>${x.n}</option>`).join('')}</select></label>`;
function winPanel(total,src){if(rule==='trad')return `<h2 style="margin-top:18px">Isi ke Papan skor</h2><p style="margin-top:0;color:var(--mut)">Skor tangan ini <b>${total}</b>. Pilih pemiliknya; angkanya terisi di kolom skor pemain itu di Papan skor.</p><div class="tabs">${players.map((p,i)=>`<button class="cat ${trPre[i]===total&&total?'on':''}" data-trf="${i}|${total}">${p}${trPre[i]?` · ${trPre[i]}`:''}</button>`).join('')}</div><p class="note">Hitung tangan tiap pemain bergantian, lalu simpan di Papan skor.</p>`;
 const r={w:cP,how:cHow,d:cHow==='buang'?cD:null,f:toF(total),dl:curDealer()},dl=deltas(r);
 return `<h2 style="margin-top:18px">Hitung untuk pemain</h2><div class="tabs" style="margin-bottom:10px">${players.map((p,i)=>`<button class="cat ${i===cP?'on':''}" data-cp="${i}">${p}</button>`).join('')}</div>
 <div class="row" style="flex-wrap:nowrap"><label class="f" style="flex:1"><span>Cara menang</span><select id="cHow"><option value="zimo" ${cHow==='zimo'?'selected':''}>Zimo</option><option value="buang" ${cHow==='buang'?'selected':''}>Dari buangan</option></select></label>
 ${cHow==='buang'?`<label class="f" style="flex:1"><span>Pembuang</span><select id="cD">${players.map((p,i)=>i===cP?'':`<option value="${i}" ${i===cD?'selected':''}>${p}</option>`).join('')}</select></label>`:''}</div>
 <table class="t2"><thead><tr><th>Pemain</th><th class="n">Perubahan poin</th></tr></thead><tbody>${players.map((p,i)=>`<tr><td>${p}${i===cP?' <span class="pill p-ok">menang</span>':''}${cHow==='buang'&&i===cD?' <span class="pill p-bad">membuang</span>':''}</td><td class="n"><b>${nf(dl[i])}</b></td></tr>`).join('')}</tbody></table>
 <button class="btn red" style="width:100%;margin-top:12px" data-save="${src}|${total}">Simpan sebagai ronde ${rounds.length+1}</button>
 <p class="note">Setelah disimpan, pilih pemain lain untuk menghitung tangan berikutnya. Semua ronde masuk ke Papan skor.</p>`}
const skKombOrama=()=>{const C=oCalc(),G=[...new Set(OR35.map(c=>c.g))],val=c=>c.fj!=null?`${c.fj} / ${c.f}`:`${c.f}`;
 const row=c=>{const b=C.bl.get(c.no),auto=c.auto,n=C.sel[c.no]||0,on=n>0&&!b;
  const ctl=auto?`<input type="checkbox" disabled ${on?'checked':''}>`:c.max?`<span class="qty"><button type="button" data-oq="${c.no}|-1" aria-label="Kurangi">−</button><b>${oSel[c.no]||0}</b><button type="button" data-oq="${c.no}|1" aria-label="Tambah">+</button></span>`:`<input type="checkbox" class="ocb" value="${c.no}" ${oSel[c.no]?'checked':''}>`;
  return `<label class="cbl" style="${b?'opacity:.5':''}">${c.max?'':ctl} <span style="flex:1">${c.no}. ${c.n}${auto?' <small style="color:var(--mut)">(otomatis)</small>':''}${b?`<br><small style="color:var(--mut)">tidak dijumlah dengan no. ${b}</small>`:''}</span>${c.max?ctl:''}<b style="min-width:34px;text-align:right">${on?'+'+(c.no===25?C.pv(c)*n:C.pv(c)*n):C.pv(c)}</b></label>`};
 return `<div class="card" style="margin-bottom:16px">${ruleSel()}<p style="margin:10px 0 0;color:var(--mut)">${RULES[rule].d}</p></div>
 <div class="grid g2"><div class="card"><h2>35 kombinasi Poin 108 <span class="code">S-03</span></h2><p style="margin-top:0;color:var(--mut)">Sumber: Panduan Ringkas Peraturan Poin 108 PB ORAMA, Versi Kejuaraan 2026. Dua angka (A / B) berarti A kalau ada joker di tangan, B kalau tanpa joker.</p>
 ${G.map(g=>`<h3 style="margin:18px 0 6px">${g}</h3>${OR35.filter(c=>c.g===g).map(c=>`<div class="combo"><div class="ch"><b>${c.no}. ${c.n} <small style="color:var(--mut);font-weight:500">${c.en}</small></b><div class="fan"><b>+${val(c)}</b>${c.fj!=null?'<small>dengan / tanpa joker</small>':''}</div></div>${c.d?`<small style="color:var(--mut)">${c.d}</small>`:''}${c.h?hand(c.h,-1,true):''}</div>`).join('')}`).join('')}
 <h3 style="margin:18px 0 6px">Poin langsung (walau tidak menang)</h3><div class="combo"><div class="ch"><b>Kuartet tertutup</b><div class="fan"><b>+6</b></div></div><small style="color:var(--mut)">Semua ubin kuartet didapat sendiri dari dinding.</small></div><div class="combo"><div class="ch"><b>Kuartet terbuka</b><div class="fan"><b>+3</b></div></div><small style="color:var(--mut)">Salah satu ubin didapat dari buangan pemain lain. Catat di Papan skor.</small></div></div>
 <div class="card" style="align-self:start"><h2>Kalkulator poin</h2><p style="margin-top:0;color:var(--mut)">Isi jumlah joker, lalu centang kombinasi di tangan pemenang. Aturan tidak dijumlah diterapkan otomatis.</p>
 <div class="price"><span><b>Joker di tangan</b> <small style="color:var(--mut)">(maks. 4)</small></span><span class="qty"><button type="button" data-ojk="-1" aria-label="Kurangi joker">−</button><b>${C.jk}</b><button type="button" data-ojk="1" aria-label="Tambah joker">+</button></span></div>
 ${G.map(g=>`<h3 style="margin:14px 0 4px;font-size:15px">${g}</h3>${OR35.filter(c=>c.g===g).map(row).join('')}`).join('')}
 <div class="price" style="margin-top:12px"><span>Total poin</span><b class="total">${C.tot} poin · ${C.tot<ORAMA_MIN&&!oramaPemula?'kurang dari minimal 5':'sah untuk Hu'}</b></div>
 <p class="note" style="margin-top:4px">${C.lines.map(([c,n,v])=>`${c.n}${n>1?' ×'+n:''} ${v}`).join(' + ')||'Belum ada kombinasi'}</p>
 ${winPanel(C.tot,'k')}</div></div>`};
const skKombTrad=()=>{const C=tCalc(),q=(c,dis)=>`<span class="qty"><button type="button" data-tq="${c.id}|-1" aria-label="Kurangi">−</button><b>${tQ[c.id]||0}</b><button type="button" data-tq="${c.id}|1" aria-label="Tambah">+</button></span>`;
 return `<div class="card" style="margin-bottom:16px">${ruleSel()}<p style="margin:10px 0 0;color:var(--mut)">${RULES[rule].d}</p></div>
 <div class="grid g2"><div class="card"><h2>Tabel skor Traditional Chinese <span class="code">S-03</span></h2><p style="margin-top:0;color:var(--mut)">Chow tidak pernah dapat poin. Set tertutup bernilai 2× set terbuka. Pasangan hanya dapat poin kalau angin sendiri, naga, atau angin ronde.</p>
 <table class="t2"><thead><tr><th>Poin</th><th class="n">Terbuka</th><th class="n">Tertutup</th></tr></thead><tbody><tr><td>Mah Jong</td><td class="n" colspan="2">20</td></tr><tr><td>Pung simples</td><td class="n">2</td><td class="n">4</td></tr><tr><td>Pung terminal / honor</td><td class="n">4</td><td class="n">8</td></tr><tr><td>Kong simples</td><td class="n">8</td><td class="n">16</td></tr><tr><td>Kong terminal / honor</td><td class="n">16</td><td class="n">32</td></tr><tr><td>Pasangan bernilai</td><td class="n" colspan="2">2</td></tr><tr><td>Tiap bunga / musim</td><td class="n" colspan="2">4</td></tr></tbody></table>
 <h3 style="margin:18px 0 6px">Double (skor × 2 per item)</h3>${TRD.map(c=>`<div class="price"><span>${c.n}</span><b>×2</b></div>`).join('')}
 ${hand('2w2w2w 5t5t5t 8s8s8s EEE 9w9w',-1,true)}<p class="note">Contoh: Mah Jong 20 + tiga pung simples tertutup 12 + pung angin sendiri tertutup 8 = 40, lalu double tanpa chow, tertutup, dan angin sendiri = 40 × 8 = 320.</p></div>
 <div class="card" style="align-self:start"><h2>Kalkulator skor tangan</h2><p style="margin-top:0;color:var(--mut)">Hitung untuk tiap pemain, termasuk yang kalah (tanpa poin Mah Jong).</p>
 <h3 style="margin:10px 0 4px;font-size:15px">Poin</h3>${TRP.map(c=>`<div class="price"><span>${c.n} <small style="color:var(--mut)">(${c.p})</small></span>${q(c)}</div>`).join('')}
 <h3 style="margin:14px 0 4px;font-size:15px">Double</h3>${TRD.map(c=>`<div class="price"><span>${c.n}</span>${q(c)}</div>`).join('')}
 <div class="price" style="margin-top:12px"><span>Skor tangan</span><b class="total">${C.base} × ${2**C.dbl} = ${C.tot}</b></div>
 <button type="button" class="btn ghost" style="width:100%;margin-top:8px" data-act="treset">Kosongkan kalkulator</button>
 ${winPanel(C.tot,'k')}</div></div>`};
const skKomb=()=>{if(rule==='orama')return skKombOrama();if(rule==='trad')return skKombTrad();const L=COMBOS[fam()],u=UNIT[fam()];
 if(!L.length)return `<div class="card"><div class="row" style="justify-content:space-between;align-items:end">${ruleSel()}</div><p>${RULES[rule].d}</p><table class="t2"><thead><tr><th>Kejadian</th><th class="n">Poin</th></tr></thead><tbody><tr><td>Menang zimo</td><td class="n">+3</td></tr><tr><td>Menang dari buangan</td><td class="n">+2</td></tr><tr><td>Pembuang</td><td class="n">-1</td></tr></tbody></table>${winPanel(0,'k')}</div>`;
 const tot=kTot();
 return `<div class="card" style="margin-bottom:16px">${ruleSel()}<p style="margin:10px 0 0;color:var(--mut)">${RULES[rule].d}${rule==='riichi'?' Poin di bawah adalah perkiraan ron pemain non-dealer dengan 30 fu.':''}</p></div>
 <div class="grid g2"><div class="card"><h2>Kombinasi tile · ${RULES[rule].n} <span class="code">S-03</span></h2>
 ${L.map(c=>`<div class="combo"><div class="ch"><b>${c.n}</b><div class="fan"><b>${c.f>=13&&rule==='riichi'?'Yakuman':c.f+' '+u}</b><small>${ptsTxt(c.f)}</small></div></div><small style="color:var(--mut)">${c.d}</small>${c.h?hand(c.h,-1,true):''}</div>`).join('')}</div>
 <div class="card" style="align-self:start"><h2>Kalkulator ${u}</h2><p style="margin-top:0;color:var(--mut)">Centang pola yang ada di tangan pemenang.</p>
 ${L.map((c,i)=>c.max?`<div class="cbl"><span style="flex:1">${c.n} <small style="color:var(--mut)">(${c.f} per item)</small></span><span class="qty"><button type="button" data-cq="${i}|-1" aria-label="Kurangi">−</button><b>${cSel[i]||0}</b><button type="button" data-cq="${i}|1" aria-label="Tambah">+</button></span></div>`:`<label class="cbl"><input type="checkbox" class="cb" value="${i}" ${cSel[i]?'checked':''}> <span style="flex:1">${c.n}</span><b>${c.f}</b></label>`).join('')}
 <div class="price" style="margin-top:8px"><span>Total ${u}</span><b class="total">${tot} ${u} · ${ptsTxt(tot)}</b></div>
 ${winPanel(tot,'k')}</div></div>`};
// Koreksi visual: ketuk tile hasil foto lalu pilih gantinya. tFix = posisi token, -2 = tambah tile, -1 = tutup.
let tFix=-1;
const scanTok=()=>scanStr.trim().split(/\s+/).filter(Boolean).map(g=>({op:g[0]==='+',t:g.match(TILE_RE)||[]}));
const scanJoin=G=>G.filter(g=>g.t.length).map(g=>(g.op?'+':'')+g.t.join('')).join(' ');
const fixHand=()=>{let k=0,u=0;return `<div class="hand lg">${scanTok().map(g=>`<span class="grp ${g.op?'op':''}">${g.t.map(c=>{const fl=/^[fg]/.test(c),lw=!fl&&scanUnc.includes(u);if(!fl)u++;const i=k++;return `<button type="button" class="tfx ${tFix===i?'on':''}" data-tfix="${i}" aria-label="Ganti tile">${tile(c,lw)}</button>`}).join('')}</span>`).join('')}<button type="button" class="tfx add ${tFix===-2?'on':''}" data-tfix="-2" aria-label="Tambah tile">+</button></div>`};
const PICK=[['Aksara','123456789'.split('').map(n=>n+'w')],['Bulatan','123456789'.split('').map(n=>n+'t')],['Bambu','123456789'.split('').map(n=>n+'s')],['Angin dan naga',['E','S','W','N','C','F','P']],['Joker dan bunga',['J','f1','f2','f3','f4','g1','g2','g3','g4']]];
const fixPicker=()=>tFix===-1?'':`<div class="card" style="margin:10px 0;padding:12px;background:var(--bg2,#f4f1ea)"><b>${tFix===-2?'Pilih tile yang ditambahkan':'Ganti dengan tile'}</b>${PICK.map(([n,L])=>`<div style="margin-top:8px"><small style="color:var(--mut)">${n}</small><div class="hand" style="margin:4px 0 0">${L.map(c=>`<button type="button" class="tfx" data-tpick="${c}" aria-label="Pilih">${tile(c)}</button>`).join('')}</div></div>`).join('')}<div class="row" style="margin-top:10px;gap:8px">${tFix>=0?'<button type="button" class="btn ghost" data-tpick="DEL">Hapus tile ini</button>':''}<button type="button" class="btn ghost" data-tpick="X">Batal</button></div></div>`;
const skFoto=()=>{const u=UNIT[fam()],X=ctxX(),E=scan==='done'?scanEv:null,tot=E?kTot():0,T=rule==='trad'?tCalc():null;
 const lines=!E?[]:rule==='orama'?oCalc().lines.map(([c,n,v])=>[`${c.no}. ${c.n}${n>1?' ×'+n:''}`,`${v} poin`]):rule==='trad'?TRP.filter(c=>tQ[c.id]).map(c=>[`${c.n}${tQ[c.id]>1?' ×'+tQ[c.id]:''}`,`${c.p*tQ[c.id]} poin`]).concat(TRD.filter(c=>tQ[c.id]).map(c=>[`${c.n}${tQ[c.id]>1?' ×'+tQ[c.id]:''}`,`×${2**tQ[c.id]}`])):Object.entries(cSel).filter(([,n])=>n>0).map(([i,n])=>{const c=COMBOS[fam()][i];return [`${c.n}${n>1?' ×'+n:''}`,`${c.f*n} ${u}`]});
 const nFl=E?E.H.fl.f.length+E.H.fl.g.length:0,TW=rule==='tw';
 return `<div class="card" style="margin-bottom:16px">${ruleSel()}</div><div class="grid g2"><div class="card"><h2>Foto tile di meja <span class="code">S-06</span></h2>
 <div class="tabs" style="margin-bottom:10px">${players.map((p,i)=>`<button class="cat ${i===scanP?'on':''}" data-scp="${i}">Tangan ${p}</button>`).join('')}</div>
 <p style="margin-top:0">Foto tile ${players[scanP]} dari atas. Susun berjajar, set yang sudah dibuka letakkan terpisah, bunga di ujung. Pastikan semua tile terlihat dan tidak silau.</p>
 <label class="drop"><input type="file" accept="image/*" capture="environment" id="tileImg"><span>${photoURL?`<img src="${sImg(photoURL)}" alt="Foto tile">`:`<b>Foto tangan ${players[scanP]}</b><br><small style="color:var(--mut)">Kamera HP terbuka otomatis di aplikasi Android</small>`}</span></label>
 <button class="btn ghost" style="width:100%" data-act="sample">Coba dengan contoh tangan</button>
</div>
 <div class="card"><h2>Hasil hitung · ${players[scanP]}</h2>${!scan?'<p style="color:var(--mut)">Belum ada foto. Tile yang terbaca dan skornya muncul di sini.</p>':scan==='proc'?'<p><b>Membaca tile dari foto...</b> Biasanya 10 sampai 30 detik.</p><div class="prog"><i style="width:60%"></i></div>':scan==='err'?`<p style="color:var(--red,#c8282d)"><b>${xe(scanNote)}</b></p><p style="color:var(--mut)">Foto ulang dari atas dengan cahaya cukup.</p>`:`
 <p style="margin:0">${E.H.n} tile${nFl?` dan ${nFl} bunga`:''} terbaca.${scanUnc.length?' Tile bergaris kuning kurang yakin.':''} Ketuk tile yang salah untuk menggantinya.</p>${fixHand()}${fixPicker()}
 ${scanNote?`<p class="note">${xe(scanNote)}</p>`:''}<p class="note" style="margin-top:0">Angin kursi ${W4[X.seat]} · angin ronde ${W4[X.rw]} · ${X.zimo?'zimo':'dari buangan'}</p>
 ${!E.ok?`<p style="color:var(--red,#c8282d)"><b>Tile belum membentuk tangan menang.</b> Terhitung ${E.tot} tile, butuh ${TW?'17 (16 tile + 1)':'14'} dengan susunan set dan sepasang. Ketuk tile untuk memperbaiki, tambah tile yang kurang, atau foto ulang.</p>`:`
 ${rule==='trad'&&!E.win?'<p class="note">Tangan belum lengkap, jadi dihitung sebagai pemain yang kalah (tanpa Mah Jong).</p>':''}
 ${lines.map(([n,v])=>`<div class="price"><span>${n}</span><b>${v}</b></div>`).join('')}
 <div class="price"><span>Total</span><b class="total">${rule==='trad'?`${T.base} × ${2**T.dbl} = ${tot}`:rule==='menang'?'Tangan sah untuk menang':rule==='orama'?`${tot} poin · ${tot<ORAMA_MIN&&!oramaPemula?'kurang dari minimal 5':'sah untuk Hu'}`:`${tot} ${u} · ${ptsTxt(tot)}`}</b></div>
 <button class="btn ghost" data-sk="kombinasi" style="margin-top:8px">Lihat atau ubah di Kombinasi</button>${winPanel(tot,'f')}`}`}
 <p class="note">Hasil foto langsung mengisi kalkulator di tab Kombinasi, jadi angkanya selalu sama. ${rule==='riichi'?'Deklarasi riichi, ':''}Cara dapat tile terakhir, tunggu tile, dan kejadian khusus lain tidak terlihat di foto; centang sendiri di tab Kombinasi.</p></div></div>`};
V.skor=()=>`<h1>Hitung skor mahjong <span class="code">S-01 sampai S-06</span></h1><p class="sub">${SKB&&SKB.d?'Sesi '+xe(SKB.d.meja):'Sesi Meja 1'} · ${players.map(xe).join(', ')}. Skor berupa angka poin saja, tanpa rupiah.</p>${SKB&&SKB.d?skBindCard():skBindCard()+seatCard()}
 <div class="tabs">${[['papan','Papan skor'],['kombinasi','Kombinasi & nilai'],['foto','Foto tile']].map(([k,l])=>`<button class="cat ${skTab===k?'on':''}" data-sk="${k}">${l}</button>`).join('')}</div>
 ${skTab==='papan'?skorPapan():skTab==='kombinasi'?skKomb():skFoto()}`;


V.beranda=()=>{const t=TEN.find(x=>x.id===curT),th=thOf(t),ac=th.acc||'#c8282d',RC=[th.bg,ac,'#6b4bb7','#1f7a5a'],GL=['中','發','東','西'];
 const steps=stOf(t);
 return `${heroHtml(t,th)}
 <div class="steps steps2">${steps.map(([h,p],k)=>`<div class="step rv" style="--d:${k};--sa:${RC[k%RC.length]}"><div class="sic">${svg(['user','cal','star'][k],24)}</div><div class="stx"><small class="sno">Langkah ${k+1}</small><h3>${xe(h)}</h3><p>${xe(p)}</p></div></div>`).join('')}</div>
 ${role()==='tamu'&&!member?`<div class="regline rv"><p><b>Belum punya akun?</b> Booking meja, pesan makanan, dan simpan skor butuh akun.</p><a href="#akun" class="btn red" style="text-decoration:none;flex:none">Buat akun</a></div>`:''}
 <div class="bsec"><h2 class="rv">Tarif meja <span class="code">P-01</span></h2><p class="sub rv">Per orang per jam, minimal ${minH} jam. VIP ber-AC dengan meja auto-shuffle.</p>
 <div class="rates">${typeRates().map(([a,[r,w]],k)=>{const c=RC[k%RC.length];return `<div class="rate rv" style="--d:${k};--rc:${c};--rk:${inkOn(c)}"><span class="gl">${GL[k%4]}</span><div class="ty">${xe(a)}</div><div class="pr">${rp(r)}<small> /jam</small></div><div class="wk">Akhir pekan ${rp(w)}</div></div>`}).join('')}</div></div>
 <div class="bsec bgrid"><div><h2 class="rv">Promo berlangsung <span class="code">P-07</span></h2><p class="sub rv">Potongan langsung masuk ke tagihan, tanpa kode.</p>
 ${HH.filter(r=>r.on).map((r,k)=>`<div class="ticket rv" style="--d:${k}"><span class="pct">${r.disc}%</span><b>${xe(r.n)}</b><span class="ds">${r.k==='member'?'Diskon F&B di kunjungan pertama untuk member baru.':`${r.from}.00 sampai ${r.to}.00, ${r.days.length===7?'setiap hari':r.days.map(x=>DN[x]).join(', ')}. Diskon tarif meja.`}</span></div>`).join('')||'<div class="ticket rv"><b>Belum ada promo</b></div>'}</div>
 <div><h2 class="rv">Meja hari ini</h2><p class="sub rv">Meja hijau bisa langsung dibooking.</p>
 <div class="mjg">${tables.map((x,k)=>{const f=x.st==='free',b=x.st==='book';const tag=f?'a':'div';return `<${tag} ${f?'href="#booking"':''} class="mj rv ${f?'free':''}" style="--d:${k%6}"><span class="dot ${f?'':b?'bk':'busy'}"></span><span><b>${xe(x.n)}</b><small>${f?'Kosong':b?'Dipesan '+x.at:'Sedang main'} · ${xe(x.type)}</small></span></${tag}>`}).join('')}</div></div></div>`};
const hours=['12','13','14','15','16','17','18','19','20','21','22','23'];
const bookings={0:[{id:'BK-101',t:'Meja 1',s:3,l:3,n:'Budi + 3',k:'main',dp:31500},{id:'W-01',t:'Meja 2',s:3.75,l:1,n:'Walk-in (Rudi)',k:'main'},{id:'BK-098',t:'Meja 3',s:0,l:2,n:'Andre K.',k:'selesai',dp:21000},
 {id:'BK-107',t:'Meja 2',s:4.75,l:3,n:'Sinta Wijaya',k:'dp',dp:31500,pl:4},{id:'BK-104',t:'Meja 4',s:7,l:3,n:'Dimas Pratama',k:'dp',dp:31500,pl:4},{id:'BK-099',t:'VIP 1',s:1.5,l:3,n:'Hendra + 3',k:'selesai',dp:54000},
 {id:'BK-105',t:'VIP 2',s:6,l:2,n:'Kevin T.',k:'dp',dp:36000,pl:4},{id:'BK-106',t:'Private',s:8,l:4,n:'Komunitas Bambu',k:'dp',dp:108000,pl:4},{id:'BK-108',t:'VIP 2',s:9,l:3,n:'Rina Andayani',k:'verif',dp:54000,kode:243,pl:4,via:'Transfer BCA',snd:'RINA ANDAYANI',made:4.3}],
 1:[{id:'BK-110',t:'Meja 2',s:2,l:2,n:'Yohan',k:'dp',dp:21000,pl:4},{id:'BK-111',t:'VIP 2',s:7,l:3,n:'Grup Arisan Melati',k:'dp',dp:54000,pl:4},{id:'BK-112',t:'Meja 1',s:1,l:3,n:'Lina S.',k:'dp',dp:31500,pl:3}]};
const isWk=d=>{const x=new Date(D0[0],D0[1],D0[2]+ +d).getDay();return x===0||x===6};
const dowOf=d=>new Date(D0[0],D0[1],D0[2]+ +d).getDay();
const rateFor=(t,d)=>isWk(d)?t.wk:t.rate;
let minH=2,dpPct=30,dpReq=true,svcPct=5,taxPct=10,bookPl=4,startPl=4,tarLog=[];
// Metode bayar di kasir: diatur admin di Meja & tarif (cfg.pay). Belum diatur = QRIS, Debit, Transfer (kasir cashless seperti sebelumnya).
const PAY_ALL=['Tunai','QRIS','Debit','Transfer'],PAY_DEF=['QRIS','Debit','Transfer'],PAY_NT={Tunai:'Uang tunai di laci, ada hitung kembalian',QRIS:'QRIS dinamis Midtrans atau gambar QRIS cafe',Debit:'Kartu debit lewat mesin EDC',Transfer:'Transfer ke rekening cafe'};
let payOn=PAY_DEF.slice();
const payNorm=v=>{const L=Array.isArray(v)?PAY_ALL.filter(m=>v.includes(m)):[];return L.length?L:PAY_DEF.slice()},payL=()=>payNorm(payOn),payD=()=>payL()[0];
const HH=[{n:'Happy hour siang',days:[1,2,3,4],from:13,to:16,disc:20,on:true},{n:'Tengah malam',days:[0,1,2,3,4,5,6],from:22,to:24,disc:10,on:false}];
const DN=['Min','Sen','Sel','Rab','Kam','Jum','Sab'];
function bkCalc(tn,hs,pl,d){const t=tables.find(x=>x.n===tn);if(!t||!hs.length)return{rate:0,sewa:0,disc:0,dp:0,hhN:''};const rate=rateFor(t,d),sewa=rate*hs.length*pl;let disc=0,hhN=[];
 HH.filter(r=>r.on&&r.k!=='member'&&r.days&&r.days.includes(dowOf(d))).forEach(r=>{const n=hs.filter(h=>12+h>=r.from&&12+h<r.to).length;if(n){disc+=Math.round(rate*pl*n*r.disc/100);hhN.push(`${r.n} ${r.disc}% (${n} jam)`)}});
 return{rate,sewa,disc,dp:dpReq?Math.round((sewa-disc)*dpPct/100/100)*100:0,hhN:hhN.join(', ')}}
Object.entries(bookings).forEach(([d,L])=>L.forEach(b=>{const t=tables.find(x=>x.n===b.t);b.pl=b.pl||4;b.rate=rateFor(t,d);if(b.dp)b.dp=Math.round(b.rate*b.l*b.pl*.3/100)*100}));
tables.forEach(t=>{if(t.el!=null||t.st==='book'){t.pl=t.pl||4;t.lockRate=t.rate;if(t.dp)t.dp=Math.round(t.rate*t.plan/60*t.pl*.3/100)*100}});
const typeRates=()=>{const m={};tables.forEach(t=>{if(!m[t.type])m[t.type]=[t.rate,t.wk];else{m[t.type][0]=Math.min(m[t.type][0],t.rate);m[t.type][1]=Math.min(m[t.type][1],t.wk)}});return Object.entries(m)};
let menuSel=1,recDraft=null;const MCATS=['Makanan','Minuman','Camilan','Paket'];const isPkg=m=>m&&m.c==='Paket';const rOf=m=>{const usePk=isPkg(m)&&m.pk&&m.pk.length,r=usePk?{}:{...((m&&m.r)||{})};if(usePk)m.pk.forEach(([id,q])=>{const x=menu.find(y=>y.id==id);if(x&&x!==m&&!isPkg(x))Object.entries(x.r||{}).forEach(([k,v])=>r[k]=(r[k]||0)+v*q)});return r};const mIni=m=>m.n.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();const mThumb=(m,sz=40)=>m.img?`<img src="${xe(m.img)}" alt="" class="mth" style="width:${sz}px;height:${sz}px">`:`<span class="mth ic" style="width:${sz}px;height:${sz}px;font-size:${Math.round(sz/2.8)}px">${mIni(m)}</span>`;const pkgList=m=>{if(!isPkg(m))return '';const ds=m.ds?`<span class="pkds">${xe(m.ds).replace(/\n/g,'<br>')}</span>`:'';if(!m.pk||!m.pk.length)return ds?`<span class="pkl">${ds}</span>`:'';const L=m.pk.map(([id,q])=>{const x=menu.find(y=>y.id==id);return x?`<span class="pki">${mThumb(x,28)}<span>${q>1?q+'× ':''}${xe(x.n)}</span></span>`:''}).join('');return (L||ds)?`<span class="pkl">${ds}${L?`<small>Isi paket:</small>${L}`:''}</span>`:''};
const readDraft=()=>{if(recDraft)recDraft.r=recDraft.r.map((x,j)=>{const b=$('#rb-'+j),q=$('#rq-'+j);return b?[b.value,+q.value||0]:x});{const e=$('#pkDs');if(e&&recDraft)recDraft.ds=e.value}if(recDraft&&recDraft.pk)recDraft.pk=recDraft.pk.map((x,j)=>{const b=$('#pkb-'+j),q=$('#pkq-'+j);return b?[+b.value,Math.max(1,+q.value||1)]:x})};
V.hargamenu=()=>`<h1>Harga menu <span class="code">A-05</span></h1><p class="sub">Ubah nama, kategori, dan harga jual, atau tambah menu baru. Harga baru langsung tampil di halaman pesan.</p>
 <form class="card scroll" id="menuF"><table class="t2 stack"><thead><tr><th>Nama menu</th><th>Kategori</th><th>Harga jual</th><th class="n">HPP</th><th class="n">Margin</th><th></th></tr></thead><tbody>
 ${menu.map((x,i)=>{const h=hpp(x);return `<tr><td><div class="row" style="flex-wrap:nowrap;gap:8px;align-items:center">${mThumb(x,40)}<input class="tin tl" id="mn-${i}" value="${x.n.replace(/"/g,'&quot;')}" required></div>${pkgList(x)}</td><td><select class="tin tl" id="mc-${i}">${MCATS.map(c=>`<option ${c===x.c?'selected':''}>${c}</option>`).join('')}</select></td>
 <td><input class="tin" type="number" step="500" min="0" inputmode="numeric" id="mp-${i}" value="${x.p}"></td><td class="n">${rp(h)}</td><td class="n">${x.p?Math.round((1-h/x.p)*100):0}%</td><td><button type="button" class="btn ghost" style="padding:6px 12px;min-height:38px" data-mres="${x.id}">${isPkg(x)?'Isi paket & foto':'Resep & foto'}</button>${stCanEd()?` <button type="button" class="btn ghost" style="padding:6px 12px;min-height:38px;color:var(--red,#c62828)" data-delask="m|${x.id}">Hapus</button>`:''}</td></tr>`}).join('')}</tbody></table>
 <div class="row" style="margin-top:12px"><button type="button" class="btn ghost" data-act="addmenu">+ Tambah menu</button><button class="btn red">Simpan harga menu</button></div></form>`;
V.resep=()=>{if(!menu.length)return `<h1>Resep menu <span class="code">G-04</span></h1><p class="sub">Atur takaran bahan per porsi. Resep dipakai untuk memotong stok gudang otomatis setiap ada pesanan.</p>
 <div class="card row" style="align-items:center;gap:10px;margin-bottom:14px;padding:14px 18px"><div style="flex:1;min-width:220px"><b>Upload resep dari Excel</b><div style="font-size:13px;color:var(--mut)">Isi template, lalu upload. Menu dan bahan yang belum ada otomatis dibuat. Bisa .xlsx atau .csv.</div></div><button type="button" class="btn ghost" data-act="rtpl">Unduh template</button><label class="btn red" style="cursor:pointer;margin:0">Upload file Excel<input type="file" id="recFile" accept=".xlsx,.csv" style="display:none"></label></div>
 <div class="card" style="max-width:640px"><h2>Belum ada menu</h2><p style="color:var(--mut)">Upload resep dari Excel di atas, atau tambah menu satu per satu.</p><div class="row" style="gap:8px"><button type="button" class="btn red" data-act="newmenu">+ Menu baru</button><a class="btn ghost" style="text-decoration:none" href="#hargamenu">Buka Harga menu</a></div></div>`;const m=menu.find(x=>x.id===menuSel)||menu[0];if(!recDraft||recDraft.id!==m.id)recDraft={id:m.id,r:Object.entries(m.r),pk:(m.pk||[]).map(x=>[...x]),ds:m.ds||''};
 const h=recDraft.r.reduce((a,[k,v])=>a+v*(stock[k]?stock[k].c:0),0);
 return `<h1>Resep menu <span class="code">G-04</span></h1><p class="sub">Atur takaran bahan per porsi. Resep dipakai untuk memotong stok gudang otomatis setiap ada pesanan.</p>
 <div class="card row" style="align-items:center;gap:10px;margin-bottom:14px;padding:14px 18px"><div style="flex:1;min-width:220px"><b>Upload resep dari Excel</b><div style="font-size:13px;color:var(--mut)">Isi template, lalu upload. Data dicek dulu di pratinjau sebelum disimpan. Bisa .xlsx atau .csv.</div></div><button type="button" class="btn ghost" data-act="rtpl">Unduh template</button><label class="btn red" style="cursor:pointer;margin:0">Upload file Excel<input type="file" id="recFile" accept=".xlsx,.csv" style="display:none"></label></div>
 <div class="rsp">${rsList(m)}<div class="rsp-main">${rsHead(m)}
 ${isPkg(m)?`<div class="card"><h2>Isi paket · ${xe(m.n)}</h2><p style="margin-top:0;color:var(--mut)">Paket tidak memakai bahan langsung. Tambahkan menu yang sudah ada beserta jumlahnya. HPP paket dihitung dari HPP menu isinya, dan stok bahan terpotong sesuai resep masing-masing menu. Pelanggan melihat isi paket beserta foto, tanpa harga per item.</p>
 <label class="f"><span>Deskripsi paket <small style="color:var(--mut);font-weight:500">(tampil ke pelanggan di halaman pesan)</small></span><textarea id="pkDs" class="tin tl" rows="3" maxlength="400" placeholder="Contoh: Main 3 jam untuk 4 orang, gratis 4 minuman dan 2 camilan pilihan.">${xe(recDraft.ds||'')}</textarea></label>
 ${recDraft.pk.length?'':'<p style="color:var(--mut)">Belum ada menu di paket ini. Tekan + Tambah menu.</p>'}
 ${recDraft.pk.map(([id,q],j)=>`<div class="row" style="flex-wrap:nowrap;gap:6px;margin-bottom:8px">${mThumb(menu.find(x=>x.id==id)||{n:'?'},40)}<select class="tin tl rch" id="pkb-${j}" style="flex:2">${menu.filter(x=>!isPkg(x)).map(x=>`<option value="${x.id}" ${x.id==id?'selected':''}>${xe(x.n)}</option>`).join('')}</select><input class="tin rch" type="number" min="1" id="pkq-${j}" value="${q}" style="flex:none;width:70px" aria-label="Jumlah"><button type="button" class="btn ghost" style="padding:6px 10px;min-height:40px" data-pkdel="${j}">Hapus</button></div>`).join('')}
 ${(()=>{const hp=recDraft.pk.reduce((a,[id,q])=>{const x=menu.find(y=>y.id==id);return a+(x?hpp(x)*q:0)},0);return `<div class="price" style="margin-top:12px"><span>HPP paket (dari menu isi)</span><b>${rp(hp)}</b></div><div class="price"><span>Harga jual paket (diatur di Harga menu)</span><b>${rp(m.p)}</b></div><div class="price"><span>Margin</span><b class="total" style="color:var(--ok)">${m.p?Math.round((1-hp/m.p)*100):0}%</b></div>`})()}
 <div class="row" style="margin-top:12px"><button type="button" class="btn ghost" data-act="pkadd">+ Tambah menu</button><button type="button" class="btn red" data-act="rsave">Simpan isi paket</button>${stCanEd()&&(m.pk||[]).length?`<button type="button" class="btn ghost" style="color:var(--red,#c62828)" data-delask="r|${m.id}">Kosongkan isi paket</button>`:''}</div></div>`:''}
 ${isPkg(m)?'':`<div class="card"><h2>Resep · ${m.n}</h2><p style="margin-top:0;color:var(--mut)">Takaran bahan untuk 1 porsi.</p>
 ${recDraft.r.length?'':'<p style="color:var(--mut)">Belum ada bahan. Tambahkan bahan agar stok terpotong otomatis.</p>'}
 ${recDraft.r.map(([k,v],j)=>`<div class="rsr"><select class="tin tl rch" id="rb-${j}" style="flex:2">${Object.entries(stock).map(([sk,st])=>`<option value="${sk}" ${sk===k?'selected':''}>${st.n}</option>`).join('')}<option value="__new">+ Tambah bahan baru…</option></select><button type="button" class="btn ghost" style="padding:6px 10px;min-height:40px" data-bedit="rb-${j}" title="Ubah nama bahan">Ubah</button><input class="tin rch" type="number" min="0" id="rq-${j}" value="${v}" style="flex:1"><span style="width:34px;color:var(--mut)">${stock[k]?stock[k].u:''}</span><button type="button" class="btn ghost" style="padding:6px 10px;min-height:40px" data-rdel="${j}">Hapus</button></div>`).join('')}
 <button type="button" class="btn ghost" data-act="radd">+ Tambah bahan</button>
 <div class="price" style="margin-top:12px"><span>HPP per porsi</span><b id="rsHpp">${rp(h)}</b></div><div class="price"><span>Harga jual (diatur di Harga menu)</span><b>${rp(m.p)}</b></div>
 <div class="price"><span>Margin</span><b class="total" id="rsMg" style="color:var(--ok)">${m.p?Math.round((1-h/m.p)*100):0}%</b></div>
 <button type="button" class="btn red" style="width:100%" data-act="rsave">Simpan resep</button>${stCanEd()&&Object.keys(m.r||{}).length?`<button type="button" class="btn ghost" style="width:100%;margin-top:8px;color:var(--red,#c62828)" data-delask="r|${m.id}">Hapus resep menu ini</button>`:''}</div>`}
 </div></div>
 ${bahanEditor()}`};

V.tarif=()=>`<h1>Atur tarif meja <span class="code">A-02</span></h1><p class="sub">Tarif dihitung per jam per orang. Perubahan berlaku untuk booking dan meja yang dibuka setelah disimpan. Booking yang DP-nya sudah dibayar tetap memakai tarif saat booking.</p>${mejaNote()}
 <form id="tarF"><div class="grid g2"><div class="card scroll"><h2>Meja, tipe & tarif</h2><datalist id="tipeL">${[...new Set(tables.map(t=>t.type))].map(x=>`<option value="${x}">`).join('')}</datalist><table class="t2 stack"><thead><tr><th>Nama meja</th><th>Tipe</th><th>Hari biasa /jam/orang</th><th>Akhir pekan /jam/orang</th>${mjU()?'<th></th>':''}</tr></thead><tbody>
 ${tables.map((t,i)=>`<tr><td><input class="tin tl" id="tn-${i}" value="${t.n}" required></td><td><select class="tin tl" id="tt-${i}">${tyList().map(x=>`<option ${x===t.type?'selected':''}>${xe(x)}</option>`).join('')}<option value="__new">+ Tipe baru...</option></select></td><td><input class="tin" type="number" step="500" min="0" inputmode="numeric" id="tr-${i}" value="${t.rate}"></td><td><input class="tin" type="number" step="500" min="0" inputmode="numeric" id="tw-${i}" value="${t.wk}"></td>${mjU()?`<td><button type="button" class="btn ghost sm" data-mjdel="${i}">Hapus</button></td>`:''}</tr>`).join('')}</tbody></table>${mjU()?'<button type="button" class="btn ghost" style="margin-top:10px" data-act="mjadd">+ Tambah meja</button>':''}
 <div id="tyBox" style="margin-top:18px;padding:14px;border:1px solid var(--line);border-radius:12px"><h2 style="margin-top:0">Tipe meja</h2><p style="color:var(--mut);margin-top:0;font-size:14px">Buat daftar tipe sesuai cafe ini, lalu pilih tipe untuk tiap meja di tabel. Ganti nama tipe otomatis mengubah semua meja dengan tipe itu. Kalau dua tipe diberi nama sama, keduanya digabung.</p>${tyList().map((x,j)=>{const n=tables.filter(t=>t.type===x).length;return `<div class="row" style="flex-wrap:nowrap;gap:6px;margin-bottom:8px;align-items:center"><input class="tin tl" id="ty-${j}" value="${xe(x)}" style="flex:1;min-width:0"><small style="flex:none;color:var(--mut);width:54px">${n} meja</small><button type="button" class="btn ghost sm" style="flex:none" data-tydel="${j}">Hapus</button></div>`}).join('')}<div class="row" style="flex-wrap:nowrap;gap:6px"><input class="tin tl" id="tyNew" placeholder="Ketik tipe baru, contoh: VIP Smoking" style="flex:1;min-width:0"><button type="button" class="btn ghost sm" style="flex:none" data-act="tyadd">+ Tambah tipe</button></div><button type="button" class="btn red" style="margin-top:10px" data-act="tysave">Simpan nama tipe</button></div></div>
 <div class="grid" style="align-content:start"><div class="card"><h2>Aturan booking</h2>
 <div class="row" style="flex-wrap:nowrap"><label class="f" style="flex:1"><span>Minimal lama main</span><select id="minH">${[1,2,3].map(h=>`<option value="${h}" ${h===minH?'selected':''}>${h} jam</option>`).join('')}</select></label>
 <label class="f" style="flex:1"><span>DP booking (%)</span><input id="dpPct" type="number" min="10" max="100" step="5" value="${dpPct}" inputmode="numeric"></label></div>
 <label class="cbl" style="margin-top:6px"><input type="checkbox" id="dpReq" ${dpReq?'checked':''} ${dpEd()?'':'disabled'}> <span><b>Wajib DP</b> untuk setiap booking</span></label>
 <p class="note" style="margin:4px 0 0">${dpReq?`Dicentang: setiap booking harus membayar DP ${dpPct}% dulu. Slot ditahan 30 menit sampai DP dibayar.`:'Tidak dicentang: booking langsung terkonfirmasi tanpa DP, semua tagihan dibayar di kasir.'}${dpEd()?'':' Hanya admin dan owner yang bisa mengubah pilihan ini.'}</p></div>
 <div class="card"><h2>Service charge & pajak</h2><p style="margin-top:0;color:var(--mut);font-size:14px">Dipakai di tagihan kasir, struk, dan laporan keuangan. Isi 0 kalau tidak dipungut.</p><div class="row" style="flex-wrap:nowrap"><label class="f" style="flex:1"><span>Service charge (%)</span><input id="svcPct" type="number" min="0" max="30" step="0.5" value="${svcPct}" inputmode="decimal" ${svEd()?'':'disabled'}></label>
 <label class="f" style="flex:1"><span>Pajak PB1 (%)</span><input id="taxPct" type="number" min="0" max="30" step="0.5" value="${taxPct}" inputmode="decimal" ${svEd()?'':'disabled'}></label></div><p class="note" style="margin:0">Pajak dihitung dari subtotal ditambah service, sesuai aturan PB1.${svEd()?'':' Hanya admin dan supervisor yang bisa mengubah angka ini.'}</p></div>
 <div class="card" id="payBox"><h2>Metode pembayaran di kasir</h2><p style="margin-top:0;color:var(--mut);font-size:14px">Centang metode yang diterima cafe ini. Kasir, pisah tagihan, dan jual paket jam hanya menampilkan metode yang dicentang.</p>${PAY_ALL.map((m,k)=>`<label class="cbl" style="margin-top:6px"><input type="checkbox" id="pay_${m}" ${payL().includes(m)?'checked':''} ${dpEd()?'':'disabled'}> <span>${k+1}. <b>${m==='Tunai'?'Tunai / cash':m}</b><br><small style="color:var(--mut)">${PAY_NT[m]}</small></span></label>`).join('')}<p class="note" style="margin:6px 0 0">Minimal satu metode. ${payL().includes('Tunai')?'Tunai aktif: saat tutup shift, uang di laci harus sama dengan modal awal ditambah penjualan tunai.':'Tunai tidak aktif: kasir cashless, uang di laci harus sama dengan modal awal.'}${dpEd()?'':' Hanya admin dan owner yang bisa mengubah pilihan ini.'}</p></div>
 <div class="card"><h2>Promo</h2><p style="margin-top:0;color:var(--mut);font-size:14px">Happy hour, promo jam tertentu, dan promo member baru sekarang diatur di halaman Promo.</p><a class="btn ghost" style="text-decoration:none" href="#promo">Buka pengaturan promo</a></div>
 <div class="card"><h2>Contoh hitungan</h2>${typeRates().map(([ty,[r,w]])=>`<div class="price"><span>${ty} · 3 jam × 4 orang</span><b>${rp(r*12)}<br><small style="color:var(--mut)">akhir pekan ${rp(w*12)}</small></b></div>`).join('')}</div>
 <button class="btn red">Simpan tarif</button>
 ${tarLog.length?`<div class="card"><h2>Riwayat perubahan</h2>${tarLog.map(x=>`<div class="price"><span>${x.msg}</span><b>${x.at}</b></div>`).join('')}</div>`:''}</div></div></form>`;

const occ=(d,t,i)=>(bookings[d]||[]).some(b=>b.t===t&&b.k!=='batal'&&i<b.s+b.l&&i+1>b.s);
const clock=h=>{const m=Math.round((12+h)*60);return String(Math.floor(m/60)).padStart(2,'0')+'.'+String(m%60).padStart(2,'0')};
const jamOf=()=>{const t=tOf(curT),j=(t&&t.jam)||{};return {o:j.o??12,c:j.c??24,days:j.days||[0,1,2,3,4,5,6]}},p2h=h=>String(h).padStart(2,'0')+'.00',HI=()=>{const j=jamOf();return Array.from({length:Math.max(1,j.c-j.o)},(_,k)=>j.o-12+k)},tlP=x=>{const j=jamOf();return Math.max(0,Math.min(100,(x-(j.o-12))/(j.c-j.o)*100))},TLX=()=>{const j=jamOf(),sp=j.c-j.o;return [0,.25,.5,.75,1].map(f=>p2h(Math.round(j.o+sp*f)))},jamL=()=>{const j=jamOf();return p2h(j.o)+' - '+p2h(j.c)},hariL=()=>{const j=jamOf();return j.days.length===7?'buka setiap hari':'buka '+[1,2,3,4,5,6,0].filter(d=>j.days.includes(d)).map(d=>DN[d]).join(', ')};
const nowH=()=>{const d=new Date();if(CLOUD)return d.getHours()+d.getMinutes()/60-12;return 4.6+(Date.now()-T0)/36e5};
const bookingPub=()=>{const d=[...Array(10)].map((_,i)=>{const x=new Date(D0[0],D0[1],D0[2]+i);return{w:x.toLocaleDateString('id-ID',{weekday:'short'}),d:x.getDate(),m:x.toLocaleDateString('id-ID',{month:'short'})}});
 const t=bookSel&&tables.find(x=>x.n===bookSel.t);const dur=bookSel?bookSel.h.length:0;
 const C=bkCalc(t?t.n:'',bookSel?bookSel.h:[],bookPl,dayI),sewa=C.sewa,dp=C.dp;
 const K={main:'Sedang main',dp:'Terkonfirmasi (DP lunas)',selesai:'Selesai'};
 return `<h1>Jadwal & booking meja <span class="code">P-04</span></h1><p class="sub">Pilih tanggal, lalu ketuk jam yang kosong. Ketuk beberapa jam berurutan untuk durasi lebih lama.</p>
 <div class="days">${d.map((x,i)=>`<button class="day ${i===dayI?'on':''}" data-day="${i}">${x.w}<b>${x.d}</b>${x.m}</button>`).join('')}</div>
 <div class="card" style="margin-bottom:16px"><h2>Jadwal pemakaian per meja</h2>
 <div class="tlax"><span></span><div>${TLX().map(x=>`<span>${x}</span>`).join('')}</div></div>
 ${tables.map(tb=>{const L=(bookings[dayI]||[]).filter(b=>b.t===tb.n&&b.k!=='batal').sort((a,b)=>a.s-b.s);return `<div class="tl"><div class="tln"><b>${tb.n}</b><small>${tb.type} · ${L.length?L.length+' sesi':'kosong seharian'}</small></div>
 <div><div class="tlt">${dayI===0?`<i class="now" style="left:${tlP(nowH())}%"></i>`:''}${L.map(b=>`<div class="blk ${b.k}" style="left:${tlP(b.s)}%;width:${b.l/(jamOf().c-jamOf().o)*100}%" title="${clock(b.s)}-${clock(b.s+b.l)} ${xe(b.n)}"><b>${clock(b.s)}-${clock(b.s+b.l)}</b> ${xe(b.n)}</div>`).join('')}</div>
 <div class="tll">${L.length?L.map(b=>`${clock(b.s)}-${clock(b.s+b.l)} · ${xe(b.n)} · ${K[b.k]}`).join('<br>'):'Belum ada booking'}</div></div></div>`}).join('')}
 <div class="legend"><span><i style="background:var(--felt2)"></i>Sedang main</span><span><i style="background:var(--red)"></i>Booking terkonfirmasi</span><span><i style="background:#8d8676"></i>Selesai</span>${dayI===0?'<span><i style="background:#e9b949;width:4px"></i>Jam sekarang</span>':''}</div></div>
 <div class="grid g2"><div class="card sched"><h2>Pilih jam kosong</h2>${jamOf().days.includes(dowOf(dayI))?'':'<p class="note">Cafe tutup di hari ini. Pilih tanggal lain.</p>'}<table><thead><tr><th>Meja</th>${HI().map(i=>`<th>${p2h(12+i)}</th>`).join('')}</tr></thead><tbody>
 ${tables.map(tb=>`<tr><th>${tb.n}<br><small style="font-weight:400">${rp(rateFor(tb,dayI))}/org</small></th>${HI().map(i=>{const b=occ(dayI,tb.n,i)||(dayI===0&&i+.5<nowH())||!jamOf().days.includes(dowOf(dayI)),s=bookSel&&bookSel.t===tb.n&&bookSel.h.includes(i);return`<td><button class="slot ${b?'bk':''} ${s?'sel':''}" ${b?'disabled aria-label="Tidak tersedia"':`aria-label="${tb.n} jam ${p2h(12+i)}"`} data-slot="${tb.n}|${i}"></button></td>`}).join('')}</tr>`).join('')}
 </tbody></table><div class="legend"><span><i style="background:light-dark(#e4f1ea,#17302a)"></i>Kosong</span><span><i style="background:light-dark(#d4cbbb,#3a3a33)"></i>Terisi / sudah lewat</span><span><i style="background:var(--red)"></i>Pilihan kamu</span></div></div>
 <form class="card sum" id="bookF"><h2>Form booking</h2>
 <div class="price"><span>Meja</span><b>${t?t.n+' · '+t.type:'Belum dipilih'}</b></div>
 <div class="price"><span>Waktu</span><b>${dur?`${clock(bookSel.h[0])} sampai ${clock(bookSel.h[dur-1]+1)} (${dur} jam)`:'-'}</b></div>
 <label class="f" style="margin-top:12px"><span>Nama pemesan</span><input id="bkN" required maxlength="60" ${role()==='tamu'&&member?`value="${xe(member.nama||'')}" readonly`:'placeholder="Nama pelanggan"'}></label>
 <label class="f"><span>Nomor WhatsApp</span><input id="bkH" ${role()==='tamu'?'required':''} inputmode="tel" maxlength="20" ${role()==='tamu'&&member&&member.hp?`value="${xe(member.hp)}"`:'placeholder="0812 3456 7890"'}></label>
 <label class="f"><span>Jumlah pemain</span><select id="bkPl">${[4,3,2].map(n=>`<option value="${n}" ${n===bookPl?'selected':''}>${n} orang</option>`).join('')}</select></label>
 <div class="price"><span>Tarif ${t?(isWk(dayI)?'akhir pekan':'hari biasa'):''}</span><b>${t?rp(C.rate)+' /jam/orang':'-'}</b></div>
 <div class="price"><span>Sewa meja${dur?` (${rp(C.rate)} × ${dur} jam × ${bookPl} orang)`:''}</span><b>${rp(sewa)}</b></div>
 <div class="price"><span>Tarif khusus${C.hhN?` · ${C.hhN}`:''}</span><b>${C.disc?'-'+rp(C.disc):rp(0)}</b></div>
 <div class="price"><span>Total sewa</span><b>${rp(sewa-C.disc)}</b></div>
 ${dpReq?`<div class="price"><span>DP wajib ${dpPct}%</span><b class="total">${rp(dp)}</b></div>
 <p class="note" style="margin-top:6px">Slot ditahan 30 menit. Kalau DP belum dibayar, booking batal otomatis. Sisa tagihan dibayar di kasir.</p>`:`<div class="price"><span>DP</span><b class="total">Tanpa DP</b></div>
 <p class="note" style="margin-top:6px">Booking langsung terkonfirmasi. Seluruh tagihan dibayar di kasir saat datang.</p>`}
 <button class="btn red" style="width:100%;margin-top:6px" ${dur<minH?'disabled':''}>${dur<minH?'Pilih minimal '+minH+' jam':'Lanjut booking'}</button></form></div>`};

const dayLbl=d=>{const x=new Date(D0[0],D0[1],D0[2]+ +d);return x.toLocaleDateString('id-ID',{weekday:'short',day:'numeric',month:'short'})};
const KL={bayar:['Menunggu bayar DP','p-warn'],verif:['Menunggu verifikasi','p-warn'],tolak:['Bukti ditolak','p-bad'],main:['Sedang main','p-ok'],dp:['Belum datang','p-info'],hadir:['Sudah datang','p-ok'],selesai:['Selesai','p-mut'],batal:['Batal','p-bad']};
let bkF='aktif',moveId=null;
const allBk=()=>Object.entries(bookings).flatMap(([d,L])=>L.filter(b=>!/^W-/.test(b.id)).map(b=>({b,d:+d})));
const findBk=id=>allBk().find(x=>x.b.id===id);
const conflict=(d,t,b)=>(bookings[d]||[]).some(o=>o.id!==b.id&&o.t===t&&o.k!=='selesai'&&o.k!=='batal'&&b.s<o.s+o.l&&b.s+b.l>o.s);
const busyNow=(d,t,b)=>{if(d!==0)return false;const tb=tables.find(x=>x.n===t);if(!tb||!(tb.st==='play'||tb.st==='bill'))return false;const endH=tb.st==='play'?nowH()+Math.max(remain(tb),0)/60:nowH()+.25;return b.s<endH};
const userBk=nama=>allBk().filter(x=>x.b.n===nama);
const userBkHtml=nama=>{const L=userBk(nama);return (L.length?L.map(({b,d})=>`<div class="price"><span>${b.t} · ${dayLbl(d)}<br><small style="color:var(--mut)">${clock(b.s)} sampai ${clock(b.s+b.l)} · ${b.dp?'DP '+rp(b.dp)+(b.k==='bayar'?' belum dibayar':b.k==='verif'?' sedang dicek':b.k==='tolak'?' ditolak':' lunas'):'Tanpa DP'}</small>${b.from?`<br><span class="pill p-warn">Meja dipindah dari ${b.from}</span>`:''}${b.k==='bayar'||b.k==='tolak'?`<br><button class="btn red" style="padding:6px 12px;margin-top:6px;min-height:36px" data-redp="${b.id}">${b.k==='tolak'?'Upload ulang bukti':'Bayar DP'}</button>`:''}</span><b><span class="pill ${KL[b.k][1]}">${KL[b.k][0]}</span></b></div>`).join(''):'')+`<div class="price"><span>VIP 2 · Sab 21 Nov<br><small style="color:var(--mut)">15.00 sampai 18.00</small></span><b><span class="pill p-mut">Selesai</span></b></div>`};
const staffBk=()=>{const L=allBk().filter(({b})=>bkF==='semua'||['bayar','verif','tolak','dp','hadir'].includes(b.k)).sort((a,c)=>a.d-c.d||a.b.s-c.b.s);const mv=moveId&&findBk(moveId);
 return `<div class="tabs">${[['aktif','Belum selesai'],['semua','Semua booking']].map(([k,l])=>`<button class="cat ${bkF===k?'on':''}" data-bkf="${k}">${l}</button>`).join('')}</div>
 <div class="card scroll"><table class="t2 stack"><thead><tr><th>Waktu</th><th>Pemesan</th><th>Meja</th><th class="n">DP</th><th>Status</th><th>Aksi</th></tr></thead><tbody>
 ${L.map(({b,d})=>{const busy=(b.k==='dp'||b.k==='hadir')&&busyNow(d,b.t,b);return `<tr><td><b>${dayLbl(d)}</b><br>${clock(b.s)} sampai ${clock(b.s+b.l)}</td><td>${xe(b.n)}${b.hp?`<br><small style="color:var(--mut)">${xe(b.hp)}</small>`:''}<br><small style="color:var(--mut)">${b.id} · ${b.pl||4} pemain</small></td>
 <td><b>${b.t}</b>${b.from?`<br><small style="color:var(--mut)">dari ${b.from}</small>`:''}${busy?'<br><span class="pill p-warn">Meja masih dipakai</span>':''}</td><td class="n">${b.dp?rp(b.dp):'Tanpa DP'}</td><td><span class="pill ${KL[b.k][1]}">${KL[b.k][0]}</span></td>
 <td>${b.k==='bayar'||b.k==='tolak'||b.k==='verif'?`<div class="row" style="gap:6px">${b.k==='verif'?`<a class="btn ghost" style="padding:8px 12px;text-decoration:none" href="#verif">Cek bukti</a>`:`<button class="btn red" style="padding:8px 12px" data-redp="${b.id}">Terima DP</button>`}<button class="btn ghost" style="padding:8px 12px;color:var(--red,#c62828)" data-bkcancel="${b.id}">Cancel booking</button></div>`:b.k==='dp'||b.k==='hadir'?`<div class="row" style="gap:6px">${b.k==='dp'&&d===0?`<button class="btn" style="padding:8px 12px" data-cf="${b.id}">Konfirmasi datang</button>`:''}<button class="btn ghost" style="padding:8px 12px" data-mvopen="${b.id}">Ubah meja</button></div>`:'-'}</td></tr>`}).join('')}</tbody></table></div>
 ${mv?`<div class="grid g2" style="margin-top:16px"><div class="card"><h2>Ubah meja · ${mv.b.n} <span class="code">K-11</span></h2><p style="margin-top:0">${mv.b.id} · ${dayLbl(mv.d)}, ${clock(mv.b.s)} sampai ${clock(mv.b.s+mv.b.l)} · sekarang di <b>${mv.b.t}</b></p>
 <label class="f"><span>Alasan pindah</span><select id="mvWhy"><option>Meja booking masih dipakai (perpanjangan waktu)</option><option>Permintaan pelanggan</option><option>Meja sedang diperbaiki</option></select></label>
 <div class="mvg">${tables.filter(t=>t.n!==mv.b.t).map(t=>{const c=conflict(mv.d,t.n,mv.b),u=busyNow(mv.d,t.n,mv.b),ok=!c&&!u;return `<button class="tb ${ok?'':'dis'}" ${ok?`data-mv="${t.n}"`:'disabled'}><strong>${t.n}</strong><small>${t.type} · ${rp(t.rate)}/jam/org</small>${ok?'<span class="pill p-ok">Tersedia</span>':`<span class="pill p-bad">${u?'Sedang dipakai':'Sudah dibooking'}</span>`}</button>`}).join('')}</div>
 <p class="note">Selisih tarif kalau pindah ke tipe meja lain dihitung otomatis di tagihan.</p><button class="btn ghost" data-act="mvclose">Batal</button></div>
 <div class="card"><h2>Yang dilihat ${mv.b.n.split(' ')[0]} di akunnya</h2><p style="margin-top:0;color:var(--mut)">Booking saya (P-06). Perubahan meja langsung tampil di sini dan notifikasi dikirim ke email.</p>${userBkHtml(mv.b.n)}</div></div>`:''}`};
let dpFor=null,dpM='Transfer',proofTmp='',notifs={},bkSeq=120,lastOk=[];
const REK=[['BCA','123 456 7890'],['Mandiri','137 000 888 9999'],['BRI','0345 01 000123 30 1']];
const rekOf=()=>{const t=tOf(curT),L=((t&&t.rek)||[]).filter(r=>r&&r.no);return L.length?L.map(r=>[r.b,r.no,r.an]):(CLOUD?[]:REK.map(([b,n])=>[b,n,'PT Cafe Mahjong Indonesia']))},qrOk=()=>!CLOUD||!!(tOf(curT)||{}).qris,qrisImg=()=>{const t=tOf(curT);return t&&t.qris?`<img src="${xe(t.qris)}" alt="QRIS ${xe(t.n)}" style="width:200px;max-width:48%;border-radius:10px;background:#fff">`:''};
const dpAmt=b=>(b.dp||0)+(b.kode||0);
const pushN=(nama,t,msg)=>{(notifs[nama]=notifs[nama]||[]).unshift({t,msg,at:hhmm(Date.now()),read:false})};
const sampleProof=b=>`<svg viewBox="0 0 220 300" class="proof" role="img" aria-label="Contoh bukti transfer"><rect width="220" height="300" rx="14" fill="#fff"/><rect width="220" height="56" rx="14" fill="#1a4f9c"/><rect y="40" width="220" height="16" fill="#1a4f9c"/>
 <text x="110" y="34" text-anchor="middle" fill="#fff" font-size="15" font-weight="700" font-family="sans-serif">m-Banking</text><circle cx="110" cy="92" r="20" fill="#1f7a4d"/><path d="M100 92l7 7 13-14" stroke="#fff" stroke-width="4" fill="none"/>
 <text x="110" y="136" text-anchor="middle" font-size="14" font-weight="700" fill="#111" font-family="sans-serif">Transfer Berhasil</text><text x="110" y="164" text-anchor="middle" font-size="20" font-weight="800" fill="#111" font-family="sans-serif">${rp(dpAmt(b))}</text>
 ${[['Ke','BCA 123 456 7890'],['Nama','CAFE MAHJONG'],['Dari',b.snd||'-'],['Tanggal','26/11/2026 16.21'],['Ref','TRF2611'+b.id.slice(3)]].map(([k,v],i)=>`<text x="18" y="${196+i*20}" font-size="11" fill="#666" font-family="sans-serif">${k}</text><text x="202" y="${196+i*20}" text-anchor="end" font-size="11" fill="#111" font-family="sans-serif">${v}</text>`).join('')}</svg>`;
const steps=b=>{const S=[['Booking dibuat',1],['Bukti diunggah',['verif','dp','hadir','selesai'].includes(b.k)],['Dicek supervisor',['dp','hadir','selesai'].includes(b.k)],['Booking valid',['dp','hadir','selesai'].includes(b.k)]];return `<ol class="steps">${S.map(([l,ok])=>`<li class="${ok?'ok':''}">${l}</li>`).join('')}</ol>`};
const dpPage=()=>{const x=findBk(dpFor);if(!x){dpFor=null;return bookingPub()}const b=x.b,amt=dpAmt(b),stf=role()!=='tamu';
 const head=`<h1>Bayar DP booking <span class="code">P-05</span></h1><p class="sub">${b.id} · ${b.t} · ${dayLbl(x.d)}, ${clock(b.s)} sampai ${clock(b.s+b.l)}</p>${steps(b)}`;
 if(b.k!=='bayar'&&b.k!=='tolak'&&!b.dp)return `<h1>Booking terkonfirmasi <span class="code">P-05</span></h1><p class="sub">${b.id} · ${b.t} · ${dayLbl(x.d)}, ${clock(b.s)} sampai ${clock(b.s+b.l)}</p><div class="card" style="max-width:640px"><h2>Booking tanpa DP</h2><p>Meja sudah dipesan atas nama <b>${xe(b.n)}</b>. Seluruh tagihan dibayar di kasir saat datang.${stf?'':' Tunjukkan kode booking saat datang.'}</p><div class="row">${stf?'':'<a href="#bookingsaya" class="btn" style="text-decoration:none">Lihat Booking saya</a>'}<button class="btn ghost" data-act="dpclose">Kembali ke jadwal</button></div></div>`;
 if(b.k!=='bayar'&&b.k!=='tolak')return head+`<div class="card" style="max-width:640px"><h2>${b.k==='verif'?'Bukti terkirim, menunggu verifikasi':'Booking valid'}</h2><p>${b.k==='verif'?'Supervisor sedang mencocokkan bukti dengan mutasi rekening. Kamu akan menerima notifikasi di akun dan email setelah booking dinyatakan valid.':'DP sudah diverifikasi. Tunjukkan kode booking saat datang ke kasir.'}</p><div class="row"><a href="#akun" class="btn" style="text-decoration:none">Lihat Booking saya</a><button class="btn ghost" data-act="dpclose">Kembali ke jadwal</button></div></div>`;
 return head+(b.k==='tolak'?`<div class="alert" style="background:light-dark(#fbdcdc,#3e1616)"><div><b style="color:var(--redt,var(--red))">Bukti sebelumnya ditolak:</b> ${b.why}. Silakan unggah ulang bukti yang benar.</div></div>`:'')+`<div class="grid g2"><div class="card"><h2>Total yang harus dibayar</h2><div class="total" style="font-size:clamp(30px,4vw,40px)">${rp(amt)}</div>
 <p style="margin:4px 0 14px;color:var(--mut)">DP ${rp(b.dp)} + kode unik ${b.kode}. Transfer persis sampai 3 digit terakhir agar mudah dicocokkan. Bayar sebelum ${clock(b.made+.5)} atau slot dilepas.</p>
 <div class="tabs">${['Transfer',...(qrOk()?['QRIS']:[])].map(m=>`<button class="cat ${dpM===m?'on':''}" data-dpm="${m}">${m==='Transfer'?'Transfer bank':'QRIS'}</button>`).join('')}</div>
 ${dpM==='Transfer'||!qrOk()?(rekOf().length?rekOf().map(([bk,no,an])=>`<div class="price"><span><b>${bk}</b><br><span style="font-size:20px;font-weight:800;font-variant-numeric:tabular-nums">${no}</span><br><small style="color:var(--mut)">a.n. ${xe(an||'-')}</small></span><button class="btn ghost" data-copy="${no.replace(/ /g,'')}">Salin</button></div>`).join(''):'<p class="note">'+(stf?'Nomor rekening cafe belum diisi. Admin bisa mengisinya di Profil cafe.':'Cafe belum mengisi nomor rekening. Hubungi cafe')+((tOf(curT)||{}).telp?' di '+xe(tOf(curT).telp):'')+' untuk cara bayar DP.</p>')
 :`<div class="row" style="align-items:center">${qrisImg()||QR}<p style="flex:1;margin:0">Scan dengan m-banking atau e-wallet. Nama merchant: <b>${xe(((tOf(curT)||{}).n||'CAFE MAHJONG').toUpperCase())}</b>. ${CLOUD?'Masukkan nominal '+rp(amt)+' persis.':'Nominal '+rp(amt)+' terisi otomatis.'} Setelah bayar, unggah tangkapan layar bukti di sebelah.</p></div>`}</div>
 <form class="card" id="upF"><h2>Upload bukti pembayaran</h2>
 <label class="drop"><input type="file" accept="image/*" id="upImg"><span>${proofTmp?(proofTmp==='demo'?'<b>Contoh bukti transfer dipilih</b><br><small style="color:var(--mut)">Tekan Kirim bukti untuk lanjut</small>':`<img src="${sImg(proofTmp)}" alt="Bukti transfer">`):'<b>Pilih foto atau screenshot bukti</b><br><small style="color:var(--mut)">JPG atau PNG, maks. 5 MB</small>'}</span></label>
 <label class="f"><span>${dpM==='Transfer'?'Bank pengirim':'Aplikasi pembayaran'}</span><select id="upBank">${(dpM==='Transfer'?['BCA','Mandiri','BRI','BNI','Lainnya']:['GoPay','OVO','DANA','ShopeePay','m-banking']).map(o=>`<option>${o}</option>`).join('')}</select></label>
 <label class="f"><span>Nama pemilik rekening / akun</span><input id="upNm" required value="${b.n.toUpperCase()}"></label>
 <button class="btn red" style="width:100%">Kirim bukti untuk diverifikasi</button>
 <button type="button" class="btn ghost" style="width:100%;margin-top:8px;color:var(--red,#c62828)" data-bkcancel="${b.id}">Cancel booking</button>
 <p class="note">${stf?'Booking dari staf juga harus disertai bukti transfer. Booking baru terkonfirmasi setelah supervisor mencocokkan bukti dengan mutasi rekening di halaman Verifikasi DP.':'Supervisor akan mengecek keaslian bukti dan nominal yang masuk ke rekening. Notifikasi dikirim ke akun dan email kamu setelah booking dinyatakan valid.'}</p></form></div>`};
V.verif=()=>{const P=allBk().filter(({b})=>b.k==='verif');
 return `<h1>Verifikasi DP <span class="code">K-12</span></h1><p class="sub">${P.length?P.length+' bukti menunggu dicek.':'Tidak ada bukti yang menunggu.'} Cocokkan bukti dengan mutasi rekening sebelum menyetujui booking.</p>
 ${P.map(({b,d})=>`<div class="card vcard"><div class="vimg">${b.proof?`<img src="${sImg(b.proof)}" alt="Bukti dari ${xe(b.n)}">`:sampleProof(b)}</div>
 <div><h2>${xe(b.n)} <span class="code">${b.id}</span></h2>
 <div class="price"><span>Booking</span><b>${b.t} · ${dayLbl(d)}, ${clock(b.s)} sampai ${clock(b.s+b.l)}</b></div>
 <div class="price"><span>Tagihan DP (dengan kode unik ${b.kode})</span><b class="total">${rp(dpAmt(b))}</b></div>
 <div class="price"><span>Metode · pengirim</span><b>${xe(b.via||'-')} · ${xe(b.snd||'-')}</b></div>
 <label class="f" style="margin-top:12px"><span>Nominal yang masuk di mutasi rekening</span><input id="vin-${b.id}" type="number" inputmode="numeric" placeholder="Ketik sesuai mutasi"></label>
 ${['Bukti asli, tidak ada tanda edit','Nama pengirim sesuai','Dana sudah masuk di mutasi rekening'].map((l,i)=>`<label class="cbl"><input type="checkbox" class="vck-${b.id}"> <span>${l}</span></label>`).join('')}
 <div class="row" style="margin-top:12px"><button class="btn" data-vok="${b.id}">Valid, konfirmasi booking</button><select id="why-${b.id}" style="min-height:44px;border-radius:10px;border:1px solid var(--line);background:var(--bg);padding:0 10px"><option>Nominal tidak sesuai</option><option>Dana belum masuk rekening</option><option>Bukti tidak jelas atau terindikasi edit</option></select><button class="btn ghost" data-vno="${b.id}">Tolak</button></div></div></div>`).join('')}
 ${lastOk.length?`<div class="card" style="margin-top:16px"><h2>Baru saja dicek</h2>${lastOk.map(x=>`<div class="price"><span>${x.id} · ${xe(x.n)}</span><b><span class="pill ${x.ok?'p-ok':'p-bad'}">${x.ok?'Valid':'Ditolak'}</span> ${x.at}</b></div>`).join('')}</div>`:''}`};

V.booking=()=>dpFor&&findBk(dpFor)?dpPage():role()==='tamu'?bookingPub():`<h1>Booking pelanggan <span class="code">K-10</span></h1><p class="sub">Semua booking dari pengguna. Konfirmasi saat pelanggan datang, atau pindahkan meja kalau meja yang dibooking masih dipakai.</p>${staffBk()}
 <h2 style="margin:28px 0 12px;font-size:22px">Jadwal & booking baru</h2>${bookingPub().replace(/^<h1>[\s\S]*?<\/p>/,'')}`;
const QR=(()=>{let r='',x=7;for(let i=0;i<21;i++)for(let j=0;j<21;j++){x=(x*1103515245+12345)&0x7fffffff;const fin=(i<7&&j<7)||(i<7&&j>13)||(i>13&&j<7);const on=fin?((i%14===0||i%14===6||j%14===0||j%14===6||(i%14>1&&i%14<5&&j%14>1&&j%14<5))):(x>>16)%2;if(on)r+=`<rect x="${j}" y="${i}" width="1" height="1"/>`}return `<svg viewBox="-1 -1 23 23" width="150" height="150" style="background:#fff;border-radius:8px"><g fill="#111">${r}</g></svg>`})();
let payM='QRIS',cashIn=0,splitN=0,parts=[],splitA={};
// Pisah tagihan: sewa meja (setelah promo jam khusus dan DP) dibagi rata ke semua orang. Tiap porsi F&B
// dipilih dibayar oleh orang yang mana. Diskon member F&B, service, dan pajak ikut proporsional.
const spKey=(x,r)=>r+'|'+x[0]+'|'+x[2];
function spUnits(tb){const U=[];(tb.fb||[]).forEach((x,r)=>{const k=spKey(x,r),q=Math.max(0,Math.round(+x[1]||0));let a=splitA[k]||[];if(a.length!==q){a=a.slice(0,q);while(a.length<q)a.push(-1);splitA[k]=a}a.forEach((p,j)=>U.push({r,k,j,n:x[0],pr:+x[2]||0,q,p}))});return U}
function spCalc(tb,b){const n=splitN,U=spUnits(tb),ok=p=>p>=0&&p<n,left=U.filter(u=>!ok(u.p)).length,fd=Array(n).fill(0),its=Array.from({length:n},()=>({}));
 U.forEach(u=>{if(ok(u.p)){fd[u.p]+=u.pr;its[u.p][u.n]=(its[u.p][u.n]||0)+1}});
 const mej0=(b.sewa-b.hh-(b.pj||0)-(b.bs||0))/n,b0=b.sewa-b.hh-(b.pj||0)-(b.bs||0)+b.f-b.mb-(b.bf||0),base=b0-(b.vp||0),kv=b0>0?base/b0:1,mej=mej0*kv,ex=b.sv+b.tax,
  pre=fd.map(f=>{const bi=(mej0+f-(b.f?f/b.f*(b.mb+(b.bf||0)):0))*kv,x=base?bi/base*ex:ex/n;return{bi,x,tot:bi+x}});
 let dp=pre.map(()=>b.dp/n);if(pre.some((x,i)=>x.tot<dp[i])){const sm=pre.reduce((a,x)=>a+x.tot,0);dp=pre.map(x=>sm?b.dp*x.tot/sm:b.dp/n)}
 const raw=pre.map((x,i)=>x.tot-dp[i]),amt=raw.map((v,i)=>parts[i]&&parts[i].paid&&parts[i].amt!=null?parts[i].amt:Math.max(0,Math.round(v/100)*100)),open=amt.map((_,i)=>i).filter(i=>!(parts[i]&&parts[i].paid));
 if(open.length&&!left){const last=open[open.length-1];amt[last]=Math.max(0,b.tot-amt.reduce((a,v,i)=>i===last?a:a+v,0))}
 const itxt=its.map(o=>Object.entries(o).map(([nm,q])=>(q>1?q+'× ':'')+nm).join(', '));
 return{U,left,amt,itxt,its,mej:Math.round(mej-b.dp/n),fd,x:pre.map(p=>Math.round(p.x)),dp:dp.map(Math.round)}}
const spLbl=()=>'Pisah tagihan '+parts.length+' orang';
function spDone(t){const m=spLbl()+' ('+[...new Set(parts.map(p=>p.m))].join(', ')+')';receipt(t,m);recSale(t,m);freeTable(t)}
const payBody=(m,amt,idx='')=>m==='Tunai'?`<label class="f"><span>Uang diterima</span><input id="cashIn${idx}" type="number" inputmode="numeric" value="${idx===''?cashIn||'':(parts[idx]&&parts[idx].cash)||''}" placeholder="0"></label>
 <div class="row" style="gap:6px;margin:-4px 0 10px">${[amt,Math.ceil(amt/50000)*50000,Math.ceil(amt/100000)*100000+ (Math.ceil(amt/100000)*100000===amt?100000:0)].filter((v,i,a)=>a.indexOf(v)===i).map(v=>`<button class="cat" data-cash="${v}${idx!==''?'|'+idx:''}">${v===amt?'Uang pas':rp(v)}</button>`).join('')}</div>
 ${(()=>{const c=idx===''?cashIn:(+(parts[idx]||{}).cash||0);return `<div class="price"><span>Kembalian</span><b class="total" id="kembali${idx}">${c&&c>=amt?rp(c-amt):'-'}</b></div>`})()}`
 :m==='Debit'?`<div class="row" style="flex-wrap:nowrap"><label class="f" style="flex:1"><span>Mesin EDC</span><select><option>BCA</option><option>Mandiri</option><option>BRI</option><option>BNI</option></select></label><label class="f" style="flex:1"><span>No. approval</span><input inputmode="numeric" placeholder="6 digit"></label></div>`
 :m==='QRIS'?qzBox(amt,idx)
 :`<p style="margin:0">${rekOf().length?'Transfer ke '+rekOf().map(([b,n,a])=>xe(b+' '+n+' a.n. '+a)).join(' atau '):'Transfer ke rekening cafe'}. Cek mutasi sebelum menekan proses.</p>`;
function payPanel(tb,b){if(shNeed()&&!shOpen())return `<h2 style="margin-top:16px">Bayar <span class="code">K-04</span></h2><div class="shlock"><b>Shift kas belum dibuka</b><p style="margin:4px 0 10px">Buka shift dulu supaya pembayaran ini masuk laporan kas shift kamu.</p><button type="button" class="btn red" data-sh="opendlg">Buka shift</button></div>`;if(!payL().includes(payM))payM=payD();parts.forEach(p=>{if(!p.paid&&!payL().includes(p.m))p.m=payD()});const n=splitN,S=n?spCalc(tb,b):null,anyPaid=parts.some(p=>p.paid),lk=p=>!!(parts[p]&&parts[p].paid);
 return `<h2 style="margin-top:16px">Bayar <span class="code">K-04</span></h2>
 <label class="cbl"><input type="checkbox" id="splitT" ${n?'checked':''}> <span style="flex:1"><b>Pisah tagihan</b> · meja dibagi rata, F&B sesuai pesanan tiap orang</span></label>
 ${n?`<label class="f" style="margin-top:10px"><span>Jumlah orang</span><select id="splitN" ${anyPaid?'disabled':''}>${[2,3,4,5,6].map(k=>`<option ${k===n?'selected':''}>${k}</option>`).join('')}</select></label>
 ${(()=>{if(!S.U.length)return '<p class="note" style="margin:6px 0 0">Tidak ada pesanan F&B. Tagihan meja dibagi rata.</p>';
  const ch=(r,j,cur)=>Array.from({length:n},(_,p)=>`<button type="button" class="cat ${cur===p?'on':''}" data-sa="${r}|${j}|${p}" aria-label="Orang ${p+1}" ${lk(p)||(cur>=0&&lk(cur))?'disabled':''}>${p+1}</button>`).join('');
  return `<div class="spf"><b>Pesanan F&B dibayar siapa?</b><p class="note" style="margin:2px 0 6px">Ketuk nomor orang di tiap pesanan.${S.left?` <b style="color:var(--red)">Masih ${S.left} porsi belum dipilih.</b>`:' Semua pesanan sudah dibagi.'}</p>
  ${tb.fb.map((x,r)=>{const a=splitA[spKey(x,r)]||[],q=a.length;if(!q)return '';const all=a.every(p=>p===a[0])?a[0]:-1;
   return q===1?`<div class="spr"><span>${xe(x[0])}<br><small>${rp(x[2])}</small></span><span class="spc">${ch(r,0,a[0])}</span></div>`
   :`<div class="spr"><span>${q}× ${xe(x[0])}<br><small>${rp(x[2])} per porsi · ketuk untuk semua porsi</small></span><span class="spc">${ch(r,'all',all)}</span></div>${a.map((p,j)=>`<div class="spr sub"><span>Porsi ${j+1}</span><span class="spc">${ch(r,j,p)}</span></div>`).join('')}`}).join('')}</div>`})()}
 ${parts.map((p,i)=>{const amt=S.amt[i];return `<div class="part ${p.paid?'paid':''}"><div class="row" style="justify-content:space-between"><b>Orang ${i+1}${skOrang(tb,i)}</b><b>${rp(amt)}</b></div>
 <small class="spd">Meja${b.dp?' (setelah DP)':''} ${rp(S.mej)}${S.itxt[i]?' · '+xe(S.itxt[i])+' '+rp(S.fd[i]):''} · service & pajak ${rp(S.x[i])}</small>
 ${p.paid?`<span class="pill p-ok">Lunas · ${p.m}</span>`:S.left?'<p class="note" style="margin:6px 0 0">Pilih dulu siapa yang bayar semua pesanan di atas.</p>':`<div class="tabs" style="margin:8px 0">${payL().map(m=>`<button class="cat ${p.m===m?'on':''}" data-ppm="${i}|${m}">${m}</button>`).join('')}</div>${payBody(p.m,amt,i)}${p.m==='QRIS'&&qzAuto()?'':`<button class="btn red" data-pp="${i}">Terima ${rp(amt)}</button>`}`}</div>`}).join('')}`
 :`<div class="tabs" style="margin-top:10px">${payL().map(m=>`<button class="cat ${payM===m?'on':''}" data-pm="${m}">${m}</button>`).join('')}</div>
 ${payBody(payM,b.tot)}${payM==='QRIS'&&qzAuto()?'':`<button class="btn red" style="width:100%;margin-top:6px" data-act="paynow">Proses pembayaran ${rp(b.tot)}</button>`}`}`}
function freeTable(t){try{if(SKM[t.n]){SKA.skorTutup(curT,t.n).catch(()=>{});delete SKM[t.n]}if(SKB&&SKB.d&&SKB.d.meja===t.n&&SKB.d.tenant===curT)skLepasPapan()}catch(_){}t.st='free';['startMs','who','endEl','skip','dp','mb','pj','po','bn'].forEach(k=>delete t[k]);t.fb=[];payM=payD();cashIn=0;splitN=0;parts=[];splitA={}}

const hm=m=>`${Math.floor(m/60)}:${String(Math.floor(m%60)).padStart(2,'0')}`;
const fmtT=m=>{const a=Math.abs(m),s=Math.floor(a*60);return (m<0?'+':'')+Math.floor(s/3600)+':'+String(Math.floor(s/60)%60).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
const hhmm=ms=>{const d=new Date(ms);return String(d.getHours()).padStart(2,'0')+'.'+String(d.getMinutes()).padStart(2,'0')};
const mbR=()=>HH.find(x=>x.k==='member'&&x.on),mbP=()=>{const r=mbR();return r?(+r.disc||0):0};
const hhD=(tb,billed)=>{if(!tb.startMs)return 0;const R=HH.filter(r=>r.on&&r.k!=='member'&&r.days);if(!R.length)return 0;const rate=tb.lockRate||tb.rate,pl=tb.pl||4;let d=0;for(let m=0;m<billed;m+=30){const t=new Date(tb.startMs+m*6e4),h=t.getHours()+t.getMinutes()/60,dw=t.getDay();let pc=0;R.forEach(r=>{if(r.days.includes(dw)&&h>=r.from&&h<r.to)pc+=(+r.disc||0)});d+=rate*pl*.5*Math.min(100,pc)/100}return Math.round(d)};
function bill(tb){const e=tb.st==='bill'?tb.endEl:elapsed(tb),billed=Math.max(tb.planMin,Math.ceil(e/30)*30),sewa=billed/60*(tb.lockRate||tb.rate)*(tb.pl||4),f=tb.fb.reduce((a,x)=>a+x[1]*x[2],0),hh=tb.bn?0:hhD(tb,billed),bn=bnD(tb,billed),mp0=tb.mb?mbP():0,ld=tb.po&&tb.po.disc?Math.min(100,+tb.po.disc||0):0,mp=Math.max(mp0,ld),ml=ld>mp0,mb=Math.round(Math.max(0,f-bn.fi)*mp/100),pjc=billed*(tb.pl||4),pjm=tb.pj?Math.min(+tb.pj.menit||0,pjc):0,pj=pjm&&pjc?Math.round((sewa-hh-bn.bs)*pjm/pjc):0,b0=sewa-hh-bn.bs-pj+f-mb-bn.bf,vp=tb.po&&tb.po.val?Math.max(0,Math.min(+tb.po.val||0,b0)):0,base=b0-vp,
 sv=Math.round(base*svcPct/100),tax=Math.round((base+sv)*taxPct/100),dp=tb.dp||0;return{e,billed,sewa,f,hh,mb,mp,ml,pj,pjm,bs:bn.bs,bf:bn.bf,b0,vp,sv,tax,dp,tot:base+sv+tax-dp}}
const PLANS=[[60,'1 jam'],[90,'1,5 jam'],[120,'2 jam'],[180,'3 jam'],[240,'4 jam'],[300,'5 jam']];
V.kasir=()=>{const tb=tables[selTable],i=selTable;let p='';
 if(tb.st==='play'){const b=bill(tb);
  p=`<h2>${tb.n} · sedang main <span class="code">K-03</span></h2><p style="margin:0;color:var(--mut)">${tb.who}</p>
  <div class="cd"><small>Sisa waktu</small><b data-rem="${i}">${fmtT(remain(tb))}</b></div><div class="prog"><i data-bar="${i}" style="width:${Math.min(100,elapsed(tb)/tb.planMin*100)}%"></i></div>
  <div class="price"><span>Mulai</span><b>${hhmm(tb.startMs-(tb.skip||0)*MIN)}</b></div>
  <div class="price"><span>Rencana lama main</span><b>${hm(tb.planMin)} jam${tb.extra?` (termasuk perpanjangan ${hm(tb.extra)})`:''}</b></div>
  <div class="price"><span>Sudah main</span><b data-el="${i}">${hm(elapsed(tb))}</b></div>
  <h2 style="margin-top:14px">Rincian tagihan otomatis</h2>${billBox(tb,i)}${bnBox(tb,i)}${pjBox(tb,i)}${poBox(tb,i)}
  <h2 style="margin-top:14px">Perpanjang waktu</h2><div class="row">${[[30,'+30 menit'],[60,'+1 jam'],[120,'+2 jam']].map(([m,l])=>`<button class="btn ghost" data-ext="${i}|${m}">${l}</button>`).join('')}</div>
  <div class="row" style="margin-top:12px"><button class="btn ghost" data-ordfor="${i}">+ Pesan makanan</button><button class="btn red" data-end="${i}">Akhiri & buat tagihan</button></div>${skKasirBtn(tb,i)}
  <button class="btn ghost" style="width:100%;margin-top:12px;font-size:14px" data-ff="${i}">Simulasi demo: majukan waktu 10 menit</button>
  <p class="note">Sewa dihitung minimal sesuai rencana. Kalau lewat dari rencana, kelebihannya dibulatkan per 30 menit.</p>`}
 else if(tb.st==='bill'){const b=bill(tb);
  p=`<h2>${tb.n} · tagihan <span class="code">K-03</span></h2>
  <div class="price"><span>Sewa ${Math.floor(b.e/60)?Math.floor(b.e/60)+' jam ':''}${Math.floor(b.e%60)} menit main → ditagih ${b.billed/60} jam × ${tb.pl||4} orang × ${rp(tb.lockRate||tb.rate)}</span><b>${rp(b.sewa)}</b></div>
  ${tb.fb.map(x=>`<div class="price"><span>${x[1]}× ${x[0]}</span><b>${rp(x[1]*x[2])}</b></div>`).join('')}
  ${b.hh?`<div class="price"><span>Promo jam khusus</span><b style="color:var(--ok)">-${rp(b.hh)}</b></div>`:''}${b.bs+b.bf?`<div class="price"><span>Paket ${xe(tb.bn.n)} (harga paket ${rp(tb.bn.harga)})</span><b style="color:var(--ok)">-${rp(b.bs+b.bf)}</b></div>`:''}${b.pj?`<div class="price"><span>Paket jam ${xe(tb.pj.nm||'member')} (${pjJam(b.pjm)})</span><b style="color:var(--ok)">-${rp(b.pj)}</b></div>`:''}${mbP()?`<label class="cbl" style="margin:6px 0"><input type="checkbox" data-mbtog="${i}" ${tb.mb?'checked':''}> <span style="flex:1">${xe(mbR().n)} ${mbP()}% F&B<br><small style="color:var(--mut)">Centang kalau ini kunjungan pertama member baru</small></span><b style="color:var(--ok)">${b.mb&&!b.ml?'-'+rp(b.mb):''}</b></label>`:''}${poLines(tb,b)}<div class="price"><span>Service ${pctL(svcPct)}%</span><b>${rp(b.sv)}</b></div><div class="price"><span>Pajak PB1 ${pctL(taxPct)}%</span><b>${rp(b.tax)}</b></div>
  ${b.dp?`<div class="price"><span>DP terverifikasi${tb.bk?' · '+tb.bk:''}</span><b style="color:var(--ok)">-${rp(b.dp)}</b></div>`:''}
  <div class="price"><span>Total ditagih</span><b class="total">${rp(b.tot)}</b></div>
  <div class="row" style="margin-top:12px"><button class="btn ghost" data-act="pre">Cetak tagihan sementara</button></div>${skKasirBtn(tb,i)}
  ${bnBox(tb,i)}${pjBox(tb,i)}${poBox(tb,i)}${payPanel(tb,b)}`}
 else{const bk=tb.st==='book';
  p=`<form id="startF"><h2>${tb.n} · ${bk?'booking '+tb.at:'kosong'} <span class="code">K-02</span></h2>
  ${bk?`<p style="margin-top:0">Booking atas nama <b>${tb.who}</b>, DP ${rp(tb.dp)} sudah dibayar.</p>`:''}
  <label class="f"><span>Nama pelanggan / member</span><input id="sWho" value="${tb.who||''}" placeholder="Cari member atau ketik nama" required></label>
  <label class="f"><span>Jumlah pemain</span><select id="sPl">${[4,3,2].map(n=>`<option value="${n}" ${n===startPl?'selected':''}>${n} orang</option>`).join('')}</select></label>
  <label class="f"><span>Rencana lama bermain (wajib)</span><select id="sPlan" required><option value="">Pilih durasi</option>${PLANS.map(([m,l])=>`<option value="${m}" ${bk&&tb.plan===m?'selected':''}>${l} · ${rp(m/60*(tb.bkRate||tb.rate)*startPl)}</option>`).join('')}</select></label>
  ${(()=>{const L=bnAvail(tb);return L.length?`<label class="f"><span>Paket bundling (tidak wajib)</span><select id="sBn"><option value="">Tanpa paket</option>${L.map(k=>`<option value="${xe(k.id)}">${xe(k.n)} · ${pjJam(k.menit)} · ${rp(k.harga)}</option>`).join('')}</select></label>`:''})()}<button class="btn red" style="width:100%">Mulai main & jalankan timer</button>
  <p class="note">Tombol mulai baru bisa dipakai setelah rencana lama bermain diisi. Popup peringatan muncul saat sisa waktu 15 menit.</p></form>`}
 return `<h1>Peta meja & tagihan <span class="code">K-01</span></h1><p class="sub">Ketuk meja untuk mulai main, perpanjang waktu, atau membuat tagihan. Angka di kartu adalah sisa waktu bermain.</p>
 <div class="grid g2"><div class="floor">${tables.map((t,k)=>{const r=t.st==='play'?remain(t):0;return`<button class="tb ${t.st} ${t.st==='play'&&r<=15?(r<=0?'over':'warn'):''} ${k===selTable?'sel':''}" data-tb="${k}" data-tbc="${k}"><strong>${t.n}</strong><small>${t.type} · ${rp(t.rate)}/jam/org${t.st==='play'||t.st==='bill'?' · '+(t.pl||4)+' orang':''}</small>
 ${t.st==='play'?`<span class="tm" data-rem="${k}">${fmtT(r)}</span><small>${xe(t.who||'')}</small>`:t.st==='bill'?`<span class="pill p-bad">Menunggu bayar</span><small>${xe(t.who||'')}</small>`:t.st==='book'?`<span class="pill p-info">Booking ${t.at}</span><small>${xe(t.who||'')}</small>`:'<span class="pill p-ok">Kosong</span><small>Siap walk-in</small>'}</button>`}).join('')}</div>
 <div class="card">${p}</div></div>`};
const billBox=(tb,i)=>{const b=bill(tb),r=tb.lockRate||tb.bkRate||tb.rate;return `<div class="price"><span>Sewa meja<br><small style="color:var(--mut)">${b.billed/60} jam × ${tb.pl||4} orang × ${rp(r)}${tb.st==='play'?' · berjalan':''}</small></span><b ${i!=null?`data-sewa="${i}"`:''}>${rp(b.sewa)}</b></div>
 ${tb.fb.length?tb.fb.map(x=>`<div class="price"><span>${x[1]}× ${x[0]}</span><b>${rp(x[1]*x[2])}</b></div>`).join(''):'<div class="price"><span style="color:var(--mut)">Belum ada pesanan makanan</span><b>Rp0</b></div>'}
 ${b.hh?`<div class="price"><span>Promo jam khusus</span><b style="color:var(--ok)">-${rp(b.hh)}</b></div>`:''}${b.bs+b.bf?`<div class="price"><span>Paket ${xe(tb.bn.n)} (harga paket ${rp(tb.bn.harga)})</span><b style="color:var(--ok)">-${rp(b.bs+b.bf)}</b></div>`:''}${b.pj?`<div class="price"><span>Paket jam ${xe(tb.pj.nm||'member')} (${pjJam(b.pjm)})</span><b style="color:var(--ok)">-${rp(b.pj)}</b></div>`:''}${mbP()?`<label class="cbl" style="margin:6px 0"><input type="checkbox" data-mbtog="${i==null?selTable:i}" ${tb.mb?'checked':''}> <span style="flex:1">${xe(mbR().n)} ${mbP()}% F&B<br><small style="color:var(--mut)">Centang kalau ini kunjungan pertama member baru</small></span><b style="color:var(--ok)">${b.mb&&!b.ml?'-'+rp(b.mb):''}</b></label>`:''}${poLines(tb,b)}<div class="price"><span>Service ${pctL(svcPct)}% + PB1 ${pctL(taxPct)}%</span><b ${i!=null?`data-tax="${i}"`:''}>${rp(b.sv+b.tax)}</b></div>
 ${b.dp?`<div class="price"><span>DP terverifikasi${tb.bk?' · '+tb.bk:''}</span><b style="color:var(--ok)">-${rp(b.dp)}</b></div>`:''}
 <div class="price"><span>${tb.st==='play'?'Estimasi tagihan saat ini':'Total ditagih'}</span><b class="total" ${i!=null?`data-cost="${i}"`:''}>${rp(b.tot)}</b></div>`};
V.pesan=()=>{const cats=['Semua',...new Set(menu.map(m=>m.c))],list=menu.filter(m=>cat==='Semua'||m.c===cat);
 const items=Object.entries(cart).filter(([,q])=>q>0),sub=items.reduce((a,[id,q])=>a+menu.find(m=>m.id==id).p*q,0);
 return `<h1>Pesan makanan & minuman <span class="code">P-09 · K-05</span></h1><p class="sub">Pelanggan memesan lewat QR di meja, staf bisa input dari kasir. Harga ditulis dalam ribuan (23,5 = Rp23.500). Menu otomatis habis kalau bahan tidak cukup.</p>
 <div class="grid g2 psx"><div><div class="cats">${cats.map(c=>`<button class="cat ${c===cat?'on':''}" data-cat="${c}">${c}</button>`).join('')}</div>
 <div class="menu">${list.map(m=>{const ok=can(m);return`<button class="mi" data-add="${m.id}" ${ok?'':'disabled'}>${m.img?`<img class="mph" src="${xe(m.img)}" alt="">`:`<div class="ic">${mIni(m)}</div>`}<span class="mrow"><b>${xe(m.n)}</b><span class="kp">${kk(m.p)}</span></span>${isPkg(m)?'<span class="pill p-info" style="align-self:flex-start">Paket</span>':''}${pkgList(m)}${ok?'':(role()==='tamu'?'<span class="pill p-bad">Habis</span>':(()=>{const L=Object.entries(rOf(m)).filter(([k,v])=>!stock[k]||stock[k].q<v);return `<span class="pill p-bad">Stok bahan kurang</span><span class="mi-why">${L.slice(0,2).map(([k,v])=>stock[k]?`${xe(stock[k].n)}: ada ${(+stock[k].q).toLocaleString('id-ID')} ${xe(stock[k].u)}, perlu ${(+v).toLocaleString('id-ID')} ${xe(stock[k].u)}`:'Ada bahan resep yang sudah dihapus').join('<br>')}${L.length>2?`<br>dan ${L.length-2} bahan lain`:''}</span>`})())}</button>`}).join('')}</div></div>
 <div class="grid" style="align-content:start"><div class="card">${role()==='tamu'?`<h2>Pesanan${posMeja?' · '+posMeja:''}</h2><label class="f"><span>Posisi meja saat ini (wajib)</span><select id="posSel" required><option value="">Pilih meja tempat kamu bermain</option>${tables.map(t=>`<option ${posMeja===t.n?'selected':''}>${t.n}</option>`).join('')}</select></label>
 <div class="row" style="margin:-4px 0 12px;flex-wrap:nowrap"><button class="btn ghost" data-act="scanqr" style="font-size:14px;flex:none">Scan QR meja</button><small style="color:var(--mut)">Meja saat main bisa berbeda dari nomor meja booking, jadi pilih meja yang sedang dipakai.</small></div>`
 :`<h2>Pesan untuk pelanggan <span class="code">K-05</span></h2><label class="f"><span>Meja & nama booking (wajib)</span><select id="posSel" required><option value="">Pilih meja yang sedang dipakai</option>${tables.filter(t=>t.st!=='free').map(t=>`<option value="${t.n}" ${posMeja===t.n?'selected':''}>${t.n} · ${xe(t.who||'')}${t.bk?' · '+t.bk:''}</option>`).join('')}</select></label>
 ${(()=>{const T=tables.find(t=>t.n===posMeja);return T?`<p style="margin:-4px 0 12px;color:var(--mut);font-size:14px">Atas nama <b style="color:var(--ink)">${xe(T.who||'')}</b>${T.bk?' · '+T.bk:' · walk-in'} · ${T.pl||4} orang · ${T.st==='play'?'sedang main':T.st==='bill'?'menunggu bayar':'belum mulai'}</p>`:''})()}`}${items.length?items.map(([id,q])=>{const m=menu.find(x=>x.id==id);return`<div class="line"><span class="mrow" style="flex:1;margin-right:10px"><span>${m.n}</span><span class="kp">${kk(m.p)}</span></span><span class="qty"><button data-q="${id}|-1" aria-label="Kurangi">−</button><b>${q}</b><button data-q="${id}|1" aria-label="Tambah">+</button></span></div>`}).join(''):'<p style="color:var(--mut)">Ketuk menu untuk menambah pesanan.</p>'}
 <label class="f" style="margin-top:12px"><span>Catatan untuk dapur</span><input id="ordNote" placeholder="Contoh: tidak pedas, es sedikit"></label>
 <div class="price"><span>Subtotal</span><b class="total">${rp(sub)}</b></div>
 <button class="btn red" style="width:100%;margin-top:8px" data-act="order" ${items.length&&posMeja?'':'disabled'}>${posMeja?'Kirim ke dapur':'Pilih posisi meja dulu'}</button>
 <p class="note">Saat dikirim, stok bahan berkurang sesuai resep dan pesanan langsung masuk ke tagihan meja.</p></div>
 ${role()!=='tamu'&&tables.find(t=>t.n===posMeja&&t.fb)?`<div class="card"><h2>Tagihan ${posMeja} saat ini</h2>${billBox(tables.find(t=>t.n===posMeja))}<button class="btn ghost" style="width:100%;margin-top:10px" data-gokasir="${tables.findIndex(t=>t.n===posMeja)}">Buka di kasir</button></div>`:''}</div></div>`};

const hkT=f=>[1,2,4,8,16,16,16,32,32,32,64][Math.min(Math.max(f,0),10)];
const value=r=>rule==='sederhana'?r.f*1000:rule==='hk'?hkT(r.f):r.f;
function deltas(r){const s=[0,0,0,0];if(r.k!=null){s[r.k]+=r.v;return s}if(r.pen!=null){[0,1,2,3].forEach(i=>{if(i!==r.pen)s[i]+=5});return s}if(r.w==null)return s;const o=[0,1,2,3].filter(i=>i!==r.w);
 if(rule==='orama'){if(r.how==='zimo')s[r.w]+=8*r.f;else{s[r.w]+=6*r.f;o.forEach(i=>{if(i!==r.d)s[i]+=r.f})}return s}
 if(rule==='trad'){const ls=r.ls||[0,1,2,3].map(i=>i===r.w?r.f:0),m=(a,b)=>a===r.dl||b===r.dl?2:1;
  o.forEach(i=>{const p=ls[r.w]*m(i,r.w);s[i]-=p;s[r.w]+=p});
  for(let a=0;a<o.length;a++)for(let b=a+1;b<o.length;b++){const i=o[a],j=o[b],df=(ls[i]-ls[j])*m(i,j);s[i]+=df;s[j]-=df}return s}
 if(rule==='menang'){if(r.how==='zimo')s[r.w]+=3;else{s[r.w]+=2;s[r.d]-=1}return s}
 const v=value(r);
 if(r.how==='zimo'){const up=x=>Math.ceil(x/100)*100;o.forEach(i=>{const each=rule==='riichi'?(r.dl==null||r.dl===r.w?up(v/3):i===r.dl?up(v/2):up(v/4)):rule==='hk'?2*v:v;s[i]-=each;s[r.w]+=each})}
 else if(rule==='hk')o.forEach(i=>{const p=i===r.d?2*v:v;s[i]-=p;s[r.w]+=p});
 else{const p=rule==='sederhana'?3*v:v;s[r.d]-=p;s[r.w]+=p}return s}
function score(){const st=RULES[rule].start,s=[st,st,st,st];rounds.forEach(r=>deltas(r).forEach((d,i)=>s[i]+=d));return s}

const nf=v=>(v>0?'+':'')+v.toLocaleString('id-ID');
const skorPapan=()=>{const R=RULES[rule],s=score(),ord=s.map((v,i)=>[v,i]).sort((a,b)=>b[0]-a[0]),wins=players.map((_,i)=>rounds.filter(r=>r.w===i).length),feed=players.map((_,i)=>rounds.filter(r=>r.d===i).length);
 const wind=['Timur','Selatan','Barat','Utara'],uma=[15,5,-5,-15],fin=k=>Math.round(((ord[k][0]-30000)/1000+uma[k]+(k===0?20:0))*10)/10;
 const OR=rule==='orama',TR=rule==='trad',g=games(),dealer=curDealer(),showD=DEALER_RULES.includes(rule),kongs=players.map((_,i)=>rounds.filter(r=>r.k===i).length);
 const N=gTarget(),lab=OR?'Permainan':TR?'Tangan':'Ronde',lb=lab.toLowerCase(),rw=roundWind(),fin2=N&&g>=N,opts=[...new Set([0,4,8,16,24,32,N])].sort((a,b)=>a-b);
 const dTxt=OR?`Dealer: ${players[dealer]}. Dealer pindah ke kanan tiap permainan, termasuk saat seri.`:TR?`Dealer: ${players[dealer]}. Dealer bayar dan terima 2×, lalu pindah ke kanan tiap tangan.`:showD?`Dealer: ${players[dealer]}. Dealer tetap kalau menang atau seri. Angin ronde otomatis ganti setelah dealer berpindah 4 kali.`:'Angin ronde dipakai untuk pola angin ronde di kalkulator dan Foto tile.';
 const rCard=`<div class="card" style="margin-bottom:16px"><div class="row" style="justify-content:space-between;align-items:end;gap:12px"><div style="flex:1;min-width:220px"><h2 style="margin:0">${fin2?`Sesi selesai (${N} ${lb})`:`${lab} ${g+1}${N?` dari ${N}`:''} · Angin ronde ${W4[rw]}`}</h2><small style="color:var(--mut)">${fin2?`${N} ${lb} sudah dimainkan. Tutup sesi atau tambah jumlah ${lb}.`:dTxt}</small></div>
 <label class="f" style="margin:0;min-width:140px"><span>Jumlah ${lb}</span><select id="gN">${opts.map(n=>`<option value="${n}" ${n===N?'selected':''}>${n?n+' '+lb:'Bebas'}</option>`).join('')}</select></label>
 <label class="f" style="margin:0;min-width:140px"><span>Angin ronde</span><select id="rwSel"><option value="-1" ${rCfg.rw<0?'selected':''}>Otomatis (${W4[Math.floor(dealerInfo().p/4)%4]})</option>${W4.map((w,i)=>`<option value="${i}" ${rCfg.rw===i?'selected':''}>${w}</option>`).join('')}</select></label></div>${N?`<div class="prog" style="margin-top:10px"><i style="width:${Math.min(g,N)/N*100}%"></i></div>`:''}</div>`;
 return `<div class="card" style="margin-bottom:16px"><label class="f" style="max-width:420px"><span>Aturan skor sesi ini</span><select id="ruleSel">${Object.entries(RULES).map(([k,x])=>`<option value="${k}" ${k===rule?'selected':''}>${x.n}</option>`).join('')}</select></label>
 <p style="margin:0">${R.d}</p></div>
 <div class="players">${players.map((p,i)=>`<div class="pl ${ord[0][1]===i?'lead':''}"><div class="w">${wind[seatW(i)]}${showD&&dealer===i&&!fin2?' · dealer':''}</div><b>${p}</b><div class="s">${rule==='riichi'?s[i].toLocaleString('id-ID'):nf(s[i])}</div></div>`).join('')}</div>
 ${rCard}${OR?`<div class="card" style="margin-bottom:16px"><label class="cbl" style="margin:0 0 6px"><input type="checkbox" id="oPemula" ${oramaPemula?'checked':''}> <span>Tingkat pemula (tanpa minimal 5)</span></label>
 <h2 style="margin-top:10px">Poin langsung & sanksi</h2><p style="margin:0 0 8px;color:var(--mut)">Kuartet langsung dicatat walau pemain itu tidak menang. Sanksi pelanggaran: tiap pemain lain mendapat +5.</p><div class="row"><select id="kP" aria-label="Pilih pemain">${players.map((p,i)=>`<option value="${i}">${p}</option>`).join('')}</select><button type="button" class="btn ghost" data-kong="6">Kuartet tertutup +6</button><button type="button" class="btn ghost" data-kong="3">Kuartet terbuka +3</button><button type="button" class="btn ghost" data-pen="1">Sanksi (lawan +5)</button></div></div>`:''}
 <div class="grid g2"><div class="card"><h2>${OR?`Input permainan ${g+1}`:TR?`Input tangan ${g+1}`:`Input ronde ${rounds.length+1}`}</h2><form id="rF">
 <label class="f"><span>Pemenang</span><select id="rw">${players.map((p,i)=>`<option value="${i}">${p}</option>`).join('')}<option value="x">Seri (tidak ada pemenang)</option></select></label>
 ${TR?`<p style="margin:0 0 6px;color:var(--mut)">Skor tangan tiap pemain (pemenang sudah termasuk +20 Mah Jong). Pakai kalkulator untuk menghitungnya.</p><div class="grid g2" style="gap:10px">${players.map((p,i)=>`<label class="f" style="margin:0"><span>${p}</span><input id="tr${i}" type="number" min="0" value="${trPre[i]||0}" inputmode="numeric"></label>`).join('')}</div>`:`<label class="f"><span>Cara menang</span><select id="rh"><option value="zimo">Zimo (ambil sendiri)</option><option value="buang">Dari buangan</option></select></label>
 <label class="f"><span>Pembuang</span><select id="rd">${players.map((p,i)=>`<option value="${i}" ${i===1?'selected':''}>${p}</option>`).join('')}</select></label>`}
 ${R.u?`<label class="f"><span>${R.u}</span><input id="rf" type="number" min="0" ${rule==='riichi'?'step="100" value="2000"':rule==='orama'||rule==='tw'?'value="'+(prefFan??5)+'"':'max="13" value="'+(prefFan??3)+'"'} inputmode="numeric"></label>`:''}
 ${OR?`<p class="note" style="margin-top:-4px">Zimo: pemenang dapat poin × 8. Hu dari buangan: pemenang poin × 6, pembuang 0, dua pemain lain poin × 1.</p>`:''}${rule==='riichi'?'<p class="note" style="margin-top:-4px">Dealer: masukkan nilai ron dealer (1,5× non-dealer).</p>':''}${rule==='sederhana'||rule==='hk'||rule==='tw'||OR||TR?`<button type="button" class="btn ghost" style="width:100%;margin-bottom:12px" data-sk="kombinasi">Bantu hitung ${OR?'poin dari 35 kombinasi':TR?'skor tangan':rule==='tw'?'poin dari pola tangan':'fan dari pola tangan'} (S-03)</button>`:''}
 <div class="row"><button class="btn red">Simpan ronde</button><button type="button" class="btn ghost" data-act="undo">Batalkan ronde terakhir</button></div></form>
 <h2 style="margin-top:18px">Riwayat ronde</h2><div class="scroll"><table class="t2"><thead><tr><th>#</th><th>Pemenang</th><th>Cara</th>${R.u?`<th class="n">${R.u.replace('Jumlah ','')}</th>`:''}</tr></thead><tbody>${rounds.map((r,i)=>r.k!=null?`<tr><td>${i+1}</td><td>${players[r.k]}</td><td>Kuartet ${r.v===6?'tertutup':'terbuka'}</td>${R.u?`<td class="n">+${r.v}</td>`:''}</tr>`:r.pen!=null?`<tr><td>${i+1}</td><td>${players[r.pen]}</td><td>Sanksi, lawan +5</td>${R.u?'<td class="n">-</td>':''}</tr>`:`<tr><td>${i+1}</td><td>${r.w==null?'Seri':players[r.w]}</td><td>${r.w==null?'-':TR?`Mah Jong · skor ${r.f}`:r.how==='zimo'?'Zimo':'Buangan '+players[r.d]}</td>${R.u?`<td class="n">${r.f.toLocaleString('id-ID')}</td>`:''}</tr>`).join('')}</tbody></table></div></div>
 <div class="card"><h2>Peringkat sementara</h2>${ord.map(([v,i],k)=>`<div class="rank"><div class="no ${k===0?'g':''}">${k+1}</div><div style="flex:1"><b>${players[i]}</b><br><small style="color:var(--mut)">${wins[i]} menang · ${feed[i]}× membuang${OR&&kongs[i]?` · ${kongs[i]} kuartet`:''}</small></div><b style="font-variant-numeric:tabular-nums;text-align:right">${v.toLocaleString('id-ID')}${rule==='riichi'?`<br><small style="color:var(--mut)">skor akhir ${nf(fin(k))}</small>`:OR?'<br><small style="color:var(--mut)">skor pertandingan</small>':''}</b></div>`).join('')}
 <div class="row" style="margin-top:14px;gap:8px"><button class="btn red" style="flex:1" data-act="skSave">Simpan ke histori</button><button class="btn ghost" style="flex:1" data-act="skReset">${rstArm>Date.now()?(savedLen===rounds.length?'Ketuk lagi untuk reset':'Belum disimpan. Ketuk lagi untuk reset'):'Reset papan ke nol'}</button></div>
 <p class="note">Simpan ke histori setelah semua game selesai, lalu reset papan ke nol untuk sesi berikutnya. Papan peringkat cafe (S-05) mengumpulkan poin member per minggu dan bulan.</p></div></div>${histCard()}`};
const histCard=()=>{const L=histOf();return `<div class="card" style="margin-top:16px"><h2>Histori permainan</h2>${L.length?`<div class="grid g2" style="gap:12px">${L.map((h,k)=>{const P=h.p.map((x,i)=>[x,i]).sort((a,b)=>b[0][1]-a[0][1]);return `<div class="combo"><div class="ch"><b>${xe(h.d)}<br><small style="color:var(--mut);font-weight:500">${xe(h.rn)} · ${h.n} ${h.rule==='orama'?'permainan':h.rule==='trad'?'tangan':'ronde'}</small></b><button type="button" class="btn ghost" style="padding:4px 12px;min-height:32px;font-size:13px" data-hdel="${h.id}">Hapus</button></div>${P.map(([x],j)=>`<div class="price"><span>${j+1}. ${xe(x[0])}</span><b>${Number(x[1]).toLocaleString('id-ID')}</b></div>`).join('')}</div>`}).join('')}</div>`:'<p style="color:var(--mut);margin:0">Belum ada permainan yang disimpan. Tekan Simpan ke histori di bawah peringkat setelah semua game selesai.</p>'}</div>`};
const kk=p=>(p/1000).toLocaleString('id-ID',{maximumFractionDigits:1});
/* ===== Excel mini (xlsx tulis & baca, tanpa library) ===== */
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
const crc32=b=>{let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=CRC[(c^b[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0};
function zipStore(files){const enc=new TextEncoder(),parts=[],cd=[];let off=0;
 for(const f of files){const nm=enc.encode(f.n),d=typeof f.d==='string'?enc.encode(f.d):f.d,c=crc32(d);
  const h=new DataView(new ArrayBuffer(30));h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(8,0,true);h.setUint32(14,c,true);h.setUint32(18,d.length,true);h.setUint32(22,d.length,true);h.setUint16(26,nm.length,true);
  parts.push(new Uint8Array(h.buffer),nm,d);
  const e=new DataView(new ArrayBuffer(46));e.setUint32(0,0x02014b50,true);e.setUint16(4,20,true);e.setUint16(6,20,true);e.setUint32(16,c,true);e.setUint32(20,d.length,true);e.setUint32(24,d.length,true);e.setUint16(28,nm.length,true);e.setUint32(42,off,true);
  cd.push(new Uint8Array(e.buffer),nm);off+=30+nm.length+d.length}
 const cdLen=cd.reduce((a,x)=>a+x.length,0),z=new DataView(new ArrayBuffer(22));z.setUint32(0,0x06054b50,true);z.setUint16(8,files.length,true);z.setUint16(10,files.length,true);z.setUint32(12,cdLen,true);z.setUint32(16,off,true);
 return new Blob([...parts,...cd,new Uint8Array(z.buffer)],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}
const xe=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
/* Alamat gambar hanya boleh data:image, blob:, atau https (cegah sisipan atribut dari data pengguna) */
const sImg=s=>/^(data:image\/(png|jpe?g|webp|gif);base64,[A-Za-z0-9+\/=]+|blob:[^"'<>\s]+|https:\/\/[^"'<>\s]+|\.\/[^"'<>\s]+)$/.test(String(s||''))?xe(s):'';
const colL=i=>{let s='';i++;while(i){const m=(i-1)%26;s=String.fromCharCode(65+m)+s;i=(i-m-1)/26}return s};
function makeXlsx(sheets){const ws=sheets.map((sh,si)=>({n:`xl/worksheets/sheet${si+1}.xml`,d:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">${sh.w?`<cols>${sh.w.map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join('')}</cols>`:''}<sheetData>${sh.rows.map((r,ri)=>`<row r="${ri+1}">${r.map((v,ci)=>{const ref=colL(ci)+(ri+1),st=ri===0?' s="1"':'';return typeof v==='number'?`<c r="${ref}"${st}><v>${v}</v></c>`:`<c r="${ref}" t="inlineStr"${st}><is><t xml:space="preserve">${xe(v??'')}</t></is></c>`}).join('')}</row>`).join('')}</sheetData></worksheet>`}));
 return zipStore([{n:'[Content_Types].xml',d:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${sheets.map((_,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>`},
  {n:'_rels/.rels',d:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`},
  {n:'xl/workbook.xml',d:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${sheets.map((s,i)=>`<sheet name="${xe(s.name)}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets></workbook>`},
  {n:'xl/_rels/workbook.xml.rels',d:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheets.map((_,i)=>`<Relationship Id="rId${i+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join('')}<Relationship Id="rId${sheets.length+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`},
  {n:'xl/styles.xml',d:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="2"><xf/><xf fontId="1" applyFont="1"/></cellXfs></styleSheet>`},...ws])}
let DLC=null;(async()=>{try{if(window.claude&&claude.use)DLC=await claude.use('downloads')}catch(_){}})();
function dl(blob,name){if(CMB.saveFile){CMB.saveFile(blob,name).then(m=>toast(m||('File tersimpan: '+name))).catch(e=>toast('Gagal menyimpan file: '+e.message));return}if(DLC){DLC.save({filename:name,data:blob}).then(()=>toast('File tersimpan: '+name)).catch(e=>toast(e&&e.code==='declined'?'Unduhan dibatalkan':e&&e.code==='rate_limited'?'Tunggu sebentar, lalu coba lagi':'Unduhan tidak tersedia di tampilan ini. Buka link di browser komputer.'));return}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);toast('File diunduh: '+name)}
async function unzip(buf){const u=new Uint8Array(buf),v=new DataView(buf),out={};let e=u.length-22;while(e>=0&&v.getUint32(e,true)!==0x06054b50)e--;if(e<0)throw new Error('Bukan file Excel (.xlsx)');
 const n=v.getUint16(e+10,true);let p=v.getUint32(e+16,true);const dec=new TextDecoder();
 for(let i=0;i<n;i++){const m=v.getUint16(p+10,true),cs=v.getUint32(p+20,true),nl=v.getUint16(p+28,true),xl=v.getUint16(p+30,true),cl=v.getUint16(p+32,true),lo=v.getUint32(p+42,true),name=dec.decode(u.subarray(p+46,p+46+nl));
  const ds=lo+30+v.getUint16(lo+26,true)+v.getUint16(lo+28,true),raw=u.subarray(ds,ds+cs);
  if(/\.xml$|\.rels$/.test(name))out[name]=m===0?dec.decode(raw):await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();
  p+=46+nl+xl+cl}return out}
async function readSheet(file){if(/\.csv$/i.test(file.name)){const t=await file.text(),sep=t.split('\n')[0].includes(';')?';':',';return t.trim().split(/\r?\n/).map(l=>l.split(sep).map(x=>x.replace(/^"|"$/g,'').trim()))}
 const z=await unzip(await file.arrayBuffer()),P=s=>new DOMParser().parseFromString(s,'application/xml');
 const ss=z['xl/sharedStrings.xml']?[...P(z['xl/sharedStrings.xml']).getElementsByTagName('si')].map(si=>[...si.getElementsByTagName('t')].map(t=>t.textContent).join('')):[];
 const sk=Object.keys(z).filter(k=>/^xl\/worksheets\/sheet\d+\.xml$/.test(k)).sort()[0];if(!sk)throw new Error('Sheet tidak ditemukan');
 const rows=[];for(const r of P(z[sk]).getElementsByTagName('row')){const row=[];for(const c of r.getElementsByTagName('c')){const ref=c.getAttribute('r')||'',L=ref.replace(/\d/g,'');let ci=0;for(const ch of L)ci=ci*26+ch.charCodeAt(0)-64;ci--;const t=c.getAttribute('t'),vv=c.getElementsByTagName('v')[0];let val=t==='s'?ss[+vv.textContent]:t==='inlineStr'?[...c.getElementsByTagName('t')].map(x=>x.textContent).join(''):vv?vv.textContent:'';row[ci<0?row.length:ci]=val}rows[(+r.getAttribute('r')||rows.length+1)-1]=row}
 return rows.filter(Boolean).map(r=>Array.from(r,x=>x==null?'':String(x).trim()))}
/* template & import resep */
const REC_HEAD=['Nama menu','Kategori','Harga jual','Nama bahan','Satuan','Takaran per porsi'];
function recipeTemplate(){const rows=[REC_HEAD];menu.slice(0,2).forEach(m=>Object.entries(m.r).forEach(([k,q])=>rows.push([m.n,m.c,m.p,stock[k].n,stock[k].u,q])));rows.push(['Roti bakar coklat','Camilan',25000,'Roti tawar','pcs',2],['Roti bakar coklat','Camilan',25000,'Mentega','g',15]);
 dl(makeXlsx([{name:'Resep',rows,w:[24,12,12,22,9,18]},{name:'Petunjuk',rows:[['Petunjuk'],['Satu baris = satu bahan dalam resep. Ulangi nama menu untuk setiap bahannya.'],['Menu yang sudah ada akan diganti resepnya. Menu baru otomatis dibuat.'],['Nama bahan yang belum ada di gudang otomatis ditambahkan dengan stok 0.'],['Kategori: Makanan, Minuman, Camilan, atau Paket. Harga jual dalam rupiah penuh.']],w:[90]}]),'template-resep-cafe-mahjong.xlsx')}
let impPrev=null;
function parseRecipeRows(rows){const h=rows[0].map(x=>x.toLowerCase()),ix=k=>h.findIndex(x=>x.includes(k));const I={m:ix('menu'),c:ix('kategori'),p:ix('harga'),b:ix('bahan'),u:ix('satuan'),q:ix('takaran')};
 if(I.m<0||I.b<0||I.q<0)throw new Error('Kolom wajib tidak ditemukan: Nama menu, Nama bahan, Takaran');
 const byName=Object.fromEntries(Object.entries(stock).map(([k,s])=>[s.n.toLowerCase(),k])),M=new Map(),err=[];
 rows.slice(1).forEach((r,i)=>{const mn=r[I.m],bn=r[I.b],q=parseFloat(String(r[I.q]).replace(',','.'));if(!mn&&!bn)return;if(!mn||!bn||!(q>0)){err.push(`Baris ${i+2}: data belum lengkap`);return}
  if(!M.has(mn.toLowerCase()))M.set(mn.toLowerCase(),{n:mn,c:I.c>=0&&MCATS.includes(r[I.c])?r[I.c]:'Makanan',p:I.p>=0?+String(r[I.p]).replace(/\D/g,'')||0:0,items:[]});
  M.get(mn.toLowerCase()).items.push({b:bn,u:(I.u>=0&&r[I.u])||'g',q,k:byName[bn.toLowerCase()]||null})});
 return{menus:[...M.values()].map(x=>({...x,ex:menu.find(m=>m.n.toLowerCase()===x.n.toLowerCase())})),err}}
function impDlg(){const P=impPrev,nb=new Set(P.menus.flatMap(m=>m.items.filter(i=>!i.k).map(i=>i.b.toLowerCase())));
 openDlg(`<h2>Pratinjau upload resep <span class="code">G-04</span></h2><p style="margin-top:0;color:var(--mut)">${xe(P.file)} · ${P.menus.length} menu · ${P.menus.reduce((a,m)=>a+m.items.length,0)} baris bahan${nb.size?` · ${nb.size} bahan baru`:''}</p>
 ${P.err.length?`<div class="alert" style="margin-bottom:10px"><b>${P.err.length} baris dilewati:</b> ${P.err.slice(0,4).map(xe).join('; ')}${P.err.length>4?' …':''}</div>`:''}
 <div style="max-height:46vh;overflow:auto;border:1px solid var(--ln,#e5e0d6);border-radius:10px"><table class="t2" style="width:100%"><thead><tr><th>Menu</th><th>Bahan</th><th style="text-align:right">Takaran</th></tr></thead><tbody>${P.menus.map(m=>m.items.map((it,j)=>`<tr>${j===0?`<td rowspan="${m.items.length}" style="vertical-align:top"><b>${xe(m.n)}</b><br><span class="pill ${m.ex?'p-info':'p-ok'}">${m.ex?'Resep diganti':'Menu baru'}</span></td>`:''}<td>${xe(it.b)}${it.k?'':' <span class="pill p-warn">bahan baru</span>'}</td><td style="text-align:right">${it.q.toLocaleString('id-ID')} ${xe(it.k?stock[it.k].u:it.u)}</td></tr>`).join('')).join('')}</tbody></table></div>
 <div class="row" style="margin-top:14px"><button type="button" class="btn red" data-act="impok">Simpan ${P.menus.length} resep</button><button type="button" class="btn ghost" data-act="dlgx">Batal</button></div>`)}
function applyImport(){const P=impPrev;let nb=0;const byName=Object.fromEntries(Object.entries(stock).map(([k,s])=>[s.n.toLowerCase(),k]));
 P.menus.forEach(m=>{const r={};m.items.forEach(it=>{let k=byName[it.b.toLowerCase()];if(!k){k='b'+Date.now()+Math.floor(Math.random()*1e4);stock[k]={n:it.b,u:it.u,q:0,min:0,c:0};byName[it.b.toLowerCase()]=k;nb++}r[k]=(r[k]||0)+it.q});
  if(m.ex){m.ex.r=r;if(m.p)m.ex.p=m.p}else{const id=nextMid();menu.push({id,n:m.n,c:m.c,p:m.p,r})}});
 const first=menu.find(x=>x.n.toLowerCase()===P.menus[0].n.toLowerCase());if(first)menuSel=first.id;recDraft=null;impPrev=null;closeDlg();toast(`${P.menus.length} resep tersimpan${nb?`, ${nb} bahan baru masuk gudang`:''}`);rerender()}
/* export stok */
function exportStock(){const st=s=>s.q<=0?'Habis':s.q<s.min?'Menipis':'Aman';
 const rows=[['Kode','Nama bahan','Satuan','Stok','Stok minimum','Harga rata-rata per satuan (Rp)','Nilai stok (Rp)','Status']].concat(Object.entries(stock).map(([k,s])=>[k,s.n,s.u,s.q,s.min,Math.round(s.c*100)/100,Math.round(s.q*s.c),st(s)]));
 rows.push(['','Total nilai stok','','','','',Object.values(stock).reduce((a,s)=>a+Math.round(s.q*s.c),0),'']);
 const log=[['Tanggal','Bahan','Jumlah','Satuan','Total harga (Rp)','Pemasok / nota']].concat(stockLog.filter(l=>!l.del).map(l=>[l.at,stock[l.k]?stock[l.k].n:l.k,l.q,stock[l.k]?stock[l.k].u:'',l.p,l.sup]));
 dl(makeXlsx([{name:'Stok gudang',rows,w:[10,22,9,10,13,26,16,10]},{name:'Riwayat stok masuk',rows:log,w:[13,22,10,9,16,32]}]),'stok-gudang-'+DMY().replace(/\//g,'-')+'.xlsx')}
/* template & import stok gudang */
const STK_HEAD=['Kode','Nama bahan','Satuan','Stok','Stok minimum','Harga rata-rata per satuan (Rp)'];
function stockTemplate(){const rows=[STK_HEAD].concat(Object.entries(stock).map(([k,s])=>[k,s.n,s.u,s.q,s.min,Math.round(s.c*100)/100]));
 dl(makeXlsx([{name:'Stok gudang',rows,w:[12,24,9,10,13,26]},{name:'Petunjuk',rows:[['Petunjuk'],['Satu baris = satu bahan. Wajib diisi: Nama bahan dan Satuan.'],['Satuan: g, ml, pcs, atau satuan lain yang dipakai di resep.'],['Stok dan Stok minimum diisi dalam satuan itu. Harga diisi per satu satuan, misalnya harga per gram.'],['Kode boleh dikosongkan untuk bahan baru. Bahan yang sudah ada dikenali dari Kode atau Nama bahan, lalu angkanya diganti.'],['Kolom yang dikosongkan pada bahan lama tidak diubah.'],[''],['Contoh baris:'],STK_HEAD,['','Beras','g',5000,3000,14],['','Telur','pcs',30,20,2200]],w:[30,22,9,10,13,26]}]),'template-stok-gudang.xlsx')}
let stkPrev=null;
let stCsv=false;const stNum=v=>{let t=String(v==null?'':v).replace(/[^\d,.-]/g,'');if(!t)return null;if(stCsv&&/^-?\d{1,3}(\.\d{3})+$/.test(t))t=t.replace(/\./g,'');else if(t.includes(','))t=t.replace(/\./g,'').replace(',','.');const n=parseFloat(t);return isFinite(n)?n:null};
function parseStockRows(rows){const h=rows[0].map(x=>x.toLowerCase()),ix=f=>h.findIndex(f);
 const I={k:ix(x=>x==='kode'||x.startsWith('kode')),n:ix(x=>x.includes('nama')||x==='bahan'),u:ix(x=>x.includes('satuan')&&!x.includes('harga')),q:ix(x=>x.includes('stok')&&!x.includes('min')&&!x.includes('nilai')),m:ix(x=>x.includes('min')),c:ix(x=>x.includes('harga'))};
 if(I.n<0)throw new Error('Kolom Nama bahan tidak ditemukan. Pakai template dari tombol Unduh template.');
 const byName=Object.fromEntries(Object.entries(stock).map(([k,s])=>[s.n.toLowerCase(),k])),items=[],err=[],seen=new Set();
 rows.slice(1).forEach((r,i)=>{const n=(r[I.n]||'').trim(),kd=I.k>=0?(r[I.k]||'').trim():'';if(!n&&!kd)return;if(/^total/i.test(n)&&!kd)return;
  const k=kd&&stock[kd]?kd:(n&&byName[n.toLowerCase()])||null;if(!n&&!k){err.push(`Baris ${i+2}: Nama bahan kosong`);return}
  const key=(k||n.toLowerCase());if(seen.has(key)){err.push(`Baris ${i+2}: ${n||kd} muncul dua kali, baris ini dilewati`);return}seen.add(key);
  const u=I.u>=0?(r[I.u]||'').trim():'',q=I.q>=0?stNum(r[I.q]):null,m=I.m>=0?stNum(r[I.m]):null,c=I.c>=0?stNum(r[I.c]):null;
  if((q!=null&&q<0)||(m!=null&&m<0)||(c!=null&&c<0)){err.push(`Baris ${i+2}: angka tidak boleh minus`);return}
  if(!k&&!u){err.push(`Baris ${i+2}: Satuan untuk bahan baru ${n} belum diisi`);return}
  items.push({k,kd:!k&&/^[a-z0-9_-]{1,30}$/i.test(kd)&&!stock[kd]?kd:'',n:n||stock[k].n,u,q,m,c})});
 return{items,err}}
function stkDlg(){const P=stkPrev,f=v=>v==null?'':(+v).toLocaleString('id-ID'),nw=P.items.filter(x=>!x.k).length;
 const row=it=>{const o=it.k?stock[it.k]:null,u=o?o.u:it.u,ch=(a,b)=>b!=null&&(!o||+a!==+b);
  const cell=(a,b)=>o&&ch(a,b)?`<s style="color:var(--mut)">${f(a)}</s> ${f(b)}`:f(b!=null?b:(o?a:0));
  const st=!o?'<span class="pill p-ok">Bahan baru</span>':(ch(o.q,it.q)||ch(o.min,it.m)||ch(Math.round(o.c*100)/100,it.c)||it.n!==o.n)?'<span class="pill p-info">Diubah</span>':'<span class="pill">Sama</span>';
  return `<tr><td><b>${xe(it.n)}</b>${o&&it.u&&it.u!==o.u?`<br><span class="pill p-warn">satuan tetap ${xe(o.u)}</span>`:''}</td><td>${xe(u)}</td><td style="text-align:right">${cell(o&&o.q,it.q)}</td><td style="text-align:right">${cell(o&&o.min,it.m)}</td><td style="text-align:right">${cell(o&&Math.round(o.c*100)/100,it.c)}</td><td>${st}</td></tr>`};
 openDlg(`<h2>Pratinjau upload stok</h2><p style="margin-top:0;color:var(--mut)">${xe(P.file)} · ${P.items.length} bahan${nw?` · ${nw} bahan baru`:''}</p>
 ${P.err.length?`<div class="alert" style="margin-bottom:10px"><b>${P.err.length} baris dilewati:</b> ${P.err.slice(0,4).map(xe).join('; ')}${P.err.length>4?' …':''}</div>`:''}
 <div style="max-height:46vh;overflow:auto;border:1px solid var(--ln,#e5e0d6);border-radius:10px"><table class="t2" style="width:100%"><thead><tr><th>Bahan</th><th>Satuan</th><th style="text-align:right">Stok</th><th style="text-align:right">Min.</th><th style="text-align:right">Harga/satuan</th><th></th></tr></thead><tbody>${P.items.map(row).join('')}</tbody></table></div>
 <div class="row" style="margin-top:14px"><button type="button" class="btn red" data-act="stkok">Simpan ${P.items.length} bahan</button><button type="button" class="btn ghost" data-act="dlgx">Batal</button></div>`)}
function applyStock(){if(!stCanEd()){toast('Hanya admin tenant yang bisa upload stok');return}const P=stkPrev;let nb=0,ub=0;
 P.items.forEach(it=>{if(it.k){const o=stock[it.k],b=JSON.stringify(o);o.n=it.n;if(it.q!=null)o.q=it.q;if(it.m!=null)o.min=it.m;if(it.c!=null)o.c=it.c;if(JSON.stringify(o)!==b)ub++}
  else{const k=it.kd||('b'+Date.now()+Math.floor(Math.random()*1e4));stock[k]={n:it.n,u:it.u,q:it.q||0,min:it.m||0,c:it.c||0};nb++}});
 stkPrev=null;closeDlg();toast(`Stok tersimpan: ${ub} bahan diperbarui${nb?`, ${nb} bahan baru`:''}`);rerender()}

let inSel='beras';
const UNITS=['g','kg','ml','liter','pcs','pack','botol'];
function bahanDlg(k,ctx){const s=k?stock[k]:{n:'',u:'g',min:0,c:0};openDlg(`<h2>${k?'Ubah bahan':'Tambah bahan baru'} <span class="code">G-02</span></h2><form id="bahDlgF" data-k="${k||''}" data-ctx="${ctx||''}"><label class="f"><span>Nama bahan</span><input id="dN" required value="${s.n}" placeholder="Contoh: Beras pandan wangi"></label><div class="grid g2" style="gap:10px"><label class="f"><span>Satuan</span><select id="dU">${UNITS.concat(UNITS.includes(s.u)?[]:[s.u]).map(u=>`<option ${u===s.u?'selected':''}>${u}</option>`).join('')}</select></label><label class="f"><span>Stok minimum</span><input id="dM" type="number" min="0" value="${s.min}"></label></div>${k?`<p style="color:var(--mut);font-size:13px;margin-top:0">Nama baru langsung dipakai di resep, input stok, peringatan, dan laporan.</p>`:`<label class="f"><span>Harga per satuan (Rp, opsional)</span><input id="dC" type="number" min="0" value="0"></label><p style="color:var(--mut);font-size:13px;margin-top:0">Stok awal 0. Isi stoknya lewat Input stok masuk.</p>`}<div class="row"><button class="btn red">${k?'Simpan perubahan':'Tambah bahan'}</button><button type="button" class="btn ghost" data-act="dlgx">Batal</button></div></form>`)}
function menuDlg(){openDlg(`<h2>Tambah menu baru</h2><form id="menuDlgF"><label class="f"><span>Nama menu</span><input id="nmN" required placeholder="Contoh: Roti bakar coklat"></label><div class="grid g2" style="gap:10px"><label class="f"><span>Kategori</span><select id="nmC">${MCATS.map(c=>`<option>${c}</option>`).join('')}</select></label><label class="f"><span>Harga jual (Rp)</span><input id="nmP" type="number" min="0" required value="20000"></label></div><p style="color:var(--mut);font-size:13px;margin-top:0">Setelah dibuat, tambahkan bahan dan takarannya di resep.</p><div class="row"><button class="btn red">Buat menu</button><button type="button" class="btn ghost" data-act="dlgx">Batal</button></div></form>`)}
const stCanEd=()=>role()==='admin'||role()==='owner',stWho=()=>staff?`${staff.nama} (${RL[curRole]})`:'-',stNow=()=>DM()+' '+hhmm(Date.now());let stKor=null;
let stockLog=[{id:1,k:'beras',q:5000,p:70000,sup:'Toko Sumber Rejeki · INV-0398',at:'24/11 09.10',by:'Rina Susanti (Supervisor)'},{id:2,k:'susu',q:2000,p:38000,sup:'CV Susu Segar · 1187',at:'25/11 10.32',by:'Rina Susanti (Supervisor)',kor:{q:1500,p:28500,why:'Salah ketik, yang datang 1,5 liter',by:'Rina Susanti (Supervisor)',at:'25/11 11.05'}}],stEdit=null,logSeq=3;
let bhQv='',bhF='all',rsQv='',rsCat='all';
const bhSt=s=>s.q<=0?'habis':s.q<=s.min?'tipis':'aman';
const bhOk=(t,q)=>(bhF==='all'||(bhF==='kurang'?t!=='aman':t===bhF))&&(!bhQv||q.includes(bhQv.toLowerCase()));
const rsOk=(c,q)=>(rsCat==='all'||c===rsCat)&&(!rsQv||q.includes(rsQv.toLowerCase()));
function bhApply(){let n=0;document.querySelectorAll('.bh-r').forEach(r=>{const ok=bhOk(r.dataset.bs,r.dataset.bq);r.style.display=ok?'':'none';if(ok)n++});const z=document.querySelector('.bh-none');if(z)z.style.display=n?'none':'';document.querySelectorAll('[data-bhf]').forEach(b=>b.classList.toggle('on',b.dataset.bhf===bhF))}
function rsApply(){let n=0;document.querySelectorAll('.rsp-it').forEach(r=>{const ok=rsOk(r.dataset.rc,r.dataset.rq);r.style.display=ok?'':'none';if(ok)n++});const z=document.querySelector('.rsp-none');if(z)z.style.display=n?'none':'';document.querySelectorAll('[data-rscat]').forEach(b=>b.classList.toggle('on',b.dataset.rscat===rsCat))}
document.addEventListener('input',e=>{if(e.target.id==='bhQ'){bhQv=e.target.value;bhApply()}else if(e.target.id==='rsQ'){rsQv=e.target.value;rsApply()}});
const bahanEditor=()=>{const E=Object.entries(stock),C={all:E.length,kurang:0,habis:0,aman:0};E.forEach(([k,s])=>{const t=bhSt(s);if(t==='aman')C.aman++;else{C.kurang++;if(t==='habis')C.habis++}});const lab={all:'Semua',kurang:'Di bawah minimum',habis:'Habis',aman:'Aman'};let vis=0;
 const rows=E.map(([k,s])=>{const t=bhSt(s),q=s.n.toLowerCase(),ok=bhOk(t,q);if(ok)vis++;return `<tr class="bh-r" data-bq="${xe(q)}" data-bs="${t}" ${ok?'':'style="display:none"'}><td><b>${xe(s.n)}</b><br><small style="color:var(--mut)">${xe(s.u)} · min ${s.min.toLocaleString('id-ID')}</small></td><td class="n"><b>${Math.round(s.q).toLocaleString('id-ID')}</b></td><td class="n">${s.min.toLocaleString('id-ID')}</td><td class="n" style="white-space:nowrap">${rp(s.c)}<small style="color:var(--mut)">/${xe(s.u)}</small></td><td class="n">${rp(s.q*s.c)}</td><td><span class="pill ${t==='habis'?'p-bad':t==='tipis'?'p-warn':'p-ok'}">${t==='habis'?'Habis':t==='tipis'?'Di bawah minimum':'Aman'}</span></td><td class="n"><button type="button" class="btn ghost" style="padding:4px 12px;min-height:34px" data-bedk="${k}">Ubah</button>${stCanEd()?` <button type="button" class="btn ghost" style="padding:4px 12px;min-height:34px;color:var(--red,#c62828)" data-delask="b|${k}">Hapus</button>`:''}</td></tr>`}).join('');
 return `<div class="card" id="bahF" style="margin-bottom:16px"><div class="row" style="justify-content:space-between;align-items:center;gap:10px;margin-bottom:4px"><h2 style="margin:0">Daftar bahan baku <span class="code">G-02</span></h2><button type="button" class="btn ghost" data-act="addbahan">+ Tambah bahan</button></div><p style="margin-top:4px;color:var(--mut)">Tekan <b>Ubah</b> untuk mengganti nama, satuan, atau stok minimum. Perubahan nama langsung terlihat di resep dan laporan.</p>
 <div class="bh-bar"><input id="bhQ" class="tin tl" type="search" placeholder="Cari bahan…" value="${xe(bhQv)}" autocomplete="off"><div class="bh-f">${Object.keys(lab).map(f=>`<button type="button" class="cat ${bhF===f?'on':''}" data-bhf="${f}">${lab[f]} <small>${C[f]}</small></button>`).join('')}</div></div>
 <div class="bh-wrap"><table class="t2"><thead><tr><th>Bahan</th><th class="n">Stok</th><th class="n">Minimum</th><th class="n">Harga / satuan</th><th class="n">Nilai stok</th><th>Status</th><th></th></tr></thead><tbody>${E.length?rows:'<tr><td colspan="7" style="color:var(--mut)">Belum ada bahan. Tekan + Tambah bahan atau upload template di Stok gudang.</td></tr>'}</tbody></table><p class="bh-none" style="${E.length&&!vis?'':'display:none;'}color:var(--mut);margin:10px 8px">Tidak ada bahan yang cocok.</p></div></div>`};
function delAsk(t,id){if(!stCanEd()){toast('Hanya admin tenant yang bisa menghapus');return}
 const W=x=>`<div class="alert" style="margin:10px 0">${x}</div>`,B=(lab)=>`<div class="row" style="margin-top:14px"><button type="button" class="btn red" data-delok="${t}|${id}">${lab}</button><button type="button" class="btn ghost" data-act="dlgx">Batal</button></div>`;
 if(t==='b'){const s=stock[id];if(!s)return;const used=menu.filter(m=>m.r&&m.r[id]!=null),nl=stockLog.filter(e=>e.k===id).length;
  openDlg(`<h2>Hapus bahan ${xe(s.n)}?</h2><p style="margin-top:0;color:var(--mut)">Bahan dihapus dari daftar bahan baku dan stok gudang. Tindakan ini tidak bisa dibatalkan.</p>${used.length?W(`<div><b>Masih dipakai di ${used.length} resep:</b> ${used.slice(0,8).map(m=>xe(m.n)).join(', ')}${used.length>8?` dan ${used.length-8} lainnya`:''}. Bahan ini akan dikeluarkan dari resep tersebut, jadi HPP menu itu ikut berubah.</div>`):''}${nl?`<p style="color:var(--mut);margin:0">${nl} catatan stok masuk untuk bahan ini ikut terhapus.</p>`:''}${B(used.length?'Hapus bahan dan keluarkan dari resep':'Hapus bahan')}`)}
 else if(t==='m'){const m=menu.find(x=>x.id==id);if(!m)return;const inP=menu.filter(x=>x.id!=id&&(x.pk||[]).some(([pid])=>pid==id));
  const R=Object.entries(m.r||{}).filter(([k])=>stock[k]),P=(m.pk||[]).map(([pid,q])=>[menu.find(y=>y.id==pid),q]).filter(([y])=>y),has=R.length||P.length;
  openDlg(`<h2>Hapus menu ${xe(m.n)}${has?' beserta resepnya':''}?</h2><p style="margin-top:0;color:var(--mut)">Menu tidak tampil lagi di halaman pesan. Riwayat pesanan lama tetap tersimpan. Tindakan ini tidak bisa dibatalkan.</p>
  ${has?`<div class="part" style="margin:10px 0"><b>${isPkg(m)?'Isi paket':'Resep'} yang ikut dihapus:</b><div style="margin-top:6px;color:var(--mut);font-size:14px">${R.map(([k,q])=>`${xe(stock[k].n)} ${(+q).toLocaleString('id-ID')} ${xe(stock[k].u)}`).concat(P.map(([y,q])=>`${q}× ${xe(y.n)}`)).join(' · ')}</div><div style="margin-top:6px;font-size:13px;color:var(--mut)">Bahan di gudang tidak ikut terhapus.</div></div>`:'<p style="color:var(--mut);margin:0">Menu ini belum punya resep.</p>'}
  ${inP.length?W(`<div><b>Menu ini ada di ${inP.length} paket:</b> ${inP.map(x=>xe(x.n)).join(', ')}. Menu akan dikeluarkan dari isi paket tersebut.</div>`):''}${B(has?'Ya, hapus menu dan resepnya':'Ya, hapus menu')}`)}
 else if(t==='r'){const m=menu.find(x=>x.id==id);if(!m)return;
  openDlg(`<h2>${isPkg(m)?'Kosongkan isi paket':'Hapus resep'} ${xe(m.n)}?</h2><p style="margin-top:0;color:var(--mut)">${isPkg(m)?'Semua menu di dalam paket ini dikeluarkan.':'Semua bahan di resep ini dikeluarkan, jadi pesanan menu ini tidak lagi memotong stok gudang dan HPP menjadi Rp0.'} Menunya sendiri tetap ada.</p>${B(isPkg(m)?'Kosongkan isi paket':'Hapus resep')}`)}}
function delDo(t,id){if(!stCanEd()){toast('Hanya admin tenant yang bisa menghapus');return}
 if(t==='b'){const s=stock[id];if(!s)return;let nr=0;menu.forEach(m=>{if(m.r&&m.r[id]!=null){delete m.r[id];nr++}});delete stock[id];for(let i=stockLog.length-1;i>=0;i--)if(stockLog[i].k===id)stockLog.splice(i,1);const A=adjOf(curT);for(let i=A.length-1;i>=0;i--)if(A[i].k===id)A.splice(i,1);if(inSel===id)inSel=Object.keys(stock)[0];stEdit=null;recDraft=null;toast(`Bahan ${s.n} dihapus${nr?`, dikeluarkan dari ${nr} resep`:''}`)}
 else if(t==='m'){const i=menu.findIndex(x=>x.id==id);if(i<0)return;const m=menu[i];menu.splice(i,1);menu.forEach(x=>{if(x.pk)x.pk=x.pk.filter(([pid])=>pid!=id)});if(cart&&cart[m.n]!=null)delete cart[m.n];if(cart&&cart[id]!=null)delete cart[id];if(menuSel==id)menuSel=menu[0]?menu[0].id:null;recDraft=null;toast(`Menu ${m.n}${Object.keys(m.r||{}).length||(m.pk||[]).length?' dan resepnya':''} dihapus`)}
 else if(t==='r'){const m=menu.find(x=>x.id==id);if(!m)return;m.r={};if(m.pk)m.pk=[];recDraft=null;rerender();
  openDlg(`<h2>${isPkg(m)?'Isi paket':'Resep'} ${xe(m.n)} sudah dihapus</h2><p style="margin-top:0;color:var(--mut)">Apakah menu <b>${xe(m.n)}</b> juga ingin dihapus dari Daftar menu? Kalau tidak, menu tetap ada dan masih bisa dipesan, tetapi tidak memotong stok gudang.</p><div class="row" style="margin-top:14px"><button type="button" class="btn red" data-delok="mx|${m.id}">Ya, hapus menu juga</button><button type="button" class="btn ghost" data-act="dlgx">Tidak, simpan menunya</button></div>`);return}
 else if(t==='mx'){const i=menu.findIndex(x=>x.id==id);if(i<0)return;const m=menu[i];menu.splice(i,1);menu.forEach(x=>{if(x.pk)x.pk=x.pk.filter(([pid])=>pid!=id)});if(menuSel==id)menuSel=menu[0]?menu[0].id:null;recDraft=null;toast(`Resep dan menu ${m.n} dihapus`)}
 closeDlg();rerender()}
const rsList=m=>{const cats=[...new Set(menu.map(x=>x.c))];let vis=0;
 const items=menu.map(x=>{const q=x.n.toLowerCase(),ok=rsOk(x.c,q),nr=isPkg(x)?(x.pk||[]).length:Object.keys(x.r||{}).length;if(ok)vis++;return `<button type="button" class="rsp-it ${x.id===m.id?'on':''}" data-msel="${x.id}" data-rq="${xe(q)}" data-rc="${xe(x.c)}" ${ok?'':'style="display:none"'}>${mThumb(x,36)}<span class="rsp-t"><b>${xe(x.n)}</b><small>${xe(x.c)} · ${nr?nr+(isPkg(x)?' menu':' bahan'):'<span class="rsp-no">belum ada resep</span>'}</small></span></button>`}).join('');
 return `<div class="card rsp-list"><div class="row" style="justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:nowrap"><h2 style="margin:0">Daftar menu <small style="color:var(--mut);font-weight:500;font-size:14px">${menu.length}</small></h2><button type="button" class="btn ghost" style="padding:6px 12px;min-height:36px" data-act="newmenu">+ Menu baru</button></div>
 <input id="rsQ" class="tin tl" type="search" placeholder="Cari menu…" value="${xe(rsQv)}" autocomplete="off">
 <div class="rsp-cats">${['all',...cats].map(c=>`<button type="button" class="cat ${rsCat===c?'on':''}" data-rscat="${xe(c)}">${c==='all'?'Semua':xe(c)} <small>${c==='all'?menu.length:menu.filter(x=>x.c===c).length}</small></button>`).join('')}</div>
 <div class="rsp-items">${items}<p class="rsp-none" style="${vis?'display:none;':''}color:var(--mut);margin:8px 4px">Tidak ada menu yang cocok.</p></div></div>`};
const rsHead=m=>{const hp=hpp(m);return `<div class="card rsp-head">${mThumb(m,88)}<div style="flex:1;min-width:0"><div style="font-size:13px;color:var(--mut)">${xe(m.c)}${isPkg(m)?' · paket':''}</div><h2 style="margin:2px 0 6px">${xe(m.n)}</h2><div class="rsp-kv"><span>Harga jual <b>${rp(m.p)}</b></span><span>HPP <b>${rp(hp)}</b></span><span>Margin <b style="color:var(--ok)">${m.p?Math.round((1-hp/m.p)*100):0}%</b></span></div>
 <div class="row" style="margin-top:10px;gap:8px;align-items:center"><label class="btn ghost" style="cursor:pointer;margin:0;padding:6px 14px;min-height:38px">${m.img?'Ganti foto':'Upload foto'}<input type="file" id="mFoto" accept="image/*" style="display:none"></label>${m.img?'<button type="button" class="btn ghost" style="padding:6px 14px;min-height:38px" data-act="mfotox">Hapus foto</button>':''}${stCanEd()?(Object.keys(m.r||{}).length||(m.pk||[]).length?`<button type="button" class="btn ghost" style="padding:6px 14px;min-height:38px;color:var(--red,#c62828)" data-delask="r|${m.id}">${isPkg(m)?'Hapus isi paket':'Hapus resep'}</button>`:`<button type="button" class="btn ghost" style="padding:6px 14px;min-height:38px;color:var(--red,#c62828)" data-delask="m|${m.id}">Hapus menu</button>`):''}<small style="color:var(--mut)">Foto tampil di Harga menu, menu pesanan, dan isi paket.</small></div></div></div>`};
V.gudang=()=>{const L=low();return `<div class="row" style="justify-content:space-between;align-items:flex-start;gap:10px"><h1 style="margin-bottom:0">Stok gudang bahan <span class="code">G-01 · G-07</span></h1><div class="row" style="margin-top:6px"><a class="btn ghost" href="#mutasi" style="text-decoration:none">Mutasi stok harian</a><button type="button" class="btn ghost" data-act="xstock">Export stok ke Excel</button></div></div><p class="sub">Stok berkurang otomatis dari resep setiap pesanan. Bahan di bawah batas minimum ditandai dan masuk ke lonceng peringatan.</p>
 ${stCanEd()?`<div class="card row" style="align-items:center;gap:10px;margin:14px 0;padding:14px 18px"><div style="flex:1;min-width:220px"><b>Upload stok dari Excel</b><div style="font-size:13px;color:var(--mut)">Unduh template, isi stok, stok minimum, dan harga per satuan, lalu upload. Bahan baru otomatis ditambahkan. Data dicek dulu di pratinjau sebelum disimpan. Bisa .xlsx atau .csv, termasuk file hasil Export stok.</div></div><button type="button" class="btn ghost" data-act="stpl">Unduh template</button><label class="btn red" style="cursor:pointer;margin:0">Upload file Excel<input type="file" id="stkFile" accept=".xlsx,.csv" style="display:none"></label></div>`:''}
 ${L.length?`<div class="alert">${svg('box')}<div><b>${L.length} bahan di bawah stok minimum:</b> ${L.slice(0,6).map(s=>xe(s.n)).join(', ')}${L.length>6?` dan ${L.length-6} lainnya`:''}. Segera buat pembelian. <button type="button" class="btn ghost" style="padding:2px 12px;min-height:32px;margin-left:4px" data-bhgo="kurang">Lihat daftarnya</button></div></div>`:''}
 ${bahanEditor()}<div class="grid g2" style="align-items:start">
 <div style="display:contents"><form class="card" id="inF"><h2>Input stok masuk <span class="code">G-03</span></h2>
 <label class="f"><span>Bahan</span><span class="row" style="flex-wrap:nowrap;gap:6px"><select id="inB" style="flex:1">${Object.entries(stock).map(([k,s])=>`<option value="${k}" ${k===inSel?'selected':''}>${s.n} (${s.u})</option>`).join('')}<option value="__new">+ Tambah bahan baru…</option></select><button type="button" class="btn ghost" style="padding:6px 12px;min-height:44px" data-bedit="inB">Ubah nama</button></span></label><p style="margin:-4px 0 10px;font-size:13px;color:var(--mut)">Bahan belum ada? Pilih <b>+ Tambah bahan baru</b> di daftar.</p>
 <div class="row" style="flex-wrap:nowrap"><label class="f" style="flex:1"><span>Jumlah</span><input id="inQ" type="number" value="2000" inputmode="numeric"></label><label class="f" style="flex:1"><span>Total harga</span><input id="inP" type="number" value="60000" inputmode="numeric"></label></div>
 <label class="f"><span>Pemasok / no. nota</span><input id="inS" placeholder="Toko Sumber Rejeki · INV-0412"></label><button class="btn" style="width:100%">Tambah stok</button></form>
 <div class="card"><h2>Riwayat stok masuk</h2><p style="margin-top:0;color:var(--mut)">${stCanEd()?'Salah input? Ubah atau hapus, stok ikut disesuaikan. Setiap perubahan tercatat di bawah entri.':'Hanya admin tenant yang bisa mengubah atau menghapus. Kalau ada salah input, tekan Ajukan koreksi dan admin yang memutuskan.'}</p>
 ${stockLog.length?stockLog.map(e=>{const s=stock[e.k];return e.id===stEdit&&stCanEd()?`<div class="part"><b>${s.n}</b> · ${e.at}
  <div class="row" style="flex-wrap:nowrap;margin-top:8px"><label class="f" style="flex:1;margin:0"><span>Jumlah (${s.u})</span><input class="tin" type="number" id="eq" value="${e.q}"></label><label class="f" style="flex:1;margin:0"><span>Total harga</span><input class="tin" type="number" id="ep" value="${e.p}"></label></div>
  <label class="f" style="margin-top:8px"><span>Pemasok / nota</span><input id="es" value="${e.sup.replace(/"/g,'&quot;')}"></label><div class="row"><button class="btn" data-lsave="${e.id}">Simpan</button><button class="btn ghost" data-act="lcancel">Batal</button></div></div>`
  :stRow(e,s)}).join(''):'<p style="color:var(--mut)">Belum ada stok masuk.</p>'}</div></div></div>`};

const week=[['Jum',2.1,1.4],['Sab',3.6,2.3],['Min',3.2,2.0],['Sen',1.2,0.8],['Sel',1.4,0.9],['Rab',1.6,1.1],['Kam',1.9,1.2]];
V.keuangan=()=>{if(CLOUD||salesOf(curT).length)return finReal();if(week.every(x=>!x[1]&&!x[2]))return `<h1>Keuangan ${xe(tName(curT))} <span class="code">F-01</span></h1><p class="sub">Laporan laba rugi, COGS, dan pendapatan harian per tenant.</p><div class="card" style="max-width:640px"><h2>Belum ada transaksi</h2><p style="color:var(--mut);margin:0">Tenant ini baru dibuat. Laporan terisi otomatis setelah kasir menutup tagihan pertama. Isi dulu stok bahan di Gudang dan atur tarif meja.</p><div class="row" style="margin-top:14px"><a class="btn red" style="text-decoration:none" href="#gudang">Isi stok gudang</a><a class="btn ghost" style="text-decoration:none" href="#tarif">Atur tarif meja</a></div></div>`;const sewa=week.reduce((a,x)=>a+x[1],0)*1e6,fb=week.reduce((a,x)=>a+x[2],0)*1e6,cogs=fb*.34,OB=opxWeek(curT),opex=OB.total,gross=sewa+fb-cogs,net=gross-opex,mx=Math.max(0.1,...week.map(x=>x[1]+x[2]));
 return `<h1>Laba bersih minggu ini ${rp(net)} <span class="code">F-01</span></h1><p class="sub">20 sampai 26 November 2026. Sewa meja menyumbang ${Math.round(sewa/(sewa+fb)*100)}% pendapatan. Pendapatan masih angka contoh; biaya operasional diambil dari input admin tenant.</p>
 <div class="kpis">${[['Pendapatan sewa meja',sewa,'+8% dari minggu lalu','ok'],['Pendapatan F&B',fb,'+3%','ok'],['COGS (bahan terpakai)',cogs,`${Math.round(cogs/fb*100)}% dari F&B`,'amber'],['Laba kotor',gross,`${Math.round(gross/(sewa+fb)*100)}% dari pendapatan`,'ok'],['Biaya operasional',opex,role()==='admin'?'<a href="#biaya">Dari input admin · lihat rincian</a>':'Dari input admin tenant','amber'],['Laba bersih',net,`${Math.round(net/(sewa+fb)*100)}% dari pendapatan`,net<0?'redt':'ok']].map(([l,v,d,c])=>`<div class="card kpi"><div class="l">${l}</div><div class="v">${v<0?'-':''}<small>Rp</small>${Math.round(Math.abs(v)).toLocaleString('id-ID')}</div><div class="d" style="color:var(--${c})">${d}</div></div>`).join('')}</div>
 <div class="grid g2" style="margin-top:16px"><div class="card"><h2>Pendapatan harian (juta rupiah)</h2><div class="bars">${week.map(([d,a,b])=>`<div class="bar"><span>${d}</span><div class="tr"><div class="a" style="width:${a/mx*100}%"></div><div class="b" style="width:${b/mx*100}%"></div></div><b class="n" style="text-align:right">${(a+b).toFixed(1).replace('.',',')} jt</b></div>`).join('')}</div>
 <div class="legend"><span><i style="background:var(--felt2)"></i>Sewa meja</span><span><i style="background:var(--red)"></i>F&B</span></div></div>
 <div class="card"><h2>Laba rugi ringkas <span class="code">F-05</span></h2>${[['Pendapatan',sewa+fb],['COGS',-cogs],['Laba kotor',gross],['Biaya operasional',-opex],['Laba bersih',net]].map(([a,b],i)=>`<div class="price"><span>${i%2?'&nbsp;&nbsp;':''}${a}</span><b ${i===4?'class="total"':''}>${b<0?'-':''}${rp(Math.abs(b))}</b></div>${i===3?OB.cats.map(([k,v])=>`<div class="price" style="font-size:14px;color:var(--mut)"><span>&nbsp;&nbsp;&nbsp;&nbsp;${xe(k)}</span><span>-${rp(v)}</span></div>`).join(''):''}`).join('')}
 <h2 style="margin-top:16px">Menu terlaris</h2>${[['Kopi susu aren',182],['Es teh manis',164],['Mie goreng',97]].map(([a,b])=>`<div class="price"><span>${a}</span><b>${b} porsi</b></div>`).join('')}</div></div>`};


const gated=id=>role()==='tamu'&&!member&&['booking','pesan','skor','bookingsaya','riwayatskor','panggil','antrian','turnamen'].includes(id);
function pick(){const h=location.hash.slice(1),Rt=parseRoute(h);
 if(Rt.t){if(role()==='owner'){if(!ownerIn||Rt.t!==curT){ownerIn=true;switchT(Rt.t)}}else if(!(staff&&staff.t&&staff.t!==Rt.t)&&Rt.t!==curT)switchT(Rt.t)}
 let id=Rt.v;const ok=views.filter(canSee);if(!ok.find(x=>x.id===id))id=ok[0].id;
 const b=ctxSlug(),want=b?(id==='beranda'?b:b+'-'+id):id;if(h!==want)history.replaceState(null,'','#'+want);return id}
function nextMid(){const v=menu.map(x=>x.id).filter(x=>Number.isFinite(x));return (v.length?Math.max(...v):0)+1}
function fixMids(){const seen=new Set();let n=0;menu.forEach(x=>{if(!Number.isFinite(x.id)||seen.has(x.id)){x.id=null;n++}else seen.add(x.id)});if(n)menu.forEach(x=>{if(x.id==null){x.id=nextMid()}});if(n&&!menu.some(x=>x.id===menuSel)&&menu[0])menuSel=menu[0].id}
function brandHead(){const t=ctxSlug()?tOf(curT):null,nm=t&&t.n?t.n:(window.APP_NAME||'Cafe Mahjong');if(document.title!==nm)document.title=nm;let l=document.querySelector('link[rel="icon"]');if(!l){l=document.createElement('link');l.rel='icon';document.head.appendChild(l)}if(!l.dataset.def)l.dataset.def=l.getAttribute('href')||'./icon.svg';const h=t&&t.logo?t.logo:l.dataset.def;if(l.getAttribute('href')!==h)l.setAttribute('href',h);try{iosHead(t,nm)}catch(_){}}
/* iPhone: pasang website ke Layar Utama (Safari > Bagikan > Tambahkan ke Layar Utama) */
const IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
const IOS_APP=()=>!!(navigator.standalone||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches));
const iosIco={};
function iosMeta(n,v){let m=document.querySelector(`meta[name="${n}"]`);if(!m){m=document.createElement('meta');m.name=n;document.head.appendChild(m)}if(m.getAttribute('content')!==v)m.setAttribute('content',v)}
function iosHead(t,nm){iosMeta('apple-mobile-web-app-title',nm);try{const th=thOf(t&&!(role()==='owner'&&!ownerIn)?t:null);if(th&&th.bg)iosMeta('theme-color',th.bg)}catch(_){}
 let l=document.querySelector('link[rel="apple-touch-icon"]');if(!l){l=document.createElement('link');l.rel='apple-touch-icon';document.head.appendChild(l)}if(!l.dataset.def)l.dataset.def=l.getAttribute('href')||'./apple-touch-icon.png';
 const set=h=>{if(l.getAttribute('href')!==h)l.setAttribute('href',h)};if(!t||!t.logo){set(l.dataset.def);return}
 const k=t.id+'|'+t.logo.length+'|'+t.logo.slice(-24);if(iosIco[k]){set(iosIco[k]);return}
 const im=new Image();im.onload=()=>{try{const S=180,c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d'),w=im.naturalWidth||S,h=im.naturalHeight||S;
  const p=document.createElement('canvas');p.width=p.height=4;const px=p.getContext('2d');px.drawImage(im,0,0,w,h,0,0,Math.max(4,Math.round(4*w/Math.max(w,h))),Math.max(4,Math.round(4*h/Math.max(w,h))));const d=px.getImageData(0,0,1,1).data;
  x.fillStyle=d[3]>200?`rgb(${d[0]},${d[1]},${d[2]})`:'#ffffff';x.fillRect(0,0,S,S);const r=Math.min(S/w,S/h);x.drawImage(im,(S-w*r)/2,(S-h*r)/2,w*r,h*r);
  iosIco[k]=c.toDataURL('image/png');if(tOf(curT)===t)set(iosIco[k])}catch(_){set(l.dataset.def)}};im.onerror=()=>set(l.dataset.def);im.src=t.logo}
function iosHint(){if(!IOS||IOS_APP()||window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform())return '';const t=ctxSlug()?tOf(curT):null;if(!t)return '';
 let off='';try{off=localStorage.getItem('cm_ios_hint_off')||''}catch(_){}if(off.split(',').includes(t.id))return '';
 return `<div class="card ioshint" role="note" style="display:flex;gap:12px;align-items:flex-start;margin:0 0 14px;padding:12px 14px">${tLogo(t,36)}<div style="flex:1;min-width:0"><b>Pasang ${xe(t.n)} di iPhone</b><br><small style="color:var(--mut)">Tekan tombol <b>Bagikan</b> (kotak dengan panah ke atas) di bawah layar Safari, lalu pilih <b>Tambahkan ke Layar Utama</b>. Ikonnya muncul seperti aplikasi biasa, tanpa App Store.</small></div><button type="button" class="btn ghost sm" data-ioshx="${xe(t.id)}" aria-label="Tutup petunjuk">Tutup</button></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-ioshx]');if(!b)return;try{const L=(localStorage.getItem('cm_ios_hint_off')||'').split(',').filter(Boolean);L.push(b.dataset.ioshx);localStorage.setItem('cm_ios_hint_off',L.join(','))}catch(_){}const c=b.closest('.ioshint');if(c)c.remove()});
const iosSteps=t=>`<ol style="margin:6px 0 0;padding-left:20px;line-height:1.55"><li>Buka link website ${xe(t.n)} di <b>Safari</b> (bukan Chrome atau browser di dalam WhatsApp).</li><li>Tekan tombol <b>Bagikan</b> (kotak dengan panah ke atas) di bawah layar.</li><li>Geser ke bawah, pilih <b>Tambahkan ke Layar Utama</b>.</li><li>Tekan <b>Tambah</b>. Ikon ${xe(t.n)} muncul di layar utama, buka dari ikon itu lalu masuk seperti biasa.</li></ol>`;
function iosDlg(id){const t=TEN.find(x=>x.id===id);if(!t)return;const u=shW(t);
 openDlg(`<h2>${xe(t.n)} di iPhone</h2><p style="margin-top:0;color:var(--mut)">Gratis dan bisa langsung dipakai. Website cafe ini dipasang ke Layar Utama iPhone atau iPad dengan nama dan logo ${xe(t.n)}, tanpa App Store.</p>
 <div class="row" style="align-items:flex-start;gap:16px;flex-wrap:wrap"><div style="text-align:center">${qrSvg(u,150)}<br><small style="color:var(--mut)">Pindai dengan kamera iPhone</small></div><div style="flex:1;min-width:220px"><label class="f"><span>Link untuk iPhone</span><div class="row" style="flex-wrap:nowrap;gap:6px"><input readonly value="${xe(u)}" style="flex:1;min-width:0;font-size:12px"><button type="button" class="btn ghost sm" style="flex:none" data-lcp="${xe(u)}">Salin</button></div></label><b>Cara pasang</b>${iosSteps(t)}</div></div>
 ${t.logo?'':'<p class="note">Logo toko belum diunggah, jadi ikon di iPhone memakai logo Cafe Mahjong. Unggah logo lewat tombol Ubah nama & logo, lalu pasang ulang ikonnya.</p>'}<div class="row" style="justify-content:flex-end"><button type="button" class="btn ghost" data-act="dlgx">Tutup</button></div>`)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-tios]');if(!b)return;iosDlg(b.dataset.tios)});
const IDLE_MIN={user:60,dapur:60,tamu:10,spv:10,admin:10,owner:10},IDLE_K='cm_last_act';
const idleWho=()=>member?'tamu':(staff||ownerIn)&&curRole!=='tamu'?curRole:'';
const idleMark=()=>{try{localStorage.setItem(IDLE_K,String(Date.now()))}catch(_){}};
const idleLast=()=>{try{return +localStorage.getItem(IDLE_K)||0}catch(_){return 0}};
let idleT0=0;
function idleCheck(){const r=idleWho();if(!r)return;const lim=(IDLE_MIN[r]||10)*60000,last=idleLast()||idleT0||Date.now();if(!idleT0)idleT0=last;if(Date.now()-last<lim)return;
 const lbl=IDLE_MIN[r]>=60?'1 jam':IDLE_MIN[r]+' menit';if(CLOUD)CMB.logout();member=null;staff=null;ownerIn=false;curRole='tamu';authStep='masuk';authMode='masuk';closeDlg&&closeDlg();location.hash='akun';idleMark();
 setTimeout(()=>toast(`Kamu otomatis keluar karena tidak ada aktivitas selama ${lbl}. Silakan masuk lagi dengan username dan password.`),400);rerender()}
let idleW=0;['pointerdown','keydown','touchstart','wheel','scroll'].forEach(ev=>addEventListener(ev,()=>{const n=Date.now();if(n-idleW<5000)return;idleCheck();idleMark();idleW=n},{passive:true,capture:true}));
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')idleCheck()});
setInterval(idleCheck,20000);
const MNOTIF=[{id:1,tenant_id:'kmg',judul:'Happy hour siang',isi:'Diskon 20% tarif meja Senin sampai Kamis pukul 13.00 sampai 16.00.',created_at:new Date(Date.now()-864e5).toISOString()}];
let MN=[],mnFor='',mnBusy=false,mnTimer=0,pnSent={},pnFor='',mbL=null,mbFor='',mbErr='',mbQv='';
const mnKey=k=>'cm_mn_'+k+'_'+(member&&(member.id||member.u)||'');
const mnGet=k=>{try{return +localStorage.getItem(mnKey(k))||0}catch(_){return 0}},mnSet=(k,v)=>{try{localStorage.setItem(mnKey(k),String(v))}catch(_){}};
const mnUnread=()=>{const r=mnGet('read');return MN.filter(x=>+x.id>r).length};
const mnWhen=s=>new Date(s).toLocaleString('id-ID',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
async function mnPoll(){if(!member||mnBusy)return;mnBusy=true;try{const L=CLOUD?await CMB.myNotifs():MNOTIF.slice().sort((a,b)=>b.id-a.id);MN=L;const top=L.reduce((m,x)=>Math.max(m,+x.id),0),seen=mnGet('seen');
 if(seen&&top>seen){const nw=L.filter(x=>+x.id>seen).slice(0,3);nw.forEach(x=>{CMB.notifyLocal&&CMB.notifyLocal(x.judul,x.isi||tName(x.tenant_id))});toast(nw.length>1?`${nw.length} promo baru. Ketuk lonceng untuk melihat.`:`Promo baru dari ${tName(nw[0].tenant_id)}: ${nw[0].judul}`)}
 if(top>seen||!seen)mnSet('seen',top||1);bell()}catch(_){}mnBusy=false}
function mnTick(){if(!member){mnFor='';MN=[];return}const k=member.id||member.u;if(mnFor===k)return;mnFor=k;CMB.askNotifyPermission&&CMB.askNotifyPermission();mnPoll();if(!mnTimer){mnTimer=setInterval(()=>{if(member)mnPoll()},60000);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&member)mnPoll()})}}
function mnDlg(){const top=MN.reduce((m,x)=>Math.max(m,+x.id),0),r=mnGet('read');openDlg(`<h2>Notifikasi promo</h2>${MN.length?`<div class="mn-list">${MN.map(x=>`<div class="mn-it${+x.id>r?' new':''}"><small>${xe(tName(x.tenant_id))} · ${xe(mnWhen(x.created_at))}</small><b>${xe(x.judul)}</b>${x.isi?`<p>${xe(x.isi).replace(/\n/g,'<br>')}</p>`:''}</div>`).join('')}</div>`:'<p style="color:var(--mut)">Belum ada notifikasi. Promo dari cafe akan muncul di sini.</p>'}<div class="row" style="margin-top:12px"><button type="button" class="btn ghost" data-act="dlgx">Tutup</button></div>`);if(top>r)mnSet('read',top);bell()}
const prTxt=r=>r.k==='member'?`Diskon ${r.disc}% makanan & minuman untuk member baru di kunjungan pertama.`:`Diskon ${r.disc}% tarif meja, ${r.days&&r.days.length===7?'setiap hari':(r.days||[]).map(x=>DN[x]).join(', ')} pukul ${r.from}.00 sampai ${r.to}.00.`;
function pnLoad(){if(!CLOUD||!curT||pnFor===curT)return;pnFor=curT;const t=curT;CMB.notifSent(t).then(L=>{pnSent[t]=L;if(location.hash.endsWith('promo'))rerender()}).catch(()=>{})}
function pnHist(){pnLoad();const L=CLOUD?(pnSent[curT]||[]):MNOTIF.filter(x=>x.tenant_id===curT).sort((a,b)=>b.id-a.id);return `<div class="card" style="max-width:760px;margin-top:16px"><h2>Promo yang sudah dikirim ke member</h2>${L.length?`<div class="mn-list">${L.slice(0,10).map(x=>`<div class="mn-it"><small>${xe(mnWhen(x.created_at))}</small><b>${xe(x.judul)}</b>${x.isi?`<p>${xe(x.isi)}</p>`:''}</div>`).join('')}</div>`:'<p style="color:var(--mut);margin:0">Belum ada. Tekan <b>Kirim ke member</b> di salah satu promo di atas.</p>'}<p class="note">Notifikasi muncul di lonceng aplikasi member yang daftar di cafe ini atau pernah booking di sini. Di APK Android juga muncul di bar notifikasi HP saat aplikasi dibuka.</p></div>`}
function pnDlg(i){prRead();const r=HH[i];if(!r)return;openDlg(`<h2>Kirim promo ke member</h2><p style="margin-top:0;color:var(--mut)">Judul dan isi sudah terisi dari promo ini. Ubah dulu kalau perlu, lalu tekan Kirim.</p><label class="f"><span>Judul notifikasi</span><input id="pnJ" maxlength="80" value="${xe(r.n||'Promo')}"></label><label class="f"><span>Isi pesan</span><textarea id="pnI" rows="4" maxlength="500" style="border:1px solid var(--line);background:var(--bg);border-radius:10px;padding:10px 12px;width:100%;font:inherit">${xe(prTxt(r))}</textarea></label>${r.on?'':'<p class="alert" style="margin:0 0 10px">Promo ini sedang nonaktif dan tidak tampil di beranda. Notifikasi tetap bisa dikirim.</p>'}<p style="font-size:13px;color:var(--mut)">Dikirim ke semua member yang daftar di cafe ini atau pernah booking di sini.</p><div class="row"><button type="button" class="btn red" data-prsendok="${i}">Kirim sekarang</button><button type="button" class="btn ghost" data-act="dlgx">Batal</button></div>`)}
function pnSend(i,bt){const r=HH[i],j=($('#pnJ').value||'').trim(),s=($('#pnI').value||'').trim();if(!j){toast('Judul notifikasi wajib diisi');return}
 if(!CLOUD){MNOTIF.push({id:MNOTIF.reduce((m,x)=>Math.max(m,x.id),0)+1,tenant_id:curT,judul:j,isi:s,promo:r&&r.n,created_at:new Date().toISOString()});closeDlg();toast('Promo terkirim ke member');rerender();return}
 bt.disabled=true;CMB.notifSend(curT,j,s,r&&r.n).then(()=>{pnFor='';closeDlg();toast('Promo terkirim ke member');rerender()}).catch(err=>{bt.disabled=false;toast(err.message)})}
const mbScope=()=>role()==='owner'&&!ownerIn?'*':curT;
function mbLoad(force){const sc=mbScope();if(!force&&mbFor===sc)return;mbFor=sc;mbL=null;mbErr='';
 if(!CLOUD){mbL=ACCS.filter(a=>a.role==='tamu').map((a,k)=>({id:a.u,username:a.u,nama:a.nama,email:a.email,hp:a.hp,foto:a.foto||null,active:true,created_at:new Date(Date.now()-(k+3)*864e5*7).toISOString(),home_tenant:sc==='*'?(TEN[0]||{}).id:sc,n_booking:k?1:3,last_booking:k?null:isoD(-2)}));return}
 CMB.members(sc==='*'?null:sc).then(L=>{if(mbFor!==sc)return;mbL=L;rerender()}).catch(err=>{mbErr=err.message;mbL=[];rerender()})}
const mbOk=m=>!mbQv||[m.nama,m.username,m.email,m.hp].join(' ').toLowerCase().includes(mbQv);
const mbJoin=m=>m.created_at?fmtD(String(m.created_at).slice(0,10)):'-';
V.member=()=>{mbLoad();const all=mbScope()==='*',L=mbL||[],t=TEN.find(x=>x.id===curT),d30=Date.now()-30*864e5;
 return `<h1>Kelola member</h1><p class="sub">Member adalah pelanggan yang daftar sendiri lewat aplikasi atau website${all?', di semua cafe':' '+xe(t?t.n:'')}. ${all?'':'Termasuk member dari cafe lain yang pernah booking di sini.'}</p>
 <div class="grid g3" style="margin-bottom:16px"><div class="card"><small style="color:var(--mut)">Jumlah member</small><div class="total">${L.length}</div></div><div class="card"><small style="color:var(--mut)">Daftar 30 hari terakhir</small><div class="total">${L.filter(m=>new Date(m.created_at).getTime()>d30).length}</div></div><div class="card"><small style="color:var(--mut)">Pernah booking</small><div class="total">${L.filter(m=>m.n_booking>0).length}</div></div></div>
 <div class="card scroll"><div class="row" style="justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px"><h2 style="margin:0">Daftar member</h2><div class="row" style="gap:8px;flex-wrap:wrap"><input id="mbQ" placeholder="Cari nama, username, email, atau HP" value="${xe(mbQv)}" style="min-width:240px"><button type="button" class="btn red" data-act="mbxl" ${L.length?'':'disabled'}>Export ke Excel</button><button type="button" class="btn ghost" data-act="mbre">Muat ulang</button></div></div>
 ${mbL===null?'<p style="color:var(--mut)">Memuat data member...</p>':mbErr?`<p class="alert">${xe(mbErr)}</p>`:L.length?`<table class="t2 stack"><thead><tr><th>Member</th><th>Kontak</th><th>Terdaftar</th>${all?'<th>Cafe asal</th>':''}<th class="n">Booking</th><th>Terakhir booking</th><th>Status</th><th></th></tr></thead><tbody>
 ${L.map((m,k)=>`<tr data-mbq="${xe([m.nama,m.username,m.email,m.hp].join(' ').toLowerCase())}" ${mbOk(m)?'':'style="display:none"'}><td><div class="row" style="flex-wrap:nowrap;gap:10px;align-items:center">${m.foto?`<img src="${xe(m.foto)}" alt="" class="mb-av">`:`<span class="mb-av">${xe(ini(m.nama||m.username||'?'))}</span>`}<div><b>${xe(m.nama||'-')}</b><br><small style="color:var(--mut)">@${xe(m.username||'')}</small></div></div></td><td>${xe(m.email||'-')}<br><small style="color:var(--mut)">${xe(m.hp||'-')}</small></td><td>${mbJoin(m)}</td>${all?`<td>${m.home_tenant?xe(tName(m.home_tenant)):'-'}</td>`:''}<td class="n">${m.n_booking||0}</td><td>${m.last_booking?fmtD(String(m.last_booking).slice(0,10)):'-'}</td><td><span class="pill ${m.active===false?'p-bad':'p-ok'}">${m.active===false?'Nonaktif':'Aktif'}</span></td><td><button type="button" class="btn ghost sm" data-mbsee="${k}">Lihat profil</button></td></tr>`).join('')}</tbody></table><p class="note" id="mbNone" style="${L.some(mbOk)?'display:none':''}">Tidak ada member yang cocok dengan pencarian.</p>`:'<p style="color:var(--mut)">Belum ada member. Member muncul di sini setelah pelanggan daftar lewat aplikasi atau website cafe.</p>'}</div>`};
function mbSee(k){const m=(mbL||[])[k];if(!m)return;const R=(a,b)=>`<div class="price"><span>${a}</span><b style="font-size:14px;text-align:right;overflow-wrap:anywhere">${b}</b></div>`;openDlg(`<h2>Profil member</h2><div class="row" style="gap:14px;align-items:center;margin-bottom:12px">${m.foto?`<img src="${xe(m.foto)}" alt="" class="mb-av lg">`:`<span class="mb-av lg">${xe(ini(m.nama||m.username||'?'))}</span>`}<div><b style="font-size:18px">${xe(m.nama||'-')}</b><br><span style="color:var(--mut)">@${xe(m.username||'')}</span></div></div>
 ${R('Email',xe(m.email||'-'))}${R('No. HP',xe(m.hp||'-'))}${R('Terdaftar',mbJoin(m))}${R('Cafe asal',m.home_tenant?xe(tName(m.home_tenant)):'-')}${R('Jumlah booking',m.n_booking||0)}${R('Terakhir booking',m.last_booking?fmtD(String(m.last_booking).slice(0,10)):'-')}${R('Status',m.active===false?'Nonaktif':'Aktif')}
 <div class="row" style="margin-top:12px">${m.hp?`<a class="btn ghost" style="text-decoration:none" target="_blank" rel="noopener" href="https://wa.me/${xe(String(m.hp).replace(/\D/g,'').replace(/^0/,'62'))}">Chat WhatsApp</a>`:''}<button type="button" class="btn ghost" data-act="dlgx">Tutup</button></div>`)}
function mbXl(){const all=mbScope()==='*',L=(mbL||[]).filter(mbOk),t=TEN.find(x=>x.id===curT);if(!L.length){toast('Tidak ada member untuk di-export');return}
 const H=['No','Nama','Username','Email','No. HP','Tanggal daftar',...(all?['Cafe asal']:[]),'Jumlah booking','Terakhir booking','Status'];
 const rows=[H,...L.map((m,i)=>[i+1,m.nama||'',m.username||'',m.email||'',m.hp||'',mbJoin(m),...(all?[m.home_tenant?tName(m.home_tenant):'']:[]),m.n_booking||0,m.last_booking?fmtD(String(m.last_booking).slice(0,10)):'',m.active===false?'Nonaktif':'Aktif'])];
 dl(makeXlsx([{name:'Member',rows,w:[5,24,18,28,16,14,...(all?[22]:[]),10,16,10]}]),'member-'+(all?'semua-cafe':(t?t.slug:'cafe'))+'-'+DMY().replace(/\//g,'-')+'.xlsx')}
document.addEventListener('input',e=>{if(e.target&&e.target.id==='mbQ'){mbQv=e.target.value.trim().toLowerCase();let n=0;document.querySelectorAll('tr[data-mbq]').forEach(r=>{const ok=!mbQv||r.dataset.mbq.includes(mbQv);r.style.display=ok?'':'none';if(ok)n++});const z=$('#mbNone');if(z)z.style.display=n?'none':''}});
const SALES={};const salesOf=id=>SALES[id]||(SALES[id]=[]);const SHIFTS={};const shOf=id=>SHIFTS[id]||(SHIFTS[id]=[]);const REFS={};const rfOf=id=>REFS[id]||(REFS[id]=[]);
const dKey=x=>{const d=new Date(x);return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())};
function recSale(t,method,cx){try{const b=bill(t),items=(t.fb||[]).map(([n,q,p])=>[n,q,p]),cogs=Math.round(items.reduce((a,[n,q])=>{const m=menu.find(x=>x.n===n);return a+(m?hpp(m)*q:0)},0)),now=Date.now();
 const L=salesOf(curT),sh=shOf(curT).find(s=>!s.tutup),pm={};if(/^(Split|Pisah)/.test(method)&&parts.length){let rest=b.tot;parts.forEach((p,i)=>{const a=i===parts.length-1?rest:(p.amt!=null?p.amt:Math.round(b.tot/parts.length));rest-=a;pm[p.m]=(pm[p.m]||0)+a})}else pm[method]=b.tot;let ps;if(/^(Split|Pisah)/.test(method)&&parts.length){try{const S=spCalc(t,b);let rest=b.tot;ps=parts.map((p,i)=>{const a=i===parts.length-1?rest:(p.amt!=null?p.amt:Math.round(b.tot/parts.length));rest-=a;return {m:p.m,amt:a,it:p.it||'',fb:Object.entries(S.its[i]||{}).map(([n,q])=>{const x=items.find(y=>y[0]===n);return [n,q,x?x[2]:0]}),x:S.x[i]||0}})}catch(_){ps=undefined}}L.unshift({id:'TR-'+now.toString(36).toUpperCase()+Math.floor(Math.random()*36).toString(36).toUpperCase(),at:now,d:dKey(now),t:t.n,m:method,sewa:Math.round(b.sewa-b.hh-(b.pj||0)-(b.bs||0)-poVs(b)),fb:Math.round(b.f-b.mb-(b.bf||0)-(b.vp||0)+poVs(b)),sv:b.sv,tax:b.tax,dp:b.dp,tot:b.tot,cogs,items,min:b.billed,pl:t.pl||4,who:t.who||'',by:staff?staff.nama:(role()==='owner'?'Owner':''),pm,...(ps?{ps}:{}),...(t.po?{po:poRec(t,b)}:{}),...(t.bn?{bn:{id:t.bn.id,n:t.bn.n,harga:t.bn.harga,menit:t.bn.menit,d:(b.bs||0)+(b.bf||0)}}:{}),...(t.pj?{pj:{mid:t.pj.mid,nm:t.pj.nm,menit:b.pjm,val:b.pj,ref:t.pj.ref,sisa:t.pj.sisa}}:{}),...(cx?{cash:cx}:{}),...(sh?{sh:sh.id}:{})});if(t.pj)pjLock(t.pj.ref,L[0].id);if(t.po)poAfterSale(L[0],b);if(L.length>2000)L.length=2000}catch(e){console.error(e)}}
let finP='7';
const finRange=()=>{const now=new Date(),end=dKey(now);if(finP==='bulan'){const s=new Date(now.getFullYear(),now.getMonth(),1);return {s:dKey(s),e:end,n:now.getDate(),lbl:now.toLocaleDateString('id-ID',{month:'long',year:'numeric'})}}const n=+finP,s=new Date(now.getFullYear(),now.getMonth(),now.getDate()-(n-1));return {s:dKey(s),e:end,n,lbl:n===1?'Hari ini, '+now.toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'}):s.toLocaleDateString('id-ID',{day:'numeric',month:'short'})+' sampai '+now.toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'})}};
const finOpex=(R)=>{const O=opxOf(curT),m={};O.items.forEach(it=>{const v=it.rut?(it.d<=R.e?Math.round(it.a*R.n/30):0):(it.d>=R.s&&it.d<=R.e?it.a:0);if(v)m[it.c]=(m[it.c]||0)+v});const cats=Object.entries(m).sort((a,b)=>b[1]-a[1]);return {total:cats.reduce((a,x)=>a+x[1],0),cats}};
// uang masuk per metode bayar (setelah refund) untuk Keuangan
function finPm(L,RF){const P={};L.forEach(x=>Object.entries(x.pm&&Object.keys(x.pm).length?x.pm:{[x.m||'Lainnya']:+x.tot||0}).forEach(([m,v])=>P[m]=(P[m]||0)+(+v||0)));RF.forEach(x=>Object.entries(x.pm||{}).forEach(([m,v])=>P[m]=(P[m]||0)-(+v||0)));return [...PAY_ALL.filter(m=>P[m]||payL().includes(m)),...Object.keys(P).filter(m=>!PAY_ALL.includes(m)&&P[m])].map(m=>[m,Math.round(P[m]||0),L.filter(x=>x.pm&&x.pm[m]||(!x.pm&&x.m===m)).length])}
function finReal(){const R=finRange(),L=salesOf(curT).filter(x=>x.d>=R.s&&x.d<=R.e),RF=rfFin(R),sum=k=>L.reduce((a,x)=>a+(+x[k]||0),0)-RF.reduce((a,x)=>a+(+x[k]||0),0),rfTot=RF.reduce((a,x)=>a+(+x.tot||0),0),sewa=sum('sewa'),fb=sum('fb'),cogs=sum('cogs'),sv=sum('sv'),tax=sum('tax'),OB=finOpex(R),opex=OB.total,rev=sewa+fb+sv,gross=rev-cogs,net=gross-opex,pct=(a,b)=>b?Math.round(a/b*100)+'%':'-';
 const days=[];{const [y,mo,d]=R.e.split('-').map(Number);for(let i=Math.min(R.n,31)-1;i>=0;i--){const x=new Date(y,mo-1,d-i),k=dKey(x),D=L.filter(z=>z.d===k),DR=RF.filter(z=>z.d===k);days.push([x.toLocaleDateString('id-ID',R.n>7?{day:'numeric',month:'short'}:{weekday:'short',day:'numeric'}),Math.max(0,D.reduce((a,z)=>a+z.sewa,0)-DR.reduce((a,z)=>a+(+z.sewa||0),0)),Math.max(0,D.reduce((a,z)=>a+z.fb,0)-DR.reduce((a,z)=>a+(+z.fb||0),0))])}}
 const mx=Math.max(1,...days.map(x=>x[1]+x[2])),top={};L.forEach(x=>(x.items||[]).forEach(([n,q])=>top[n]=(top[n]||0)+q));RF.forEach(x=>(x.items||[]).forEach(([n,q])=>{if(top[n]!=null)top[n]=Math.max(0,top[n]-q)}));const TOP=Object.entries(top).sort((a,b)=>b[1]-a[1]).slice(0,5);
 const tabs=[['1','Hari ini'],['7','7 hari'],['30','30 hari'],['bulan','Bulan ini']].map(([v,n])=>`<button type="button" class="cat ${finP===v?'on':''}" data-finp="${v}">${n}</button>`).join('');
 const jt=v=>(v/1e6).toLocaleString('id-ID',{maximumFractionDigits:2})+' jt';
 return `<h1>Keuangan ${xe(tName(curT))} <span class="code">F-01</span></h1><p class="sub">Laba rugi dihitung dari tagihan yang sudah dibayar di Kasir. COGS dari resep dan harga pokok bahan di Gudang. Biaya operasional dari menu Biaya operasional.</p>
 <div class="row" style="justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px"><div class="cats" style="margin:0">${tabs}</div><div class="row" style="gap:8px;align-items:center"><span style="color:var(--mut)">${xe(R.lbl)} · ${L.length} transaksi</span><button type="button" class="btn ghost" data-act="finxl" ${L.length?'':'disabled'}>Export ke Excel</button></div></div>
 ${L.length?'':`<div class="card" style="margin-bottom:16px"><h2 style="margin-top:0">Belum ada transaksi di periode ini</h2><p style="color:var(--mut);margin:0">Laporan terisi otomatis setiap kali kasir menekan <b>Proses pembayaran</b> di halaman Kasir. Tagihan yang ditutup sebelum fitur laporan ini aktif tidak tercatat.</p></div>`}
 <div class="kpis">${[['Pendapatan sewa meja',sewa,`${L.length} tagihan`,'ok'],['Pendapatan F&B',fb,`${Object.values(top).reduce((a,b)=>a+b,0)} porsi`,'ok'],['COGS (bahan terpakai)',cogs,`${pct(cogs,fb)} dari F&B`,'amber'],['Laba kotor',gross,`${pct(gross,rev)} dari pendapatan`,'ok'],['Biaya operasional',opex,role()==='admin'?'<a href="#biaya">Dari input admin · lihat rincian</a>':'Dari input admin tenant','amber'],['Laba bersih',net,`${pct(net,rev)} dari pendapatan`,net<0?'redt':'ok'],...(RF.length?[['Refund',-rfTot,`${RF.length} refund · sudah dikurangi dari pendapatan`,'redt']]:[])].map(([l,v,d,c])=>`<div class="card kpi"><div class="l">${l}</div><div class="v">${v<0?'-':''}<small>Rp</small>${Math.round(Math.abs(v)).toLocaleString('id-ID')}</div><div class="d" style="color:var(--${c})">${d}</div></div>`).join('')}</div>
 <div class="grid g2" style="margin-top:16px"><div class="card"><h2>Pendapatan harian</h2><div class="bars">${days.map(([d,a,b])=>`<div class="bar"><span>${xe(d)}</span><div class="tr"><div class="a" style="width:${a/mx*100}%"></div><div class="b" style="width:${b/mx*100}%"></div></div><b class="n" style="text-align:right">${a+b?jt(a+b):'-'}</b></div>`).join('')}</div>
 <div class="legend"><span><i style="background:var(--felt2)"></i>Sewa meja</span><span><i style="background:var(--red)"></i>F&B</span></div></div>
 <div class="card"><h2>Laba rugi ringkas <span class="code">F-05</span></h2>${[['Sewa meja',sewa],['F&B',fb],['Service',sv],['Total pendapatan',rev,1],['COGS',-cogs],['Laba kotor',gross,1],['Biaya operasional',-opex],['Laba bersih',net,2]].map(([a,b,k])=>`<div class="price"><span>${k?'<b>'+a+'</b>':'&nbsp;&nbsp;'+a}</span><b ${k===2?'class="total"':''}>${b<0?'-':''}${rp(Math.abs(b))}</b></div>${a==='Biaya operasional'?OB.cats.map(([c,v])=>`<div class="price" style="font-size:14px;color:var(--mut)"><span>&nbsp;&nbsp;&nbsp;&nbsp;${xe(c)}</span><span>-${rp(v)}</span></div>`).join(''):''}`).join('')}
 ${RF.length?`<p class="note">Sewa meja, F&B, service, dan PB1 di atas sudah dikurangi ${RF.length} refund senilai ${rp(rfTot)}. COGS hanya dikurangi untuk item yang bahannya dikembalikan ke stok.</p>`:''}<p class="note">Pajak PB1 yang ditagih ke pelanggan: ${rp(tax)}. Angka ini disetor ke pemda, jadi tidak dihitung sebagai pendapatan.</p>
 <h2 style="margin-top:16px">Menu terlaris</h2>${TOP.length?TOP.map(([a,b])=>`<div class="price"><span>${xe(a)}</span><b>${b} porsi</b></div>`).join(''):'<p style="color:var(--mut);margin:0">Belum ada penjualan F&B.</p>'}</div></div>
 ${L.length?(()=>{const P=finPm(L,RF),T=P.reduce((a,x)=>a+x[1],0);return `<div class="card" style="margin-top:16px" id="finPm"><h2>Uang masuk per metode bayar</h2><p style="margin-top:0;color:var(--mut);font-size:14px">Total yang dibayar pelanggan di kasir (termasuk service dan PB1, setelah refund). Cocokkan dengan laci kas, settlement EDC, dashboard QRIS, dan mutasi rekening.</p>${P.map(([m,v,n])=>`<div class="price"><span>${xe(m==='Tunai'?'Tunai / cash':m)}<br><small style="color:var(--mut)">${n} transaksi${T?' · '+Math.round(v/T*100)+'%':''}</small></span><b>${rp(v)}</b></div>`).join('')}<div class="price"><span><b>Total</b></span><b class="total">${rp(T)}</b></div></div>`})():''}
 ${L.length?`<div class="card scroll" style="margin-top:16px"><h2>Daftar transaksi</h2><table class="t2 stack"><thead><tr><th>Waktu</th><th>Meja</th><th>Pemain</th><th>Metode</th><th class="n">Sewa</th><th class="n">F&B</th><th class="n">Total dibayar</th><th>Kasir</th></tr></thead><tbody>${L.slice(0,100).map(x=>`<tr><td data-l="Waktu">${xe(new Date(x.at).toLocaleString('id-ID',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}))}</td><td data-l="Meja">${xe(x.t)}</td><td data-l="Pemain">${xe(x.who||'-')}</td><td data-l="Metode">${xe(x.m)}</td><td class="n" data-l="Sewa">${rp(x.sewa)}</td><td class="n" data-l="F&B">${rp(x.fb)}</td><td class="n" data-l="Total"><b>${rp(x.tot)}</b>${x.dp?`<br><small style="color:var(--mut)">+ DP ${rp(x.dp)}</small>`:''}${rfBadge(x)}</td><td data-l="Kasir">${xe(x.by||'-')}</td></tr>`).join('')}</tbody></table>${L.length>100?`<p class="note">Menampilkan 100 transaksi terbaru dari ${L.length}. Semua ada di file Excel.</p>`:''}</div>`:''}`}
function finXl(){const R=finRange(),L=salesOf(curT).filter(x=>x.d>=R.s&&x.d<=R.e),t=TEN.find(x=>x.id===curT);if(!L.length){toast('Belum ada transaksi');return}
 const rows=[['Tanggal','Jam','No. transaksi','Meja','Pemain','Metode','Lama main (menit)','Sewa meja','F&B','Service','Pajak PB1','DP','Total dibayar','COGS','Kasir','Item']].concat(L.slice().reverse().map(x=>{const d=new Date(x.at);return [x.d,p2(d.getHours())+'.'+p2(d.getMinutes()),x.id,x.t,x.who||'',x.m,x.min||0,x.sewa,x.fb,x.sv,x.tax,x.dp||0,x.tot,x.cogs,x.by||'',(x.items||[]).map(([n,q])=>q+'x '+n).join(', ')]}));
 const RFx=rfFin(R);dl(makeXlsx([{name:'Transaksi',rows,w:[12,7,16,10,18,20,10,12,12,10,10,10,13,10,16,50]},{name:'Metode bayar',rows:[['Metode','Jumlah transaksi','Uang masuk (setelah refund)'],...finPm(L,RFx).map(([m,v,n])=>[m,n,v])],w:[18,16,24]},...(RFx.length?[{name:'Refund',rows:rfRows(RFx),w:[12,7,16,16,10,14,10,12,12,10,10,13,10,22,40,16,16,10,40]}]:[])]),'keuangan-'+(t?t.slug:'cafe')+'-'+R.s+'-sd-'+R.e+'.xlsx')}
const pctL=v=>String(+v).replace('.',','),svEd=()=>['admin','spv'].includes(role()),dpEd=()=>['admin','owner'].includes(role());
function draw(){fixMids();if(CLOUD&&!TEN.length&&role()!=='owner'){nav('akun');$('#view').innerHTML=gated('akun')?'':(location.hash==='#akun'?V.akun():`<div class="card" style="max-width:640px;margin-top:20px"><h1>Belum ada cafe</h1><p style="color:var(--mut)">Aplikasi sudah tersambung, tetapi belum ada cafe yang dibuat. Owner bisa masuk dan menambahkan cafe pertama.</p><button class="btn red" data-act="gologin">Masuk</button></div>`);return}if(CLOUD&&TEN.length&&!TEN.some(t=>t.id===curT)&&window.CMApp)window.CMApp.pickFirstTenant();const id=pick();const tt=tOf(curT);if(role()==='tamu'&&tt&&!tt.on){nav(id);$('#view').innerHTML=`<div class="card" style="max-width:640px;margin-top:20px"><h1>${xe(tt.n)} sedang tidak aktif</h1><p style="color:var(--mut)">Halaman cafe ini sementara ditutup. Silakan hubungi cafe langsung.</p></div>`;return}if(gated(id)){gateTo=id;if(authStep==='otp'&&!pend.email)authStep='daftar'}else if(id!=='akun')gateTo='';nav(id);$('#view').innerHTML=topBanner()+iosHint()+(gated(id)?V.akun():V[id]());bell();try{brandHead()}catch(_){}try{mnTick()}catch(_){}}
function render(){draw();window.scrollTo(0,0);const v=$('#view');v.classList.remove('enter');void v.offsetWidth;v.classList.add('enter');fxInit();if(typeof skAfter==='function')skAfter();if(typeof lyAfter==='function')lyAfter()}
function rerender(){const y=scrollY;draw();scrollTo(0,y);fxInit();if(typeof skAfter==='function')skAfter();if(typeof lyAfter==='function')lyAfter()}
function fxInit(){const v=$('#view');if(!v)return;const rm=matchMedia('(prefers-reduced-motion:reduce)').matches,R=v.querySelectorAll('.rv:not(.in)');
 if(rm||!('IntersectionObserver' in window))R.forEach(e=>e.classList.add('in'));else{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -30px 0px'});R.forEach(e=>io.observe(e));setTimeout(()=>R.forEach(e=>{if(!e.classList.contains('in')&&e.getBoundingClientRect().top<innerHeight)e.classList.add('in')}),1200)}
 if(!rm)v.querySelectorAll('[data-cnt]:not([data-done])').forEach(e=>{e.dataset.done=1;const to=+e.dataset.cnt,n=e.dataset.f==='n',t0=performance.now(),D=1200;const st=now=>{const k=Math.min(1,(now-t0)/D),q=1-Math.pow(1-k,3),x=Math.round(to*q);e.textContent=n?x.toLocaleString('id-ID'):x;if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)});
 const hx=v.querySelector('.hx');if(hx&&!rm&&matchMedia('(pointer:fine)').matches){hx.onpointermove=ev=>{const r=hx.getBoundingClientRect();hx.style.setProperty('--mx',((ev.clientX-r.left)/r.width-.5).toFixed(3));hx.style.setProperty('--my',((ev.clientY-r.top)/r.height-.5).toFixed(3))};hx.onpointerleave=()=>{hx.style.setProperty('--mx',0);hx.style.setProperty('--my',0)}}}


let dlgOpen=false;
function openDlg(h){$('#dlg').innerHTML=h;$('#ov').classList.remove('hide');dlgOpen=true;const f=$('#dlg button');f&&f.focus()}
function closeDlg(){$('#ov').classList.add('hide');dlgOpen=false}
function warnDlg(i,over){const t=tables[i];openDlg(`<h2 class="${over?'r':''}">${over?'Waktu bermain sudah habis':'Waktu bermain hampir habis'}</h2><p style="margin:0"><b>${t.n}</b> · ${xe(t.who||'')}</p>
 <div class="big ${over?'r':''}" data-rem="${i}">${fmtT(remain(t))}</div><p>Informasikan ke pemain: apakah ingin menambah waktu bermain atau mengakhiri permainan.</p>
 <div class="row"><button class="btn" data-ext="${i}|30">+30 menit</button><button class="btn" data-ext="${i}|60">+1 jam</button><button class="btn red" data-end="${i}">Akhiri permainan</button></div>
 <button class="btn ghost" style="width:100%;margin-top:10px" data-act="close">Tutup, nanti saya tanyakan</button>`)}
function receipt(t,method,pre){const b=bill(t),L=(a,v)=>`<div class="rl"><span>${a}</span><span>${v}</span></div>`,hr='<div class="hr"></div>';
 openDlg(`<h2>${pre?'Tagihan sementara':'Struk pembayaran'} <span class="code">K-04</span></h2><div class="rcpt"><div style="text-align:center"><b>${xe(((tOf(curT)||{}).n||'CAFE MAHJONG').toUpperCase())}</b>${(tOf(curT)||{}).alamat?'<br>'+xe(tOf(curT).alamat):''}${(tOf(curT)||{}).telp?'<br>Telp '+xe(tOf(curT).telp):''}<br>${DMY()} ${hhmm(Date.now())}</div>${hr}
 ${L('No',pre?'-':'INV-'+Date.now().toString(36).toUpperCase())}${L('Meja',xe(t.n))}${L('Kasir',xe(staff?staff.nama:'-'))}${L('Lama main',hm(b.e)+' jam')}${hr}
 ${L('Sewa '+b.billed/60+' jam x '+(t.pl||4)+' org',rp(b.sewa))}${t.fb.map(x=>L(x[1]+'x '+x[0],rp(x[1]*x[2]))).join('')}${b.hh?L('Promo jam khusus','-'+rp(b.hh)):''}${b.bs+b.bf?L('Paket '+xe(t.bn.n)+'<br><small>harga paket '+rp(t.bn.harga)+'</small>','-'+rp(b.bs+b.bf)):''}${b.pj?L('Paket jam '+xe(t.pj.nm||'')+' ('+pjJam(b.pjm)+')','-'+rp(b.pj)):''}${b.mb?L(b.ml?'Diskon level '+xe((t.po||{}).lv||'')+' '+b.mp+'%':xe((mbR()||{n:'Promo member'}).n),'-'+rp(b.mb)):''}${b.vp?L('Tukar '+((t.po||{}).pk||0)+' poin'+((t.po||{}).hd&&t.po.hd!=='Potongan poin'?'<br><small>'+xe(t.po.hd)+'</small>':''),'-'+rp(b.vp)):''}${L('Service '+pctL(svcPct)+'%',rp(b.sv))}${L('PB1 '+pctL(taxPct)+'%',rp(b.tax))}${b.dp?L('DP booking','-'+rp(b.dp)):''}${hr}
 ${L('<b>TOTAL</b>','<b>'+rp(b.tot)+'</b>')}${pre?'':L('Bayar',method)}${t.po?hr+poRcpt(t,b,pre):''}${t.pj?hr+L('Sisa saldo jam '+xe(t.pj.nm||''),pjJam(t.pj.sisa||0)):''}${!pre&&/^Pisah/.test(method)&&parts.length?hr+parts.map((p,i)=>L('Orang '+(i+1)+skOrang(t,i)+' · '+p.m,rp(p.amt||0))+(p.m==='Tunai'&&p.cash?L('&nbsp; tunai '+rp(p.cash),'kembali '+rp(p.kembali||0)):'')+'<div class="rsub">'+(p.it?p.it.split(', ').map(x=>'<div>'+xe(x)+'</div>').join(''):'<div>Bagian meja saja</div>')+'</div>').join(''):''}<div style="text-align:center;margin-top:8px">Terima kasih, sampai main lagi</div></div>
 <div class="row" style="margin-top:14px"><button class="btn" data-act="print">Cetak ke printer thermal 58 mm</button><button class="btn ghost" data-act="close">Tutup</button></div>`)}
function ext(i,m){const t=tables[i];t.planMin+=m;const tl=(bookings[0]||[]).find(b=>b.t===t.n&&b.k==='main');if(tl)tl.l=t.planMin/60;t.extra=(t.extra||0)+m;if(remain(t)>15)t.warned=false;if(remain(t)>0)t.warned0=false;closeDlg();toast(`${t.n} diperpanjang ${hm(m)} jam`);rerender()}
function endT(i){const t=tables[i];t.endEl=elapsed(t);t.st='bill';closeDlg();selTable=i;toast(t.n+' selesai. Tagihan siap dibayar.');if(location.hash!=='#kasir')location.hash='kasir';else rerender()}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.tfix!=null){const i=+d.tfix;tFix=tFix===i?-1:i;rerender()}
 else if(d.tpick){const c=d.tpick;if(c!=='X'){const G=scanTok();if(tFix===-2){if(/^[fg]/.test(c)){let F=G.find(g=>g.t.length&&g.t.every(x=>/^[fg]/.test(x)));if(!F){F={op:false,t:[]};G.push(F)}F.t.push(c)}else{let C=G.find(g=>!g.op&&!g.t.every(x=>/^[fg]/.test(x)));if(!C){C={op:false,t:[]};G.unshift(C)}C.t.push(c)}scanUnc=[]}else{let k=0,u=0,up=-1;G.forEach(g=>{g.t=g.t.flatMap(x=>{const i=k++;if(!/^[fg]/.test(x)){if(i===tFix)up=u;u++}return i!==tFix?[x]:c==='DEL'?[]:[c]})});scanUnc=c==='DEL'?[]:scanUnc.filter(q=>q!==up)}scanStr=scanJoin(G);evalScan()}tFix=-1;rerender()}
 else if(d.day){dayI=+d.day;bookSel=null;rerender()}
 else if(d.slot){const[t,h]=d.slot.split('|');const i=+h;if(!bookSel||bookSel.t!==t)bookSel={t,h:[i]};else{const hs=bookSel.h;if(hs.includes(i))bookSel.h=hs.filter(x=>x<i);else{const lo=Math.min(...hs,i),hi=Math.max(...hs,i);const r=[];for(let k=lo;k<=hi;k++){if(occ(dayI,t,k)){toast('Ada jam yang sudah dipesan di rentang itu');return}r.push(k)}bookSel.h=r}}rerender()}
 else if(d.tb){selTable=+d.tb;startPl=tables[+d.tb].pl||4;payM=payD();cashIn=0;splitN=0;parts=[];splitA={};rerender()}
 else if(d.ext){const[i,m]=d.ext.split('|');ext(+i,+m)}
 else if(d.end){endT(+d.end)}
 else if(d.ff){const t=tables[+d.ff];t.skip=(t.skip||0)+10;rerender()}
 else if(d.cat){cat=d.cat;rerender()}
 else if(d.add){cart[d.add]=(cart[d.add]||0)+1;rerender()}
 else if(d.q){const[id,n]=d.q.split('|');cart[id]=Math.max(0,(cart[id]||0)+ +n);rerender()}
 else if(d.act==='bulk'){const ty=$('#blT').value,r=+$('#blR').value,w=+$('#blW').value;tables.forEach((t,i)=>{if(t.type===ty){if(r)$('#tr-'+i).value=r;if(w)$('#tw-'+i).value=w}});toast('Tarif '+ty+' diisi. Tekan Simpan tarif.')}
 else if(d.ordfor){posMeja=tables[+d.ordfor].n;cart={};location.hash='pesan'}
 else if(d.bhf){bhF=d.bhf;bhApply()}
 else if(d.bhgo){bhF=d.bhgo;bhApply();const el=document.getElementById('bahF');if(el)el.scrollIntoView({behavior:'smooth',block:'start'})}
 else if(d.rscat){rsCat=d.rscat;rsApply()}
 else if(d.delask){const[t,id]=d.delask.split('|');if(t!=='b')readDraft&&document.getElementById('rq-0')&&readDraft();delAsk(t,t==='b'?id:+id)}
 else if(d.delok){const[t,id]=d.delok.split('|');delDo(t,t==='b'?id:+id)}
 else if(d.bedk){if(stock[d.bedk])bahanDlg(d.bedk,'')}
 else if(d.msel){readDraft();menuSel=+d.msel;recDraft=null;rerender();const rm=$('.rsp-main');if(rm){const t=rm.getBoundingClientRect().top;if(t<64||t>innerHeight*.6)rm.scrollIntoView({behavior:'smooth',block:'start'})}}
 else if(d.mres){menuSel=+d.mres;recDraft=null;location.hash='resep'}
 else if(d.act==='addbahan'){bahanDlg(null,'')}
 else if(d.act==='rtpl'){recipeTemplate()}
 else if(d.act==='impok'){applyImport()}
 else if(d.act==='xstock'){exportStock()}
 else if(d.act==='stpl'){stockTemplate()}
 else if(d.act==='stkok'){applyStock()}
 else if(d.act==='newmenu'){readDraft();menuDlg()}
 else if(d.act==='dlgx'){closeDlg();rerender()}
 else if(d.bedit){const el=$('#'+d.bedit);if(d.bedit!=='inB')readDraft();if(el&&stock[el.value])bahanDlg(el.value,d.bedit)}
 else if(d.ledit){if(!stCanEd()){toast('Hanya admin tenant yang bisa mengubah');return}stEdit=+d.ledit;rerender()}
 else if(d.act==='lcancel'){stEdit=null;rerender()}
 else if(d.ldel){if(!stCanEd()){toast('Hanya admin tenant yang bisa menghapus');return}const e=stockLog.find(x=>x.id==d.ldel),s2=stock[e.k];stAdj(e.k,-e.q,'Hapus input stok masuk '+e.at);s2.q=Math.max(0,s2.q-e.q);e.del=true;delete e.kor;(e.hist=e.hist||[]).push(`${stNow()} · ${stWho()} menghapus entri ini`);toast('Input stok dihapus, stok '+s2.n+' dikurangi '+e.q.toLocaleString('id-ID')+' '+s2.u);rerender()}
 else if(d.lsave){if(!stCanEd())return;const e=stockLog.find(x=>x.id==d.lsave),s2=stock[e.k],nq=Math.max(0,+$('#eq').value||0),np=Math.max(0,+$('#ep').value||0),ns=$('#es').value,ch=[];if(nq!==e.q)ch.push(`jumlah ${e.q.toLocaleString('id-ID')} → ${nq.toLocaleString('id-ID')} ${s2.u}`);if(np!==e.p)ch.push(`harga ${rp(e.p)} → ${rp(np)}`);if(ns!==e.sup)ch.push('pemasok/nota');if(ch.length)(e.hist=e.hist||[]).push(`${stNow()} · ${stWho()} mengubah ${ch.join(', ')}`);if(nq!==e.q)stAdj(e.k,nq-e.q,'Ubah input stok masuk '+e.at);s2.q=Math.max(0,s2.q+nq-e.q);e.q=nq;e.p=np;e.sup=ns;stEdit=null;toast('Input stok diperbarui, stok '+s2.n+' disesuaikan');rerender()}
 else if(d.act==='addmenu'){const id=nextMid();menu.push({id,n:'Menu baru',c:'Makanan',p:20000,r:{}});menuSel=id;recDraft=null;toast('Menu baru ditambahkan. Isi nama, harga, dan resepnya.');rerender()}
 else if(d.act==='pkadd'){readDraft();const f=menu.find(x=>!isPkg(x));if(!f){toast('Buat menu non-paket dulu');return}recDraft.pk.push([f.id,1]);rerender()}
 else if(d.pkdel){readDraft();recDraft.pk.splice(+d.pkdel,1);rerender()}
 else if(d.act==='mfotox'){const m=menu.find(x=>x.id===menuSel);if(m){delete m.img;toast('Foto '+m.n+' dihapus');rerender()}}
 else if(d.act==='radd'){readDraft();const k0=Object.keys(stock)[0];if(!k0){bahanDlg(null,'');return}recDraft.r.push([k0,1]);rerender()}
 else if(d.rdel){readDraft();recDraft.r.splice(+d.rdel,1);rerender()}
 else if(d.act==='rsave'){readDraft();const m=menu.find(x=>x.id===menuSel);m.r={};recDraft.r.forEach(([k,v])=>{if(v>0)m.r[k]=(m.r[k]||0)+v});if(isPkg(m)){const ds=(recDraft.ds||'').trim();if(ds)m.ds=ds;else delete m.ds;m.pk=recDraft.pk.filter(([id])=>menu.some(x=>x.id==id&&!isPkg(x)));if(m.pk.length)m.r={}}recDraft=null;toast('Resep '+m.n+' tersimpan. Stok akan dipotong sesuai resep baru.');rerender()}
 else if(d.dpm){dpM=d.dpm;rerender()}
 else if(d.copy){try{navigator.clipboard.writeText(d.copy).then(()=>toast('Nomor rekening disalin'),()=>toast('Nomor rekening: '+d.copy))}catch(_){toast('Nomor rekening: '+d.copy)}}
 else if(d.bkcancel){const x=findBk(d.bkcancel);if(!x)return;const b=x.b;if(!(role()==='tamu'?['bayar','tolak']:['bayar','tolak','verif']).includes(b.k)){toast('Booking yang DP-nya sudah divalidasi tidak bisa dibatalkan dari sini');return}
  const done=()=>{const wasPay=!!dpFor;dpFor=null;proofTmp='';toast('Booking '+b.id+' dibatalkan. Jam '+clock(b.s)+' sampai '+clock(b.s+b.l)+' di '+b.t+' kembali kosong.');if(location.hash!=='#booking')location.hash='booking';else if(wasPay)render();else rerender()};
  if(CLOUD&&role()==='tamu'){CMB.bookCancel(curT,b.id).then(done).catch(err=>toast(err.message));return}
  Object.assign(b,{k:'batal',why:'Dibatalkan '+(role()==='tamu'?'pelanggan':'staf')+' sebelum bayar DP'});done()}
 else if(d.act==='dpclose'){dpFor=null;rerender()}
 else if(d.redp){dpFor=d.redp;proofTmp='';if(location.hash!=='#booking')location.hash='booking';else render()}
 else if(d.vok){const b=findBk(d.vok).b,v=+($('#vin-'+b.id).value||0);if(v!==dpAmt(b)){toast('Nominal mutasi '+rp(v)+' tidak sama dengan tagihan '+rp(dpAmt(b)));return}if([...document.querySelectorAll('.vck-'+b.id)].some(c=>!c.checked)){toast('Centang semua pemeriksaan dulu');return}
  b.k='dp';pushN(b.n,'ok',`Booking ${b.id} valid. DP ${rp(dpAmt(b))} sudah diterima. Sampai jumpa di ${b.t}, ${clock(b.s)}.`);lastOk.unshift({id:b.id,n:b.n,ok:true,at:hhmm(Date.now())});toast('Booking valid. Notifikasi terkirim ke akun dan email '+b.n);rerender()}
 else if(d.vno){const b=findBk(d.vno).b;b.k='tolak';b.why=$('#why-'+b.id).value.toLowerCase();pushN(b.n,'no',`Bukti DP untuk ${b.id} ditolak: ${b.why}. Silakan unggah ulang.`);lastOk.unshift({id:b.id,n:b.n,ok:false,at:hhmm(Date.now())});toast('Bukti ditolak. Pengguna diminta unggah ulang.');rerender()}
 else if(d.pm){payM=d.pm;rerender()}
 else if(d.cash){const[v,i]=d.cash.split('|');if(i!=null){if(parts[+i])parts[+i].cash=+v}else cashIn=+v;rerender()}
 else if(d.act==='paynow'){const t=tables[selTable],b=bill(t);if(!payL().includes(payM)){toast('Metode '+payM+' tidak aktif di cafe ini');payM=payD();rerender();return}if(payM==='Tunai'){const v=+($('#cashIn').value||0);if(v<b.tot){toast('Uang diterima kurang dari total tagihan');return}receipt(t,`Tunai ${rp(v)}, kembali ${rp(v-b.tot)}`);recSale(t,'Tunai',{terima:v,kembali:v-b.tot})}else{receipt(t,payM);recSale(t,payM)}freeTable(t);rerender()}
 else if(d.ppm){const[i,m]=d.ppm.split('|');parts[+i].m=m;rerender()}
 else if(d.sa){const t=tables[selTable];if(!t||!splitN)return;const[r,j,p]=d.sa.split('|'),x=t.fb[+r];if(!x)return;spUnits(t);const a=splitA[spKey(x,+r)],P=+p;if(!a||(parts[P]&&parts[P].paid))return;
  const set=k=>{if(a[k]>=0&&parts[a[k]]&&parts[a[k]].paid)return;a[k]=a[k]===P&&j!=='all'?-1:P};if(j==='all'){const on=a.every(v=>v===P);a.forEach((_,k)=>{if(!(a[k]>=0&&parts[a[k]]&&parts[a[k]].paid))a[k]=on?-1:P})}else set(+j);rerender()}
 else if(d.pp){const i=+d.pp,t=tables[selTable];if(!t||!parts[i])return;const S=spCalc(t,bill(t));if(S.left){toast('Pilih dulu siapa yang bayar semua pesanan');return}const P=parts[i],tn=P.m==='Tunai',c=+P.cash||0;if(tn&&c<S.amt[i]){toast('Uang diterima Orang '+(i+1)+' kurang dari '+rp(S.amt[i]));return}Object.assign(P,{paid:true,amt:S.amt[i],it:S.itxt[i],...(tn?{kembali:c-S.amt[i]}:{})});if(parts.every(p=>p.paid))spDone(t);else toast('Orang '+(i+1)+' lunas'+(tn?', kembali '+rp(c-S.amt[i]):''));rerender()}
 else if(d.bkf){bkF=d.bkf;rerender()}
 else if(d.mvopen){moveId=d.mvopen;rerender()}
 else if(d.gokasir){selTable=+d.gokasir;location.hash='kasir'}
 else if(d.act==='mvclose'){moveId=null;rerender()}
 else if(d.mv){const x=findBk(moveId),b=x.b,old=b.t;b.from=b.from||old;b.t=d.mv;b.why=$('#mvWhy').value;const ot=tables.find(t=>t.n===old);if(ot&&ot.st==='book'&&ot.who===b.n){ot.st='free';delete ot.who}toast(`${b.n} dipindah dari ${old} ke ${d.mv}. Akun pengguna sudah ter-update dan email notifikasi terkirim.`);rerender()}
 else if(d.cf){const x=findBk(d.cf),b=x.b,i=tables.findIndex(t=>t.n===b.t),tb=tables[i];if(busyNow(x.d,b.t,b)){moveId=b.id;toast(b.t+' masih dipakai. Pilih meja lain untuk '+b.n);rerender();return}b.k='hadir';Object.assign(tb,{st:'book',at:clock(b.s),who:b.n,plan:b.l*60,dp:b.dp||0,pl:b.pl,bkRate:b.rate,bk:b.id});startPl=b.pl;selTable=i;toast(b.n+' sudah datang. Isi rencana lama main lalu tekan Mulai.');location.hash='kasir'}
 else if(d.act==='pre'){receipt(tables[selTable],'',true)}
 else if(d.act==='print'){closeDlg();toast('Struk dikirim ke printer thermal kasir')}
 else if(d.act==='close'){closeDlg()}
 else if(d.act==='order'&&CLOUD&&role()==='tamu'){const oi=Object.entries(cart).filter(([,q])=>q>0).map(([id,q])=>[menu.find(x=>x.id==id).n,q]);if(!posMeja){toast('Pilih posisi meja dulu');return}if(!oi.length)return;CMB.orderAdd(curT,{t:posMeja,items:oi,note:(($('#ordNote')||{}).value||'').trim()}).then(()=>{cart={};toast(`Pesanan ${posMeja} terkirim ke dapur.`);rerender()}).catch(err=>toast(err.message))}
 else if(d.act==='order'){const need={};for(const[id,q]of Object.entries(cart)){const m=menu.find(x=>x.id==id);for(const[k,v]of Object.entries(rOf(m)))need[k]=(need[k]||0)+v*q}
  const short=Object.entries(need).filter(([k,v])=>stock[k].q<v);if(short.length){toast('Bahan tidak cukup: '+short.map(([k])=>stock[k].n).join(', '));return}
  const before=low().length;for(const[k,v]of Object.entries(need))stock[k].q-=v;const T=tables.find(t=>t.n===posMeja);if(!T){toast('Pilih posisi meja dulu');return}T.fb=T.fb||[];if(T.st!=='free')for(const[id,q]of Object.entries(cart))if(q>0){const m=menu.find(x=>x.id==id),ex=T.fb.find(x=>x[0]===m.n);ex?ex[1]+=q:T.fb.push([m.n,q,m.p])}
  const oi=Object.entries(cart).filter(([,q])=>q>0).map(([id,q])=>[menu.find(x=>x.id==id).n,q]),nt=($('#ordNote')||{}).value||'';ordAdd({t:posMeja,who:role()==='tamu'&&member?member.nama:(T.who||'Walk-in'),items:oi,note:nt.trim(),src:role()==='tamu'?'Pelanggan':RL[role()]+' '+(staff?staff.nama.split(' ')[0]:'')});
  cart={};const nl=low().length;toast(nl>before?`Pesanan terkirim. ${nl-before} bahan baru masuk stok minimum!`:`Pesanan ${posMeja}${T.who?' atas nama '+T.who:''} terkirim ke dapur dan masuk tagihan.`);rerender()}
 else if(d.act==='undo'){rounds.pop();rerender()}
 else if(d.act==='skSave'){if(!rounds.length){toast('Belum ada ronde untuk disimpan');return}if(savedLen===rounds.length){toast('Sesi ini sudah tersimpan di histori');return}const sc=score(),now=new Date(),L=histOf().slice();L.unshift({id:now.getTime().toString(36),at:now.toISOString(),d:now.toLocaleString('id-ID',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}),rule,rn:RULES[rule].n,n:games(),p:players.map((nm,i)=>[nm,sc[i]]),r:rounds.map(r=>({...r}))});histPut(L.slice(0,200));savedLen=rounds.length;toast(`Tersimpan ke histori: ${games()} ${rule==='orama'?'permainan':'ronde'}. Tekan Reset papan ke nol untuk mulai lagi.`);rerender()}
 else if(d.act==='skReset'){if(rstArm<Date.now()){rstArm=Date.now()+4000;rerender();setTimeout(()=>{if(rstArm&&rstArm<=Date.now()){rstArm=0;rerender()}},4100);return}rstArm=0;rounds=[];trPre=[0,0,0,0];tQ={};oSel={};oJk=0;cSel={};scan=null;scanStr='';photoURL='';cP=0;scanP=0;cD=1;savedLen=-1;toast('Papan skor direset ke nol');rerender()}
 else if(d.hdel){histPut(histOf().filter(h=>h.id!==d.hdel));toast('Histori dihapus');rerender()}
 else if(d.act==='fanhelp'){toast('S-03: centang pola tangan (all pungs, half flush, dragon pungs...), fan terisi otomatis')}
 else if(d.auth){authStep=d.auth;authMode=d.auth;rerender()}
 else if(d.act==='resend'){if(CLOUD)CMB.resend(pend.email).then(()=>toast('Kode OTP baru dikirim ke '+pend.email)).catch(err=>toast(err.message));else toast('Kode OTP baru dikirim ke '+pend.email)}
 else if(d.act==='forgot'){if(CLOUD)CMB.forgotDlg();else toast('Link atur ulang password dikirim ke email')}
 else if(d.tdel){const t=TEN.find(x=>x.id===d.tdel);if(!t)return;const n=staffOf(t.id).length;openDlg(`<h2>Hapus tenant ${xe(t.n)}?</h2><p style="margin-top:0">Semua data cafe ini akan dihapus permanen: meja, menu, resep, stok, booking, pesanan, keuangan, tagihan langganan, dan ${n} akun staf. Data yang sudah dihapus tidak bisa dikembalikan.</p><p style="color:var(--mut)">Kalau hanya ingin berhenti sementara, pakai tombol Nonaktifkan.</p><label class="f"><span>Ketik nama tenant <b>${xe(t.n)}</b> untuk konfirmasi</span><input id="tdelN" autocomplete="off"></label><div class="row"><button type="button" class="btn red" data-tdelok="${t.id}">Hapus permanen</button><button type="button" class="btn ghost" data-act="dlgx">Batal</button></div>`)}
 else if(d.tdelok){const t=TEN.find(x=>x.id===d.tdelok);if(!t)return;const v=($('#tdelN').value||'').trim().toLowerCase();if(v!==t.n.trim().toLowerCase()){toast('Nama tenant belum sama. Ketik persis: '+t.n);return}
  if(CLOUD){b.disabled=true;toast('Menghapus '+t.n+'...');CMB.deleteTenant(t.id).then(()=>{closeDlg();toast('Tenant '+t.n+' sudah dihapus')}).catch(err=>{b.disabled=false;toast(err.message)});return}
  putA(TEN,TEN.filter(x=>x.id!==t.id));putA(ACCS,ACCS.filter(a=>a.t!==t.id));delete tStore[t.id];if(curT===t.id&&TEN.length)switchT(TEN[0].id);closeDlg();toast('Tenant '+t.n+' sudah dihapus');rerender()}
 else if(d.lcp){navigator.clipboard&&navigator.clipboard.writeText(d.lcp).then(()=>toast('Link disalin'),()=>toast(d.lcp))}
 else if(d.lshort){const t=TEN.find(x=>x.id===d.lshort);if(!t)return;const fx=v=>{v=(v||'').trim();if(v&&!/^https?:\/\//i.test(v))v='https://'+v;return v},w=fx($('#lSw').value),a=fx($('#lSa').value);
  if(w&&!/^https?:\/\/[^\s/]+\.[^\s]+$/i.test(w)||a&&!/^https?:\/\/[^\s/]+\.[^\s]+$/i.test(a)){toast('Link pendek belum benar. Contoh: https://s.id/namacafe');return}
  if(w)t.sw=w;else delete t.sw;if(a)TEN.forEach(x=>x.sa=a);else TEN.forEach(x=>delete x.sa);toast('Link pendek disimpan');launchDlg(t.id)}
 else if(d.act==='tyadd'){const v=($('#tyNew').value||'').trim().replace(/\s+/g,' ');if(!v){toast('Isi nama tipe dulu');return}if(tyList().some(x=>x.toLowerCase()===v.toLowerCase())){toast('Tipe '+v+' sudah ada');return}tTypes.push(v);toast('Tipe '+v+' ditambahkan');keepTar(rerender)}
 else if(d.tydel){const L=tyList(),x=L[+d.tydel],n=tables.filter(t=>t.type===x).length;if(n){toast(`Tipe ${x} masih dipakai ${n} meja. Ganti tipe meja itu dulu, atau beri nama yang sama dengan tipe lain supaya digabung.`);return}if(L.length<=1){toast('Minimal harus ada satu tipe meja');return}L.splice(+d.tydel,1);toast('Tipe '+x+' dihapus');keepTar(rerender)}
 else if(d.act==='tysave'){const L=tyList(),nm=L.map((x,j)=>($('#ty-'+j).value||'').trim().replace(/\s+/g,' '));if(nm.some(v=>!v)){toast('Nama tipe tidak boleh kosong');return}const out=[],canon=v=>{const f=out.find(y=>y.toLowerCase()===v.toLowerCase());if(f)return f;out.push(v);return v},map={};L.forEach((x,j)=>{map[x]=canon(nm[j])});
  const fix=T=>T.forEach(t=>{if(map[t.type])t.type=map[t.type]});fix(tables);const ct=tOf(curT);if(ct&&ct.parked)fix(ct.parked);const mg=L.length-out.length;tTypes=out;toast(mg?`Nama tipe tersimpan, ${mg} tipe digabung`:'Nama tipe tersimpan');keepTar(rerender,/^tt-/)}
 else if(d.act==='mjadd'){const L=tyList(),b=tables.find(x=>x.type===L[0])||tables[0]||{rate:15000,wk:18000};let n=tables.length+1;while(tables.some(x=>x.n==='Meja '+n))n++;tables.push({n:'Meja '+n,type:b.type||L[0],rate:b.rate,wk:b.wk,st:'free',fb:[]});toast('Meja '+n+' ditambahkan');rerender()}
 else if(d.mjdel){const i=+d.mjdel,t=tables[i];if(!t)return;if(tables.length<=1){toast('Minimal harus ada satu meja');return}if(tBusy(t,bookings)){toast(t.n+' sedang dipakai atau punya booking aktif, jadi belum bisa dihapus');return}tables.splice(i,1);if(posMeja===t.n)posMeja='';toast(t.n+' dihapus');rerender()}
 else if(d.tynew!=null){const v=($('#tyDlgN').value||'').trim().replace(/\s+/g,' ');if(!v){toast('Isi nama tipe dulu');return}const L=tyList(),ex=L.find(x=>x.toLowerCase()===v.toLowerCase()),nm=ex||v;if(!ex)L.push(v);closeDlg();
  document.querySelectorAll('#tarF select[id^="tt-"]').forEach(sel=>{if(!ex){const o=document.createElement('option');o.textContent=v;sel.insertBefore(o,sel.querySelector('option[value="__new"]'))}});const sel=$('#tt-'+d.tynew);if(sel)sel.value=nm;
  const bx=$('#tyBox');toast(ex?'Tipe '+nm+' sudah ada, dipilih untuk meja ini':'Tipe '+v+' ditambahkan. Tekan Simpan tarif untuk menyimpan meja.');if(bx&&!ex)keepTar(rerender)}
 else if(d.act==='pcqx'){const t=tOf(curT);if(t){delete t.qris;toast('QRIS dihapus');keepPc(rerender)}}
 else if(d.pradd){prRead();HH.push(d.pradd==='member'?{k:'member',n:'Member baru',disc:10,on:true}:{n:'Promo baru',days:[1,2,3,4],from:13,to:16,disc:10,on:true});toast('Promo ditambahkan. Atur lalu tekan Simpan promo.');rerender()}
 else if(d.prdel!=null){prRead();const r=HH[+d.prdel];if(!r)return;HH.splice(+d.prdel,1);toast('Promo '+(r.n||'')+' dihapus');rerender()}
 else if(d.act==='stdef'){const t=TEN.find(x=>x.id===curT);if(t){delete t.steps;toast('Teks langkah kembali ke bawaan');rerender()}}
 else if(d.prsend!==undefined){pnDlg(+d.prsend)}
 else if(d.prsendok!==undefined){pnSend(+d.prsendok,b)}
 else if(d.mbsee!==undefined){mbSee(+d.mbsee)}
 else if(d.act==='mbxl'){mbXl()}
 else if(d.act==='mbre'){mbLoad(true);rerender()}
 else if(d.finp){finP=d.finp;rerender()}
 else if(d.act==='finxl'){finXl()}
 else if(d.ttog){const t=TEN.find(x=>x.id===d.ttog);t.on=!t.on;if(t.on)t.susp=false;toast(`${t.n} ${t.on?'diaktifkan':'dinonaktifkan'}`);rerender()}
 else if(d.utog&&CLOUD){const a=ACCS[+d.utog];CMB.staff('toggle',{id:a.id}).then(r=>toast(`${a.nama} ${r.active?'diaktifkan':'dinonaktifkan'}`)).catch(err=>toast(err.message))}
 else if(d.utog){const a=ACCS[+d.utog];a.off=!a.off;toast(`${a.nama} ${a.off?'dinonaktifkan':'diaktifkan'}`);rerender()}
 else if(d.topen){ownerIn=true;switchT(d.topen);location.hash='keuangan';render()}
 else if(d.act==='ownback'){ownerIn=false;location.hash='tenant';render()}
 else if(d.tedit){tEditDlg(d.tedit)}
 else if(d.act==='tlclear'){tLogoTmp=null;$('#tlPrev').innerHTML=tLogo({n:$('#teN').value},64)}
 else if(d.udel){const a=ACCS[+d.udel];openDlg(`<h2>Hapus akun ${xe(a.nama)}?</h2><p>Akun @${xe(a.u)} (${RL[a.role]}) akan dihapus dan tidak bisa login lagi. Riwayat transaksi dan shift yang pernah dibuat tetap tersimpan atas namanya. Tindakan ini tidak bisa dibatalkan.</p><p style="color:var(--mut);font-size:14px">Kalau mungkin dipakai lagi, pilih Nonaktifkan saja.</p><div class="row"><button type="button" class="btn red" data-udelok="${d.udel}">Ya, hapus akun</button><button type="button" class="btn ghost" data-act="dlgx">Batal</button></div>`)}
 else if(d.ucred){const a=ACCS[+d.ucred],me=a===staff,ip='style="width:100%"';openDlg(`<h2>Ubah login ${xe(a.nama)}</h2><p style="margin-top:0;color:var(--mut);font-size:14px">${RL[a.role]} · ${xe(a.email)}. ${me?'Ini akun kamu sendiri.':'Beri tahu pengguna username dan password barunya. Sesi yang sedang aktif tetap jalan sampai keluar.'}</p><form id="ucF" data-i="${d.ucred}"><label class="f"><span>Username</span><input id="ucU" required autocapitalize="none" spellcheck="false" value="${xe(a.u)}"><small style="color:var(--mut);font-size:13px">${U_HINT}.</small></label>${me?pw('ucP0','Password saat ini','current-password','minlength="1"'):''}<label class="f"><span>Password baru</span><div class="pw"><input id="ucP" type="password" autocomplete="new-password" placeholder="Kosongkan jika tidak diganti"><button type="button" class="eye" data-act="pw" aria-label="Tampilkan password">Lihat</button></div></label><label class="f"><span>Ulangi password baru</span><div class="pw"><input id="ucP2" type="password" autocomplete="new-password"><button type="button" class="eye" data-act="pw" aria-label="Tampilkan password">Lihat</button></div></label><div class="row"><button class="btn red">Simpan</button><button type="button" class="btn ghost" data-act="dlgx">Batal</button></div></form>`)}
 else if(d.udelok&&CLOUD){const a=ACCS[+d.udelok];CMB.staff('delete',{id:a.id}).then(()=>{closeDlg();toast(`Akun ${a.nama} dihapus`)}).catch(err=>toast(err.message))}
 else if(d.udelok){const a=ACCS[+d.udelok];ACCS.splice(+d.udelok,1);closeDlg();toast(`Akun ${a.nama} dihapus`);rerender()}
 else if(d.ivok){const v=INV.find(x=>x.id===d.ivok),t=TEN.find(x=>x.id===v.t);v.k='lunas';t.plan=v.plan;t.due=addMonth(t.due,v.mo||1);const mj=syncMeja(t.id);if(mj)setTimeout(()=>toast(t.n+': '+mj),1600);if(t.susp){t.susp=false;t.on=true}pushTN(t.id,'ok',`Pembayaran ${v.id} ${rp(v.paid)} divalidasi. Langganan ${pk(t.plan).n} aktif sampai ${fmtD(t.due)}.`);toast(`${t.n}: pembayaran disetujui`);rerender()}
 else if(d.ivno){const v=INV.find(x=>x.id===d.ivno);v.k='tolak';v.why=$('#ivw-'+v.id).value;pushTN(v.t,'bad',`Bukti ${v.id} ditolak: ${v.why}. Silakan kirim ulang.`);toast('Bukti ditolak, admin tenant diberi tahu');rerender()}
 else if(d.trem){const t=TEN.find(x=>x.id===d.trem);pushTN(t.id,'bad',`Pengingat: tagihan ${pk(t.plan).n} ${rp(pk(t.plan).p)} jatuh tempo ${fmtD(t.due)}.`);toast('Pengingat dikirim ke admin '+t.n)}
 else if(d.act==='duecheck'){const n=checkDue();toast(n?`${n} tenant ditangguhkan karena lewat masa tenggang`:'Tidak ada tenant yang melewati masa tenggang');rerender()}
 else if(d.ivf){ivF=d.ivf;rerender()}
 else if(d.smo){subMo=+d.smo;rerender()}
 else if(d.tpick){switchT(d.tpick);toast('Cafe dipilih: '+tName(d.tpick));rerender()}
 else if(d.tha){thDraft.acc=d.tha;document.querySelectorAll('[data-tha]').forEach(b=>b.classList.toggle('on',b.dataset.tha===d.tha));thPrev()}
 else if(d.thc){thDraft.bg=d.thc;$('#thBg').value=d.thc;document.querySelectorAll('[data-thc]').forEach(b=>b.classList.toggle('on',b.dataset.thc===d.thc));thPrev()}
 else if(d.act==='thimgx'){thDraft.img=null;rerender()}
 else if(d.act==='thlogox'){thDraft.logo=null;thPrev()}
 else if(d.act==='threset'){const lg=thDraft.logo;thDraft={id:curT,...TH0,acc:'#c8282d',logo:lg};rerender()}
 else if(d.act==='gologin'){authStep='masuk';authMode='masuk';if(location.hash!=='#akun')location.hash='akun';else rerender()}
 else if(d.act==='logout'){if(CLOUD)CMB.logout();member=null;staff=null;ownerIn=false;curRole='tamu';authStep='masuk';authMode='masuk';location.hash='beranda';toast('Kamu sudah keluar');rerender()}
 else if(d.demo){authStep='masuk';authMode='masuk';rerender();const a=ACCS[+d.demo];$('#lgE').value=a.u;$('#lgP').value=a.pw}
 else if(d.act==='scanqr'){posMeja='Meja 2';toast('QR terbaca: Meja 2');rerender()}
 else if(d.sk){skTab=d.sk;scrollTo(0,0);rerender()}
 else if(d.act==='pw'){const inp=b.previousElementSibling,sh=inp.type==='password';inp.type=sh?'text':'password';b.textContent=sh?'Sembunyikan':'Lihat';b.setAttribute('aria-label',sh?'Sembunyikan password':'Tampilkan password')}
 else if(d.cp){cP=+d.cp;if(cD===cP)cD=(cP+1)%4;if(skTab==='foto'&&scan==='done'){scanP=cP;evalScan()}rerender()}
 else if(d.cq){const[i,dl]=d.cq.split('|').map(Number),c=COMBOS[fam()][i];cSel[i]=Math.max(0,Math.min(c.max||1,(cSel[i]||0)+dl));rerender()}
 else if(d.scp){scanP=+d.scp;cP=scanP;if(cD===cP)cD=(cP+1)%4;scan=null;scanStr='';photoURL='';rerender()}
 else if(d.kong){const k=+$('#kP').value;rounds.push({k,v:+d.kong});toast(`Kuartet ${d.kong==='6'?'tertutup':'terbuka'} dicatat: ${players[k]} +${d.kong}.`);rerender()}
 else if(d.pen){const k=+$('#kP').value;rounds.push({pen:k});toast(`Sanksi untuk ${players[k]}: tiap pemain lain +5.`);rerender()}
 else if(d.ojk){oJk=Math.max(0,Math.min(4,oJk+ +d.ojk));rerender()}
 else if(d.oq){const[no,dl]=d.oq.split('|').map(Number),c=OR35.find(x=>x.no===no);oSel[no]=Math.max(0,Math.min(c.max||1,(oSel[no]||0)+dl));rerender()}
 else if(d.tq){const[id,dl]=d.tq.split('|'),c=TRP.concat(TRD).find(x=>x.id===id);tQ[id]=Math.max(0,Math.min(c.max,(tQ[id]||0)+ +dl));rerender()}
 else if(d.trf){const[i,t]=d.trf.split('|').map(Number);trPre[i]=t;toast(`Skor ${t} diisi untuk ${players[i]}. Kosongkan kalkulator untuk pemain berikutnya.`);rerender()}
 else if(d.act==='treset'){tQ={};rerender()}
 else if(d.save){const[src,t]=d.save.split('|');if(RULES[rule].min&&+t<RULES[rule].min){toast(`Minimal ${RULES[rule].min} ${UNIT[fam()]} untuk menang`);return}if(rule==='orama'&&!oramaPemula&&+t<ORAMA_MIN){toast('Minimal 5 poin untuk Hu di Poin 108. Centang tingkat pemula di Papan skor kalau tanpa minimum.');return}if(rule==='orama'){oSel={};oJk=0}rounds.push({w:cP,how:cHow,d:cHow==='buang'?cD:null,f:toF(+t),dl:curDealer()});toast(`Ronde ${rounds.length} disimpan untuk ${players[cP]}. Pilih pemain berikutnya.`);cSel={};if(src==='f'){scan=null;scanStr='';photoURL=''}const n=(cP+1)%4;cP=n;scanP=n;if(cD===cP)cD=(cP+1)%4;rerender()}
 else if(d.act==='chpw'){toast('Password diganti. Kode OTP konfirmasi dikirim ke email.')}
 else if(d.act==='who'){$('#whoMenu').classList.toggle('hide')}
 else if(d.act==='sample'){tFix=-1;scanN++;const S=curScan();scanStr=S[0];scanUnc=[S[1]];scanNote='';photoURL='';scan='proc';rerender();setTimeout(()=>{evalScan();scan='done';rerender()},500)}
 else if(d.act==='fix'){toast('Ketuk tile yang salah, lalu pilih tile yang benar dari daftar')}
 else if(b.id==='bell'&&member){mnDlg()}
 else if(b.id==='bell'){const L=low();toast(L.length?'Stok minimum: '+L.map(s=>s.n).join(', '):'Semua stok aman')}
});
document.addEventListener('change',e=>{const g=e.target;
 if((g.id==='inB'||(g.id||'').startsWith('rb-'))&&g.value==='__new'){if(g.id==='inB')g.value=inSel;else{const j=+g.id.slice(3);g.value=recDraft.r[j][0];readDraft()}bahanDlg(null,g.id);return}
 if(g.id==='inB'){inSel=g.value;return}
 if(g.id==='tlLogo'&&g.files[0]){readImg(g.files[0],u=>{tLogoTmp=u;$('#tlPrev').innerHTML=tLogo({logo:tLogoTmp},64)},512);return}
 if(g.id==='subProof'&&g.files[0]){const sn=$('#subSnd').value,am=$('#subAmt').value;readImg(g.files[0],u=>{subProofTmp=u;rerender();$('#subSnd').value=sn;$('#subAmt').value=am});return}
 if(/^tt-\d+$/.test(g.id)&&g.value==='__new'){const i=g.id.slice(3);g.value=tables[+i]?tables[+i].type:tyList()[0];openDlg(`<h2>Tipe meja baru</h2><p style="margin-top:0;color:var(--mut)">Tulis nama tipe sesuai cafe ini. Tipe baru langsung bisa dipilih untuk meja lain juga.</p><label class="f"><span>Nama tipe</span><input id="tyDlgN" placeholder="contoh: VIP Smoking" autocomplete="off"></label><div class="row"><button type="button" class="btn red" data-tynew="${i}">Tambah tipe</button><button type="button" class="btn ghost" data-act="dlgx">Batal</button></div>`);setTimeout(()=>{const x=$('#tyDlgN');if(x)x.focus()},50);return}
 if(g.id==='pcQ'&&g.files[0]){const t=tOf(curT);if(!t)return;toast('Mengunggah QRIS...');readImg(g.files[0],u=>{(CMB.uploadImg?CMB.uploadImg(curT,u):Promise.resolve(u)).then(url=>{t.qris=url;toast('QRIS tersimpan');keepPc(rerender)}).catch(err=>toast('Gagal mengunggah QRIS: '+err.message))},1000);return}
 if(g.dataset&&g.dataset.mbtog!=null){const t=tables[+g.dataset.mbtog];if(t){t.mb=g.checked;toast(g.checked?'Promo member baru dipakai':'Promo member baru dibatalkan');rerender()}return}
 if(g.id==='subPk'){subPlanSel=g.value;rerender();return}
 if(g.id==='thLogo'&&g.files[0]){readImg(g.files[0],u=>{thDraft.logo=u;thPrev()},512);return}
 if(g.id==='thImg'&&g.files[0]){readImg(g.files[0],u=>{thDraft.img=u;rerender()});return}
 if(g.id&&g.id.startsWith('thTl')){thDraft.tl=tlRead();thPrev();return}
 if(g.id==='thBg'){thDraft.bg=g.value;thPrev();return}
 if(g.dataset&&g.dataset.spk){const t=TEN.find(x=>x.id===g.dataset.spk),wasU=noDue(pk(t.plan));t.plan=g.value;if(noDue(pk(t.plan))&&t.susp){t.susp=false;t.on=true}else if(wasU&&dLeft(t)<0)t.due=addMonth(t.due);const mj=syncMeja(t.id);toast(`${t.n} pindah ke paket ${pk(g.value).n}${mj?'. '+mj:''}`);rerender();return}
 if(g.id==='tenSel'){switchT(g.value);toast('Cafe dipilih: '+tName(g.value));render();return}
 if(g.id==='stkFile'&&g.files[0]){const f=g.files[0];readSheet(f).then(rows=>{if(!rows.length)throw new Error('File kosong');stCsv=/\.csv$/i.test(f.name);const r=parseStockRows(rows);if(!r.items.length)throw new Error(r.err[0]||'Tidak ada baris bahan yang valid');stkPrev={...r,file:f.name};stkDlg()}).catch(err=>toast('Gagal membaca file: '+err.message));g.value='';return}
 if(g.id==='recFile'&&g.files[0]){const f=g.files[0];readSheet(f).then(rows=>{if(!rows.length)throw new Error('File kosong');const r=parseRecipeRows(rows);if(!r.menus.length)throw new Error('Tidak ada baris resep yang valid');impPrev={...r,file:f.name};impDlg()}).catch(err=>toast('Gagal membaca file: '+err.message));g.value='';return}
 if(g.id==='splitT'||g.id==='splitN'){if(parts.some(p=>p.paid)){toast('Sudah ada yang lunas. Selesaikan pembayaran orang lain dulu.');rerender();return}const tb=tables[selTable],pl=tb&&tb.pl>=2&&tb.pl<=6?tb.pl:2;splitN=g.id==='splitT'?(g.checked?pl:0):+g.value;if(g.id==='splitT')splitA={};parts=Array.from({length:splitN},()=>({m:payD(),paid:false}));rerender();return}
 if(g.id==='upImg'&&g.files[0]){readImg(g.files[0],u=>{proofTmp=u;rerender()});return}
 if(g.id==='mFoto'&&g.files[0]){const m=menu.find(x=>x.id===menuSel);if(!m)return;toast('Mengunggah foto...');readImg(g.files[0],u=>{(CMB.uploadImg?CMB.uploadImg(curT,u):Promise.resolve(u)).then(url=>{m.img=url;toast('Foto '+m.n+' tersimpan');rerender()}).catch(err=>toast('Gagal mengunggah foto: '+err.message))},640);return}
 if(g.id==='bkPl'){bookPl=+g.value;rerender();return}
 if(g.id==='sPl'){startPl=+g.value;rerender();return}
 if(g.classList.contains('rch')&&g.type==='number'){readDraft();const m=menu.find(x=>x.id===menuSel);if(m&&recDraft&&!isPkg(m)){const h=recDraft.r.reduce((a,[k,v])=>a+v*(stock[k]?stock[k].c:0),0),e1=document.getElementById('rsHpp'),e2=document.getElementById('rsMg');if(e1)e1.textContent=rp(h);if(e2)e2.textContent=(m.p?Math.round((1-h/m.p)*100):0)+'%'}return}
 if(g.classList.contains('rch')){readDraft();rerender();return}
 if(g.id==='posSel'){posMeja=g.value;rerender();return}
 if(g.classList.contains('cb')){cSel[+g.value]=g.checked?1:0;rerender();return}
 if(g.id==='gN'){rCfg.n=+g.value;rerender();return}
 if(g.id==='rwSel'){rCfg.rw=+g.value;if(scan==='done')evalScan();rerender();return}
 if(g.id==='oPemula'){oramaPemula=g.checked;rerender();return}
 if(g.classList.contains('ocb')){const no=+g.value,c=OR35.find(x=>x.no===no);oSel[no]=g.checked?1:0;if(g.checked&&c.jk)oJk=Math.max(oJk,c.jk);rerender();return}
 if(g.id==='cHow'){cHow=g.value;if(cD===cP)cD=(cP+1)%4;if(skTab==='foto'&&scan==='done')evalScan();rerender();return}
 if(g.id==='cD'){cD=+g.value;rerender();return}
 if(g.id==='tileImg'&&g.files[0]){const fl=g.files[0],me=++scanN;try{photoURL=URL.createObjectURL(fl)}catch(_){photoURL=''}scanUnc=[];
  if(!CMB.scanTiles){scan='err';scanNote='Pengenalan foto butuh aplikasi yang tersambung ke server. Coba contoh tangan atau ketik kode tile.';rerender();return}
  scan='proc';rerender();shrinkImg(fl).then(b=>CMB.scanTiles(b,'image/jpeg')).then(r=>{if(me!==scanN)return;scanStr=r.hand||'';scanUnc=r.uncertain||[];scanNote=r.note||'';if(!scanStr.trim()){scan='err';scanNote=scanNote||'Tidak ada tile yang terbaca.'}else{evalScan();scan='done'}rerender()}).catch(err=>{if(me!==scanN)return;scan='err';scanNote=err.message;rerender()});return}
 if(e.target.id==='ruleSel'){rule=e.target.value;tQ={};trPre=[0,0,0,0];oSel={};oJk=0;rounds=CLOUD?[]:RULES[rule].sample.map(r=>({...r}));cSel={};rCfg={n:null,rw:-1};if(scan==='done'&&scanStr){evalScan()}else scan=null;rerender()}});
document.addEventListener('click',e=>{if(!e.target.closest('.whoW'))$('#whoMenu').classList.add('hide')});
document.addEventListener('input',e=>{if(thDraft&&(e.target.id==='thT'||e.target.id==='thS')){thDraft[e.target.id==='thT'?'title':'sub']=e.target.value;thPrev();return}if(e.target.id==='cashIn'){cashIn=+e.target.value||0;const b=bill(tables[selTable]),k=$('#kembali');if(k)k.textContent=cashIn&&cashIn>=b.tot?rp(cashIn-b.tot):'-'}else if(/^cashIn\d+$/.test(e.target.id)){const i=+e.target.id.slice(6),t=tables[selTable];if(t&&parts[i]){parts[i].cash=+e.target.value||0;const a=spCalc(t,bill(t)).amt[i],k=$('#kembali'+i);if(k)k.textContent=parts[i].cash&&parts[i].cash>=a?rp(parts[i].cash-a):'-'}}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&dlgOpen)closeDlg()});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target;
 if(f.id==='rF'){const w=$('#rw').value,dl0=curDealer();if(w==='x')rounds.push({w:null,f:0,dl:dl0});else if(rule==='trad'){const ls=[0,1,2,3].map(i=>Math.max(0,+$('#tr'+i).value||0));rounds.push({w:+w,how:'zimo',d:null,f:ls[+w],ls,dl:dl0});trPre=[0,0,0,0];tQ={}}else{const how=$('#rh').value,dd=+$('#rd').value;if(how==='buang'&&dd==+w){toast('Pembuang tidak boleh sama dengan pemenang');return}const fi=$('#rf'),fv=fi?Math.max(0,+fi.value||0):0;if(rule==='orama'&&!oramaPemula&&fv<ORAMA_MIN){toast('Minimal 5 poin untuk Hu di Poin 108. Centang tingkat pemula kalau tanpa minimum.');return}if(RULES[rule].min&&fv<RULES[rule].min){toast(`Minimal ${RULES[rule].min} ${UNIT[fam()]} untuk menang`);return}rounds.push({w:+w,how,d:how==='buang'?dd:null,f:fv,dl:dl0})}rerender()}
 else if(f.id==='startF'){const pl=+$('#sPlan').value;if(!pl){toast('Isi rencana lama bermain dulu');return}const t=tables[selTable];Object.assign(t,{st:'play',startMs:Date.now(),planMin:pl,extra:0,skip:0,warned:pl<=15,warned0:false,pl:+$('#sPl').value,lockRate:t.bkRate||t.rate,who:$('#sWho').value||'Walk-in',fb:t.fb||[],dp:t.dp||0});const bk=($('#sBn')||{}).value;if(bk&&bnApply(t,bk))toast(`${t.n} mulai dengan paket ${t.bn.n}`);else toast(`${t.n} mulai, rencana ${hm(pl)} jam`);rerender()}
 else if(f.id==='regF'){if($('#rgP').value!==$('#rgP2').value){toast('Password tidak sama');return}const ru=uNorm($('#rgU').value),re=$('#rgE').value.trim().toLowerCase();if(!uOk(ru)){toast('Username: '+U_HINT);return}if(CLOUD){const P={nama:$('#rgN').value.trim(),u:ru,email:re,hp:$('#rgH').value,pw:$('#rgP').value,tenant:curT||''};const bt=f.querySelector('button.red');bt.disabled=true;CMB.register(P).then(()=>{pend={nama:P.nama,u:P.u,email:P.email,hp:P.hp,neu:true};authStep='otp';authMode='daftar';toast('Kode OTP dikirim ke '+P.email);rerender()}).catch(err=>{bt.disabled=false;toast(err.message)});return}if(uTaken(ru)){toast('Username '+ru+' sudah dipakai. Pilih yang lain.');return}if(eTaken(re)){toast('Email ini sudah terdaftar. Silakan masuk.');return}pend={nama:$('#rgN').value.trim(),u:ru,email:re,hp:$('#rgH').value,pw:$('#rgP').value,neu:true};authStep='otp';authMode='daftar';toast('Kode OTP dikirim ke '+pend.email);rerender()}
 else if(f.id==='loginF'&&CLOUD){const bt=f.querySelector('button.red');bt.disabled=true;CMB.login($('#lgE').value,$('#lgP').value).catch(err=>toast(err.message)).finally(()=>{bt.disabled=false})}
 else if(f.id==='loginF'){const un=uNorm($('#lgE').value),a=ACCS.find(x=>x.u===un);if(!a||a.pw!==$('#lgP').value){toast('Username atau password salah');return}
  if(a.off){toast('Akun ini dinonaktifkan admin');return}if(a.t&&!TEN.find(t=>t.id===a.t).on){toast('Tenant cafe ini sedang nonaktif');return}
  if(a.role!=='tamu'){if(a.t&&a.t!==curT)toast('Akun ini milik '+tName(a.t)+', dialihkan ke alamatnya');if(a.t)switchT(a.t);staff=a;curRole=a.role;member=null;toast(`Masuk sebagai ${RL[a.role]}: ${a.nama}${a.t?' · '+tName(a.t):''}`);BR.goHome();return}
  pend={nama:a.nama,u:a.u,email:a.email,hp:a.hp};authStep='otp';authMode='masuk';toast('Kode OTP dikirim ke '+pend.email);rerender()}
 else if(f.id==='otpF'&&CLOUD){CMB.verifySignup(pend.email,$('#otpIn').value.trim()).then(()=>{authStep='daftar';gateTo=''}).catch(err=>toast(err.message))}
 else if(f.id==='otpF'){if($('#otpIn').value!==OTP){toast('Kode OTP salah. Coba lagi.');return}if(pend.neu&&!uTaken(pend.u))ACCS.push({u:pend.u,email:pend.email,pw:pend.pw,role:'tamu',nama:pend.nama,hp:pend.hp});member={nama:pend.nama,u:pend.u,email:pend.email,hp:pend.hp};authStep='daftar';toast('Selamat datang, '+member.nama.split(' ')[0]);BR.goHome()}
 else if(f.id==='profF'){member.nama=$('#pfN').value.trim();member.email=$('#pfE').value.trim();member.hp=$('#pfH').value.trim();if(CLOUD){CMB.updateProfile({nama:member.nama,hp:member.hp,email:member.email}).then(m=>toast(m||'Profil tersimpan')).catch(err=>toast(err.message));render();return}const a=ACCS.find(x=>x.u===member.u);if(a){a.nama=member.nama;a.email=member.email;a.hp=member.hp}toast('Profil tersimpan');render()}
 else if(f.id==='tarF'){const np=dpEd()?PAY_ALL.filter(m=>{const c=$('#pay_'+m);return c&&c.checked}):payL();if(!np.length){toast('Pilih minimal satu metode pembayaran');return}const names=tables.map((t,i)=>$('#tn-'+i).value.trim());if(new Set(names).size!==names.length||names.some(n=>!n)){toast('Nama meja tidak boleh kosong atau sama');return}
  tables.forEach((t,i)=>{const nn=names[i],old=t.n;if(nn!==old){Object.values(bookings).forEach(L=>L.forEach(b=>{if(b.t===old)b.t=nn;if(b.from===old)b.from=nn}));if(posMeja===old)posMeja=nn;t.n=nn}t.type=$('#tt-'+i).value.trim()||t.type});let ch=0;tables.forEach((t,i)=>{const r=+$('#tr-'+i).value,w=+$('#tw-'+i).value;if(r>0&&r!==t.rate){t.rate=r;ch++}if(w>0&&w!==t.wk){t.wk=w;ch++}});minH=+$('#minH').value;dpPct=Math.min(100,Math.max(10,+$('#dpPct').value||30));const dq0=dpReq;if(dpEd())dpReq=$('#dpReq').checked;const pa0=payL().join(', ');payOn=np;const pa1=payL().join(', ');const sv0=svcPct,tx0=taxPct,cl=v=>Math.min(30,Math.max(0,Math.round((+String(v).replace(',','.')||0)*10)/10));if(svEd()){svcPct=cl($('#svcPct').value);taxPct=cl($('#taxPct').value)}
  tarLog.unshift({msg:`${ch} tarif diubah, minimal ${minH} jam, DP ${dpPct}%${dpReq!==dq0?(dpReq?', DP wajib':', booking tanpa DP'):''}${svcPct!==sv0||taxPct!==tx0?`, service ${pctL(svcPct)}%, pajak ${pctL(taxPct)}%`:''}${pa1!==pa0?`, metode bayar: ${pa1}`:''} oleh ${RL[role()]||role()}`,at:hhmm(Date.now())});toast('Tarif tersimpan dan langsung dipakai di booking dan kasir');rerender()}
 else if(f.id==='menuF'){menu.forEach((m,i)=>{m.n=$('#mn-'+i).value.trim()||m.n;m.c=$('#mc-'+i).value;m.p=Math.max(0,+$('#mp-'+i).value||0)});toast('Menu dan harga tersimpan, langsung tampil di menu pesan');rerender()}
 else if(f.id==='bahF'){Object.entries(stock).forEach(([k,st])=>{st.n=$('#bn-'+k).value.trim()||st.n;st.u=$('#bu-'+k).value.trim()||st.u;st.min=Math.max(0,+$('#bm-'+k).value||0)});toast('Daftar bahan tersimpan');rerender()}
 else if(f.id==='bahDlgF'){const k=f.dataset.k,ctx=f.dataset.ctx,n=$('#dN').value.trim(),u=$('#dU').value,mn=+$('#dM').value||0;if(!n){toast('Isi nama bahan');return}
  if(k){Object.assign(stock[k],{n,u,min:mn});toast('Bahan diubah menjadi '+n)}
  else{const nk='b'+Date.now();stock[nk]={n,u,q:0,min:mn,c:+(($('#dC')||{}).value)||0};if(ctx==='inB')inSel=nk;else if(ctx.startsWith('rb-')&&recDraft){recDraft.r[+ctx.slice(3)][0]=nk}toast(n+' ditambahkan ke daftar bahan')}
  closeDlg();rerender()}
 else if(f.id==='menuDlgF'){const n=$('#nmN').value.trim();if(!n)return;const id=nextMid();menu.push({id,n,c:$('#nmC').value,p:+$('#nmP').value||0,r:{}});menuSel=id;recDraft=null;closeDlg();toast(n+' dibuat. Tambahkan bahannya di resep.');rerender()}
 else if(f.id==='inF'){const k=$('#inB').value,q=+$('#inQ').value||0,p=+$('#inP').value||0;const s=stock[k];if(q>0){s.c=(s.q*s.c+p)/(s.q+q);s.q+=q;stockLog.unshift({id:Date.now()*100+Math.floor(Math.random()*100),k,q,q0:q,p,sup:$('#inS').value,at:DM()+' '+hhmm(Date.now()),by:stWho()});toast(`${s.n} +${q.toLocaleString('id-ID')} ${s.u}, harga rata-rata diperbarui`);rerender()}}
 else if(f.id==='bookF'){if(!bookSel||!bookSel.h.length)return;const t=tables.find(x=>x.n===bookSel.t),dur=bookSel.h.length,C=bkCalc(t.n,bookSel.h,bookPl,dayI),dp=C.dp,nm=($('#bkN')||{}).value?.trim()||'',hp=($('#bkH')||{}).value?.trim()||'';
  if(dur<minH){toast('Pilih minimal '+minH+' jam');return}
  const needDp=dpReq&&dp>0,made=dayI===0?nowH():2,go=b=>{dpFor=b.id;dpM='Transfer';proofTmp='';bookSel=null;toast(b.k==='bayar'?'Slot ditahan 30 menit. Silakan bayar DP.':'Booking terkonfirmasi tanpa DP.');if(location.hash!=='#booking')location.hash='booking';else render()};
  if(role()!=='tamu'){if(!nm){toast('Isi nama pemesan');return}const b={id:'BK-'+Date.now().toString(36).toUpperCase().slice(-6),t:t.n,s:bookSel.h[0],l:dur,n:nm,hp,k:needDp?'bayar':'dp',dp:needDp?dp:0,pl:bookPl,rate:C.rate,made,src:'staf'};if(needDp)b.kode=100+Math.floor(Math.random()*900);(bookings[dayI]=bookings[dayI]||[]).push(b);go(b);return}
  if(CLOUD){const bt=f.querySelector('button.red');if(bt)bt.disabled=true;CMB.bookAdd(curT,isoD(dayI),{t:t.n,s:bookSel.h[0],l:dur,pl:bookPl}).then(go).catch(err=>{if(bt)bt.disabled=false;toast(err.message)});return}
  const b={id:uidS('BK-'),t:t.n,s:bookSel.h[0],l:dur,n:member.nama,k:needDp?'bayar':'dp',dp:needDp?dp:0,pl:bookPl,rate:C.rate,made};if(needDp)b.kode=100+Math.floor(Math.random()*900);(bookings[dayI]=bookings[dayI]||[]).push(b);go(b)}
 else if(f.id==='upF'){const x=findBk(dpFor),b=x.b;if(!proofTmp){toast('Unggah foto bukti pembayaran dulu');return}if(CLOUD&&role()==='tamu'){CMB.bookProof(curT,b.id,proofTmp==='demo'?'':proofTmp,(dpM==='Transfer'?'Transfer ':'QRIS ')+$('#upBank').value,$('#upNm').value).then(()=>{proofTmp='';toast('Bukti terkirim ke supervisor untuk dicek');render()}).catch(err=>toast(err.message));return}Object.assign(b,{k:'verif',proof:proofTmp==='demo'?'':proofTmp,via:(dpM==='Transfer'?'Transfer ':'QRIS ')+$('#upBank').value,snd:$('#upNm').value});proofTmp='';toast('Bukti terkirim ke supervisor untuk dicek');render()}
 else if(f.id==='uF'){const un=uNorm($('#uU').value),em=$('#uE').value.trim().toLowerCase();if(!uOk(un)){toast('Username: '+U_HINT);return}if(CLOUD){if($('#uP').value.length<8){toast('Password minimal 8 karakter');return}const R=$('#uR').value,N=$('#uN').value.trim();CMB.staff('create',{username:un,email:em,password:$('#uP').value,role:R,nama:N,tenant_id:curT}).then(()=>{f.reset();toast(`${RL[R]} ${N} ditambahkan. Login dengan username ${un}.`)}).catch(err=>toast(err.message));return}if(uTaken(un)){toast('Username '+un+' sudah dipakai');return}if(eTaken(em)){toast('Email sudah dipakai akun lain');return}if($('#uP').value.length<8){toast('Password minimal 8 karakter');return}ACCS.push({u:un,email:em,pw:$('#uP').value,role:$('#uR').value,nama:$('#uN').value.trim(),t:curT});toast(`${RL[$('#uR').value]} ${$('#uN').value.trim()} ditambahkan. Login dengan username ${un}.`);rerender()}
 else if(f.id==='pcF'){const t=TEN.find(x=>x.id===curT);if(!t)return;const n=$('#pcN').value.trim(),k=$('#pcK').value.trim(),a=$('#pcA').value.trim(),tl=$('#pcT').value.trim();if(!n||!k){toast('Nama cafe dan kota wajib diisi');return}if(tl&&!/^[0-9 +()-]{8,20}$/.test(tl)){toast('Nomor telepon belum benar. Contoh: 0812 3456 7890');return}const rk=[];for(const j of [0,1,2]){const b=$('#pcB-'+j).value.trim(),no=$('#pcR-'+j).value.trim(),an=$('#pcAN-'+j).value.trim();if(!b&&!no&&!an)continue;if(!b||!no||!an){toast('Rekening '+(j+1)+' belum lengkap. Isi bank, nomor, dan atas nama');return}if(!/^[0-9 .-]{5,30}$/.test(no)){toast('Nomor rekening '+(j+1)+' hanya boleh angka');return}rk.push({b,no,an})}const jo=+$('#pcO').value,jc=+$('#pcC').value,jd=[0,1,2,3,4,5,6].filter(dw=>$('#pcD-'+dw).checked);if(jo>=jc){toast('Jam tutup harus lebih besar dari jam buka');return}if(!jd.length){toast('Pilih minimal satu hari buka');return}t.jam={o:jo,c:jc,days:jd};t.n=n;t.kota=k;t.alamat=a;t.telp=tl;t.rek=rk;toast('Profil cafe tersimpan'+(rk.length?', '+rk.length+' rekening':''));rerender()}
 else if(f.id==='prF'){prRead();for(const r of HH){if(!r.n){toast('Nama promo tidak boleh kosong');return}if(!(r.disc>=1&&r.disc<=100)){toast('Diskon '+r.n+' harus 1 sampai 100%');return}if(r.k!=='member'){if(!(r.from>=0&&r.to<=24&&r.from<r.to)){toast('Jam '+r.n+' belum benar. Jam mulai harus lebih kecil dari jam selesai');return}if(!r.days.length){toast('Pilih minimal satu hari untuk '+r.n);return}}}toast('Promo tersimpan, langsung tampil di beranda');rerender()}
 else if(f.id==='stF'){const t=TEN.find(x=>x.id===curT);if(!t)return;const L=[0,1,2].map(k=>[$('#stH-'+k).value.trim(),$('#stP-'+k).value.trim()]);if(L.some(([h,p])=>!h||!p)){toast('Judul dan keterangan tiap langkah wajib diisi');return}t.steps=L;toast('Langkah di beranda tersimpan');rerender()}
 else if(f.id==='thF'){const t=TEN.find(x=>x.id===curT);thDraft.title=$('#thT').value.trim()||TH0.title;thDraft.sub=$('#thS').value.trim();t.theme={bg:thDraft.bg,acc:thDraft.acc,title:thDraft.title,sub:thDraft.sub,img:thDraft.img,tl:tlCfg(thDraft)};if(thDraft.logo!==undefined)t.logo=thDraft.logo;thDraft=null;toast('Tampilan beranda tersimpan, langsung terlihat pelanggan');rerender()}
 else if(f.id==='ucF'&&CLOUD){const a=ACCS[+f.dataset.i],un=uNorm($('#ucU').value),p=$('#ucP').value,me=staff&&a.id===staff.id;if(p&&p.length<8){toast('Password baru minimal 8 karakter');return}if(p!==$('#ucP2').value){toast('Ulangi password baru belum sama');return}(me?CMB.changeOwn(un,$('#ucP0').value,p):CMB.staff('update',{id:a.id,username:un,password:p||undefined})).then(()=>{closeDlg();toast(me?'Akun kamu diperbarui':a.nama+': login diperbarui. Pengguna wajib ganti password saat masuk.')}).catch(err=>toast(err.message))}
 else if(f.id==='ucF'){const a=ACCS[+f.dataset.i],un=uNorm($('#ucU').value),p=$('#ucP').value,me=a===staff;if(!uOk(un)){toast('Username: '+U_HINT);return}if(uTaken(un,a)){toast('Username '+un+' sudah dipakai akun lain');return}if(me&&$('#ucP0').value!==a.pw){toast('Password saat ini salah');return}if(p&&p.length<8){toast('Password baru minimal 8 karakter');return}if(p!==$('#ucP2').value){toast('Ulangi password baru belum sama');return}const ch=[];if(un!==a.u){ch.push('username jadi '+un);a.u=un}if(p){a.pw=p;ch.push('password diganti')}closeDlg();toast(ch.length?`${me?'Akun kamu':a.nama}: ${ch.join(', ')}.${me?' Pakai data baru saat login berikutnya.':''}`:'Tidak ada perubahan');render()}
 else if(f.id==='tenEdF'){const t=TEN.find(x=>x.id===f.dataset.id),sl=$('#teS').value.trim().toLowerCase();if(sl!==t.slug){if(!slugOk(sl,t.id)){toast('Alamat sudah dipakai atau tidak valid');return}t.slug=sl}const s0=apkSig(t);t.n=$('#teN').value.trim()||t.n;t.kota=$('#teK').value.trim()||t.kota;if(tLogoTmp!==undefined)t.logo=tLogoTmp;closeDlg();const ch=CLOUD&&apkSig(t)!==s0;if(ch)apkKick();toast(ch?'Data tenant tersimpan. APK dengan nama & logo baru sedang dibuat.':'Data tenant tersimpan');rerender()}
 else if(f.id==='subSetF'){const SP=subSetRead()||[];for(const r of SP){if(!r.n||!(r.pct>=1&&r.pct<=100)||!r.from||!r.to){toast('Lengkapi nama, diskon 1–100%, dan tanggal setiap promo periode');return}if(r.from>r.to){toast('Tanggal mulai promo '+r.n+' harus sebelum tanggal sampai');return}if(/[<>]/.test(r.n)){toast('Nama promo tanpa tanda < atau >');return}}
 for(const [i,p] of PAKET.entries()){if(ownOnly(p))continue;const d={};DURS.forEach(m=>{const c=$('#pkdu-'+i+'-'+m);if(c&&c.checked)d[m]=Math.min(100,Math.max(0,+$('#pkdd-'+i+'-'+m).value||0))});if(!Object.keys(d).length){toast('Paket '+p.n+': pilih minimal satu masa berlaku');return}p.dur=d}
 SUBSET.promo=SP;spDraft=null;PAKET.forEach((p,i)=>{if(isTrial(p)){p.p=0;p.days=Math.min(90,Math.max(1,+$('#pkd-'+i).value||14))}else p.p=Math.max(0,+$('#pkp-'+i).value||0);if(!unl(p))p.meja=Math.max(1,+$('#pkm-'+i).value||1)});SUBSET.remind=+$('#ssR').value||7;SUBSET.grace=Math.max(0,+$('#ssG').value||0);SUBSET.autoOff=$('#ssA').checked;TEN.forEach(t=>syncMeja(t.id));toast('Pengaturan langganan tersimpan');rerender()}
 else if(f.id==='subPayF'){if(!subProofTmp){toast('Unggah bukti transfer dulu');return}const t=TEN.find(x=>x.id===curT),np=pk(subPlanSel||t.plan);if(!durL(np).includes(subMo))subMo=durL(np)[0]||1;const sp=subPrice(np,subMo);if(ownOnly(np)){toast('Paket '+np.n+' hanya bisa diatur owner platform');return}INV.push({id:'INV-2026-00'+(invSeq++),t:t.id,per:perOf(t.due),plan:np.id,mo:subMo,amt:sp.total,normal:sp.normal,disc:sp.disc,dlab:sp.disc?sp.lab+' ('+sp.pct+'%)':'',paid:+$('#subAmt').value||0,k:'menunggu',via:'Transfer bank',snd:$('#subSnd').value,at:DM()+' '+hhmm(Date.now()),proof:subProofTmp==='demo'?'':subProofTmp});subProofTmp='';subMo=1;toast('Bukti terkirim ke owner untuk divalidasi');rerender()}
 else if(f.id==='tenF'){const un=uNorm($('#tnU').value),em=$('#tnE').value.trim().toLowerCase();if(!uOk(un)){toast('Username: '+U_HINT);return}if(CLOUD){const nm=$('#tnN').value.trim(),id='t'+Date.now().toString(36),slug=uniqSlug(nm),meta={n:nm,kota:$('#tnK').value.trim(),on:true,since:DMY(),plan:$('#tnPk').value,due:isoD(isTrial(pk($('#tnPk').value))?(pk($('#tnPk').value).days||14):14),logo:null,theme:{...TH0,acc:'#c8282d'}};const bt=f.querySelector('button.red,button:not([type])');if(bt)bt.disabled=true;if(bt)bt.disabled=false;const tnE=m=>{let eb=f.querySelector('.tn-err');if(!eb){eb=document.createElement('div');eb.className='tn-err';eb.style.cssText='margin:12px 0;padding:10px 12px;border-radius:10px;background:#fdecec;color:#b3261e;font-weight:600;border:1px solid #f3b8b5';(bt||f.lastElementChild).before(eb)}eb.style.display=m?'':'none';eb.textContent=m?'Tenant belum dibuat: '+m:'';if(m)eb.scrollIntoView({block:'center',behavior:'smooth'})};tnE('');if(uTaken(un)){tnE('username '+un+' sudah dipakai akun lain (bisa juga akun member). Pakai username lain untuk admin tenant ini.');return}if(em&&eTaken(em)){tnE('email '+em+' sudah dipakai akun lain. Pakai email lain untuk admin tenant ini.');return}if(($('#tnP').value||'').length<8){tnE('password admin minimal 8 karakter.');return}if(bt)bt.disabled=true;CMB.createTenant({tenant:{id,slug,meta},username:un,email:em,password:$('#tnP').value,nama:$('#tnA').value.trim()}).then(()=>{tStore[id]=seedT('new');apkKick();f.reset&&f.reset();if(bt)bt.disabled=false;toast(`Tenant ${nm} dibuat. Admin login dengan username ${un}. APK-nya sedang dibuat.`)}).catch(err=>{if(bt)bt.disabled=false;tnE(/sudah dipakai/.test(err.message)?err.message+'. Pakai username/email lain untuk admin tenant ini.':err.message);toast(err.message)});return}if(uTaken(un)){toast('Username '+un+' sudah dipakai');return}if(eTaken(em)){toast('Email admin sudah dipakai');return}const id='t'+Date.now();TEN.push({id,n:$('#tnN').value.trim(),kota:$('#tnK').value.trim(),on:true,since:DMY(),plan:$('#tnPk').value,due:isoD(isTrial(pk($('#tnPk').value))?(pk($('#tnPk').value).days||14):14),logo:null,slug:uniqSlug($('#tnN').value.trim()),theme:{...TH0,acc:'#c8282d'}});tStore[id]=seedT('new');ACCS.push({u:un,email:em,pw:$('#tnP').value,role:'admin',nama:$('#tnA').value.trim(),t:id});syncMeja(id,true);toast(`Tenant ${$('#tnN').value.trim()} dibuat. Admin login dengan username ${un}`);rerender()}});

addEventListener('hashchange',()=>{if(dpFor&&!/booking$/.test(location.hash))dpFor=null;render()});
setInterval(()=>{const q=(a,fn)=>document.querySelectorAll(`[data-${a}]`).forEach(e=>{const t=tables[+e.dataset[a]];if(t&&t.st==='play')fn(e,t)});
 q('rem',(e,t)=>e.textContent=fmtT(remain(t)));q('el',(e,t)=>e.textContent=hm(elapsed(t)));q('cost',(e,t)=>e.textContent=rp(bill(t).tot));q('sewa',(e,t)=>e.textContent=rp(bill(t).sewa));q('tax',(e,t)=>{const b=bill(t);e.textContent=rp(b.sv+b.tax)});
 q('bar',(e,t)=>e.style.width=Math.min(100,elapsed(t)/t.planMin*100)+'%');q('tbc',(e,t)=>{const r=remain(t);e.classList.toggle('warn',r<=15&&r>0);e.classList.toggle('over',r<=0)});
 if(role()==='user'&&!dlgOpen)tables.some((t,i)=>{if(t.st!=='play')return false;const r=remain(t);if(r<=0&&!t.warned0){t.warned0=t.warned=true;warnDlg(i,true);return true}if(r<=15&&!t.warned){t.warned=true;warnDlg(i,false);return true}return false})},1000);
/* ===== Multi-tenant ===== */
const TEN=[{id:'kmg',n:'Cafe Mahjong Kemang',kota:'Jakarta Selatan',on:true,since:'01/03/2025'},{id:'kgd',n:'Cafe Mahjong Kelapa Gading',kota:'Jakarta Utara',on:true,since:'15/08/2026'}];
let curT='kmg';const tStore={};
const tName=id=>(TEN.find(t=>t.id===id)||{}).n||'';
const SEED=structuredClone({tables,menu,HH,week,stock,bookings,stockLog});
const putA=(a,b)=>a.splice(0,a.length,...b),putO=(o,b)=>{Object.keys(o).forEach(k=>delete o[k]);Object.assign(o,b)};
function saveT(){tStore[curT]={tables:tables.slice(),menu:menu.slice(),HH:HH.slice(),week:week.slice(),stock:{...stock},bookings:{...bookings},stockLog,tarLog,cfg:{minH,dpPct,dpReq,svcPct,taxPct,pay:payL(),types:tTypes.slice(),bun:BUN.map(x=>({...x}))}}}
function loadT(id){const d=tStore[id];putA(tables,d.tables);putA(menu,d.menu);putA(HH,d.HH);putA(week,d.week);putO(stock,d.stock);putO(bookings,d.bookings);stockLog=d.stockLog;tarLog=d.tarLog;if(d.cfg){minH=d.cfg.minH??minH;dpPct=d.cfg.dpPct??dpPct}dpReq=!(d.cfg&&d.cfg.dpReq===false);svcPct=d.cfg&&d.cfg.svcPct!=null?+d.cfg.svcPct:5;taxPct=d.cfg&&d.cfg.taxPct!=null?+d.cfg.taxPct:10;payOn=payNorm(d.cfg&&d.cfg.pay);tTypes=((d.cfg&&d.cfg.types)||[]).slice();BUN=((d.cfg&&d.cfg.bun)||[]).map(x=>({...x}));curT=id;
 subPlanSel='';selTable=Math.max(0,tables.findIndex(t=>t.st!=='free'));menuSel=menu[0]?menu[0].id:1;recDraft=null;cart={};bookSel=null;dpFor=null;moveId=null;inSel=Object.keys(stock)[0]||'';posMeja='';splitN=0;parts=[];splitA={}}
function switchT(id){if(id===curT)return;saveT();loadT(id)}
function seedT(kind){const c=structuredClone(SEED);const free=(n,type,rate,wk)=>({n,type,rate,wk,st:'free'});c.stockLog=[];c.tarLog=[];
 if(kind==='kgd'){const p=c.tables[0];c.tables=[{...p,lockRate:14000,bkRate:14000,rate:14000,wk:17000,n:'Meja A',who:'Yohanes + 3',bk:'BK-201',dp:31500,fb:[['Kopi susu aren',3,25000]]},free('Meja B','Reguler',14000,17000),free('Meja C','Reguler',14000,17000),free('VIP Gading','VIP',24000,28000),free('Private Gading','Private room',32000,38000)];
  c.bookings={0:[{id:'BK-201',t:'Meja A',s:3,l:3,n:'Yohanes + 3',k:'main',dp:31500},{id:'BK-205',t:'VIP Gading',s:7,l:3,n:'Sinta Wijaya',k:'dp',dp:50400,pl:4}],1:[{id:'BK-207',t:'Meja B',s:2,l:2,n:'Felix + 3',k:'bayar',dp:16800,pl:4,kode:317}]};
  Object.values(c.stock).forEach(s=>s.q=Math.round(s.q*.6));c.week=c.week.map(([d,a,b])=>[d,+(a*.6).toFixed(1),+(b*.55).toFixed(1)])}
 else{c.tables=[free('Meja 1','Reguler',15000,18000),free('Meja 2','Reguler',15000,18000),free('Meja 3','Reguler',15000,18000),free('VIP 1','VIP',25000,30000)];c.bookings={};Object.values(c.stock).forEach(s=>s.q=0);c.week=c.week.map(([d])=>[d,0,0])}
 return c}
tStore.kgd=seedT('kgd');
const tData=id=>id===curT?{tables,bookings}:tStore[id];
const staffOf=id=>ACCS.filter(a=>a.t===id);
V.pengguna=()=>{const L=staffOf(curT);return `<h1>Pengguna ${xe(tName(curT))} <span class="code">A-01</span></h1><p class="sub">Admin tenant membuat akun kasir dan supervisor untuk cafe ini. Akun hanya bisa login ke tenant ini, dan level menentukan menu yang terbuka. Semua akun masuk dengan username. Tekan Ubah login untuk mengganti username atau password, termasuk akun kamu sendiri.</p>${role()==='owner'?'<div class="ownbar" style="background:#2b4a80"><div class="ob-t" style="white-space:normal">'+(CLOUD?'Owner bisa membuat password sementara untuk staf. Setiap reset tercatat di log.':'Kolom Password hanya tampil untuk owner. Setiap kali Lihat ditekan, tercatat di log akses.')+' Semua tenant: menu <b>Akun staf</b>.</div></div>':''}
 <div class="card scroll" style="margin-bottom:16px"><table class="t2 stack"><thead><tr><th>Nama</th><th>Username</th>${role()==='owner'?'':'<th>Email</th>'}<th>Level</th>${role()==='owner'?'<th>Password</th>':''}<th>Status</th><th></th></tr></thead><tbody>
 ${L.map(a=>{const i=ACCS.indexOf(a);return `<tr><td><b>${xe(a.nama)}</b>${role()==='owner'?`<br><small style="color:var(--mut);overflow-wrap:anywhere">${xe(a.email)}</small>`:''}</td><td><b>${xe(a.u)}</b>${a===staff?' <small style="color:var(--mut)">(kamu)</small>':''}</td>${role()==='owner'?'':`<td style="overflow-wrap:anywhere">${xe(a.email)}</td>`}<td>${RL[a.role]}</td>${role()==='owner'?`<td style="white-space:nowrap">${CLOUD?`<button type="button" class="btn ghost sm" data-pwrst="${i}">Reset password</button>`:`<code class="pwv">${pwShow.has(i)?xe(a.pw):'••••••••'}</code> <button type="button" class="btn ghost sm" data-pwsee="${i}">${pwShow.has(i)?'Sembunyikan':'Lihat'}</button>`}</td>`:''}<td><span class="pill ${a.off?'p-bad':'p-ok'}">${a.off?'Nonaktif':'Aktif'}</span></td><td>${a.role==='admin'?(a===staff||curRole==='owner'?`<button type="button" class="btn ghost" style="padding:6px 12px;min-height:38px;white-space:nowrap" data-ucred="${i}">Ubah login</button>`:'<small style="color:var(--mut)">dibuat owner</small>'):`<div class="row" style="gap:6px;flex-wrap:nowrap"><button type="button" class="btn ghost" style="padding:6px 12px;min-height:38px;white-space:nowrap" data-ucred="${i}">Ubah login</button><button type="button" class="btn ghost" style="padding:6px 12px;min-height:38px" data-utog="${i}">${a.off?'Aktifkan':'Nonaktifkan'}</button><button type="button" class="btn ghost" style="padding:6px 12px;min-height:38px;color:var(--redt,var(--red))" data-udel="${i}">Hapus</button></div>`}</td></tr>`}).join('')}</tbody></table></div>
 <form class="card" id="uF" style="max-width:640px"><h2>Tambah user</h2><label class="f"><span>Nama lengkap</span><input id="uN" required></label><label class="f"><span>Username</span><input id="uU" required autocapitalize="none" spellcheck="false" placeholder="contoh: kasir2.kemang"><small style="color:var(--mut);font-size:13px">Dipakai untuk login. ${U_HINT}.</small></label><label class="f"><span>Email</span><input id="uE" type="email" required placeholder="nama@cafemahjong.id"><small style="color:var(--mut);font-size:13px">Untuk notifikasi dan atur ulang password.</small></label>
 ${pw('uP','Password awal (min. 8 karakter)','new-password')}<label class="f"><span>Level</span><select id="uR"><option value="user">Kasir</option><option value="spv">Supervisor</option><option value="dapur">Dapur</option></select></label>
 <p style="font-size:13px;color:var(--mut);margin-top:0">User baru otomatis masuk ke tenant ${xe(tName(curT))}.</p><button class="btn red" style="width:100%">Simpan user</button></form>`};
/* ===== Owner: lihat isi tenant, logo, langganan ===== */
let ownerIn=false,tLogoTmp=undefined,subProofTmp='',subPlanSel='';
const PK_X=[{id:'unlimited',n:'Unlimited',p:1500000,meja:0,staf:0},{id:'trial',n:'Free trial',p:0,meja:5,staf:5,days:14}];
const PAKET=[{id:'basic',n:'Basic',p:299000,meja:6,staf:4},{id:'pro',n:'Pro',p:599000,meja:15,staf:12},{id:'bisnis',n:'Bisnis',p:999000,meja:40,staf:40},...structuredClone(PK_X)];
const ensurePk=()=>PK_X.forEach(x=>{if(!PAKET.some(p=>p.id===x.id))PAKET.push(structuredClone(x))});
const unl=p=>!(p.meja>0),mjMax=p=>unl(p)?Infinity:p.meja,mjL=p=>unl(p)?'meja tanpa batas':'maks '+p.meja+' meja',isTrial=p=>p.id==='trial',ownOnly=p=>isTrial(p)||p.id==='unlimited',noDue=p=>p.id==='unlimited',plL=p=>isTrial(p)?'gratis '+(p.days||14)+' hari':noDue(p)?(p.p>0?rp(p.p)+' · ':'')+'tanpa batas waktu':rp(p.p)+'/bulan';
const SUBSET={grace:7,autoOff:true,remind:7,promo:[]};
const REK_PF=[['BCA','888 123 4567'],['Mandiri','133 00 7788 9900']];
Object.assign(TEN[0],{plan:'pro',due:'2026-12-01',logo:null});Object.assign(TEN[1],{plan:'basic',due:isoD(-6),logo:null});
let invSeq=31;
const INV=[{id:'INV-2026-0028',t:'kmg',per:'November 2026',plan:'pro',amt:599000,k:'lunas',via:'Transfer BCA',at:'01/11 09.12'},
 {id:'INV-2026-0029',t:'kgd',per:'Oktober 2026',plan:'basic',amt:299000,k:'lunas',via:'Transfer Mandiri',at:'20/10 13.40'},
 {id:'INV-2026-0030',t:'kgd',per:'November 2026',plan:'basic',amt:299000,k:'menunggu',via:'Transfer BCA',snd:'Maria Tan',paid:299000,at:'26/11 10.05',proof:''}];
const tNotif={};const pushTN=(id,t,msg)=>{(tNotif[id]=tNotif[id]||[]).unshift({t,msg,at:hhmm(Date.now())})};
const TODAY=new Date(D0[0],D0[1],D0[2]),DAYMS=864e5;
const pk=id=>PAKET.find(p=>p.id===id)||PAKET[0];
/* masa berlaku (pilihan lama bayar) & diskon paket langganan, diatur owner */
const DURS=[1,3,6,12];let spDraft=null;
const durOf=p=>{const d=p&&p.dur&&typeof p.dur==='object'?p.dur:null;return d&&Object.keys(d).length?d:{1:0,3:0,6:0,12:0}};
const durL=p=>Object.keys(durOf(p)).map(Number).filter(m=>DURS.includes(m)).sort((a,b)=>a-b);
const promoOn=(p,d=isoD(0))=>(SUBSET.promo||[]).filter(r=>r&&+r.pct>0&&r.from&&r.to&&r.from<=d&&d<=r.to&&(!(r.plans&&r.plans.length)||r.plans.includes(p.id)));
function subPrice(p,mo){const normal=p.p*mo,dd=Math.max(0,+(durOf(p)[mo]||0)),pr=promoOn(p).sort((a,b)=>b.pct-a.pct)[0],pp=pr?+pr.pct:0;let pct=0,lab='';if(dd>0&&dd>=pp){pct=dd;lab='Diskon bayar '+mo+' bulan'}else if(pp>0){pct=pp;lab='Promo '+pr.n}pct=Math.min(100,pct);const disc=Math.round(normal*pct/100);return{normal,pct,disc,lab,total:normal-disc}}
const promoRow=(r,i)=>`<div class="part" style="margin-bottom:10px"><div class="row" style="gap:8px;align-items:end"><label class="f" style="flex:2;min-width:150px;margin:0"><span>Nama promo</span><input id="spn-${i}" maxlength="40" value="${xe(r.n||'')}" placeholder="Promo akhir tahun"></label><label class="f" style="width:100px;margin:0"><span>Diskon (%)</span><input id="spp-${i}" type="number" min="1" max="100" value="${r.pct||''}"></label><label class="f" style="flex:1;min-width:150px;margin:0"><span>Paket</span><select id="spk2-${i}"><option value="">Semua paket</option>${PAKET.filter(x=>!ownOnly(x)).map(x=>`<option value="${x.id}" ${(r.plans||[])[0]===x.id?'selected':''}>${x.n}</option>`).join('')}</select></label></div>
 <div class="row" style="gap:8px;margin-top:8px;align-items:end"><label class="f" style="flex:1;margin:0"><span>Mulai</span><input id="spf-${i}" type="date" value="${r.from||''}"></label><label class="f" style="flex:1;margin:0"><span>Sampai</span><input id="spt-${i}" type="date" value="${r.to||''}"></label><button type="button" class="btn ghost sm" data-spdel="${i}">Hapus</button></div></div>`;
function subSetRead(){const f=$('#subSetF');if(!f)return null;const P=[];(spDraft||SUBSET.promo||[]).forEach((r,i)=>{if(!$('#spn-'+i))return;const k=$('#spk2-'+i).value;P.push({n:$('#spn-'+i).value.trim(),pct:+$('#spp-'+i).value||0,from:$('#spf-'+i).value,to:$('#spt-'+i).value,plans:k?[k]:[]})});return P}
const fmtD=s=>new Date(s+'T00:00:00').toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'});
const dLeft=t=>noDue(pk(t.plan))?Infinity:Math.round((new Date(t.due+'T00:00:00')-TODAY)/DAYMS);
const dueL=t=>noDue(pk(t.plan))?'Tanpa batas waktu':fmtD(t.due);
const pendInv=id=>INV.find(v=>v.t===id&&v.k==='menunggu');
const addMonth=(s,n=1)=>{const d=new Date(s+'T00:00:00');const b=d<TODAY?new Date(TODAY):d;b.setMonth(b.getMonth()+n);return b.getFullYear()+'-'+String(b.getMonth()+1).padStart(2,'0')+'-'+String(b.getDate()).padStart(2,'0')};
const perOf=s=>new Date(s+'T00:00:00').toLocaleDateString('id-ID',{month:'long',year:'numeric'});
function subSt(t){const d=dLeft(t);if(t.susp)return['Ditangguhkan','p-bad'];if(d===Infinity)return['Aktif · tanpa batas waktu','p-ok'];if(pendInv(t.id))return['Menunggu validasi','p-info'];if(d<0)return[`Lewat ${-d} hari`,'p-bad'];if(d<=SUBSET.remind)return[`Jatuh tempo ${d} hari lagi`,'p-warn'];return['Aktif','p-ok']}
function checkDue(){let n=0;TEN.forEach(t=>{if(SUBSET.autoOff&&!t.susp&&dLeft(t)<-SUBSET.grace&&!pendInv(t.id)){t.susp=true;t.on=false;n++;pushTN(t.id,'bad','Langganan ditangguhkan karena lewat masa tenggang. Bayar tagihan untuk mengaktifkan lagi.')}});return n}
const tLogo=(t,sz=30)=>t&&t.logo?`<img src="${sImg(t.logo)}" alt="" width="${sz}" height="${sz}" style="border-radius:8px;object-fit:cover;background:#fff">`:`<span style="display:inline-grid;place-items:center;width:${sz}px;height:${sz}px;border-radius:8px;background:#f6f1e4;color:#c8282d;font-weight:800;font-size:${Math.round(sz*.45)}px">${xe((()=>{const w=(t&&t.n?t.n.replace(/^Cafe Mahjong\s*/i,''):'M').split(/\s+/).filter(Boolean);return w.length>1?w[0][0]+w[1][0]:(w[0]||'M').slice(0,2)})().toUpperCase())}</span>`;
const LOGO0=$('.logo').innerHTML;
function brand(){const L=$('.logo'),rs=document.documentElement.style;if(role()==='owner'&&!ownerIn){['--felt','--felt2','--red','--onf','--onf2','--onf3','--onr','--fink','--redt'].forEach(v=>rs.removeProperty(v));L.innerHTML=LOGO0.replace('Cafe Mahjong','Mahjong Cloud');return}const t=TEN.find(x=>x.id===curT),th=thOf(t);rs.setProperty('--felt',th.bg);rs.setProperty('--felt2',felt2Of(th.bg));rs.setProperty('--red',th.acc||'#c8282d');rs.setProperty('--onf',inkOn(th.bg));rs.setProperty('--onf2',muteOn(th.bg));rs.setProperty('--onf3',lineOn(th.bg));rs.setProperty('--onr',inkOn(th.acc||'#c8282d'));rs.setProperty('--redt',cRatio(th.acc||'#c8282d','#fffdf7')>=4.5?(th.acc||'#c8282d'):`color-mix(in srgb, ${th.acc} 55%, #161616)`);rs.setProperty('--fink',cRatio(th.bg,'#fffdf7')>=4.5?th.bg:`color-mix(in srgb, ${th.bg} 30%, #161616)`);L.innerHTML=t&&t.logo?`${tLogo(t,34)}<span>${xe(t.n)}</span>`:LOGO0.replace('<span>Cafe Mahjong</span>',`<span>${xe(t?t.n:'Cafe Mahjong')}</span>`)}
const canSee=x=>x.r.includes(role())||(role()==='owner'&&ownerIn&&x.r.includes('admin'));
document.addEventListener('change',e=>{const g=e.target;if(!g||g.id!=='obSel'||role()!=='owner')return;const t=TEN.find(x=>x.id===g.value);if(!t)return;const v=(parseRoute(location.hash.slice(1)).v)||'keuangan';ownerIn=true;switchT(t.id);location.hash=t.slug+'-'+(views.some(x=>x.id===v&&canSee(x))?v:'keuangan');toast('Mode owner: '+(t.n||t.slug))});
function topBanner(){if(role()==='owner'&&ownerIn)return `<div class="ownbar" role="status"><span class="ob-dot" aria-hidden="true"></span><div class="ob-t"><b>Mode owner</b> · <span class="ob-n">${xe(tName(curT).replace(/^Cafe Mahjong /,''))}</span><span class="ob-h"> · semua menu terbuka, perubahan tercatat atas nama owner</span></div>${TEN.length>1?`<select class="ob-s" id="obSel" aria-label="Pindah cafe">${TEN.map(t=>`<option value="${xe(t.id)}" ${t.id===curT?'selected':''}>${xe((t.n||t.slug||'').replace(/^Cafe Mahjong /,''))}${t.on?'':' (nonaktif)'}</option>`).join('')}</select>`:''}<button type="button" class="ob-b" data-act="ownback">Kembali<span class="ob-h"> ke daftar tenant</span></button></div>`;
 if(staff&&staff.t){const t=TEN.find(x=>x.id===staff.t),d=dLeft(t);if(!pendInv(t.id)&&d<=SUBSET.remind)return `<div class="alert"><div><b>${d<0?`Langganan lewat jatuh tempo ${-d} hari.`:`Langganan jatuh tempo ${d} hari lagi.`}</b> ${role()==='admin'?`Bayar tagihan ${rp(pk(t.plan).p)} di menu <a href="#langganan">Langganan</a>`:'Hubungi admin cafe'}${d<0?` sebelum ${SUBSET.grace+d} hari lagi agar akun tidak ditangguhkan`:''}.</div></div>`}return ''}
const proofSvg=v=>`<svg viewBox="0 0 220 260" class="proof" role="img" aria-label="Bukti transfer langganan"><rect width="220" height="260" rx="14" fill="#fff"/><rect width="220" height="50" rx="14" fill="#1a4f9c"/><rect y="36" width="220" height="14" fill="#1a4f9c"/><text x="110" y="31" text-anchor="middle" fill="#fff" font-size="14" font-weight="700" font-family="sans-serif">m-Banking</text><text x="110" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="#111" font-family="sans-serif">Transfer Berhasil</text><text x="110" y="114" text-anchor="middle" font-size="19" font-weight="800" fill="#111" font-family="sans-serif">${rp(v.paid||v.amt)}</text>${[['Ke','BCA 888 123 4567'],['Nama','MAHJONG CLOUD'],['Dari',v.snd||'-'],['Berita',v.id]].map(([k,x],i)=>`<text x="16" y="${146+i*22}" font-size="11" fill="#666" font-family="sans-serif">${k}</text><text x="204" y="${146+i*22}" text-anchor="end" font-size="11" fill="#111" font-family="sans-serif">${xe(x)}</text>`).join('')}</svg>`;
V.tenant=()=>{const act=TEN.filter(t=>t.on).length,pend=INV.filter(v=>v.k==='menunggu').length;return `<h1>Kelola tenant <span class="code">O-01</span></h1><p class="sub">Setiap tenant adalah satu cafe dengan data meja, menu, stok, booking, keuangan, dan staf yang terpisah. Buka isi tenant untuk melihat semua halamannya.</p>
 <div class="grid g3" style="margin-bottom:16px"><div class="card"><small style="color:var(--mut)">Tenant aktif</small><div class="total">${act} dari ${TEN.length}</div></div><div class="card"><small style="color:var(--mut)">Pendapatan langganan / bulan</small><div class="total">${rp(TEN.filter(t=>!t.susp).reduce((a,t)=>a+(noDue(pk(t.plan))?0:pk(t.plan).p),0))}</div></div><div class="card"><small style="color:var(--mut)">Bukti bayar menunggu</small><div class="total">${pend}</div>${pend?'<a href="#validasi" style="font-size:14px">Validasi sekarang</a>':''}</div></div>
 <div class="card scroll" style="margin-bottom:16px"><h2>Daftar tenant</h2><table class="t2 stack"><thead><tr><th>Cafe</th><th>Admin</th><th class="n">Meja</th><th class="n">Staf</th><th>Paket</th><th>Langganan</th><th></th></tr></thead><tbody>
 ${TEN.map(t=>{const ad=staffOf(t.id).filter(a=>a.role==='admin'),S=subSt(t);return `<tr><td><div class="row" style="flex-wrap:nowrap;gap:10px;align-items:center">${tLogo(t,36)}<div><b>${xe(t.n)}</b><br><small style="color:var(--mut)">${xe(t.kota)}</small><br><a href="#${t.slug}" style="font-size:13px">${prodUrl(t)}</a>${apkSt(t)}${iosSt(t)}</div></div></td><td>${ad.map(a=>`${xe(a.nama)}<br><small style="color:var(--mut)">@${xe(a.u)} · ${xe(a.email)}</small>`).join('<br>')||'-'}</td><td class="n">${tData(t.id).tables.length}</td><td class="n">${staffOf(t.id).length}</td><td>${pk(t.plan).n}<br><small style="color:var(--mut)">${noDue(pk(t.plan))?'tanpa batas waktu':'s.d. '+fmtD(t.due)}</small></td><td><span class="pill ${t.on?S[1]:'p-bad'}">${t.on?S[0]:t.susp?'Ditangguhkan':'Nonaktif'}</span><br>${t.launch?`<span class="pill p-info" style="margin-top:4px">Sudah launching ${fmtD(t.launch.at)}</span>`:'<span class="pill p-mut" style="margin-top:4px">Belum launching</span>'}</td>
 <td><div class="row" style="gap:6px;flex-wrap:wrap"><button type="button" class="btn red" style="padding:6px 12px;min-height:38px" data-topen="${t.id}">Buka isi</button><button type="button" class="btn" style="padding:6px 12px;min-height:38px" data-tlaunch="${t.id}">${t.launch?'Paket launching':'Launching'}</button><button type="button" class="btn ghost" style="padding:6px 12px;min-height:38px" data-tedit="${t.id}">Ubah nama & logo</button><button type="button" class="btn ghost" style="padding:6px 12px;min-height:38px" data-ttog="${t.id}">${t.on?'Nonaktifkan':'Aktifkan'}</button><button type="button" class="btn ghost" style="padding:6px 12px;min-height:38px;color:var(--bad,#c8282d)" data-tdel="${t.id}">Hapus</button></div></td></tr>`}).join('')}</tbody></table>
 <p class="note">Tenant nonaktif tidak muncul di pilihan cafe pelanggan dan stafnya tidak bisa login. Datanya tetap tersimpan.</p></div>
 <form class="card" id="tenF" style="max-width:640px"><h2>Tambah tenant</h2><label class="f"><span>Nama cafe</span><input id="tnN" required placeholder="Contoh: Cafe Mahjong BSD"></label><label class="f"><span>Kota / alamat</span><input id="tnK" required placeholder="Tangerang Selatan"></label>
 <label class="f"><span>Paket langganan</span><select id="tnPk">${PAKET.map(p=>`<option value="${p.id}">${p.n} · ${plL(p)} · ${mjL(p)}</option>`).join('')}</select></label>
 <h3 style="margin:14px 0 6px">Akun admin tenant</h3><label class="f"><span>Nama admin</span><input id="tnA" required></label><label class="f"><span>Username admin</span><input id="tnU" required autocapitalize="none" spellcheck="false" placeholder="admin.bsd"></label><label class="f"><span>Email admin</span><input id="tnE" type="email" required placeholder="admin.bsd@cafemahjong.id"></label>${pw('tnP','Password awal (min. 8 karakter)','new-password')}
 <p style="font-size:13px;color:var(--mut);margin-top:0">${CLOUD?'Tenant baru mendapat masa coba 14 hari dan 4 meja kosong. Menu, resep, bahan, dan promo masih kosong, diisi sendiri oleh admin cafe.':'Tenant baru mendapat masa coba 14 hari, 4 meja contoh, daftar menu, resep, dan bahan dari template dengan stok 0.'}</p><button class="btn red" style="width:100%">Buat tenant & akun admin</button></form>`};
function tEditDlg(id){const t=TEN.find(x=>x.id===id);tLogoTmp=t.logo;openDlg(`<h2>Ubah tenant</h2><form id="tenEdF" data-id="${id}"><div class="row" style="align-items:center;gap:14px;margin-bottom:12px"><span id="tlPrev">${tLogo(t,64)}</span><div><label class="btn ghost" style="cursor:pointer;margin:0">Unggah logo<input type="file" id="tlLogo" accept="image/*" style="display:none"></label> <button type="button" class="btn ghost" data-act="tlclear">Hapus logo</button><div style="font-size:13px;color:var(--mut);margin-top:6px">PNG atau JPG persegi, tampil di header aplikasi tenant dan struk.</div></div></div>
 <label class="f"><span>Nama tenant</span><input id="teN" required value="${xe(t.n)}"></label><label class="f"><span>Kota / alamat</span><input id="teK" required value="${xe(t.kota)}"></label><label class="f"><span>Alamat web</span><div class="row" style="flex-wrap:nowrap;gap:6px;align-items:center"><input id="teS" required value="${t.slug}" pattern="[a-z0-9]+(-[a-z0-9]+)*" style="flex:1"><span style="color:var(--mut);white-space:nowrap">(akhir link web: …/#nama)</span></div></label>
 <div class="row"><button class="btn red">Simpan</button><button type="button" class="btn ghost" data-act="dlgx">Batal</button></div></form>`)}
V.langganan=()=>role()==='owner'&&!ownerIn?ownerSub():tenantSub();
document.addEventListener('click',e=>{const b=e.target.closest('[data-act="spadd"],[data-spdel]');if(!b||role()!=='owner')return;const P=subSetRead()||[];if(b.dataset.spdel!=null)P.splice(+b.dataset.spdel,1);else P.push({n:'',pct:10,from:isoD(0),to:isoD(30),plans:[]});spDraft=P;rerender();if(b.dataset.spdel==null)toast('Isi promo lalu tekan Simpan pengaturan')});
document.addEventListener('change',e=>{const g=e.target;if(!g.dataset||!g.dataset.sdue||role()!=='owner')return;const t=TEN.find(x=>x.id===g.dataset.sdue);if(!t||!/^\d{4}-\d{2}-\d{2}$/.test(g.value)){toast('Tanggal tidak valid');rerender();return}t.due=g.value;if(t.susp&&dLeft(t)>=0){t.susp=false;t.on=true}toast(`${t.n} berlaku sampai ${fmtD(t.due)}`);rerender()});
function ownerSub(){const P=INV.filter(v=>v.k==='menunggu');return `<h1>Paket & status langganan <span class="code">O-02</span></h1><p class="sub">Atur harga paket bulanan, pantau jatuh tempo, dan tangguhkan tenant yang lewat masa tenggang.</p>
 ${P.length?`<div class="alert" style="align-items:center"><div style="flex:1"><b>${P.length} bukti bayar menunggu validasi.</b> Periksa di menu Validasi langganan.</div><a class="btn red" style="text-decoration:none" href="#validasi">Buka validasi</a></div>`:''}
 <div class="card scroll" style="margin-bottom:16px"><h2>Status langganan</h2><table class="t2 stack"><thead><tr><th>Tenant</th><th>Paket</th><th>Berlaku sampai</th><th>Status</th><th></th></tr></thead><tbody>
 ${TEN.map(t=>{const S=subSt(t);return `<tr><td><b>${xe(t.n)}</b></td><td><select class="tin tl" id="spk-${t.id}" data-spk="${t.id}">${PAKET.map(p=>`<option value="${p.id}" ${p.id===t.plan?'selected':''}>${p.n}</option>`).join('')}</select></td><td>${noDue(pk(t.plan))?dueL(t):`<input type="date" class="tin" data-sdue="${t.id}" value="${t.due}" aria-label="Masa berlaku ${xe(t.n)}">`}</td><td><span class="pill ${S[1]}">${S[0]}</span></td><td><button type="button" class="btn ghost" style="padding:6px 12px;min-height:38px" data-trem="${t.id}">Kirim pengingat</button></td></tr>`}).join('')}</tbody></table>
 <button type="button" class="btn" style="margin-top:12px" data-act="duecheck">Cek jatuh tempo sekarang</button><p class="note">Pengecekan juga berjalan otomatis setiap hari pukul 00.00.</p></div>
 <form class="card" id="subSetF" style="max-width:640px"><h2>Pengaturan paket</h2>${PAKET.map((p,i)=>`<div class="row" style="flex-wrap:nowrap;gap:8px;align-items:end"><label class="f" style="flex:1"><span>${p.n} · ${isTrial(p)?'gratis':noDue(p)?'biaya (Rp), tanpa batas waktu':'harga per bulan (Rp)'}</span><input id="pkp-${i}" type="number" min="0" value="${p.p}" ${isTrial(p)?'disabled':''}></label>${isTrial(p)?`<label class="f" style="width:110px"><span>Lama (hari)</span><input id="pkd-${i}" type="number" min="1" max="90" value="${p.days||14}"></label>`:''}<label class="f" style="width:110px"><span>Maks meja</span>${unl(p)?'<input value="Bebas" title="Tanpa batas meja" disabled>':`<input id="pkm-${i}" type="number" min="1" value="${p.meja}">`}</label></div>${ownOnly(p)?'':`<div style="margin:-4px 0 14px;padding:10px 12px;border:1px solid var(--line);border-radius:10px"><div style="font-size:13px;color:var(--mut);margin-bottom:6px">Masa berlaku yang bisa dipilih tenant, dan diskon kalau bayar langsung</div><div class="row" style="gap:8px;flex-wrap:wrap">${DURS.map(m=>{const d=durOf(p);return `<div style="display:flex;gap:6px;align-items:center"><label class="cbl" style="margin:0;padding:6px 10px"><input type="checkbox" id="pkdu-${i}-${m}" ${m in d?'checked':''}> <span>${m===12?'1 tahun':m+' bulan'}</span></label><input id="pkdd-${i}-${m}" type="number" min="0" max="100" value="${+(d[m]||0)}" style="width:64px" aria-label="Diskon ${m} bulan (%)"><small style="color:var(--mut)">%</small></div>`}).join('')}</div></div>`}`).join('')}
 <h3 style="margin:16px 0 6px">Diskon periode tertentu</h3><p style="font-size:13px;color:var(--mut);margin-top:0">Berlaku untuk tagihan yang dikirim tenant di antara tanggal mulai dan sampai. Kalau bertemu diskon masa berlaku, tenant mendapat diskon yang paling besar (tidak digabung).</p>
 ${(spDraft||SUBSET.promo||[]).map(promoRow).join('')||'<p style="color:var(--mut);font-size:14px">Belum ada promo periode.</p>'}<button type="button" class="btn ghost" data-act="spadd" style="margin-bottom:14px">+ Promo periode</button>
 <label class="f"><span>Pengingat sebelum jatuh tempo (hari)</span><input id="ssR" type="number" min="1" value="${SUBSET.remind}"></label><label class="f"><span>Masa tenggang setelah jatuh tempo (hari)</span><input id="ssG" type="number" min="0" value="${SUBSET.grace}"></label>
 <label class="cbl"><input type="checkbox" id="ssA" ${SUBSET.autoOff?'checked':''}> <span>Tangguhkan otomatis tenant yang lewat masa tenggang</span></label><button class="btn red" style="width:100%;margin-top:12px">Simpan pengaturan</button></form>`}
function tenantSub(){const t=TEN.find(x=>x.id===curT),p=pk(t.plan),S=subSt(t),pd=pendInv(t.id),H=INV.filter(v=>v.t===t.id),N=tNotif[t.id]||[];if(!subPlanSel||ownOnly(pk(subPlanSel)))subPlanSel=ownOnly(pk(t.plan))?(PAKET.find(x=>!ownOnly(x))||PAKET[0]).id:t.plan;const np=pk(subPlanSel);if(!durL(np).includes(subMo))subMo=durL(np)[0]||1;const sp=subPrice(np,subMo),PR=PAKET.filter(x=>!ownOnly(x)).flatMap(x=>promoOn(x).map(r=>r)).filter((r,i,a)=>a.indexOf(r)===i);
 return `<h1>Langganan ${xe(t.n)} <span class="code">A-08</span></h1><p class="sub">Biaya pemakaian aplikasi dibayar per bulan ke pemilik platform. Bukti bayar divalidasi owner.</p>${!noDue(p)&&PR.length?`<div class="alert" style="background:#eef7ee;border-color:#b9dcb9;color:#1d5e2a"><div>${PR.map(r=>`<b>${xe(r.n)}: diskon ${r.pct}%</b> untuk ${r.plans&&r.plans.length?'paket '+xe(pk(r.plans[0]).n):'semua paket'}, sampai ${fmtD(r.to)}.`).join('<br>')}</div></div>`:''}
 <div class="grid g2"><div class="card" style="align-self:start"><h2>Paket saat ini</h2><div class="price"><span>Paket</span><b>${p.n} · ${plL(p)}</b></div><div class="price"><span>Batas</span><b>${unl(p)?'Meja tanpa batas':p.meja+' meja'} · ${p.staf>0?p.staf+' akun staf':'akun staf tanpa batas'}</b></div><div class="price"><span>${noDue(p)?'Masa aktif':'Jatuh tempo'}</span><b>${dueL(t)}</b></div><div class="price"><span>Status</span><b><span class="pill ${S[1]}">${S[0]}</span></b></div>
 ${N.map(n=>`<div class="ntf ${n.t==='ok'?'ok':'no'}"><b>${n.t==='ok'?'Pembayaran divalidasi':'Perlu tindakan'}</b> <small>${n.at}</small><br>${xe(n.msg)}</div>`).join('')}
 <h2 style="margin-top:16px">Riwayat tagihan</h2>${H.map(v=>`<div class="price"><span>${v.id} · ${v.per}<br><small style="color:var(--mut)">${pk(v.plan).n} · ${v.mo||1} bulan${v.dlab?' · '+xe(v.dlab):''} · ${xe(v.via||'')}${v.why?' · '+xe(v.why):''}</small></span><span style="text-align:right"><b>${rp(v.amt)}</b><br><span class="pill ${v.k==='lunas'?'p-ok':v.k==='tolak'?'p-bad':'p-info'}">${v.k==='lunas'?'Lunas':v.k==='tolak'?'Ditolak':'Menunggu validasi'}</span></span></div>`).join('')||'<p style="color:var(--mut)">Belum ada tagihan.</p>'}</div>
 ${noDue(p)?`<div class="card" style="align-self:start"><h2>Paket Unlimited</h2><p>Paket ini berlaku tanpa batas waktu dan diatur oleh owner platform. Tidak ada jatuh tempo dan tidak perlu perpanjang.</p></div>`:pd?`<div class="card" style="align-self:start"><h2>Bukti terkirim</h2><p>Bukti pembayaran ${pd.id} sebesar ${rp(pd.paid)} sedang dicek owner. Status berubah otomatis setelah divalidasi.</p></div>`:
 `<form class="card" id="subPayF" style="align-self:start"><h2>Perpanjang langganan</h2>
 <label class="f"><span>Paket</span><select id="subPk">${PAKET.filter(x=>!ownOnly(x)).map(x=>`<option value="${x.id}" ${x.id===subPlanSel?'selected':''}>${x.n} · ${plL(x)} · ${mjL(x)}${x.id===t.plan?' (paket saat ini)':''}</option>`).join('')}</select></label>${(()=>{const n=mjMax(pk(subPlanSel)),cur=tables.length+(t.parked||[]).length;return n<tables.length?`<p class="note" style="margin-top:-4px">Paket ${pk(subPlanSel).n} hanya ${n} meja. Setelah pembayaran disetujui, ${tables.length-n} meja akan dinonaktifkan (meja kosong tanpa booking lebih dulu). Datanya tetap disimpan.</p>`:n>tables.length?`<p style="margin:-4px 0 12px;font-size:14px;color:var(--mut)">Setelah disetujui, jumlah meja menjadi ${n}${(t.parked||[]).length?`, termasuk ${Math.min((t.parked||[]).length,n-tables.length)} meja nonaktif yang aktif lagi`:''}.</p>`:''})()}
 <label class="f"><span>Masa berlaku</span></label><div class="tabs" style="margin-top:-6px">${durL(np).map(m=>{const q=subPrice(np,m);return `<button type="button" class="cat ${subMo===m?'on':''}" data-smo="${m}">${m===12?'1 tahun':m+' bulan'}${q.pct?` · hemat ${q.pct}%`:''}</button>`}).join('')}</div>
 <div class="price"><span>Periode baru</span><b>${fmtD(t.due)} sampai ${fmtD(addMonth(t.due,subMo))}</b></div><div class="price"><span>Harga normal (${np.n} × ${subMo} bulan)</span><b>${rp(sp.normal)}</b></div>${sp.disc?`<div class="price"><span>${xe(sp.lab)} (${sp.pct}%)</span><b style="color:var(--ok)">−${rp(sp.disc)}</b></div>`:''}<div class="price"><span>Total bayar</span><b class="total">${rp(sp.total)}</b></div>
 <h3 style="margin:14px 0 6px">Bayar dengan transfer</h3><p style="font-size:14px;color:var(--mut);margin-top:0">Transfer persis sesuai total ke salah satu rekening di bawah, lalu tulis <b>INV-2026-00${invSeq}</b> di berita transfer.</p>
 ${REK_PF.map(([b,n])=>`<div class="price"><span><b>${b}</b> ${n}<br><small style="color:var(--mut)">a.n. PT Mahjong Cloud Indonesia</small></span></div>`).join('')}
 <label class="f"><span>Nama pengirim</span><input id="subSnd" required value="${xe(staff?staff.nama:'')}"></label><label class="f"><span>Nominal ditransfer (Rp)</span><input id="subAmt" type="number" required value="${sp.total}"></label>
 <label class="f"><span>Bukti transfer</span><input type="file" id="subProof" accept="image/*"></label>${subProofTmp?'<p style="color:var(--ok);margin-top:0">Bukti siap dikirim.</p>':''}
 <button class="btn red" style="width:100%">Kirim bukti pembayaran</button><p class="note">Owner mencocokkan bukti dengan mutasi rekening. Setelah disetujui, jatuh tempo maju otomatis.</p></form>`}</div>`}
/* ===== Tampilan beranda per tenant ===== */
const HPRE=[['#0f3d2e','Hijau meja'],['#7a1f24','Merah marun'],['#1d3557','Biru malam'],['#3b2a1a','Coklat kayu'],['#4a1d5c','Ungu tua'],['#1f1f1f','Hitam']];
const TH0={bg:'#0f3d2e',title:'Main mahjong santai, meja siap dalam satu klik',sub:'Cek meja kosong hari ini, lihat tarif dan promo, lalu booking dari HP. Bayar DP lewat QRIS, tinggal datang dan main.',img:null};
TEN.forEach(t=>{t.theme=t.theme||{...TH0}});TEN[1].theme={bg:'#1d3557',title:'Meja mahjong ber-AC di Kelapa Gading',sub:'Lima meja, satu private room, parkir luas. Booking dari HP dan bayar DP lewat transfer.',img:null};
let thDraft=null,subMo=1;
const thOf=t=>(t&&t.theme)||TH0;
const TLSET={campur:['中','發','東','九','白','北'],angin:['東','南','西','北'],naga:['中','發','白'],angka:['一','三','五','七','九','二'],untung:['發','八','中','發','八','白']};
const TLN={campur:'Campur (中 發 東 九 白 北)',angin:'Empat angin (東 南 西 北)',naga:'Tiga naga (中 發 白)',angka:'Angka (一 三 五 七 九)',untung:'Keberuntungan (發 八 中)'};
const tlCfg=th=>({on:true,set:'campur',spd:'normal',...((th&&th.tl)||{})});
const tlRead=()=>({on:$('#thTlOn').checked,set:$('#thTlSet').value,spd:$('#thTlSpd').value});
const heroHtml=(t,th,cta=true)=>{const ink=inkOn(th.bg),mu=muteOn(th.bg),ac=th.acc||'#c8282d',aink=inkOn(ac);
 const fr=tables.filter(x=>x.st==='free').length,minR=Math.min(...tables.map(x=>x.rate)),wds=xe(th.title).split(/\s+/).map((w,k)=>`<span class="w" style="--i:${k}">${w}</span>`).join(' ');
 const TL=[['中','r',8,8,-12,1.2],['發','g',34,0,6,.6],['東','',62,14,-4,1],['九','r',18,48,10,.8],['白','dk',48,52,-8,1.4],['北','',74,58,14,.5]];
 const tlc=tlCfg(th),TS=TLSET[tlc.set]||TLSET.campur;TL.forEach((a,n)=>{const ch=TS[n%TS.length];a[0]=ch;a[1]=ch==='白'?'dk':ch==='發'?'g':/[中一二三四五六七八九]/.test(ch)?'r':''});
 const tls=!tlc.on?'':TL.map(([c,k,x,y,r,z],n)=>`<div class="ft ${k}" style="--x:${x}%;--y:${y}%;--r:${r}deg;--z:${z*14};--i:${n}">${k==='dk'?'':c}</div>`).join(''),art=th.img?`<div class="hx-pic"><img src="${sImg(th.img)}" alt=""></div><div class="hx-tl">${tls}</div>`:TL.map(([c,k,x,y,r,z],n)=>`<div class="ft ${k}" style="--x:${x}%;--y:${y}%;--r:${r}deg;--z:${z*14};--i:${n}">${k==='dk'?'':c}</div>`).join('');
 return `<section class="hx" style="--hb:${th.bg};--ha:${ac};color:${ink};--fink:${cRatio(th.bg,'#fffdf7')>=4.5?th.bg:`color-mix(in srgb, ${th.bg} 30%, #161616)`}"><div class="hx-bg" aria-hidden="true"><i class="b1"></i><i class="b2"></i><i class="b3"></i></div>
 <div class="hx-in"><div><div class="row" style="flex-wrap:nowrap;gap:12px;align-items:center">${tLogo({n:t.n,logo:thDraft&&thDraft.id===t.id&&thDraft.logo!==undefined?thDraft.logo:t.logo},44)}<div><b style="font-size:17px">${xe(t.n)}</b><br><small style="color:${mu}">${xe(t.kota)}</small></div></div>
 <div style="margin-top:16px"><span class="live"><span class="dot"></span>${fr?`${fr} meja kosong sekarang`:'Semua meja sedang terpakai'}</span></div>
 <h1>${wds}</h1><p style="color:${mu}">${xe(th.sub)}</p>
 ${cta?`<div class="cta"><a href="#booking" class="btn go" style="background:${ac};color:${aink}">Booking meja</a><a href="#akun" class="btn ghost" style="color:${ink};border-color:${lineOn(th.bg)}">${member?"Halo, "+xe(member.nama.split(" ")[0]):"Daftar / Masuk"}</a></div>`:`<div class="cta"><span class="btn go" style="background:${ac};color:${aink}">Booking meja</span></div>`}</div>
 <div class="hx-art${th.img?' has-pic':''}${tlCfg(th).on?'':' no-tl'} spd-${tlCfg(th).spd}" aria-hidden="true">${art}</div></div>
 ${cta?`<div class="hx-stats hx3"><div class="hs"><span class="hsi">${svg('seat',22)}</span><div><b><span class="dot"></span><span data-cnt="${fr}">${fr}</span><span class="hsu"> / ${tables.length}</span></b><small>meja kosong sekarang</small></div></div><div class="hs"><span class="hsi">${svg('tag',22)}</span><div><b>Rp<span data-cnt="${minR}" data-f="n">${minR.toLocaleString('id-ID')}</span></b><small>tarif mulai, per orang per jam</small></div></div><div class="hs"><span class="hsi">${svg('clock',22)}</span><div><b>${jamL()}</b><small>${hariL()}</small></div></div></div>`:''}</section>`};
const cafePick=()=>{const L=TEN.filter(x=>x.on);if(role()!=='tamu'||L.length<2)return '';return `<div class="card" style="margin-bottom:14px;padding:14px 18px"><div style="font-weight:700;margin-bottom:10px">Pilih cafe</div><div class="row" style="gap:10px">${L.map(x=>`<button type="button" class="cafe ${x.id===curT?'on':''}" data-tpick="${x.id}">${tLogo(x,36)}<span style="text-align:left"><b>${xe(x.n)}</b><br><small>${xe(x.kota)}</small></span></button>`).join('')}</div></div>`};
const prRow=(r,i)=>{const mb=r.k==='member';return `<div class="part" style="margin-bottom:12px"><div class="row" style="justify-content:space-between;align-items:center;gap:8px"><span><span class="pill ${mb?'p-info':'p-ok'}">${mb?'Member baru · diskon F&B':'Jam tertentu · diskon tarif meja'}</span>${r.on?'':' <span class="pill p-bad">Nonaktif, tidak tampil di beranda</span>'}</span><span class="row" style="gap:6px;flex-wrap:nowrap"><button type="button" class="btn sm" data-prsend="${i}">Kirim ke member</button><button type="button" class="btn ghost sm" data-prdel="${i}">Hapus</button></span></div>
 <div class="row" style="gap:8px;margin-top:8px;align-items:end"><label class="f" style="flex:2;min-width:160px;margin:0"><span>Nama promo</span><input id="prn-${i}" maxlength="40" value="${xe(r.n||'')}"></label><label class="f" style="width:110px;margin:0"><span>Diskon (%)</span><input id="prs-${i}" type="number" min="1" max="100" value="${r.disc||0}"></label><label class="cbl" style="margin:0;flex:none"><input type="checkbox" id="pro-${i}" ${r.on?'checked':''}> <span>Aktif</span></label></div>
 ${mb?'<p style="color:var(--mut);font-size:13px;margin:8px 0 0">Kasir mencentang promo ini di tagihan kalau pelanggan baru pertama kali datang. Diskon dihitung dari total makanan & minuman.</p>':`<div class="row" style="gap:8px;margin-top:8px"><label class="f" style="flex:1;margin:0"><span>Mulai jam</span><input id="prf-${i}" type="number" min="0" max="23" value="${r.from}"></label><label class="f" style="flex:1;margin:0"><span>Sampai jam</span><input id="prt-${i}" type="number" min="1" max="24" value="${r.to}"></label></div>
 <div class="row" style="gap:6px;margin-top:8px;flex-wrap:wrap">${DN.map((dn,dw)=>`<label class="cbl" style="margin:0;padding:6px 10px"><input type="checkbox" id="prd-${i}-${dw}" ${(r.days||[]).includes(dw)?'checked':''}> <span>${dn}</span></label>`).join('')}</div>`}</div>`};
const prRead=()=>HH.forEach((r,i)=>{const q=k=>document.getElementById(k+'-'+i);if(!q('prn'))return;r.n=q('prn').value.trim();r.disc=+q('prs').value||0;r.on=q('pro').checked;if(r.k!=='member'){r.from=+q('prf').value;r.to=+q('prt').value;r.days=DN.map((_,dw)=>dw).filter(dw=>{const c=document.getElementById('prd-'+i+'-'+dw);return c&&c.checked})}});
V.promo=()=>`<h1>Promo</h1><p class="sub">Promo yang aktif tampil di beranda pelanggan dan langsung memotong tagihan. Promo jam tertentu memotong tarif meja saat booking dan di kasir. Promo member baru memotong total makanan & minuman.</p>
 <form class="card" id="prF" style="max-width:760px">${HH.map(prRow).join('')||'<p style="color:var(--mut)">Belum ada promo.</p>'}
 <div class="row" style="gap:8px;margin-top:4px"><button type="button" class="btn ghost" data-pradd="jam">+ Promo jam tertentu</button>${HH.some(r=>r.k==='member')?'':'<button type="button" class="btn ghost" data-pradd="member">+ Promo member baru</button>'}</div>
 <button class="btn red" style="margin-top:14px">Simpan promo</button></form>${pnHist()}`;
V.profilcafe=()=>{const t=TEN.find(x=>x.id===curT);if(!t)return '';return `<h1>Profil cafe</h1><p class="sub">Data resmi cafe ini. Nama, alamat, dan nomor telepon tampil di beranda pelanggan dan dipakai di struk serta pesan ke pelanggan.</p>
 <form class="card" id="pcF" style="max-width:640px"><label class="f"><span>Nama cafe</span><input id="pcN" required maxlength="60" value="${xe(t.n)}"></label>
 <label class="f"><span>Alamat cafe</span><textarea id="pcA" rows="3" maxlength="240" placeholder="Nama jalan, nomor, kelurahan, kecamatan" style="border:1px solid var(--line);background:var(--bg);border-radius:10px;padding:10px 12px;width:100%;font:inherit">${xe(t.alamat||'')}</textarea></label>
 <label class="f"><span>Kota</span><input id="pcK" required maxlength="60" value="${xe(t.kota||'')}"></label>
 <label class="f"><span>No. telepon / WhatsApp cafe</span><input id="pcT" type="tel" inputmode="tel" maxlength="20" placeholder="contoh: 0812 3456 7890" value="${xe(t.telp||'')}"></label>
 <h2 style="margin-top:18px">Jam operasional</h2><p style="color:var(--mut);margin-top:0;font-size:14px">Dipakai di beranda dan jadwal booking. Pelanggan hanya bisa booking di jam dan hari buka.</p>
 ${(()=>{const j=(t.jam)||{o:12,c:24,days:[0,1,2,3,4,5,6]};return `<div class="row" style="gap:8px;flex-wrap:nowrap"><label class="f" style="flex:1;margin:0"><span>Jam buka</span><select id="pcO">${Array.from({length:24},(_,h)=>`<option value="${h}" ${h===(j.o??12)?'selected':''}>${p2h(h)}</option>`).join('')}</select></label><label class="f" style="flex:1;margin:0"><span>Jam tutup</span><select id="pcC">${Array.from({length:24},(_,k)=>k+1).map(h=>`<option value="${h}" ${h===(j.c??24)?'selected':''}>${p2h(h)}</option>`).join('')}</select></label></div>
 <div class="row" style="gap:6px;margin-top:10px;flex-wrap:wrap">${[1,2,3,4,5,6,0].map(dw=>`<label class="cbl" style="margin:0;padding:6px 10px"><input type="checkbox" id="pcD-${dw}" ${(j.days||[0,1,2,3,4,5,6]).includes(dw)?'checked':''}> <span>${DN[dw]}</span></label>`).join('')}</div>`})()}
 <h2 style="margin-top:18px">Rekening untuk pembayaran DP</h2><p style="color:var(--mut);margin-top:0;font-size:14px">Isi 1 sampai 3 rekening. Semua rekening yang terisi tampil ke pelanggan saat membayar DP booking.</p>
 ${[0,1,2].map(j=>{const r=(t.rek||[])[j]||{};return `<div class="part" style="margin-bottom:10px"><b style="font-size:14px">Rekening ${j+1}${j?' (opsional)':''}</b><div class="row" style="gap:8px;margin-top:6px"><label class="f" style="flex:1;min-width:120px;margin:0"><span>Bank / e-wallet</span><input id="pcB-${j}" list="bankL" maxlength="30" placeholder="BCA" value="${xe(r.b||'')}"></label><label class="f" style="flex:2;min-width:160px;margin:0"><span>No. rekening</span><input id="pcR-${j}" inputmode="numeric" maxlength="30" placeholder="123 456 7890" value="${xe(r.no||'')}"></label></div><label class="f" style="margin:8px 0 0"><span>Atas nama</span><input id="pcAN-${j}" maxlength="60" placeholder="Nama pemilik rekening" value="${xe(r.an||'')}"></label></div>`}).join('')}<datalist id="bankL">${['BCA','Mandiri','BRI','BNI','BSI','CIMB Niaga','Permata','BTN','Danamon','Jago','SeaBank','GoPay','OVO','DANA','ShopeePay'].map(x=>`<option value="${x}">`).join('')}</datalist>
 <h2 style="margin-top:18px">QRIS cafe (opsional)</h2><p style="color:var(--mut);margin-top:0;font-size:14px">Unggah gambar QRIS statis cafe. Kalau diisi, pelanggan bisa memilih bayar DP lewat QRIS.</p>
 <div class="row" style="align-items:center;gap:12px">${t.qris?`<img src="${xe(t.qris)}" alt="QRIS" style="width:120px;border-radius:8px;background:#fff;border:1px solid var(--line)">`:''}<label class="btn ghost" style="cursor:pointer;margin:0">${t.qris?'Ganti QRIS':'Unggah QRIS'}<input type="file" id="pcQ" accept="image/*" style="display:none"></label>${t.qris?'<button type="button" class="btn ghost" data-act="pcqx">Hapus QRIS</button>':''}</div>
 <button class="btn red" style="margin-top:16px">Simpan profil cafe</button></form>`};
V.tampilan=()=>{const t=TEN.find(x=>x.id===curT);if(!thDraft||thDraft.id!==t.id)thDraft={id:t.id,...thOf(t),logo:undefined};const th=thDraft;
 return `<h1>Tampilan cafe <span class="code">A-09</span></h1><p class="sub">Atur logo, warna, gambar, dan kalimat sambutan yang dilihat pelanggan di alamat ${xe(t.n)}. Warna berlaku di header, menu, tombol, dan beranda.</p>
 <div class="card row" style="margin-bottom:16px;align-items:center;gap:10px"><div style="flex:1;min-width:220px"><b>Alamat cafe ini</b><br><a style="font-size:16px;overflow-wrap:anywhere" href="https://${prodUrl(t)}" target="_blank" rel="noopener">https://${prodUrl(t)}</a><br><small style="color:var(--mut)">Bagikan link ini ke pelanggan. Bisa dibuka dari HP mana saja.</small></div><a class="btn ghost" style="text-decoration:none" href="#${t.slug}">Buka beranda</a></div>
 <div class="card" style="margin-bottom:16px"><h2>Pratinjau</h2><div id="thPrev">${heroHtml(t,th,false)}${cInfo(th)}</div></div>
 <form class="card" id="thF" style="max-width:760px"><h2>Pengaturan</h2>
 <div class="row" style="align-items:center;gap:14px;margin-bottom:12px"><span id="thLogoP">${tLogo({n:t.n,logo:th.logo!==undefined?th.logo:t.logo},56)}</span><label class="btn ghost" style="cursor:pointer;margin:0">Ganti logo<input type="file" id="thLogo" accept="image/*" style="display:none"></label><button type="button" class="btn ghost" data-act="thlogox">Hapus logo</button></div>
 <label class="f"><span>Warna latar beranda</span></label><div class="row" style="gap:8px;margin:-6px 0 12px;align-items:center">${HPRE.map(([c,n])=>`<button type="button" class="sw ${th.bg===c?'on':''}" data-thc="${c}" title="${n}" aria-label="${n}" style="background:${c}"></button>`).join('')}<label style="display:flex;align-items:center;gap:6px;font-size:14px">Warna lain <input type="color" id="thBg" value="${th.bg}" style="width:44px;height:40px;border:0;background:none;padding:0"></label></div>
 <label class="f"><span>Warna aksen (tombol utama)</span></label><div class="row" style="gap:8px;margin:-6px 0 12px;align-items:center">${['#c8282d','#e0a019','#e2672b','#2a7de1','#1f9d6b','#d6336c'].map(c=>`<button type="button" class="sw ${(th.acc||'#c8282d')===c?'on':''}" data-tha="${c}" aria-label="Aksen ${c}" style="background:${c}"></button>`).join('')}</div>
 <label class="f"><span>Gambar di sisi kanan</span></label><div class="row" style="gap:8px;margin:-6px 0 12px;align-items:center"><label class="btn ghost" style="cursor:pointer;margin:0">${th.img?'Ganti gambar':'Unggah gambar'}<input type="file" id="thImg" accept="image/*" style="display:none"></label>${th.img?'<button type="button" class="btn ghost" data-act="thimgx">Pakai ubin mahjong lagi</button>':'<span style="font-size:14px;color:var(--mut)">Kosong = ubin mahjong bawaan. Foto ruangan atau meja lebih menarik.</span>'}</div>
 ${(()=>{const c=tlCfg(th);return `<h3 style="margin:16px 0 6px">Animasi tile mahjong</h3><label class="cbl" style="margin-bottom:10px"><input type="checkbox" id="thTlOn" ${c.on?'checked':''}> <span>Tampilkan tile mahjong di beranda</span></label><div class="row" style="gap:10px"><label class="f" style="flex:2;min-width:200px"><span>Pilihan tile</span><select id="thTlSet">${Object.keys(TLSET).map(k=>`<option value="${k}" ${c.set===k?'selected':''}>${TLN[k]}</option>`).join('')}</select></label><label class="f" style="flex:1;min-width:150px"><span>Gerakan</span><select id="thTlSpd">${[['pelan','Pelan'],['normal','Normal'],['cepat','Cepat'],['diam','Diam (tanpa gerak)']].map(([v,n])=>`<option value="${v}" ${c.spd===v?'selected':''}>${n}</option>`).join('')}</select></label></div>`})()}
 <label class="f"><span>Judul sambutan</span><input id="thT" maxlength="70" value="${xe(th.title)}"></label><label class="f"><span>Teks pendek</span><textarea id="thS" maxlength="180" rows="3">${xe(th.sub)}</textarea></label>
 <div class="row"><button class="btn red">Simpan tampilan</button><button type="button" class="btn ghost" data-act="threset">Kembalikan bawaan</button></div></form>`};
const thPrev=()=>{const t=TEN.find(x=>x.id===curT);$('#thPrev').innerHTML=heroHtml(t,thDraft,false)+cInfo(thDraft);$('#thLogoP').innerHTML=tLogo({n:t.n,logo:thDraft.logo!==undefined?thDraft.logo:t.logo},56)};
const readImg=(f,cb,max=1280)=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);const png=/png|svg/.test(f.type)&&max<=512;cb(c.toDataURL(png?'image/png':'image/jpeg',.82))};im.onerror=()=>cb(r.result);im.src=r.result};r.readAsDataURL(f)};
/* ===== Alamat per tenant ===== */
TEN[0].slug='kemang';TEN[1].slug='kelapa-gading';TEN[0].theme.acc='#c8282d';TEN[1].theme.acc='#e0a019';
const RESV=['settings','sidebar','customize','upgrade','downloads'];
const slugify=n=>n.toLowerCase().replace(/^cafe\s+mahjong\s*/,'').normalize('NFD').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,30)||'cafe';
const slugOk=(sl,id)=>/^[a-z0-9]+(-[a-z0-9]+)*$/.test(sl)&&!RESV.includes(sl)&&!sl.startsWith('comment')&&!views.some(v=>v.id===sl)&&!TEN.some(t=>t.slug===sl&&t.id!==id);
const uniqSlug=n=>{let b=slugify(n),s=b,i=2;while(!slugOk(s))s=b+'-'+i++;return s};
const tOf=id=>TEN.find(t=>t.id===id);
const WEBU=(/^https?:$/.test(location.protocol)&&!/^(localhost|127\.)/.test(location.hostname))?location.origin+location.pathname.replace(/[^/]*$/,''):'https://appmahjongcafe.github.io/cafecafe-mahjong-web/';const prodUrl=t=>`${WEBU.replace('https://','')}#${t.slug}`;
function parseRoute(h){for(const t of [...TEN].sort((a,b)=>b.slug.length-a.slug.length)){if(h===t.slug)return{t:t.id,v:'beranda'};if(h.startsWith(t.slug+'-')){const v=h.slice(t.slug.length+1);if(views.some(x=>x.id===v))return{t:t.id,v}}}return{t:null,v:h}}
const ctxSlug=()=>role()==='owner'&&!ownerIn?'':(tOf(curT)||{}).slug||'';
const addrOf=(t,v)=>v&&v!=='beranda'?t.slug+'-'+v:t.slug;
/* ===== Kontras otomatis ===== */
const hexRgb=h=>{h=h.replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');const n=parseInt(h,16);return[n>>16&255,n>>8&255,n&255]};
const lumOf=h=>{const [r,g,b]=hexRgb(h).map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b};
const cRatio=(a,b)=>{const x=lumOf(a),y=lumOf(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const INK_L='#fbf8f1',INK_D='#161616';
const inkOn=bg=>cRatio(bg,INK_L)>=cRatio(bg,INK_D)?INK_L:INK_D;
const isLightBg=bg=>inkOn(bg)===INK_D;
const muteOn=bg=>isLightBg(bg)?'#161616b8':'#fbf8f1c4';
const lineOn=bg=>isLightBg(bg)?'#16161633':'#fbf8f140';
const felt2Of=bg=>isLightBg(bg)?`color-mix(in srgb, ${bg} 86%, black)`:`color-mix(in srgb, ${bg} 78%, white)`;
const cInfo=th=>{const r=cRatio(th.bg,inkOn(th.bg)),ac=th.acc||'#c8282d',r2=cRatio(ac,inkOn(ac)),q=x=>x>=7?'sangat jelas':x>=4.5?'jelas':'kurang jelas, pilih warna lain';return `<p style="margin:10px 0 0;font-size:14px;color:var(--mut)">Warna tulisan dipilih otomatis: <b>${isLightBg(th.bg)?'gelap':'terang'}</b> di atas latar ini. Kontras teks ${r.toFixed(1).replace('.',',')}:1 (${q(r)}) · tombol ${r2.toFixed(1).replace('.',',')}:1 (${q(r2)}).</p>`};
const ST0=[['Daftar akun','Isi nama, username, email, dan nomor HP, lalu masukkan kode OTP dari email.'],['Pilih meja & jam','Lihat meja yang kosong, pilih jam main, lalu bayar DP lewat transfer atau QRIS.'],['Datang & main','Tunjukkan kode booking ke kasir. Pesan makanan langsung dari HP tanpa antre.']];
const stOf=t=>(t&&Array.isArray(t.steps)&&t.steps.length===3)?t.steps:ST0;
{const _vt=V.tampilan;V.tampilan=()=>{const t=TEN.find(x=>x.id===curT);return _vt()+(t?`<form class="card" id="stF" style="max-width:760px;margin-top:16px"><h2>Langkah di beranda</h2><p style="margin-top:0;color:var(--mut);font-size:14px">Tiga kartu langkah yang tampil di beranda pelanggan. Ubah judul dan keterangannya sesuai cara kerja cafe ini.</p>
 ${stOf(t).map(([h,p],k)=>`<div class="part" style="margin-bottom:10px"><b style="font-size:14px">Langkah ${k+1}</b><label class="f" style="margin-top:6px"><span>Judul</span><input id="stH-${k}" maxlength="40" value="${xe(h)}"></label><label class="f" style="margin:0"><span>Keterangan</span><textarea id="stP-${k}" rows="2" maxlength="160" style="border:1px solid var(--line);background:var(--bg);border-radius:10px;padding:10px 12px;width:100%;font:inherit">${xe(p)}</textarea></label></div>`).join('')}
 <div class="row"><button class="btn red">Simpan langkah</button><button type="button" class="btn ghost" data-act="stdef">Pakai teks bawaan</button></div></form>`:'')}}
/* ===== Validasi langganan (owner) ===== */
INV.push({id:'INV-2026-0031',t:'kmg',per:'Desember 2026',plan:'pro',mo:3,amt:1797000,paid:1797000,k:'menunggu',via:'Transfer Mandiri',snd:'Andi Pratama',at:'26/11 15.20',proof:''});
INV.unshift({id:'INV-2026-0027',t:'kgd',per:'Oktober 2026',plan:'basic',mo:1,amt:299000,paid:290000,k:'tolak',why:'Nominal tidak sesuai',via:'Transfer BCA',snd:'Maria Tan',at:'19/10 20.11'});
invSeq=32;
let ivF='menunggu';
V.validasi=()=>{const P=INV.filter(v=>v.k==='menunggu'),cnt=k=>k==='semua'?INV.length:INV.filter(v=>v.k===k).length,H=INV.filter(v=>ivF==='semua'||v.k===ivF).slice().reverse();
 return `<h1>Validasi langganan <span class="code">O-03</span></h1><p class="sub">Bukti transfer perpanjangan dari admin tenant. Cocokkan dengan mutasi rekening platform, lalu setujui atau tolak. Admin tenant langsung mendapat notifikasi.</p>
 <div class="tabs">${[['menunggu','Menunggu'],['lunas','Disetujui'],['tolak','Ditolak'],['semua','Semua']].map(([k,l])=>`<button class="cat ${ivF===k?'on':''}" data-ivf="${k}">${l} (${cnt(k)})</button>`).join('')}</div>
 ${ivF==='menunggu'?`${P.length?P.map(v=>{const t=TEN.find(x=>x.id===v.t),diff=(v.paid||0)-v.amt;return `<div class="card vcard"><div class="vimg">${v.proof?`<img src="${sImg(v.proof)}" alt="Bukti transfer">`:proofSvg(v)}</div><div><h2 style="margin-bottom:4px">${xe(t.n)} · ${v.id}</h2><p style="margin-top:0;color:var(--mut)">Perpanjang ${v.mo||1} bulan mulai ${v.per} · paket ${pk(v.plan).n} · diunggah ${v.at}</p>
 ${v.disc?`<div class="price"><span>Harga normal</span><b>${rp(v.normal)}</b></div><div class="price"><span>${xe(v.dlab||'Diskon')}</span><b style="color:var(--ok)">−${rp(v.disc)}</b></div>`:''}<div class="price"><span>Tagihan</span><b>${rp(v.amt)}</b></div><div class="price"><span>Dibayar (${xe(v.via)} · a.n. ${xe(v.snd||'-')})</span><b>${rp(v.paid||0)}</b></div><div class="price"><span>Hasil cek nominal</span><b style="color:${diff===0?'var(--ok)':'var(--red)'}">${diff===0?'Sesuai tagihan':diff<0?'Kurang '+rp(-diff):'Lebih '+rp(diff)}</b></div>
 <p style="font-size:14px;color:var(--mut)">Cocokkan dengan mutasi rekening platform sebelum menyetujui. Setelah disetujui, jatuh tempo maju ${v.mo||1} bulan ke ${fmtD(addMonth(t.due,v.mo||1))}${t.susp?' dan tenant aktif kembali':''}.</p>
 <label class="f"><span>Alasan jika ditolak</span><select id="ivw-${v.id}"><option>Nominal tidak sesuai</option><option>Dana belum masuk ke rekening</option><option>Bukti tidak terbaca</option></select></label>
 <div class="row"><button type="button" class="btn red" data-ivok="${v.id}">Setujui pembayaran</button><button type="button" class="btn ghost" data-ivno="${v.id}">Tolak</button></div></div></div>`}).join(''):'<div class="card" style="margin-bottom:16px"><p style="margin:0;color:var(--mut)">Tidak ada bukti yang menunggu.</p></div>'}`:`<div class="card scroll"><table class="t2 stack"><thead><tr><th>Tagihan</th><th>Tenant</th><th>Paket</th><th class="n">Nominal</th><th>Status</th></tr></thead><tbody>${H.map(v=>`<tr><td><b>${v.id}</b><br><small style="color:var(--mut)">${v.at} · ${xe(v.via||'')}</small></td><td>${xe(tName(v.t))}</td><td>${pk(v.plan).n} · ${v.mo||1} bulan</td><td class="n">${rp(v.paid||v.amt)}</td><td><span class="pill ${v.k==='lunas'?'p-ok':v.k==='tolak'?'p-bad':'p-info'}">${v.k==='lunas'?'Disetujui':v.k==='tolak'?'Ditolak':'Menunggu'}</span>${v.why?`<br><small style="color:var(--mut)">${xe(v.why)}</small>`:''}</td></tr>`).join('')||'<tr><td colspan="5">Belum ada data.</td></tr>'}</tbody></table></div>`}`};

/* jumlah meja mengikuti paket */
const tBusy=(tb,bk)=>tb.st!=='free'||Object.values(bk||{}).some(L=>L.some(b=>b.t===tb.n&&b.k!=='tolak'&&b.k!=='batal'));
function syncMeja(tid,quiet){const t=TEN.find(x=>x.id===tid);if(!t)return '';const D=tData(tid),T=D.tables,lim=mjMax(pk(t.plan));t.parked=t.parked||[];let on=0,off=0;
 while(T.length>lim){let k=-1;for(let i=T.length-1;i>=0;i--)if(!tBusy(T[i],D.bookings)){k=i;break}if(k<0){for(let i=T.length-1;i>=0;i--)if(T[i].st==='free'){k=i;break}}if(k<0)k=T.length-1;t.parked.unshift(T.splice(k,1)[0]);off++}
 while(T.length<lim&&t.parked.length){T.push(t.parked.shift());on++}
 const base=T.find(x=>x.type==='Reguler')||T[0]||{rate:15000,wk:18000};let add=0;
 while(T.length<lim&&lim!==Infinity){let n=T.length+1;const all=[...T,...t.parked].map(x=>x.n);while(all.includes('Meja '+n))n++;T.push({n:'Meja '+n,type:(T[0]&&T[0].type)||'Reguler',rate:base.rate,wk:base.wk,st:'free',fb:[]});add++}
 const msg=[add?add+' meja baru ditambahkan':'',on?on+' meja diaktifkan lagi':'',off?off+' meja dinonaktifkan':''].filter(Boolean).join(', ');
 if(msg&&!quiet)pushTN(tid,'ok',`Jumlah meja disesuaikan dengan paket ${pk(t.plan).n} (${lim} meja): ${msg}.`);return msg}
TEN.forEach(t=>syncMeja(t.id,true));
const keepPc=f=>{const V={};document.querySelectorAll('#pcF input[id],#pcF textarea[id]').forEach(e=>{if(e.type!=='file')V[e.id]=e.value});f();for(const k in V){const e=document.getElementById(k);if(e)e.value=V[k]}};
const keepTar=(f,skip)=>{const V={};document.querySelectorAll('#tarF input[id],#tarF select[id]').forEach(e=>{if(!/^ty/.test(e.id)&&!(skip&&skip.test(e.id)))V[e.id]=e.type==='checkbox'?e.checked:e.value});f();for(const k in V){const e=document.getElementById(k);if(e){if(e.type==='checkbox')e.checked=V[k];else e.value=V[k]}}};
const tyList=()=>{tables.forEach(t=>{if(t.type&&!tTypes.includes(t.type))tTypes.push(t.type)});if(!tTypes.length)tTypes.push('Reguler');return tTypes};
const mjU=()=>{const t=tOf(curT);return !!t&&unl(pk(t.plan))};
const mejaNote=()=>{const t=tOf(curT);if(!t)return '';const p=pk(t.plan),P=t.parked||[];return `<div class="card" style="margin-bottom:16px"><div class="row" style="justify-content:space-between;align-items:center"><div><h2 style="margin:0 0 4px">Jumlah meja: ${tables.length} dari paket ${p.n}</h2><p style="margin:0;color:var(--mut);font-size:14px">${unl(p)?'Paket ini tanpa batas meja. Tambah atau hapus meja langsung di tabel Meja, tipe & tarif.':`Jumlah meja otomatis mengikuti paket langganan (${mjL(p)}). Nama, tipe, dan tarif tetap bisa diubah di sini.${role()==='admin'?' Untuk menambah meja, naikkan paket di Langganan.':' Untuk menambah meja, minta admin menaikkan paket.'}`}</p></div>${role()==='admin'?'<a href="#langganan" class="btn ghost" style="text-decoration:none;flex:none">Lihat paket</a>':''}</div>
 ${P.length?`<div style="margin-top:12px"><b style="font-size:14px">Nonaktif karena melebihi paket (${P.length})</b><div class="row" style="gap:6px;margin-top:6px">${P.map(x=>`<span class="pill p-bad">${xe(x.n)} · ${xe(x.type)}</span>`).join('')}</div><p style="margin:6px 0 0;color:var(--mut);font-size:13px">Tidak tampil di kasir dan booking. Data dan tarifnya disimpan, dan meja ini aktif lagi otomatis kalau paket dinaikkan.</p></div>`:''}</div>`};

/* biaya operasional (admin tenant) */
const WK0=isoD(-6),WK1=isoD();
const OPX={kmg:{cats:['Gaji karyawan','Sewa tempat','Listrik & air','Internet','Perawatan','Kebersihan','Lain-lain'],items:[
 {id:1,d:'2026-11-01',c:'Gaji karyawan',a:24000000,n:'5 staf (kasir, pelayan, dapur)',rut:true},{id:2,d:'2026-11-01',c:'Sewa tempat',a:12000000,n:'Ruko Kemang Raya',rut:true},{id:3,d:'2026-11-01',c:'Internet',a:450000,n:'Indihome 100 Mbps',rut:true},
 {id:4,d:isoD(-1),c:'Listrik & air',a:1100000,n:'Tagihan PLN November'},{id:5,d:isoD(-3),c:'Perawatan',a:350000,n:'Servis AC ruang VIP'},{id:6,d:isoD(-4),c:'Kebersihan',a:180000,n:'Sabun, tisu, plastik sampah'},{id:7,d:'2026-11-12',c:'Perawatan',a:420000,n:'Ganti kain meja 2'}]},
 kgd:{cats:['Gaji karyawan','Sewa tempat','Listrik & air','Internet','Lain-lain'],items:[
 {id:1,d:'2026-11-01',c:'Gaji karyawan',a:14000000,n:'3 staf',rut:true},{id:2,d:'2026-11-01',c:'Sewa tempat',a:8000000,n:'Kios Boulevard',rut:true},{id:3,d:'2026-11-01',c:'Internet',a:350000,n:'Biznet',rut:true},{id:4,d:isoD(-2),c:'Listrik & air',a:700000,n:'Tagihan PLN November'}]}};
const opxOf=id=>OPX[id]=OPX[id]||{cats:['Gaji karyawan','Sewa tempat','Listrik & air','Internet','Perawatan','Kebersihan','Lain-lain'],items:[]};
const opxShare=it=>it.rut?(it.d<=WK1?Math.round(it.a*7/30/1000)*1000:0):(it.d>=WK0&&it.d<=WK1?it.a:0);
function opxWeek(id){const O=opxOf(id),m={};O.items.forEach(it=>{const v=opxShare(it);if(v)m[it.c]=(m[it.c]||0)+v});const cats=Object.entries(m).sort((a,b)=>b[1]-a[1]);return{total:cats.reduce((a,x)=>a+x[1],0),cats}}
let opxEd=null,opxQ='semua';
V.biaya=()=>{const O=opxOf(curT),W=opxWeek(curT),mon=O.items.filter(i=>i.rut).reduce((a,i)=>a+i.a,0),nov=O.items.filter(i=>!i.rut&&i.d.slice(0,7)==='2026-11').reduce((a,i)=>a+i.a,0),E=opxEd!=null?O.items.find(i=>i.id===opxEd):null;
 const L=O.items.filter(i=>opxQ==='semua'||(opxQ==='rutin'?i.rut:!i.rut)).slice().sort((a,b)=>b.d.localeCompare(a.d));
 const cv=v=>`<small>Rp</small>${Math.round(v).toLocaleString('id-ID')}`;
 return `<h1>Biaya operasional ${xe(tName(curT))} <span class="code">F-06</span></h1><p class="sub">Hanya admin tenant yang bisa membuka dan mengisi halaman ini. Total di sini dipakai untuk menghitung laba bersih di Keuangan (F-01). Biaya rutin bulanan dibagi rata per hari, jadi laporan mingguan menanggung 7/30 bagiannya.</p>
 <div class="kpis" style="margin-bottom:16px"><div class="card kpi"><div class="l">Masuk laba bersih minggu ini</div><div class="v">${cv(W.total)}</div><div class="d" style="color:var(--mut)">20 sampai 26 Nov 2026</div></div><div class="card kpi"><div class="l">Biaya rutin per bulan</div><div class="v">${cv(mon)}</div><div class="d" style="color:var(--mut)">${O.items.filter(i=>i.rut).length} pos rutin</div></div><div class="card kpi"><div class="l">Biaya sekali bayar November</div><div class="v">${cv(nov)}</div><div class="d" style="color:var(--mut)">${O.items.filter(i=>!i.rut&&i.d.slice(0,7)==='2026-11').length} catatan</div></div></div>
 <div class="grid g2"><div class="card scroll"><div class="row" style="justify-content:space-between"><h2 style="margin:0">Daftar biaya</h2><div class="tabs" style="margin:0">${[['semua','Semua'],['rutin','Rutin bulanan'],['sekali','Sekali bayar']].map(([k,l])=>`<button type="button" class="cat ${opxQ===k?'on':''}" data-opq="${k}">${l}</button>`).join('')}</div></div>
 <table class="t2 stack" style="margin-top:10px"><thead><tr><th>Tanggal</th><th>Kategori</th><th>Catatan</th><th class="n">Nominal</th><th></th></tr></thead><tbody>${L.length?L.map(i=>`<tr><td style="white-space:nowrap;font-size:14px">${i.rut?'Mulai<br>':''}${new Date(i.d+'T00:00:00').toLocaleDateString('id-ID',{day:'numeric',month:'short'})}</td><td><b>${xe(i.c)}</b><br><span class="pill ${i.rut?'p-info':'p-ok'}" style="font-size:12px">${i.rut?'Rutin bulanan':'Sekali bayar'}</span></td><td style="font-size:13px;color:var(--mut)">${xe(i.n||'-')}</td><td class="n"><b>${rp(i.a)}</b>${i.rut?'<br><small style="color:var(--mut)">per bulan</small>':''}</td><td><div class="row" style="gap:6px;flex-wrap:nowrap"><button type="button" class="btn ghost" style="padding:6px 12px;min-height:38px" data-ope="${i.id}">Ubah</button><button type="button" class="btn ghost" style="padding:6px 12px;min-height:38px;color:var(--redt,var(--red))" data-opd="${i.id}">Hapus</button></div></td></tr>`).join(''):'<tr><td colspan="5" style="color:var(--mut)">Belum ada biaya di daftar ini.</td></tr>'}</tbody></table></div>
 <div class="grid" style="align-content:start"><form class="card" id="opxF"><h2>${E?'Ubah biaya':'Catat biaya'}</h2>
 <label class="f"><span>Kategori</span><select id="oxC" required>${O.cats.map(c=>`<option ${E&&E.c===c?'selected':''}>${xe(c)}</option>`).join('')}</select></label>
 <div class="row" style="flex-wrap:nowrap;align-items:start"><label class="f" style="flex:1"><span>Tanggal</span><input id="oxD" type="date" required value="${E?E.d:WK1}"></label><label class="f" style="flex:1"><span>Nominal (Rp)</span><input id="oxA" type="number" min="1000" step="1000" inputmode="numeric" required value="${E?E.a:''}" placeholder="Contoh: 1100000"></label></div>
 <label class="f"><span>Catatan</span><input id="oxN" value="${E?xe(E.n||''):''}" placeholder="Contoh: tagihan PLN November"></label>
 <label class="cbl"><input type="checkbox" id="oxR" ${E&&E.rut?'checked':''}> <span>Biaya rutin bulanan. Dihitung otomatis setiap bulan mulai tanggal di atas, tidak perlu dicatat ulang.</span></label>
 <div class="row" style="margin-top:12px"><button class="btn red" style="flex:1">${E?'Simpan perubahan':'Simpan biaya'}</button>${E?'<button type="button" class="btn ghost" data-act="opxx">Batal</button>':''}</div></form>
 <div class="card"><h2>Kategori biaya</h2><p style="margin-top:0;color:var(--mut);font-size:14px">Ubah nama langsung di kotaknya. Kategori yang masih dipakai tidak bisa dihapus.</p>${O.cats.map((c,k)=>{const u=O.items.filter(i=>i.c===c).length;return `<div class="row" style="flex-wrap:nowrap;margin-bottom:8px"><input class="tin tl" style="flex:1" data-opcn="${k}" value="${xe(c)}"><small style="color:var(--mut);white-space:nowrap">${u} biaya</small>${u?'':`<button type="button" class="btn ghost" style="padding:6px 10px;min-height:38px" data-opcd="${k}">Hapus</button>`}</div>`}).join('')}
 <form id="opcF" class="row" style="flex-wrap:nowrap;margin-top:12px"><input id="opcN" class="tin tl" style="flex:1" required placeholder="Kategori baru, mis. Promosi"><button class="btn ghost">Tambah</button></form></div></div></div>`};
document.addEventListener('click',e=>{const b=e.target.closest('[data-opq],[data-ope],[data-opd],[data-opdok],[data-opcd],[data-act="opxx"]');if(!b)return;const d=b.dataset,O=opxOf(curT);
 if(d.opq){opxQ=d.opq;rerender()}
 else if(d.ope){opxEd=+d.ope;rerender();setTimeout(()=>{const f=$('#opxF');f&&f.scrollIntoView({behavior:'smooth',block:'start'})},50)}
 else if(d.act==='opxx'){opxEd=null;rerender()}
 else if(d.opd){const i=O.items.find(x=>x.id===+d.opd);openDlg(`<h2>Hapus biaya ini?</h2><p>${xe(i.c)} · ${xe(i.n||'-')} · ${rp(i.a)}${i.rut?' per bulan':''}. Laba bersih di Keuangan langsung dihitung ulang.</p><div class="row"><button type="button" class="btn red" data-opdok="${i.id}">Ya, hapus</button><button type="button" class="btn ghost" data-act="dlgx">Batal</button></div>`)}
 else if(d.opdok){O.items=O.items.filter(x=>x.id!==+d.opdok);if(opxEd===+d.opdok)opxEd=null;closeDlg();toast('Biaya dihapus');rerender()}
 else if(d.opcd){const c=O.cats[+d.opcd];O.cats.splice(+d.opcd,1);toast('Kategori '+c+' dihapus');rerender()}});
document.addEventListener('change',e=>{const g=e.target;if(!g.dataset||g.dataset.opcn==null)return;const O=opxOf(curT),k=+g.dataset.opcn,old=O.cats[k],nn=g.value.trim();if(!nn||nn===old){g.value=old;return}if(O.cats.some((c,j)=>j!==k&&c.toLowerCase()===nn.toLowerCase())){toast('Kategori '+nn+' sudah ada');g.value=old;return}O.cats[k]=nn;O.items.forEach(i=>{if(i.c===old)i.c=nn});toast(`Kategori ${old} diganti jadi ${nn}`);rerender()});
document.addEventListener('submit',e=>{const f=e.target;if(f.id!=='opxF'&&f.id!=='opcF')return;e.preventDefault();e.stopImmediatePropagation();const O=opxOf(curT);
 if(f.id==='opcF'){const n=$('#opcN').value.trim();if(!n)return;if(O.cats.some(c=>c.toLowerCase()===n.toLowerCase())){toast('Kategori '+n+' sudah ada');return}O.cats.push(n);toast('Kategori '+n+' ditambahkan');rerender();return}
 const a=+$('#oxA').value;if(!(a>0)){toast('Isi nominal biaya');return}const it={d:$('#oxD').value,c:$('#oxC').value,a,n:$('#oxN').value.trim(),rut:$('#oxR').checked};
 if(opxEd!=null){Object.assign(O.items.find(x=>x.id===opxEd),it);opxEd=null;toast('Biaya diperbarui. Laba bersih dihitung ulang.')}else{O.items.push({id:Math.max(0,...O.items.map(x=>x.id))+1,...it});toast(`${it.c} ${rp(a)}${it.rut?' per bulan':''} dicatat. Laba bersih dihitung ulang.`)}rerender()},true);

/* halaman pelanggan: profil, booking saya, riwayat skor */
const ini=n=>n.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
const avBig=()=>`<div class="av lg" style="overflow:hidden">${member.foto?`<img src="${sImg(member.foto)}" alt="Foto profil" style="width:100%;height:100%;object-fit:cover">`:ini(member.nama)}</div>`;
const custHead=(t,code,sub)=>`<div class="prof">${avBig()}<div><h1 style="margin-bottom:2px">${t} <span class="code">${code}</span></h1><p class="sub" style="margin:0">${sub}</p></div></div>
 <div class="tabs" style="margin-top:18px">${[['akun','Profil saya'],['bookingsaya','Booking saya'],['saldojam','Saldo jam'],['poinsaya','Membership'],['riwayatskor','Riwayat skor']].map(([h,l])=>`<a class="cat ${location.hash.endsWith(h)?'on':''}" href="#${h}" style="text-decoration:none;display:inline-flex;align-items:center;${location.hash.endsWith(h)?'':'color:var(--ink)'}">${l}</a>`).join('')}</div>`;
function profHtml(){const m=member;return custHead('Profil saya','P-10',`${xe(m.nama)} · @${xe(m.u||'-')} · member sejak 26 November 2026 <span class="pill p-ok">Akun aktif</span>`)+`
 <div class="grid g2"><form class="card" id="profF"><h2>Data akun</h2>
 <div class="row" style="gap:14px;margin-bottom:14px">${avBig()}<div><label class="btn ghost" style="cursor:pointer;margin:0">Ganti foto<input type="file" id="pfFoto" accept="image/*" style="display:none"></label>${m.foto?' <button type="button" class="btn ghost" data-act="pffx">Hapus foto</button>':''}<div style="font-size:13px;color:var(--mut);margin-top:6px">JPG atau PNG, tampil di menu nama kanan atas.</div></div></div>
 <label class="f"><span>Nama lengkap</span><input id="pfN" value="${xe(m.nama)}" required></label>
 <label class="f"><span>Username</span><input value="${xe(m.u||'')}" readonly style="background:#f3f1ec"><small style="color:var(--mut);font-size:13px">Dipakai untuk masuk dan tidak bisa diganti sendiri.</small></label>
 <label class="f"><span>Email</span><input id="pfE" type="email" value="${xe(m.email)}" required><small style="color:var(--mut);font-size:13px">Tujuan kode OTP dan notifikasi booking.</small></label>
 <label class="f"><span>No HP</span><input id="pfH" type="tel" value="${xe(m.hp||'')}" required></label>
 <button class="btn" style="width:100%">Simpan perubahan</button></form>
 <div class="grid" style="align-content:start"><form class="card" id="pwF" onsubmit="return false"><h2>Ganti password</h2>${pw('pfP0','Password lama','current-password','minlength="1"')}${pw('pfP1','Password baru (min. 8 karakter)','new-password')}${pw('pfP2','Ulangi password baru','new-password')}
 <button type="button" class="btn ghost" style="width:100%" data-act="chpw2">Ganti password</button></form>
 <div class="card"><h2>Pintasan</h2><div class="price"><span>Booking aktif</span><b><a href="#bookingsaya">${userBk(m.nama).filter(x=>!['selesai','batal'].includes(x.b.k)).length} booking</a></b></div><div class="price"><span>Saldo paket jam</span><b><a href="#saldojam">Lihat saldo</a></b></div><div class="price"><span>Membership</span><b><a href="#poinsaya">${poMyShort()}</a></b></div><div class="price"><span>Sesi skor tersimpan</span><b><a href="#riwayatskor">${SKH.length} sesi</a></b></div>
 <button type="button" class="btn ghost" style="width:100%;margin-top:12px" data-act="logout">Keluar dari akun</button></div></div></div>`}
V.bookingsaya=()=>{if(!member)return V.akun();const L=userBk(member.nama),up=L.filter(x=>!['selesai','batal'].includes(x.b.k)),N=notifs[member.nama]||[];
 const row=({b,d})=>`<div class="price"><span><b>${b.t}</b> · ${dayLbl(d)} · ${b.id}<br><small style="color:var(--mut)">${clock(b.s)} sampai ${clock(b.s+b.l)} · ${b.pl||4} orang · ${b.dp?'DP '+rp(b.dp)+' '+(b.k==='bayar'?'belum dibayar':b.k==='verif'?'sedang dicek':b.k==='tolak'?'ditolak':'lunas'):'Tanpa DP'}</small>${b.from?`<br><span class="pill p-warn">Meja dipindah dari ${b.from}</span>`:''}${b.k==='bayar'||b.k==='tolak'?`<br><button class="btn red" style="padding:6px 12px;margin-top:6px;min-height:36px" data-redp="${b.id}">${b.k==='tolak'?'Upload ulang bukti':'Bayar DP'}</button>`:''}</span><b><span class="pill ${KL[b.k][1]}">${KL[b.k][0]}</span></b></div>`;
 const hist=[...L.filter(x=>['selesai','batal'].includes(x.b.k)).map(row),`<div class="price"><span><b>VIP 2</b> · Sab 21 Nov · BK-087<br><small style="color:var(--mut)">15.00 sampai 18.00 · 4 orang · total ${rp(336000)}</small></span><b><span class="pill p-mut">Selesai</span></b></div>`,`<div class="price"><span><b>Meja 3</b> · Sab 14 Nov · BK-061<br><small style="color:var(--mut)">19.00 sampai 22.00 · 4 orang · total ${rp(212000)}</small></span><b><span class="pill p-mut">Selesai</span></b></div>`];
 const nh=`<div class="card"><h2>Notifikasi</h2>${N.length?N.map(n=>`<div class="ntf ${n.t} ${n.read?'':'new'}"><b>${n.t==='ok'?'Booking valid':'Bukti ditolak'}</b> <small>${n.at}</small><br>${n.msg}</div>`).join(''):'<p style="color:var(--mut);margin:0">Belum ada notifikasi. Info DP valid, bukti ditolak, dan pindah meja muncul di sini dan dikirim ke email.</p>'}</div>`;N.forEach(n=>n.read=true);
 return custHead('Booking saya','P-06',`${up.length} booking akan datang. Tunjukkan kode booking saat datang ke kasir.`)+`<div class="grid g2"><div class="grid" style="align-content:start"><div class="card"><h2>Akan datang</h2>${up.length?up.map(row).join(''):'<p style="color:var(--mut)">Belum ada booking aktif.</p>'}<a href="#booking" class="btn red" style="text-decoration:none;display:block;text-align:center;margin-top:12px">Booking meja baru</a></div>
 <div class="card"><h2>Riwayat</h2>${hist.join('')}</div></div><div class="grid" style="align-content:start">${nh}<div class="card"><h2>Kebijakan</h2><p style="margin:0;color:var(--mut);font-size:14px">Pembatalan lebih dari 24 jam sebelum jadwal: DP kembali penuh. Kurang dari 24 jam: DP hangus. Kalau meja dipindah oleh kasir, nomor meja di sini langsung berganti.</p></div></div></div>`};
const SKH=CLOUD?[]:[{d:'21 Nov 2026',m:'Sederhana',r:3,p:[['Sinta Wijaya',12000,'akun','sinta'],['Budi Hartono',4000,'akun','budi.h'],['Rudi',-6000,'undang'],['Dimas',-10000,'tamu']]},{d:'14 Nov 2026',m:'Hong Kong',r:8,p:[['Hendra',96,'akun','hendra.g'],['Felix',24,'tamu'],['Sinta Wijaya',-40,'akun','sinta'],['Yohanes',-80,'tamu']]},{d:'7 Nov 2026',m:'Sederhana',r:4,p:[['Rudi',8000,'undang'],['Sinta Wijaya',6000,'akun','sinta'],['Budi Hartono',-4000,'akun','budi.h'],['Dimas',-10000,'tamu']]}];
V.riwayatskor=()=>{if(!member)return V.akun();const me=member.nama,isMe=p=>p[3]?p[3]===member.u:p[0]===me;
 return custHead('Riwayat skor','P-11',`${SKH.length} sesi tersimpan dari kalkulator skor. Peringkat dihitung dari total poin di akhir sesi.`)+`<div class="grid g2"><div class="grid" style="align-content:start">${SKH.map(x=>{const P=x.p.slice().sort((a,b)=>b[1]-a[1]),rk=P.findIndex(isMe)+1;return `<div class="card"><div class="row" style="justify-content:space-between"><div><h2 style="margin:0">${x.d}</h2><small style="color:var(--mut)">${x.m} · ${x.r} ronde · ${P.length} pemain</small></div><span class="pill ${rk===1?'p-ok':'p-info'}">Peringkat ${rk||'-'}</span></div>
 ${P.map((p,i)=>`<div class="rank"><div class="no ${i===0?'g':''}">${i+1}</div><div style="flex:1">${isMe(p)?'<b>'+xe(p[0])+' (kamu)</b>':xe(p[0])} ${stPill(p[2],p[3])}${p[2]==='tamu'?` <button type="button" class="btn ghost" style="padding:2px 10px;min-height:30px;font-size:13px" data-hinv="${xe(p[0])}">Undang & hubungkan</button>`:''}</div><b class="n" style="color:${p[1]<0?'var(--redt,var(--red))':'var(--ok)'}">${p[1]>0?'+':''}${p[1].toLocaleString('id-ID')}</b></div>`).join('')}</div>`}).join('')}</div>
 <div class="grid" style="align-content:start"><div class="card"><h2>Ringkasan</h2><div class="price"><span>Sesi dimainkan</span><b>${SKH.length}</b></div><div class="price"><span>Juara 1</span><b>${SKH.filter(x=>isMe(x.p.slice().sort((a,b)=>b[1]-a[1])[0])).length} kali</b></div><div class="price"><span>Mode favorit</span><b>Sederhana</b></div>
 <a href="#skor" class="btn red" style="text-decoration:none;display:block;text-align:center;margin-top:12px">Hitung skor baru</a></div><div class="card"><h2>Status pemain</h2><div class="price"><span>${stPill('akun','-')}</span><small style="max-width:60%;text-align:right;color:var(--mut)">Punya akun. Sesi ini juga tampil di Riwayat skor miliknya.</small></div><div class="price"><span>${stPill('undang')}</span><small style="max-width:60%;text-align:right;color:var(--mut)">Skor terhubung otomatis begitu dia daftar atau masuk dari undangan.</small></div><div class="price"><span>${stPill('tamu')}</span><small style="max-width:60%;text-align:right;color:var(--mut)">Nama saja, tanpa aplikasi. Bisa diundang kapan saja untuk dihubungkan.</small></div></div></div></div>`};
document.addEventListener('change',e=>{const g=e.target;if(g.id!=='pfFoto'||!g.files[0])return;const r=new FileReader();r.onload=()=>{readImg(g.files[0],u=>{member.foto=u;if(CLOUD)CMB.updateProfile({foto:u}).catch(e=>toast(e.message));toast('Foto profil diganti');render()},400)};r.readAsDataURL(g.files[0])});
document.addEventListener('click',e=>{const b=e.target.closest('[data-act="pffx"],[data-act="chpw2"]');if(!b)return;
 if(b.dataset.act==='pffx'){delete member.foto;toast('Foto profil dihapus');render();return}
 const a=ACCS.find(x=>x.u===member.u),p0=$('#pfP0').value,p1=$('#pfP1').value;if(CLOUD){if(p1.length<8){toast('Password baru minimal 8 karakter');return}if(p1!==$('#pfP2').value){toast('Ulangi password baru belum sama');return}CMB.changePassword(p0,p1).then(()=>{['pfP0','pfP1','pfP2'].forEach(i=>$('#'+i).value='');toast('Password diganti')}).catch(err=>toast(err.message));return}if(a&&p0!==a.pw){toast('Password lama salah');return}if(p1.length<8){toast('Password baru minimal 8 karakter');return}if(p1!==$('#pfP2').value){toast('Ulangi password baru belum sama');return}if(a)a.pw=p1;['pfP0','pfP1','pfP2'].forEach(i=>$('#'+i).value='');toast('Password diganti. Konfirmasi dikirim ke '+member.email)});

/* pemain sesi: undang teman atau tambah tamu */
const SEATS=CLOUD?[{n:'Pemain 1',st:'tamu'},{n:'Pemain 2',st:'tamu'},{n:'Pemain 3',st:'tamu'},{n:'Pemain 4',st:'tamu'}]:[{n:'Sinta',st:'akun',u:'sinta'},{n:'Budi',st:'akun',u:'budi.h'},{n:'Rudi',st:'undang',code:'R7K2Q'},{n:'Dimas',st:'tamu'}];
const stPill=(st,u)=>st==='akun'?`<span class="pill p-ok" style="font-size:12px">Terhubung${u&&u!=='-'?' · @'+xe(u):''}</span>`:st==='undang'?'<span class="pill p-warn" style="font-size:12px">Undangan terkirim</span>':'<span class="pill p-mut" style="font-size:12px">Tamu</span>';
const invCode=()=>Math.random().toString(36).slice(2,7).toUpperCase();
const invUrl=c=>`https://${prodUrl(tOf(curT))}`;
function qrSvg(txt,sz=168){let h=2166136261;for(const ch of txt){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)>>>0}const N=25,c=sz/N;let r='';const fin=(x,y)=>x<7&&y<7||x>=N-7&&y<7||x<7&&y>=N-7;
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){let on;if(fin(x,y)){const fx=x<7?x:x-(N-7),fy=y<7?y:y-(N-7);on=fx===0||fx===6||fy===0||fy===6||(fx>=2&&fx<=4&&fy>=2&&fy<=4)}else{h^=h<<13;h>>>=0;h^=h>>>17;h^=h<<5;h>>>=0;on=(h&3)===0||(h&7)===5}if(on)r+=`<rect x="${(x*c).toFixed(2)}" y="${(y*c).toFixed(2)}" width="${c.toFixed(2)}" height="${c.toFixed(2)}"/>`}
 return `<svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" style="background:#fff;padding:8px;border-radius:10px;box-sizing:content-box" role="img" aria-label="Kode QR undangan"><g fill="#111">${r}</g></svg>`}
let seatSel=null,seatMode='undang';
const syncSeats=()=>{SEATS.forEach((x,i)=>players[i]=x.n)};
function seatCard(){return `<div class="card" style="margin-bottom:16px"><div class="row" style="justify-content:space-between"><div><h2 style="margin:0">Pemain sesi <span class="code">S-07</span></h2><p style="margin:4px 0 0;color:var(--mut);font-size:14px">Undang teman supaya skor sesi ini ikut tersimpan di akunnya, atau cukup tulis namanya sebagai tamu.</p></div></div>
 <div class="seats">${SEATS.map((x,i)=>`<div class="seat"><div class="row" style="gap:8px;flex-wrap:nowrap"><div class="av">${xe(x.n.slice(0,2).toUpperCase())}</div><div style="min-width:0"><b>${xe(x.n)}</b>${x.u===(member&&member.u)?' <small style="color:var(--mut)">(kamu)</small>':''}<br>${stPill(x.st,x.u)}</div></div>
 <div class="row" style="gap:6px;margin-top:10px">${x.st==='undang'?`<button type="button" class="btn ghost sm" data-sinv="${i}">Lihat undangan</button><button type="button" class="btn ghost sm" data-sacc="${i}" title="Prototipe">Simulasi: teman daftar</button>`:x.st==='tamu'?`<button type="button" class="btn ghost sm" data-sinv="${i}">Undang & hubungkan</button>`:''}${x.u===(member&&member.u)?'':`<button type="button" class="btn ghost sm" data-sedit="${i}">Ganti</button>`}</div></div>`).join('')}</div>
 ${seatSel!=null?`<form class="card" id="seatF" style="margin-top:14px;background:var(--bg)"><h3 style="margin:0 0 10px">Ganti pemain kursi ${['Timur','Selatan','Barat','Utara'][seatSel]}</h3><div class="tabs" style="margin-bottom:12px">${[['undang','Undang teman'],['tamu','Tambah nama tamu']].map(([k,l])=>`<button type="button" class="cat ${seatMode===k?'on':''}" data-smode="${k}">${l}</button>`).join('')}</div>
 ${seatMode==='undang'?`<label class="f"><span>Nama teman</span><input id="seN" required placeholder="Contoh: Rudi"></label><label class="f"><span>Username (opsional)</span><input id="seU" autocapitalize="none" spellcheck="false" placeholder="Kalau sudah punya akun, contoh: budi.h"><small style="color:var(--mut);font-size:13px">Kalau username ditemukan, pemain langsung terhubung. Kalau kosong, dibuatkan link dan kode QR undangan.</small></label>`
 :`<label class="f"><span>Nama tamu</span><input id="seN" required placeholder="Contoh: Dimas"><small style="color:var(--mut);font-size:13px">Tidak perlu aplikasi atau akun. Skor tetap dihitung, dan nama ini bisa diundang untuk dihubungkan nanti.</small></label>`}
 <div class="row"><button class="btn red">${seatMode==='undang'?'Buat undangan':'Tambah tamu'}</button><button type="button" class="btn ghost" data-act="seatx">Batal</button></div></form>`:''}
 <p style="margin:12px 0 0;font-size:13px;color:var(--mut)">Skor tersimpan ke Riwayat skor semua pemain yang terhubung. Pemain undangan dan tamu ikut terhubung begitu mereka daftar atau masuk lewat link undangan.</p></div>`}
function invDlg(name,code,i){openDlg(`<h2>Undang ${xe(name)}</h2><p style="margin-top:0;color:var(--mut)">Kirim link ini atau minta ${xe(name)} memindai kode QR dari HP-nya. Setelah dia daftar atau masuk, skornya otomatis terhubung ke akunnya.</p>
 <div style="display:grid;place-items:center;margin:8px 0 14px">${qrSvg(invUrl(code))}<small style="color:var(--mut);margin-top:6px">Kode undangan ${code} · berlaku 7 hari</small></div>
 <label class="f"><span>Link undangan</span><input id="invL" readonly value="${invUrl(code)}"></label>
 <div class="row"><button type="button" class="btn red" data-act="invcopy">Salin link</button><a class="btn ghost" style="text-decoration:none" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent('Gabung sesi mahjong di '+tName(curT)+': '+invUrl(code))}">Bagikan ke WhatsApp</a>${i!=null?`<button type="button" class="btn ghost" data-scancel="${i}">Batalkan undangan</button>`:''}<button type="button" class="btn ghost" data-act="dlgx">Tutup</button></div>`)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-sinv],[data-sacc],[data-sedit],[data-smode],[data-act="seatx"],[data-act="invcopy"],[data-scancel],[data-hinv]');if(!b)return;const d=b.dataset;
 if(d.sinv!=null){const x=SEATS[+d.sinv];if(x.st==='tamu'){x.st='undang';x.code=invCode();toast('Undangan dibuat untuk '+x.n);render()}invDlg(x.n,x.code,+d.sinv)}
 else if(d.sacc!=null){const x=SEATS[+d.sacc];x.st='akun';x.u=x.n.toLowerCase().replace(/[^a-z0-9]/g,'')+'.'+x.code.slice(0,2).toLowerCase();delete x.code;toast(`${x.n} sudah daftar lewat undangan. Skor sesi ini terhubung ke akun @${x.u}`);render()}
 else if(d.sedit!=null){seatSel=+d.sedit;seatMode='undang';render()}
 else if(d.smode){seatMode=d.smode;render()}
 else if(d.act==='seatx'){seatSel=null;render()}
 else if(d.act==='invcopy'){const v=$('#invL').value;(navigator.clipboard?navigator.clipboard.writeText(v):Promise.reject()).then(()=>toast('Link undangan disalin'),()=>{$('#invL').select();toast('Tekan Ctrl+C untuk menyalin')})}
 else if(d.scancel!=null){const x=SEATS[+d.scancel];x.st='tamu';delete x.code;closeDlg();toast(`Undangan ${x.n} dibatalkan. ${x.n} tetap ikut sebagai tamu.`);render()}
 else if(d.hinv){invDlg(d.hinv,invCode(),null)}});
document.addEventListener('submit',e=>{const f=e.target;if(f.id!=='seatF')return;e.preventDefault();e.stopImmediatePropagation();const n=$('#seN').value.trim();if(!n)return;const i=seatSel,x={n:n.split(' ')[0]};
 if(seatMode==='undang'){const u=$('#seU').value.trim().toLowerCase(),a=u&&ACCS.find(q=>q.u===u&&q.role==='tamu');if(u&&!a){toast('Username '+u+' tidak ditemukan. Kirim link undangan saja.');return}
  if(a){x.st='akun';x.u=a.u;SEATS[i]=x;toast(`${n} terhubung ke akun @${a.u}`)}else{x.st='undang';x.code=invCode();SEATS[i]=x;setTimeout(()=>invDlg(x.n,x.code,i),60);toast('Undangan dibuat untuk '+n)}}
 else{x.st='tamu';SEATS[i]=x;toast(n+' ditambahkan sebagai tamu')}
 seatSel=null;syncSeats();render()},true);

/* riwayat stok: spv hanya baca + ajukan koreksi, admin ubah/hapus/setujui */
const stRow=(e,s)=>{const ed=stCanEd(),K=e.kor,H=(e.hist||[]).map(h=>`<div style="font-size:12px;color:var(--mut)">${xe(h)}</div>`).join('');
 if(e.del)return `<div class="price" style="opacity:.6"><span><s><b>${s.n}</b> +${e.q.toLocaleString('id-ID')} ${s.u} · ${rp(e.p)}</s><br><small style="color:var(--mut)">${e.at} · input ${xe(e.by||'-')}</small>${H}</span><b><span class="pill p-bad">Dihapus</span></b></div>`;
 const btn=ed?`<button class="btn ghost" style="padding:4px 10px;min-height:36px" data-ledit="${e.id}">Ubah</button> <button class="btn ghost" style="padding:4px 10px;min-height:36px" data-ldel="${e.id}">Hapus</button>`:K?'<span class="pill p-warn">Koreksi menunggu admin</span>':`<button class="btn ghost" style="padding:4px 10px;min-height:36px" data-lkor="${e.id}">Ajukan koreksi</button>`;
 const kf=stKor===e.id&&!ed?`<div class="part" style="margin-top:8px"><b>Ajukan koreksi</b><div class="row" style="flex-wrap:nowrap;margin-top:8px"><label class="f" style="flex:1;margin:0"><span>Jumlah benar (${s.u})</span><input class="tin" type="number" id="kq" value="${e.q}"></label><label class="f" style="flex:1;margin:0"><span>Total harga benar</span><input class="tin" type="number" id="kp" value="${e.p}"></label></div><label class="f" style="margin-top:8px"><span>Alasan (wajib)</span><input id="kw" placeholder="Contoh: salah ketik, yang datang 4 kg"></label><div class="row"><button class="btn" data-lksend="${e.id}">Kirim ke admin</button><button class="btn ghost" data-act="lkx">Batal</button></div></div>`:'';
 const kb=K?`<div class="part" style="margin-top:8px;border-color:var(--amber)"><small><b>Pengajuan koreksi</b> dari ${xe(K.by)} · ${K.at}<br>Jumlah ${e.q.toLocaleString('id-ID')} → <b>${K.q.toLocaleString('id-ID')} ${s.u}</b>, harga ${rp(e.p)} → <b>${rp(K.p)}</b><br>Alasan: ${xe(K.why)}</small>${ed?`<div class="row" style="margin-top:8px"><button class="btn red" style="padding:6px 12px;min-height:36px" data-lkok="${e.id}">Setujui koreksi</button><button class="btn ghost" style="padding:6px 12px;min-height:36px" data-lkno="${e.id}">Tolak</button></div>`:''}</div>`:'';
 return `<div style="border-bottom:1px solid var(--line);padding:10px 0"><div class="price" style="border:0;padding:0"><span><b>${s.n}</b> +${e.q.toLocaleString('id-ID')} ${s.u} · ${rp(e.p)}<br><small style="color:var(--mut)">${e.at} · ${e.sup||'-'} · input ${xe(e.by||'-')}</small></span><b style="white-space:nowrap">${btn}</b></div>${H}${kb}${kf}</div>`};
document.addEventListener('click',e=>{const b=e.target.closest('[data-lkor],[data-lksend],[data-act="lkx"],[data-lkok],[data-lkno]');if(!b)return;const d=b.dataset;
 if(d.lkor){stKor=+d.lkor;rerender()}
 else if(d.act==='lkx'){stKor=null;rerender()}
 else if(d.lksend){const x=stockLog.find(q=>q.id==d.lksend),w=$('#kw').value.trim();if(!w){toast('Isi alasan koreksi');return}x.kor={q:Math.max(0,+$('#kq').value||0),p:Math.max(0,+$('#kp').value||0),why:w,by:stWho(),at:stNow()};(x.hist=x.hist||[]).push(`${stNow()} · ${stWho()} mengajukan koreksi`);stKor=null;toast('Pengajuan koreksi dikirim ke admin tenant');rerender()}
 else if(d.lkok){if(!stCanEd())return;const x=stockLog.find(q=>q.id==d.lkok),s2=stock[x.k],K=x.kor;stAdj(x.k,K.q-x.q,'Koreksi disetujui: '+K.why);s2.q=Math.max(0,s2.q+K.q-x.q);(x.hist=x.hist||[]).push(`${stNow()} · ${stWho()} menyetujui koreksi ${K.by.split(' (')[0]}: jumlah ${x.q.toLocaleString('id-ID')} → ${K.q.toLocaleString('id-ID')} ${s2.u}, harga ${rp(x.p)} → ${rp(K.p)}`);x.q=K.q;x.p=K.p;delete x.kor;toast('Koreksi disetujui, stok '+s2.n+' disesuaikan');rerender()}
 else if(d.lkno){if(!stCanEd())return;const x=stockLog.find(q=>q.id==d.lkno);(x.hist=x.hist||[]).push(`${stNow()} · ${stWho()} menolak koreksi ${x.kor.by.split(' (')[0]}`);delete x.kor;toast('Pengajuan koreksi ditolak');rerender()}});

/* level dapur: kitchen display */
const OST={baru:['Baru','p-bad'],proses:['Diproses','p-warn'],siap:['Siap diantar','p-info'],antar:['Diantar','p-ok']};
const ORDS={kmg:[{id:'OR-0409',t:'Meja 2',who:'Walk-in (Rudi)',items:[['Kopi susu aren',2]],note:'',src:'Kasir Dewi',ago:52,st:'antar',log:['Diantar oleh Sari']},
 {id:'OR-0410',t:'VIP 1',who:'Hendra + 3',items:[['Mie goreng',2],['Kentang goreng',1]],note:'Mie satu tidak pedas',src:'Kasir Dewi',ago:14,st:'siap',log:[]},
 {id:'OR-0411',t:'Meja 1',who:'Budi + 3',items:[['Nasi goreng ayam',1],['Es teh manis',4]],note:'Es teh gula sedikit',src:'Pelanggan',ago:8,st:'proses',log:[]},
 {id:'OR-0412',t:'Meja 3',who:'Sinta Wijaya',items:[['Kopi susu aren',1],['Kentang goreng',1]],note:'',src:'Pelanggan',ago:3,st:'baru',log:[]},
 {id:'OR-0413',t:'Private',who:'Komunitas Bambu',items:[['Es teh manis',6],['Mie goreng',3]],note:'Diantar setelah 20.00',src:'Kasir Dewi',ago:1,st:'baru',log:[]}],kgd:[]};
ORDS.kmg.unshift({id:'OR-0388',d:isoD(-1),t:'Meja 1',who:'Felix + 3',items:[['Nasi goreng ayam',3],['Es teh manis',4]],note:'',src:'Kasir Dewi',ago:1500,st:'antar',log:[]},{id:'OR-0391',d:isoD(-1),t:'VIP 2',who:'Yohanes + 3',items:[['Kopi susu aren',4],['Kentang goreng',2]],note:'',src:'Pelanggan',ago:1440,st:'antar',log:[]},{id:'OR-0395',d:isoD(-1),t:'Meja 3',who:'Walk-in (Agus)',items:[['Mie goreng',2],['Cafe latte',2]],note:'',src:'Kasir Dewi',ago:1400,st:'antar',log:[]},{id:'OR-0372',d:isoD(-2),t:'Private',who:'Komunitas Bambu',items:[['Paket main 4 orang',2],['Nasi goreng ayam',4]],note:'',src:'Kasir Dewi',ago:2900,st:'antar',log:[]},{id:'OR-0375',d:isoD(-2),t:'Meja 2',who:'Rudi + 3',items:[['Es teh manis',4],['Mie goreng',1]],note:'',src:'Pelanggan',ago:2860,st:'antar',log:[]});
Object.values(ORDS).forEach(L=>L.forEach(o=>{o.ts=Date.now()-o.ago*60000;o.d=o.d||isoD();delete o.ago}));let ordSeq=414;
const ordsOf=id=>ORDS[id]=ORDS[id]||[];
// Id pesanan harus unik di semua perangkat. Dulu memakai nomor urut yang mulai dari 414 setiap aplikasi dibuka,
// sehingga dua perangkat (atau satu perangkat setelah dibuka ulang) membuat id yang sama dan status pesanan saling tertukar.
const uidS=p=>p+Date.now().toString(36).toUpperCase().slice(-5)+Math.random().toString(36).slice(2,5).toUpperCase();
const dedupId=(L,fix)=>{if(!Array.isArray(L))return L;const seen=new Set();L.forEach((o,i)=>{if(!o||typeof o!=='object')return;if(seen.has(o.id)){let n=fix(o,i),k=1;while(seen.has(n))n=fix(o,i)+'-'+(k++);o.id=n}seen.add(o.id)});return L};
const ordDedup=L=>dedupId(L,o=>String(o.id)+'-'+Number(o.ts||0).toString(36).toUpperCase().slice(-4));
function ordAdd(o){const L=ordsOf(curT);let id=uidS('OR-');while(L.some(x=>x.id===id))id=uidS('OR-');L.push({id,ts:Date.now(),d:isoD(),st:'baru',log:[],...o})}
const agoTxt=ts=>{const m=Math.max(0,Math.round((Date.now()-ts)/60000));return m<1?'baru saja':m+' menit lalu'};
const ordCanAct=()=>['dapur','admin','owner'].includes(role());
const ordCard=o=>{const nx={baru:['proses','Mulai proses'],proses:['siap','Tandai siap'],siap:['antar','Sudah diantar ke '+o.t]}[o.st],late=o.st!=='antar'&&(Date.now()-o.ts)/60000>15;
 return `<div class="card kds ${late?'late':''}"><div class="row" style="justify-content:space-between;flex-wrap:nowrap"><div><div class="kt">${xe(o.t)}</div><small style="color:var(--mut)">${o.id} · ${xe(o.who)}</small></div><span class="pill ${OST[o.st][1]}">${OST[o.st][0]}</span></div>
 <ul class="kit">${o.items.map(([n,q])=>`<li><b>${q}×</b> ${xe(n)}<div class="kbah">${recLine(n,q)}</div></li>`).join('')}</ul>${o.note?`<div class="knote">${xe(o.note)}</div>`:''}
 <small style="color:${late?'var(--redt,var(--red))':'var(--mut)'};display:block;margin-top:8px">Masuk ${agoTxt(o.ts)} · dari ${xe(o.src)}${late?' · lebih dari 15 menit':''}</small>
 ${nx&&ordCanAct()?`<button type="button" class="btn ${o.st==='siap'?'red':''}" style="width:100%;margin-top:10px" data-ost="${o.id}|${nx[0]}">${nx[1]}</button>`:''}${o.log.length?`<small style="display:block;margin-top:6px;color:var(--mut)">${o.log.slice(-3).map(xe).join(' · ')}</small>`:''}</div>`};
V.dapur=()=>{const L=ordsOf(curT),col=k=>L.filter(o=>o.st===k).sort((a,b)=>a.ts-b.ts),done=L.filter(o=>o.st==='antar'&&o.d===isoD()).sort((a,b)=>b.ts-a.ts),act=L.filter(o=>o.st==='baru'||o.st==='proses'),need=needOf(act);
 return `<h1>Pesanan dapur <span class="code">D-01</span></h1><p class="sub">${ordCanAct()?'Semua pesanan F&B dari kasir dan pelanggan masuk ke sini, urut dari yang paling lama. Tekan tombol di kartu untuk memajukan status. Status langsung terlihat di kasir dan di akun pelanggan.':'Tampilan baca saja. Hanya akun Dapur, Admin, dan Owner yang bisa mengubah status pesanan.'}</p>
 <div class="kcols">${[['baru','Baru'],['proses','Diproses'],['siap','Siap diantar']].map(([k,l])=>`<div><h2 class="kh">${l} <span class="pill ${OST[k][1]}">${col(k).length}</span></h2>${col(k).map(ordCard).join('')||'<p style="color:var(--mut)">Kosong</p>'}</div>`).join('')}</div>
 <div class="card" style="margin-top:16px"><h2>Sudah diantar hari ini (${done.length})</h2>${done.map(o=>`<div class="price"><span><b>${xe(o.t)}</b> · ${o.id} · ${xe(o.who)}<br><small style="color:var(--mut)">${o.items.map(([n,q])=>q+'× '+xe(n)).join(', ')}</small></span><b><span class="pill p-ok">Diantar</span></b></div>`).join('')||'<p style="color:var(--mut);margin:0">Belum ada.</p>'}</div>`};
const ordStatusCard=(title,L,empty)=>`<div class="card" style="margin-top:16px"><h2>${title}</h2>${L.length?L.slice().sort((a,b)=>b.ts-a.ts).map(o=>`<div class="price"><span><b>${xe(o.t)}</b> · ${o.id} · ${xe(o.who)}<br><small style="color:var(--mut)">${o.items.map(([n,q])=>q+'× '+xe(n)).join(', ')} · ${agoTxt(o.ts)}</small></span><b><span class="pill ${OST[o.st][1]}">${OST[o.st][0]}</span></b></div>`).join(''):`<p style="color:var(--mut);margin:0">${empty}</p>`}</div>`;
const _vk=V.kasir;V.kasir=()=>_vk()+ordStatusCard('Status pesanan dapur <span class="code">D-01</span>',ordsOf(curT).filter(o=>o.st!=='antar'),'Tidak ada pesanan yang sedang diproses.');
const _vp=V.pesan;V.pesan=()=>{const h=_vp();if(role()==='tamu'&&member)return h+ordStatusCard('Pesanan saya',ordsOf(curT).filter(o=>o.who===member.nama),'Belum ada pesanan. Status Baru, Diproses, Siap, lalu Diantar akan muncul di sini.');if(posMeja)return h+ordStatusCard('Status pesanan '+xe(posMeja),ordsOf(curT).filter(o=>o.t===posMeja),'Belum ada pesanan untuk meja ini.');return h};
document.addEventListener('click',e=>{const b=e.target.closest('[data-ost]');if(!b||!ordCanAct())return;const[id,st]=b.dataset.ost.split('|'),o=ordsOf(curT).find(x=>x.id===id);if(!o)return;o.st=st;const nm=staff?staff.nama.split(' ')[0]:'';o.log.push(`${OST[st][0]} ${hhmm(Date.now())}${nm?' oleh '+nm:''}`);toast(st==='antar'?`${o.id} sudah diantar ke ${o.t}`:`${o.id} ${o.t}: ${OST[st][0]}`);rerender()});

/* bahan per resep + rekap pemakaian */
const fmtQ=(v,st)=>`${Math.round(v).toLocaleString('id-ID')} ${st?st.u:''}`;
const recLine=(n,q)=>{const m=menu.find(x=>x.n===n);if(!m||!Object.keys(m.r||{}).length)return '<span style="color:var(--mut)">Resep belum diisi</span>';return Object.entries(m.r).map(([k,v])=>`${xe(stock[k]?stock[k].n:k)} ${fmtQ(v*q,stock[k])}`).join(' · ')};
function needOf(L){const m={};L.forEach(o=>o.items.forEach(([n,q])=>{const r=rOf(menu.find(x=>x.n===n)||{});for(const[k,v]of Object.entries(r))m[k]=(m[k]||0)+v*q}));return m}
let rkR='hari';
const RKR={hari:['Hari ini',d=>d===isoD()],kemarin:['Kemarin',d=>d===isoD(-1)],minggu:['7 hari terakhir',d=>d>=isoD(-6)&&d<=isoD()],tgl:['Pilih tanggal',d=>d===rkD]};let rkD=isoD(-2);
V.rekap=()=>{const L=ordsOf(curT).filter(o=>o.st!=='baru'&&RKR[rkR][1](o.d)),need=needOf(L),tot=Object.entries(need).reduce((a,[k,v])=>a+v*(stock[k]?stock[k].c:0),0);
 const pm={};L.forEach(o=>o.items.forEach(([n,q])=>pm[n]=(pm[n]||0)+q));const cnt=k=>L.filter(o=>o.items.some(([n])=>((menu.find(x=>x.n===n)||{}).r||{})[k])).length;
 return `<h1>Rekap pemakaian bahan <span class="code">G-09</span></h1><p class="sub">Total bahan yang terpakai dari pesanan yang sudah diproses dapur (Diproses, Siap, dan Diantar), dihitung dari resep tiap menu. Pesanan yang masih Baru belum dihitung.${role()==='owner'?' Owner melihat dalam mode baca.':''}</p>
 <div class="card" style="margin-bottom:16px"><div class="row" style="align-items:end"><div class="tabs" style="margin:0">${Object.entries(RKR).map(([k,[l]])=>`<button type="button" class="cat ${rkR===k?'on':''}" data-rkr="${k}">${l}</button>`).join('')}</div>${rkR==='tgl'?`<label class="f" style="margin:0"><span>Tanggal</span><input type="date" id="rkD" value="${rkD}" min="${isoD(-90)}" max="${isoD()}"></label>`:''}</div></div>
 <div class="kpis" style="margin-bottom:16px"><div class="card kpi"><div class="l">Pesanan dihitung</div><div class="v">${L.length}</div><div class="d" style="color:var(--mut)">${Object.values(pm).reduce((a,b)=>a+b,0)} porsi</div></div><div class="card kpi"><div class="l">Jenis bahan terpakai</div><div class="v">${Object.keys(need).length}</div><div class="d" style="color:var(--mut)">dari ${Object.keys(stock).length} bahan gudang</div></div><div class="card kpi"><div class="l">Nilai bahan (HPP)</div><div class="v"><small>Rp</small>${Math.round(tot).toLocaleString('id-ID')}</div><div class="d" style="color:var(--mut)">harga rata-rata gudang</div></div></div>
 <div class="grid g2"><div class="card scroll"><h2>Per bahan</h2>${Object.keys(need).length?`<table class="t2"><thead><tr><th>Bahan</th><th class="n">Terpakai</th><th class="n">Nilai</th><th class="n">Stok sekarang</th></tr></thead><tbody>${Object.entries(need).sort((a,b)=>b[1]*(stock[b[0]]?stock[b[0]].c:0)-a[1]*(stock[a[0]]?stock[a[0]].c:0)).map(([k,v])=>{const st=stock[k];return `<tr><td><b>${xe(st?st.n:k)}</b><br><small style="color:var(--mut)">${cnt(k)} pesanan</small></td><td class="n">${fmtQ(v,st)}</td><td class="n">${rp(v*(st?st.c:0))}</td><td class="n">${st?fmtQ(st.q,st):'-'}</td></tr>`}).join('')}<tr><td><b>Total</b></td><td></td><td class="n"><b>${rp(tot)}</b></td><td></td></tr></tbody></table>`:'<p style="color:var(--mut)">Belum ada pesanan yang diproses di periode ini.</p>'}</div>
 <div class="card"><h2>Per menu</h2>${Object.entries(pm).sort((a,b)=>b[1]-a[1]).map(([n,q])=>`<div class="price" style="display:block"><div class="row" style="justify-content:space-between"><b>${xe(n)}</b><b>${q} porsi</b></div><small style="color:var(--mut)">${recLine(n,q)}</small></div>`).join('')||'<p style="color:var(--mut)">-</p>'}</div></div>`};
document.addEventListener('click',e=>{const b=e.target.closest('[data-rkr]');if(!b)return;rkR=b.dataset.rkr;rerender()});
document.addEventListener('change',e=>{if(e.target.id!=='rkD')return;rkD=e.target.value;rerender()});

/* launching tenant (owner) */
TEN[0].launch={at:'2026-11-02',by:'Hendra Gunawan'};
const apkUrl=t=>`${WEBU}cafe-mahjong.apk`,pwaUrl=t=>`https://${prodUrl(t)}`;
const apkSig=t=>{let h=5381;const s=(t.n||'')+'|'+(t.logo||'');for(let i=0;i<s.length;i++)h=((h*33)^s.charCodeAt(i))>>>0;return h.toString(36)},apkOk=t=>!!(t.apk&&t.apk.url&&t.apk.sig===apkSig(t)),tApk=t=>t.apk&&t.apk.url?t.apk.url:apkUrl(t);
const apkKick=()=>{if(CLOUD&&window.CMB&&CMB.apkTrigger)setTimeout(()=>CMB.apkTrigger(),5000)};
const apkSt=t=>{if(!CLOUD)return '';if(!t.on)return '<br><small style="color:var(--mut)">APK dibuat setelah tenant aktif</small>';if(!t.logo)return '<br><span class="pill p-warn" style="margin-top:4px">Belum ada logo toko · belum bisa dilaunching, APK dibuat setelah logo diunggah</span>';const a=t.apk;if(apkOk(t))return `<br><span class="pill p-ok" style="margin-top:4px">APK siap · versi ${xe(a.ver||'')} · ${xe(fmtD((a.at||'').slice(0,10)))}</span><br><a class="btn ghost sm" style="margin-top:4px;text-decoration:none" href="${xe(a.url)}" target="_blank" rel="noopener" download>Unduh APK ${xe(t.n)}</a>`;return `<br><span class="pill p-warn" style="margin-top:4px">APK ${a?'versi baru ':''}sedang dibuat, paling lama ±1 jam</span>${a&&a.url?`<br><a style="font-size:13px" href="${xe(a.url)}" target="_blank" rel="noopener">Unduh versi sebelumnya</a>`:''}`};
const iosSt=t=>t.on?`<br><span class="pill p-ok" style="margin-top:4px">iPhone siap · pasang lewat Safari</span><br><button type="button" class="btn ghost sm" style="margin-top:4px" data-tios="${xe(t.id)}">Cara pasang di iPhone</button>`:'';
const shW=t=>t.sw||pwaUrl(t),shA=t=>t.sa||(t.apk&&t.apk.url)||(CLOUD?'(APK khusus '+t.n+' sedang dibuat, link menyusul)':apkUrl(t));
const lMsg=t=>{const ad=staffOf(t.id).find(a=>a.role==='admin');return `Halo ${ad?ad.nama.split(' ')[0]:'Admin'}, aplikasi ${t.n} sudah siap dipakai.\n\nWebsite (bisa dibuka di HP, tablet, dan laptop): ${shW(t)}\nAndroid (APK): ${shA(t)}\niPhone/iPad: buka link website di Safari, tekan tombol Bagikan (kotak dengan panah ke atas), pilih "Tambahkan ke Layar Utama", lalu tekan Tambah. Ikon ${t.n} muncul seperti aplikasi biasa, tanpa App Store.\n\nMasuk dengan username: ${ad?ad.u:'-'}\nPassword awal sudah dikirim saat akun dibuat. Kalau lupa, tekan "Lupa password" di halaman masuk.\n\nSalam, ${staff?staff.nama:'Owner'} · Mahjong Cloud`};
function launchDlg(id){const t=TEN.find(x=>x.id===id),ad=staffOf(t.id).find(a=>a.role==='admin');
 openDlg(`<h2>Launching ${xe(t.n)} <span class="code">O-04</span></h2><p style="margin-top:0;color:var(--mut)">${t.launch?`Sudah launching ${fmtD(t.launch.at)} oleh ${xe(t.launch.by)}. Paket ini bisa dikirim ulang kapan saja.`:'Kirim paket ini ke admin tenant supaya aplikasi bisa diinstal di HP dan tablet cafe.'}</p>
 <div class="row" style="align-items:flex-start;gap:16px;flex-wrap:wrap"><div style="text-align:center">${qrSvg(shW(t),150)}<br><small style="color:var(--mut)">Pindai untuk instal</small></div>
 <div style="flex:1;min-width:220px"><div class="price"><span>Android (APK)</span><b style="font-size:13px;overflow-wrap:anywhere;word-break:break-all;white-space:normal;min-width:0;text-align:right">${shA(t)}</b></div><div class="price"><span>Website</span><b style="font-size:13px;overflow-wrap:anywhere;word-break:break-all;white-space:normal;min-width:0;text-align:right">${shW(t)}</b></div><div class="price"><span>iPhone / iPad</span><b style="font-size:13px;white-space:normal;min-width:0;text-align:right">Link website di Safari, lalu Bagikan &gt; Tambahkan ke Layar Utama</b></div><div class="price"><span>Admin awal</span><b style="font-size:13px;text-align:right">${ad?`${xe(ad.nama)}<br>@${xe(ad.u)} · ${xe(ad.email)}`:'Belum ada'}</b></div></div></div>
 <details style="margin-top:12px"><summary style="cursor:pointer;font-weight:700">Cara pasang di iPhone</summary>${iosSteps(t)}</details>
 <details style="margin-top:12px"${t.sw?'':' open'}><summary style="cursor:pointer;font-weight:700">Link pendek (opsional)</summary><p style="color:var(--mut);margin:6px 0">Buat link pendek di <a href="https://s.id" target="_blank" rel="noopener">s.id</a> atau <a href="https://bit.ly" target="_blank" rel="noopener">bit.ly</a> seperti membuat link QRIS atau GForm. Tempel link asli di bawah ke situs itu, lalu tempel link pendeknya di kolom sebelahnya.</p>
 <label class="f"><span>Link asli website cafe</span><div class="row" style="flex-wrap:nowrap;gap:6px"><input readonly value="${xe(pwaUrl(t))}" style="flex:1;min-width:0;font-size:12px"><button type="button" class="btn ghost sm" style="flex:none" data-lcp="${xe(pwaUrl(t))}">Salin</button></div></label>
 <label class="f"><span>Link pendek website cafe</span><input id="lSw" placeholder="contoh: https://s.id/mahjong-encim" value="${xe(t.sw||'')}"></label>
 <label class="f"><span>${t.apk&&t.apk.url?'Link asli APK khusus '+xe(t.n):'Link asli APK (sama untuk semua cafe)'}</span><div class="row" style="flex-wrap:nowrap;gap:6px"><input readonly value="${xe(tApk(t))}" style="flex:1;min-width:0;font-size:12px"><button type="button" class="btn ghost sm" style="flex:none" data-lcp="${xe(tApk(t))}">Salin</button></div></label>
 <label class="f"><span>Link pendek APK</span><input id="lSa" placeholder="contoh: https://s.id/${xe(t.slug)}-apk" value="${xe(t.sa||(t.apk?'':(TEN.find(x=>x.sa)||{}).sa)||'')}"></label>
 <div class="row"><button type="button" class="btn red" data-lshort="${id}">Simpan link pendek</button></div></details>
 <label class="f" style="margin-top:12px"><span>Pesan yang dikirim</span><textarea id="lMsg" rows="7" style="border:1px solid var(--line);background:var(--bg);border-radius:10px;padding:10px 12px;width:100%;font:inherit;font-size:14px">${xe(lMsg(t))}</textarea></label>
 <div class="row"><button type="button" class="btn ghost" data-lcopy="${id}">Salin link & pesan</button><a class="btn ghost" style="text-decoration:none" target="_blank" rel="noopener" data-lwa="${id}" href="https://wa.me/?text=${encodeURIComponent(lMsg(t))}">Bagikan ke WhatsApp</a><button type="button" class="btn red" data-lmail="${id}" ${ad?'':'disabled'}>Kirim ke email admin</button>${t.launch?'':`<button type="button" class="btn" data-ldone="${id}">Tandai sudah launching</button>`}</div>
 <p class="note">Satu APK yang sama dipakai semua cafe. Setelah admin masuk, akunnya langsung terhubung ke cafe ini. Kode QR membuka website cafe. Pengguna iPhone memasang website itu ke Layar Utama lewat Safari, gratis tanpa App Store.</p><div class="row" style="justify-content:flex-end"><button type="button" class="btn ghost" data-act="dlgx">Tutup</button></div>`)}
const markLaunch=(t,how)=>{if(!t.launch){t.launch={at:isoD(),by:staff?staff.nama:'Owner'};pushTN(t.id,'ok','Aplikasi sudah di-launching oleh owner. Link instal dikirim '+how+'.')}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-tlaunch],[data-lcopy],[data-lwa],[data-lmail],[data-ldone]');if(!b)return;const d=b.dataset;
 if(d.tlaunch){const lt=TEN.find(x=>x.id===d.tlaunch);if(lt&&!lt.logo){openDlg(`<h2>Logo toko belum ada</h2><p style="margin:0 0 12px"><b>${xe(lt.n)}</b> belum bisa dilaunching. Unggah logo toko dulu lewat tombol <b>Ubah nama & logo</b>. APK khusus cafe ini juga baru dibuat setelah logonya ada.</p><div class="row" style="gap:8px;justify-content:flex-end"><button type="button" class="btn ghost" data-act="dlgx">Tutup</button><button type="button" class="btn red" data-lgo="${xe(lt.id)}">Unggah logo sekarang</button></div>`);return}launchDlg(d.tlaunch);return}
 const t=TEN.find(x=>x.id===(d.lcopy||d.lwa||d.lmail||d.ldone)),ad=staffOf(t.id).find(a=>a.role==='admin'),msg=($('#lMsg')||{}).value||lMsg(t);
 if(d.lcopy){(navigator.clipboard?navigator.clipboard.writeText(msg):Promise.reject()).then(()=>toast('Link dan pesan launching disalin'),()=>{$('#lMsg').select();toast('Tekan Ctrl+C untuk menyalin')})}
 else if(d.lwa){b.href='https://wa.me/?text='+encodeURIComponent(msg);markLaunch(t,'lewat WhatsApp');setTimeout(()=>{closeDlg();toast(t.n+' ditandai sudah launching');rerender()},200)}
 else if(d.lmail){markLaunch(t,'ke email '+ad.email);closeDlg();toast(`Paket launching dikirim ke ${ad.email}. ${t.n} ditandai sudah launching.`);rerender()}
 else if(d.ldone){markLaunch(t,'oleh owner');closeDlg();toast(t.n+' ditandai sudah launching');rerender()}});

/* owner: akun staf semua tenant */
const pwShow=new Set(),PWLOG=[],PWC={};let pwTen='semua',pwLogAt=0;
const pwLog=(a,act)=>{PWLOG.unshift({at:DM()+' '+hhmm(Date.now()),by:staff?staff.nama:'Owner',acc:a.u,nama:a.nama,t:a.t,act});if(CLOUD)pwLogAt=0};
/* cloud: log akses diambil dari audit_log server, supaya tercatat permanen dan sama di semua perangkat */
function pwLogLoad(){if(!CLOUD||pwLogAt>Date.now()-60000)return;pwLogAt=Date.now();CMB.pwLog().then(L=>{PWLOG.length=0;L.forEach(l=>{const d=new Date(l.at);PWLOG.push({at:p2(d.getDate())+'/'+p2(d.getMonth()+1)+' '+hhmm(d.getTime()),by:l.actor_name||'Owner',acc:l.target,nama:(l.detail&&l.detail.nama)||'',t:l.tenant_id,act:l.action==='password_dilihat'?'lihat':'reset'})});if(pick()==='akunstaf')rerender()}).catch(()=>{})}
const pwCell=(a,i)=>{if(!CLOUD)return `<code class="pwv">${pwShow.has(i)?xe(a.pw):'••••••••'}</code>`;const c=pwShow.has(i)&&PWC[a.id];if(!c)return '<code class="pwv">••••••••</code>';if(c.none)return '<small style="color:var(--amber)">Belum tersedia, reset dulu</small>';return `<code class="pwv" style="user-select:all">${xe(c.pw)}</code>`};
function pwOpen(L){const ids=L.map(a=>a.id).filter(Boolean);if(!ids.length)return;CMB.pwView(ids).then(m=>{L.forEach(a=>{if(m[a.id]){PWC[a.id]=m[a.id];pwShow.add(ACCS.indexOf(a))}});pwLogAt=0;rerender()}).catch(err=>toast(err.message))}
V.akunstaf=()=>{const L=ACCS.filter(a=>a.t&&a.role!=='tamu'&&(pwTen==='semua'||a.t===pwTen)),ord=['admin','spv','user','dapur'];
 return `<h1>Akun staf semua tenant <span class="code">O-05</span></h1><p class="sub">Daftar akun admin, supervisor, kasir, dan dapur di setiap tenant. Akun pelanggan tidak ditampilkan. Setiap kali password dibuka atau di-reset, kejadiannya dicatat di log akses di bawah.</p>${pwLogLoad()||''}
 <div class="tabs">${[['semua','Semua tenant'],...TEN.map(t=>[t.id,t.n.replace(/^Cafe Mahjong /,'')])].map(([k,l])=>`<button type="button" class="cat ${pwTen===k?'on':''}" data-pwten="${k}">${xe(l)}</button>`).join('')}</div>
 ${TEN.filter(t=>pwTen==='semua'||t.id===pwTen).map(t=>{const A=L.filter(a=>a.t===t.id).sort((a,b)=>ord.indexOf(a.role)-ord.indexOf(b.role));return `<div class="card scroll" style="margin-bottom:16px"><div class="row" style="justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><h2 style="margin:0">${xe(t.n)} <small style="color:var(--mut);font-weight:400;font-size:14px">${A.length} akun</small></h2>${A.length?(A.every(a=>pwShow.has(ACCS.indexOf(a)))?`<button type="button" class="btn ghost sm" data-pwhideall="${xe(t.id)}">Sembunyikan semua</button>`:`<button type="button" class="btn ghost sm" data-pwall="${xe(t.id)}">Lihat semua password</button>`):''}</div><table class="t2 stack"><thead><tr><th>Nama</th><th>Username</th><th>Level</th><th>Status</th><th>Password</th><th></th></tr></thead><tbody>${A.map(a=>{const i=ACCS.indexOf(a),on=pwShow.has(i);return `<tr><td><b>${xe(a.nama)}</b><br><small style="color:var(--mut)">${xe(a.email||'-')}</small></td><td>${xe(a.u)}</td><td>${RL[a.role]}</td><td><span class="pill ${a.off?'p-bad':'p-ok'}">${a.off?'Nonaktif':'Aktif'}</span></td><td>${pwCell(a,i)}${a.tmp?'<br><small style="color:var(--amber)">password sementara</small>':''}</td><td><div class="row" style="gap:6px;flex-wrap:nowrap"><button type="button" class="btn ghost sm" data-pwsee="${i}">${on?'Sembunyikan':'Lihat'}</button><button type="button" class="btn ghost sm" data-pwrst="${i}">Reset password</button></div></td></tr>`}).join('')||'<tr><td colspan="6" style="color:var(--mut)">Belum ada akun staf.</td></tr>'}</tbody></table></div>`}).join('')}
 <div class="card"><h2>Log akses password</h2>${PWLOG.length?PWLOG.map(l=>`<div class="price"><span>${l.act==='lihat'?'Melihat password':'Reset password'} <b>@${xe(l.acc)}</b> · ${xe(l.nama)}<br><small style="color:var(--mut)">${xe(tName(l.t))}</small></span><small style="text-align:right;color:var(--mut)">${l.at}<br>${xe(l.by)}</small></div>`).join(''):'<p style="color:var(--mut);margin:0">Belum ada akses.</p>'}</div>
 <p class="note">${CLOUD?'Password login disimpan ter-hash. Untuk akun staf, salinan terenkripsi juga disimpan di server dan hanya owner yang bisa membukanya lewat tombol Lihat. Setiap kali dibuka, tercatat di log akses. Password yang dibuat sebelum fitur ini ada tidak bisa dipulihkan: pakai Reset password dulu, atau minta staf mengganti passwordnya sendiri.':'Prototipe: password ditampilkan apa adanya. Di aplikasi asli password disimpan ter-hash dan tidak bisa dibaca siapa pun, jadi fitur Lihat diganti dengan Reset password sementara.'}</p>`};
document.addEventListener('click',e=>{const b=e.target.closest('[data-pwten],[data-pwsee],[data-pwall],[data-pwhideall],[data-pwrst],[data-pwrok]');if(!b||role()!=='owner')return;const d=b.dataset;
 if(d.pwten){pwTen=d.pwten;rerender()}
 else if(d.pwsee&&CLOUD){const i=+d.pwsee,a=ACCS[i];if(pwShow.has(i)){pwShow.delete(i);delete PWC[a.id];rerender()}else pwOpen([a])}
 else if(d.pwall||d.pwhideall){const L=ACCS.filter(a=>a.t===(d.pwall||d.pwhideall)&&a.role!=='tamu');if(d.pwhideall){L.forEach(a=>{pwShow.delete(ACCS.indexOf(a));delete PWC[a.id]});rerender()}else if(CLOUD)pwOpen(L.filter(a=>!pwShow.has(ACCS.indexOf(a))));else{L.forEach(a=>{const i=ACCS.indexOf(a);if(!pwShow.has(i)){pwShow.add(i);pwLog(a,'lihat')}});rerender()}}
 else if(d.pwsee){const i=+d.pwsee,a=ACCS[i];if(pwShow.has(i))pwShow.delete(i);else{pwShow.add(i);pwLog(a,'lihat')}rerender()}
 else if(d.pwrst){const a=ACCS[+d.pwrst];openDlg(`<h2>Reset password @${xe(a.u)}?</h2><p>${xe(a.nama)} · ${RL[a.role]} · ${xe(tName(a.t))}. Sistem membuat password sementara. Pengguna wajib menggantinya saat login berikutnya, dan password lama langsung tidak berlaku.</p><div class="row"><button type="button" class="btn red" data-pwrok="${d.pwrst}">Buat password sementara</button><button type="button" class="btn ghost" data-act="dlgx">Batal</button></div>`)}
 else if(d.pwrok){const i=+d.pwrok,a=ACCS[i];(CLOUD?CMB.staff('reset',{id:a.id}).then(r=>r.password):Promise.resolve('MC-'+Math.random().toString(36).slice(2,8))).then(np=>{if(!CLOUD){a.pw=np;pwShow.add(i)}else{PWC[a.id]={pw:np};pwShow.add(i)}a.tmp=true;pwLog(a,'reset');openDlg(`<h2>Password sementara dibuat</h2><p>Berikan ke ${xe(a.nama)} lewat jalur yang aman:</p><p style="font-size:22px;font-weight:800;text-align:center"><code>${np}</code></p><p style="color:var(--mut);font-size:14px">Username: ${xe(a.u)}. Notifikasi juga dikirim ke ${xe(a.email||'-')}.</p><div class="row"><button type="button" class="btn" data-act="dlgx">Selesai</button></div>`)}).catch(err=>toast(err.message))}});

/* mutasi stok harian (G-08) */
const STADJ={kmg:[{d:isoD(-1),k:'telur',q:-4,why:'Opname: 4 telur pecah',by:'Rina Susanti (Supervisor)'},{d:isoD(-2),k:'susu',q:-500,why:'Opname: 1 kotak susu kedaluwarsa',by:'Rina Susanti (Supervisor)'}]};
const adjOf=id=>STADJ[id]=STADJ[id]||[];
function stAdj(k,q,why){adjOf(curT).push({d:isoD(),k,q,why,by:stWho()})}
const logDate=e=>'2026-11-'+e.at.slice(0,2);
const MDAYS=[isoD(-6),isoD(-5),isoD(-4),isoD(-3),isoD(-2),isoD(-1),isoD()];let mtD=isoD();
function mutasi(d){const ks=Object.keys(stock),rows={};let akhir={};ks.forEach(k=>akhir[k]=stock[k].q);
 for(let i=MDAYS.length-1;i>=0;i--){const day=MDAYS[i],ms={},ks2={},kr={};stockLog.filter(e=>logDate(e)===day).forEach(e=>ms[e.k]=(ms[e.k]||0)+(e.q0!=null?e.q0:e.q));
  const use=needOf(ordsOf(curT).filter(o=>o.d===day));adjOf(curT).filter(a=>a.d===day).forEach(a=>kr[a.k]=(kr[a.k]||0)+a.q);
  const R={};ks.forEach(k=>{const m=ms[k]||0,u=use[k]||0,c=kr[k]||0,ak=akhir[k];R[k]={awal:ak-m+u-c,m,u,c,ak}});
  if(day===d)return R;ks.forEach(k=>akhir[k]=R[k].awal)}return{}}
V.mutasi=()=>{const M=mutasi(mtD),ks=Object.keys(stock),lg=stockLog.filter(e=>logDate(e)===mtD),od=ordsOf(curT).filter(o=>o.d===mtD),aj=adjOf(curT).filter(a=>a.d===mtD),dl2=d=>new Date(d+'T00:00:00').toLocaleDateString('id-ID',{weekday:'short',day:'numeric',month:'short'}),f=(v,k)=>v?(v>0?'':'-')+Math.abs(Math.round(v)).toLocaleString('id-ID'):'<span style="color:var(--mut)">-</span>';
 return `<div class="row" style="justify-content:space-between;align-items:flex-start;gap:10px"><h1 style="margin-bottom:0">Mutasi stok harian <span class="code">G-08</span></h1><div class="row" style="margin-top:6px"><a class="btn ghost" href="#gudang" style="text-decoration:none">Kembali ke Gudang</a><button type="button" class="btn ghost" data-act="xmut">Export ke Excel</button></div></div><p class="sub">Pergerakan stok per bahan dalam satu hari: stok awal, masuk dari pembelian, terpakai dari pesanan sesuai resep, koreksi (opname, ubah, atau hapus input), lalu stok akhir. Hanya supervisor, admin tenant, dan owner yang bisa membuka halaman ini.</p>
 <div class="tabs">${MDAYS.map(d=>`<button type="button" class="cat ${mtD===d?'on':''}" data-mtd="${d}">${dl2(d)}</button>`).join('')}</div>
 <div class="card scroll" style="margin-bottom:16px"><table class="t2"><thead><tr><th>Bahan</th><th class="n">Stok awal</th><th class="n">Masuk</th><th class="n">Terpakai</th><th class="n">Harga / satuan</th><th class="n">COGS terpakai</th><th class="n">Koreksi</th><th class="n">Stok akhir</th><th>Status</th></tr></thead><tbody>${ks.map(k=>{const s=stock[k],r=M[k];return `<tr><td><b>${xe(s.n)}</b><br><small style="color:var(--mut)">${s.u} · min ${s.min.toLocaleString('id-ID')}</small></td><td class="n">${Math.round(r.awal).toLocaleString('id-ID')}</td><td class="n" style="color:var(--ok)">${r.m?'+'+r.m.toLocaleString('id-ID'):'<span style="color:var(--mut)">-</span>'}</td><td class="n">${r.u?'-'+Math.round(r.u).toLocaleString('id-ID'):'<span style="color:var(--mut)">-</span>'}</td><td class="n" style="white-space:nowrap">${rp(s.c)}<small style="color:var(--mut)">/${s.u}</small></td><td class="n">${r.u?'<b>'+rp(r.u*s.c)+'</b>':'<span style="color:var(--mut)">-</span>'}</td><td class="n" style="color:var(--amber)">${r.c?(r.c>0?'+':'')+r.c.toLocaleString('id-ID'):'<span style="color:var(--mut)">-</span>'}</td><td class="n"><b>${Math.round(r.ak).toLocaleString('id-ID')}</b></td><td><span class="pill ${r.ak<s.min?'p-warn':'p-ok'}">${r.ak<s.min?'Di bawah minimum':'Aman'}</span></td></tr>`}).join('')}<tr style="border-top:2px solid var(--line)"><td colspan="5"><b>Total COGS bahan terpakai</b><br><small style="color:var(--mut)">terpakai × harga rata-rata beli per satuan</small></td><td class="n"><b class="total" style="font-size:20px">${rp(ks.reduce((a,k)=>a+M[k].u*stock[k].c,0))}</b></td><td colspan="3"></td></tr></tbody></table></div>
 <div class="grid g3"><div class="card"><h2>Stok masuk</h2>${lg.map(e=>`<div class="price"><span>${xe(stock[e.k].n)} +${(e.q0!=null?e.q0:e.q).toLocaleString('id-ID')} ${stock[e.k].u}<br><small style="color:var(--mut)">${e.at} · ${xe(e.sup||'-')}${e.del?' · kemudian dihapus':''}</small></span></div>`).join('')||'<p style="color:var(--mut);margin:0">Tidak ada.</p>'}</div>
 <div class="card"><h2>Pesanan (${od.length})</h2>${od.map(o=>`<div class="price"><span>${o.id} · ${xe(o.t)}<br><small style="color:var(--mut)">${o.items.map(([n,q])=>q+'× '+xe(n)).join(', ')}</small></span><b><span class="pill ${OST[o.st][1]}">${OST[o.st][0]}</span></b></div>`).join('')||'<p style="color:var(--mut);margin:0">Tidak ada.</p>'}</div>
 <div class="card"><h2>Koreksi</h2>${aj.map(a=>`<div class="price"><span>${xe(stock[a.k]?stock[a.k].n:a.k)} ${a.q>0?'+':''}${a.q.toLocaleString('id-ID')} ${stock[a.k]?stock[a.k].u:''}<br><small style="color:var(--mut)">${xe(a.why)} · ${xe(a.by)}</small></span></div>`).join('')||'<p style="color:var(--mut);margin:0">Tidak ada.</p>'}</div></div>`};
document.addEventListener('click',e=>{const b=e.target.closest('[data-mtd],[data-act="xmut"]');if(!b)return;if(b.dataset.mtd){mtD=b.dataset.mtd;rerender();return}
 const M=mutasi(mtD),K=Object.keys(stock),rows=[['Tanggal','Bahan','Satuan','Stok awal','Masuk','Terpakai','Harga per satuan (Rp)','COGS terpakai (Rp)','Koreksi','Stok akhir','Status']].concat(K.map(k=>{const s=stock[k],r=M[k];return[mtD,s.n,s.u,Math.round(r.awal),r.m,-Math.round(r.u),Math.round(s.c*100)/100,Math.round(r.u*s.c),r.c,Math.round(r.ak),r.ak<s.min?'Di bawah minimum':'Aman']}),[['','Total COGS','','','','','',Math.round(K.reduce((a,k)=>a+M[k].u*stock[k].c,0)),'','','']]);
 dl(makeXlsx([{name:'Mutasi '+mtD.slice(8)+' Nov',rows,w:[12,22,9,11,10,11,18,18,10,11,18]}]),`mutasi-stok-${mtD}.xlsx`)});

document.addEventListener('click',e=>{const b=e.target.closest('[data-act="botmore"]'),bm=document.getElementById('botMore');if(b){const o=bm.classList.toggle('open');b.setAttribute('aria-expanded',o);return}if(bm&&bm.classList.contains('open')&&!e.target.closest('#botMore'))bm.classList.remove('open')});
/* ===== Jembatan ke modul cloud (src/cloud.js) ===== */
const BK_DAY=864e5;
const bkToDates=B=>{const o={};Object.entries(B||{}).forEach(([d,L])=>{if(L&&L.length)o[isoD(+d)]=L});return o};
const bkFromDates=B=>{const o={},t0=new Date(D0[0],D0[1],D0[2]).getTime();Object.entries(B||{}).forEach(([d,L])=>{const [y,m,dd]=d.split('-').map(Number);const off=Math.round((new Date(y,m-1,dd).getTime()-t0)/BK_DAY);o[off]=L});return o};
const T_KEYS=['tables','menu','HH','week','stock','bookings','stockLog','tarLog','cfg','orders','adj','opx','notif','sales','skorHist','shifts','refunds'];
const blankT=()=>{const c=seedT('new');c.cfg={minH:2,dpPct:30};c.menu=[];c.stock={};c.HH=[];return c};
const ensureT=id=>{if(!tStore[id]&&id!==curT)tStore[id]=blankT();return id===curT?null:tStore[id]};
const BR={
 T_KEYS,
 get role(){return curRole},get curT(){return curT},get staff(){return staff},get member(){return member},get ownerIn(){return ownerIn},
 get dlgOpen(){return dlgOpen},TEN,INV,ACCS,PAKET,SUBSET,REK_PF,RL,HOME,
 toast,render,rerender,openDlg,closeDlg,xe,isoD,
 exportTenant(id){if(id===curT)saveT();const d=tStore[id];if(!d)return null;
  return {tables:d.tables,menu:d.menu,HH:d.HH,week:d.week,stock:d.stock,bookings:bkToDates(d.bookings),stockLog:d.stockLog||[],tarLog:d.tarLog||[],cfg:d.cfg||{minH:2,dpPct:30},
   orders:ORDS[id]||[],adj:STADJ[id]||[],opx:OPX[id]||null,notif:tNotif[id]||[],sales:SALES[id]||[],skorHist:SKHIST[id]||undefined,shifts:SHIFTS[id]||[],refunds:REFS[id]||[]}},
 importTenant(id,key,v){if(v==null)return;
  if(key==='skorHist'){if(Array.isArray(v)){SKHIST[id]=v;if(id===curT)try{localStorage.setItem(hKey(),JSON.stringify(v))}catch(_){}}return}
  if(key==='orders')ordDedup(v);if(key==='stockLog')dedupId(v,(o,i)=>Number(String(o.id)+'0'+i));
  if(['orders','adj','opx','notif','sales','shifts','refunds'].includes(key)){({orders:ORDS,adj:STADJ,opx:OPX,notif:tNotif,sales:SALES,shifts:SHIFTS,refunds:REFS})[key][id]=v;return}
  if(key==='bookings')v=bkFromDates(v);
  if(id!==curT){ensureT(id)[key]=v;return}
  if(key==='tables')putA(tables,v);else if(key==='menu')putA(menu,v);else if(key==='HH')putA(HH,v);else if(key==='week')putA(week,v);
  else if(key==='stock')putO(stock,v);else if(key==='bookings')putO(bookings,v);else if(key==='stockLog')stockLog=v;else if(key==='tarLog')tarLog=v;
  else if(key==='cfg'){minH=v.minH??minH;dpPct=v.dpPct??dpPct;dpReq=v.dpReq!==false;svcPct=v.svcPct!=null?+v.svcPct:5;taxPct=v.taxPct!=null?+v.taxPct:10;payOn=payNorm(v.pay);if(v.types)tTypes=v.types.slice();BUN=(v.bun||[]).map(x=>({...x}))}
  saveT()},
 /* tenant baru dari server: siapkan wadah kosong */
 ensureTenant(id){ensureT(id)},
 dropTenant(id){delete tStore[id]},
 useTenant(id){if(!id)return;if(id!==curT){if(!tStore[id])tStore[id]=blankT();if(tStore[curT]||TEN.some(t=>t.id===curT))saveT();loadT(id)}},
 setTenants(L){putA(TEN,L);L.forEach(t=>ensureT(t.id))},
 setInvoices(L){putA(INV,L);invSeq=Math.max(1,...L.map(v=>+(String(v.id).match(/(\d+)$/)||[0,0])[1]||0))+1},
 setAccounts(L){const keep=staff?ACCS.find(a=>a.id===staff.id):null;putA(ACCS,L);if(staff){const me=ACCS.find(a=>a.id===staff.id);if(me)staff=me}},
 setPlatform(k,v){if(v==null)return;if(k==='paket'){putA(PAKET,v);ensurePk()}else if(k==='subset')Object.assign(SUBSET,v);else if(k==='rek')putA(REK_PF,v)},
 exportPlatform(){return {paket:PAKET,subset:SUBSET,rek:REK_PF}},
 /* data publik untuk pelanggan (tanpa nama, bukti, dan harga pokok) */
 exportPublic(id){const d=this.exportTenant(id);if(!d)return null;
  return {tables:d.tables.map(t=>({n:t.n,type:t.type,rate:t.rate,wk:t.wk,st:t.st,at:t.at,bkRate:t.bkRate,startMs:t.startMs,planMin:t.planMin,plan:t.plan})),
   menu:d.menu,HH:d.HH,cfg:d.cfg,stock:Object.fromEntries(Object.entries(d.stock).map(([k,s])=>[k,{n:s.n,u:s.u,q:s.q,min:s.min,c:0}])),
   bookings:Object.fromEntries(Object.entries(d.bookings).map(([day,L])=>[day,L.map(b=>({id:b.id,t:b.t,s:b.s,l:b.l,k:b.k,pl:b.pl}))]))}},
 importPublic(id,p,mine){if(!p)return;const set=(k,v)=>v!=null&&this.importTenant(id,k,v);
  set('tables',(p.tables||[]).map(t=>({...t,fb:[]})));set('menu',p.menu);set('HH',p.HH);set('cfg',p.cfg);set('stock',p.stock);
  const B=structuredClone(p.bookings||{});(mine||[]).filter(b=>b.tenant===id).forEach(b=>{const L=B[b.date]=B[b.date]||[];const i=L.findIndex(x=>x.id===b.id);const v={...b};delete v.tenant;delete v.date;if(i>=0)L[i]=v;else L.push(v)});
  set('bookings',B)},
 setSession(p){
  if(!p){member=null;staff=null;ownerIn=false;curRole='tamu';return}
  if(p.role==='tamu'){staff=null;curRole='tamu';member={id:p.id,nama:p.nama,u:p.username,email:p.email,hp:p.hp,foto:p.foto||undefined};return}
  member=null;curRole=p.role;staff=ACCS.find(a=>a.id===p.id)||{id:p.id,u:p.username,email:p.email,role:p.role,nama:p.nama,t:p.tenant_id};
  if(p.tenant_id)this.useTenant(p.tenant_id)},
 goHome(){gateTo='';let t=null;if(curRole==='owner'){t=(window.APP_TENANT&&TEN.find(x=>x.slug===window.APP_TENANT))||TEN.find(x=>x.id===curT)||TEN.find(x=>x.on)||TEN[0];if(!t){if(location.hash!=='#tenant')location.hash='tenant';else render();return}ownerIn=true;this.useTenant(t.id)}else{if(staff&&staff.t)this.useTenant(staff.t);t=TEN.find(x=>x.id===curT)}const w=t&&t.slug?t.slug:'beranda';if(location.hash!=='#'+w)location.hash=w;else render()},
 applyCustomerOrder(o){const T=tables.find(t=>t.n===o.t);(o.items||[]).forEach(([n,q])=>{const m=menu.find(x=>x.n===n);if(!m)return;Object.entries(rOf(m)).forEach(([k,v])=>{if(stock[k])stock[k].q-=v*q});if(T&&T.st!=='free'){T.fb=T.fb||[];const ex=T.fb.find(x=>x[0]===m.n);ex?ex[1]+=q:T.fb.push([m.n,q,m.p])}});saveT()},
 resetCloud(){putA(TEN,[]);putA(ACCS,[]);putA(INV,[]);Object.keys(tStore).forEach(k=>delete tStore[k]);[ORDS,OPX,STADJ,tNotif,SALES,SKHIST,SHIFTS,REFS].forEach(o=>Object.keys(o).forEach(k=>delete o[k]));curT=''},
 pickFirstTenant(){if(TEN.some(t=>t.id===curT)||!TEN.length)return;const on=TEN.filter(x=>x.on),L=on.length?on:TEN;let pk='';try{pk=localStorage.getItem('cm_pick_t')||''}catch(_){}
  const nat=!!(window.__CM_TEST_NATIVE||window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform());
  const h0=decodeURIComponent(location.hash.slice(1)),bs=TEN.filter(x=>x.slug&&(h0===x.slug||h0.startsWith(x.slug+'-'))).sort((a,b)=>b.slug.length-a.slug.length)[0];const t=bs||L.find(x=>x.id===pk)||L[0];this.useTenant(t.id);if(bs)return;
  if(nat&&!window.APP_TENANT&&L.length>1&&!L.some(x=>x.id===pk))setTimeout(()=>pickCafeDlg(L),400)}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-lgo]');if(!b)return;closeDlg();const x=document.querySelector(`[data-tedit="${b.dataset.lgo}"]`);x&&x.click()});
function pickCafeDlg(L){openDlg(`<h2>Pilih cafe</h2><p style="margin:0 0 10px">Aplikasi ini dipakai beberapa cafe. Pilih cafe yang mau dibuka.</p>${L.map(t=>`<button type="button" class="btn ghost" style="display:block;width:100%;margin:6px 0;text-align:left" data-pickt="${xe(t.id)}">${xe(t.n||t.slug)}</button>`).join('')}`)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-pickt]');if(!b)return;const t=TEN.find(x=>x.id===b.dataset.pickt);if(!t)return;try{localStorage.setItem('cm_pick_t',t.id)}catch(_){}closeDlg();BR.useTenant(t.id);location.hash='#'+t.slug;rerender()});
// ---------- QRIS dinamis (Midtrans) ----------
// Kasir menekan "Buat QR", server membuat QR sesuai nominal tagihan. Aplikasi menanyakan status tiap 3 detik;
// begitu Midtrans mengabarkan lunas, pembayaran diproses otomatis (struk + catatan penjualan + meja kosong).
// Server Key tiap cafe disimpan terenkripsi di server, aplikasi tidak pernah memegangnya.
const qzCfg={};let qz=null,qzTimer=null,qzMsg='';
const QZ_SIM='https://simulator.sandbox.midtrans.com/v2/qris/index';
const qzKasir=()=>['owner','admin','spv','user'].includes(role());
function qzLoad(tid,force){if(!CLOUD||!tid||!qzKasir())return;if(qzCfg[tid]&&!force)return;qzCfg[tid]={loading:true};CMB.qrisCfg(tid).then(c=>{qzCfg[tid]=c;rerender()}).catch(err=>{qzCfg[tid]={on:false,err:err.message};rerender()})}
const qzAuto=()=>{if(!CLOUD)return false;const c=qzCfg[curT];if(!c)qzLoad(curT);return !!(c&&c.on)};
const qzKey=idx=>selTable+'|'+idx;
function qzBox(amt,idx){
 if(!CLOUD)return `<div class="row" style="align-items:center">${QR}<p style="flex:1;margin:0">Mode demo. Di aplikasi asli, QR berisi nominal ${rp(amt)} dan status lunas masuk otomatis.</p></div>`;
 qzLoad(curT);const c=qzCfg[curT];
 if(!c||c.loading)return '<p class="note" style="margin:0 0 8px">Memeriksa QRIS dinamis...</p>';
 if(!c.on){const img=qrisImg(),adm=['owner','admin'].includes(role());return `<div class="row" style="align-items:center">${img}<p style="flex:1;margin:0">${img?'QRIS statis cafe. Pelanggan mengetik nominal <b>'+rp(amt)+'</b> sendiri. Cek notifikasi dana masuk sebelum menekan Terima.':'<b>Gambar QRIS cafe belum diunggah</b> dan QRIS dinamis belum aktif, jadi belum ada QR yang bisa ditampilkan. '+(adm?'Buka <a href="#profilcafe">Profil cafe</a>: unggah gambar QRIS statis, atau isi Server Key Midtrans untuk QRIS dinamis.':'Minta admin cafe mengunggah gambar QRIS di menu Profil cafe.')}${c.err?'<br><small style="color:var(--mut)">Cek QRIS dinamis gagal: '+xe(c.err)+'</small>':''}</p></div>`}
 const k=qzKey(idx),cur=qz&&qz.key===k?qz:null;
 if(cur&&cur.busy)return '<p class="note" style="margin:0 0 8px">Membuat QR...</p>';
 if(cur&&cur.st==='pending'&&cur.amt!==amt)return `<p class="note" style="margin:0 0 8px">Tagihan berubah dari ${rp(cur.amt)} menjadi ${rp(amt)}. Batalkan QR lama, lalu buat QR baru.</p><button class="btn ghost" data-qzx="${idx}">Batalkan QR lama</button>`;
 if(cur&&cur.st==='pending'){const sb=!cur.production,ex=cur.exp?hhmm(Date.parse(cur.exp)):'';
  return `<div class="row" style="align-items:center;gap:14px"><div>${cur.qr?CMB.qrSvg(cur.qr,220):`<img src="${xe(cur.url)}" alt="QRIS ${rp(cur.amt)}" width="220" height="220" style="background:#fff;border-radius:10px;max-width:100%;height:auto">`}</div><div style="flex:1;min-width:180px"><b style="font-size:22px">${rp(cur.amt)}</b><p style="margin:6px 0">Minta pelanggan scan dengan m-banking atau e-wallet apa saja. Nominal sudah terisi.</p><p style="margin:6px 0"><span class="pill p-warn">Menunggu pembayaran</span>${ex?' <small style="color:var(--mut)">berlaku sampai '+ex+'</small>':''}</p>
  ${sb?`<p class="note" style="margin:6px 0">Mode uji coba (sandbox): uang tidak sungguhan. Untuk mencoba lunas, tekan Salin link QR, buka <a href="${QZ_SIM}" target="_blank" rel="noopener">simulator Midtrans</a>, tempel link-nya, lalu Pay.</p><button class="btn ghost" data-qzcopy="${idx}">Salin link QR</button> `:''}<button class="btn ghost" data-qzx="${idx}">Batalkan</button></div></div>`}
 const prev=cur&&cur.st&&cur.st!=='pending'?`<p class="note" style="margin:0 0 8px">${cur.st==='expired'?'QR sebelumnya kedaluwarsa.':cur.st==='canceled'?'QR sebelumnya dibatalkan.':'Pembayaran QR sebelumnya gagal.'}</p>`:'';
 return `${prev}${cur&&cur.err?`<p class="note" style="margin:0 0 8px;color:var(--red)">${xe(cur.err)}</p>`:''}<p style="margin:0 0 8px">QR berisi nominal ${rp(amt)}. Status lunas masuk otomatis, kasir tidak perlu cek mutasi.${c.production?'':' <span class="pill p-warn">Uji coba</span>'}</p><button class="btn red" data-qzmk="${idx}|${amt}">${prev?'Buat QR baru':'Buat QR'} ${rp(amt)}</button>`}
function qzPoll(){clearInterval(qzTimer);qzTimer=setInterval(()=>{if(!qz||qz.st!=='pending'){clearInterval(qzTimer);return}if(qz.inflight)return;qz.inflight=true;const me=qz;CMB.qrisStatus(me.tid,me.id).then(r=>{me.inflight=false;if(qz!==me)return;if(r.status!==me.st){me.st=r.status;if(r.status==='paid')qzPaid(me);else rerender()}}).catch(()=>{me.inflight=false})},3000)}
function qzPaid(z){const t=tables[z.tb];if(!t){qz=null;return}
 if(z.idx===''){receipt(t,'QRIS · '+z.id);recSale(t,'QRIS');freeTable(t);toast('QRIS '+rp(z.amt)+' lunas');qz=null;rerender();return}
 const i=+z.idx;if(selTable!==z.tb||!parts[i]){toast('QRIS '+rp(z.amt)+' lunas ('+t.n+'). Tandai manual di pisah tagihan.');qz=null;rerender();return}
 const S=spCalc(t,bill(t));Object.assign(parts[i],{paid:true,m:'QRIS',amt:z.amt,it:S.itxt[i]});qz=null;
 if(parts.every(p=>p.paid))spDone(t);else toast('Orang '+(i+1)+' lunas lewat QRIS');rerender()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-qzmk],[data-qzx],[data-qzcopy],[data-act="qzsave"],[data-act="qzdel"]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();const d=b.dataset;
 if(d.qzmk){const[idx,a]=d.qzmk.split('|'),amt=+a,t=tables[selTable];if(qz&&qz.st==='pending'&&qz.key!==qzKey(idx)){toast('Masih ada QR lain yang menunggu dibayar. Batalkan dulu.');return}qz={key:qzKey(idx),tb:selTable,idx,amt,tid:curT,busy:true};rerender();const z=qz;
  CMB.qrisCreate(curT,amt,t?t.n:'').then(r=>{if(qz!==z)return;Object.assign(z,{busy:false,id:r.id,qr:r.qr_string,url:r.qr_url,exp:r.expires_at,production:r.production,st:r.status});qzPoll();rerender()}).catch(err=>{if(qz!==z)return;z.busy=false;z.err=err.message;rerender()});return}
 if(d.qzx!=null){const z=qz;if(!z||!z.id){qz=null;rerender();return}CMB.qrisCancel(z.tid,z.id).then(r=>{if(r.status==='paid'){z.st='paid';qzPaid(z);return}z.st=r.status;rerender()}).catch(err=>toast(err.message));return}
 if(d.qzcopy!=null){const u=qz&&qz.url;if(!u)return;(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>toast('Link QR disalin')).catch(()=>{prompt('Salin link QR ini',u)});return}
 if(d.act==='qzsave'){const k=($('#qzK')||{}).value||'';if(!k.trim()){toast('Tempel Server Key dulu');return}b.disabled=true;qzMsg='Memeriksa kunci ke Midtrans...';rerender();CMB.qrisSetKey(curT,k.trim()).then(c=>{qzCfg[curT]=c;qzMsg='';toast(c.production?'QRIS dinamis aktif (uang asli)':'QRIS dinamis aktif (mode uji coba)');rerender()}).catch(err=>{qzMsg=err.message;rerender()});return}
 if(d.act==='qzdel'){CMB.qrisRemoveKey(curT).then(c=>{qzCfg[curT]=c;toast('QRIS dinamis dimatikan');rerender()}).catch(err=>toast(err.message));return}
},true);
let qzRecent={tid:'',L:null};
function qzCard(){if(!CLOUD||!['owner','admin'].includes(role()))return '';qzLoad(curT);const c=qzCfg[curT]||{loading:true};
 if(qzRecent.tid!==curT){qzRecent={tid:curT,L:null};CMB.qrisRecent(curT).then(L=>{if(qzRecent.tid===curT){qzRecent.L=L;rerender()}})}
 const ST={paid:['Lunas','p-ok'],pending:['Menunggu','p-warn'],expired:['Kedaluwarsa','p-bad'],canceled:['Dibatalkan','p-bad'],failed:['Gagal','p-bad']};
 return `<div class="card" style="max-width:640px;margin-top:16px"><h2>QRIS dinamis (Midtrans)</h2><p style="color:var(--mut);margin-top:0;font-size:14px">Kasir menampilkan QR yang sudah berisi total tagihan, dan status lunas masuk sendiri ke aplikasi. Uang masuk ke akun Midtrans cafe ini, lalu dicairkan ke rekening yang didaftarkan di Midtrans.</p>
 ${c.loading?'<p>Memeriksa...</p>':c.on?`<p><span class="pill p-ok">Aktif</span> ${c.production?'Uang asli (production)':'<b>Mode uji coba (sandbox)</b>'} · kunci <code>${xe(c.hint||'')}</code></p>`:'<p><span class="pill p-bad">Belum aktif</span></p>'}
 <label class="f"><span>${c.on?'Ganti Server Key':'Server Key Midtrans'}</span><input id="qzK" type="password" autocomplete="off" spellcheck="false" placeholder="SB-Mid-server-... atau Mid-server-..."></label>
 <p class="note" style="margin:0 0 8px">Ambil di dashboard.midtrans.com > Settings > Access Keys. Kunci diawali SB- untuk uji coba. Kunci disimpan terenkripsi di server dan tidak bisa dilihat lagi dari aplikasi.</p>
 ${qzMsg?`<p class="note" style="color:var(--red)">${xe(qzMsg)}</p>`:''}
 <div class="row" style="gap:8px"><button class="btn red" data-act="qzsave">Simpan kunci</button>${c.on?'<button class="btn ghost" data-act="qzdel">Matikan QRIS dinamis</button>':''}</div>
 ${qzRecent.L&&qzRecent.L.length?`<h2 style="margin-top:18px;font-size:17px">QRIS terakhir</h2>${qzRecent.L.slice(0,15).map(x=>`<div class="price"><span>${new Date(x.created_at).toLocaleString('id-ID',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})} · ${xe(x.ref||'-')}${x.production?'':' · uji coba'}</span><b>${rp(x.amount)} <span class="pill ${(ST[x.status]||ST.failed)[1]}">${(ST[x.status]||ST.failed)[0]}</span></b></div>`).join('')}`:''}</div>`}
{const _pc=V.profilcafe;V.profilcafe=()=>{const h=_pc();return h?h+qzCard():h}}
/* ===== Shift kas: buka shift dengan modal awal, tutup dengan hitung aktual, selisih, laporan ===== */
const SH_M=['QRIS','Debit','Transfer'],SH_PEC=[100000,50000,20000,10000,5000,2000,1000,500,200,100];
const SH_HINT={QRIS:'Total di dashboard QRIS',Debit:'Total settlement mesin EDC',Transfer:'Total masuk di mutasi rekening'};
// metode non-tunai yang dicocokkan di tutup shift: yang aktif, ditambah yang ada transaksinya di shift ini
const shMs=o=>SH_M.filter(m=>payL().includes(m)||(o&&o.pm&&o.pm[m])),shTn=o=>Math.round(+((o&&o.pm)||{}).Tunai||0),shKasH=(s,o)=>(+s.modal||0)+shTn(o);
const shOpen=()=>shOf(curT).find(s=>!s.tutup)||null;
const shNeed=()=>['user','spv','admin'].includes(role());
const shCan=()=>shNeed()||(role()==='owner'&&ownerIn);
const shWho=()=>staff?staff.nama:(role()==='owner'?'Owner':'-');
const shDT=ms=>new Date(ms).toLocaleString('id-ID',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
const shDur=(a,b)=>{const m=Math.max(0,Math.round((b-a)/MIN));return Math.floor(m/60)+' jam '+(m%60)+' menit'};
function shSum(s){const L=salesOf(curT).filter(x=>x.sh===s.id),o={n:L.length,tot:0,sewa:0,fb:0,sv:0,tax:0,dp:0,pm:{}};SH_M.forEach(m=>o.pm[m]=0);
 L.forEach(x=>{['tot','sewa','fb','sv','tax','dp'].forEach(k=>o[k]+=(+x[k]||0));const pm=x.pm||{[PAY_ALL.includes(x.m)?x.m:'Lainnya']:+x.tot||0};Object.entries(pm).forEach(([m,v])=>o.pm[m]=(o.pm[m]||0)+(+v||0))});
 const RF=rfOf(curT).filter(x=>x.st==='selesai'&&x.sh===s.id);o.rfn=RF.length;o.rf=0;o.rfm={};RF.forEach(x=>{o.rf+=+x.tot||0;['sewa','fb','sv','tax'].forEach(k=>o[k]-=(+x[k]||0));Object.entries(x.pm||{}).forEach(([m,v])=>{o.pm[m]=(o.pm[m]||0)-(+v||0);o.rfm[m]=(o.rfm[m]||0)+(+v||0)})});o.gross=o.tot;o.tot-=o.rf;return o}
const shSelCls=v=>v===0?'p-ok':v>0?'p-info':'p-bad';
const shSelTxt=v=>v===0?'Pas':(v>0?'Lebih ':'Kurang ')+rp(Math.abs(v));
const qzOn=()=>{try{return qzAuto()}catch(_){return false}};
/* kartu status shift di atas peta meja */
function shBar(){if(!shCan())return '';const s=shOpen();
 if(!s)return `<div class="card shbar off"><div><b>Shift kas belum dibuka</b><br><small>Buka shift dan isi modal awal sebelum menerima pembayaran.</small></div><button type="button" class="btn red" data-sh="opendlg">Buka shift</button></div>`;
 const o=shSum(s);return `<div class="card shbar"><div><b>Shift berjalan</b> · dibuka ${hhmm(s.buka)} oleh ${xe(s.by)}<br><small>Modal awal ${rp(s.modal)} · ${o.n} transaksi · ${rp(o.tot)}</small></div><div class="row" style="gap:8px"><a class="btn ghost" href="#refund" style="text-decoration:none">Refund${rfWait().length?' ('+rfWait().length+')':''}</a><a class="btn ghost" href="#shift" style="text-decoration:none">Laporan shift</a><button type="button" class="btn red" data-sh="closedlg">Tutup shift</button></div></div>`}
function shOpenDlg(){const prev=shOf(curT).find(s=>s.tutup),def=prev&&prev.act?(+prev.act.kas||0):0;
 openDlg(`<h2>Buka shift kas</h2><p style="margin-top:0">Kasir <b>${xe(shWho())}</b> · ${shDT(Date.now())}</p>
 <label class="f"><span>Modal awal kas (uang di laci)</span><input id="shModal" type="number" inputmode="numeric" min="0" step="500" value="${def}"></label>
 <p class="note" style="margin-top:-4px">Uang tunai di laci untuk kembalian atau kas kecil. Isi 0 kalau laci kosong.${prev?' Terisi dari kas fisik shift sebelumnya.':''}</p>
 <label class="f"><span>Catatan (tidak wajib)</span><input id="shNb" maxlength="120" placeholder="Contoh: shift malam"></label>
 <p class="note">Semua pembayaran di kasir setelah ini masuk ke shift ini sampai shift ditutup.</p>
 <div class="row"><button type="button" class="btn red" data-sh="open">Buka shift</button><button type="button" class="btn ghost" data-act="dlgx">Batal</button></div>`)}
function shCloseDlg(){const s=shOpen();if(!s){toast('Tidak ada shift yang sedang berjalan');return}const o=shSum(s),auto=qzOn(),run=tables.filter(t=>t.st==='play'||t.st==='bill');
 const row=m=>{const sys=o.pm[m]||0,lock=m==='QRIS'&&auto;return `<tr><td data-l="Metode"><b>${m}</b><br><small style="color:var(--mut)">${lock?'QRIS dinamis, dikonfirmasi Midtrans':SH_HINT[m]}</small></td><td class="n" data-l="Sistem">${rp(sys)}</td><td data-l="Aktual">${lock?`<b>${rp(sys)}</b><input type="hidden" id="shA_${m}" value="${sys}">`:`<input id="shA_${m}" class="shin" type="number" inputmode="numeric" min="0" placeholder="${sys}" value="${sys?'':0}" aria-label="Aktual ${m}">`}</td><td class="n" data-l="Selisih"><span id="shD_${m}">${lock||!sys?'<span class="pill p-ok">Pas</span>':'-'}</span></td></tr>`};
 openDlg(`<h2>Tutup shift kas</h2><p style="margin-top:0">Dibuka ${shDT(s.buka)} oleh ${xe(s.by)} · ${shDur(s.buka,Date.now())} · ${o.n} transaksi</p>
 <h3 class="shh">1. Cocokkan pembayaran non-tunai</h3><p class="note" style="margin-top:0">Isi jumlah yang benar-benar masuk menurut bukti (EDC, mutasi, dashboard QRIS). Angka sistem hanya sebagai pembanding.</p>
 <table class="t2 stack"><thead><tr><th>Metode</th><th class="n">Sistem</th><th>Aktual</th><th class="n">Selisih</th></tr></thead><tbody>${shMs(o).map(row).join('')}${shMs(o).length?'':'<tr><td colspan="4" style="color:var(--mut)">Tidak ada metode non-tunai yang aktif.</td></tr>'}${Object.keys(o.pm).filter(m=>!SH_M.includes(m)&&m!=='Tunai'&&o.pm[m]).map(m=>`<tr><td data-l="Metode">${xe(m)}</td><td class="n" data-l="Sistem">${rp(o.pm[m])}</td><td data-l="Aktual">-</td><td class="n" data-l="Selisih">-</td></tr>`).join('')}</tbody></table>
 <h3 class="shh">2. Hitung uang di laci</h3><p class="note" style="margin-top:0">Isi jumlah lembar atau keping per pecahan. ${shTn(o)||payL().includes('Tunai')?`Seharusnya sama dengan modal awal ${rp(s.modal)} + penjualan tunai bersih ${rp(shTn(o))} = <b>${rp(shKasH(s,o))}</b>.`:`Seharusnya sama dengan modal awal ${rp(s.modal)}, karena kasir tidak menerima tunai.`}</p>
 <div class="shpec">${SH_PEC.map(v=>`<label class="f"><span>${rp(v)}</span><input id="shP_${v}" class="shin" type="number" inputmode="numeric" min="0" placeholder="0"></label>`).join('')}</div>
 <div class="price"><span>Kas fisik dihitung</span><b id="shKas">${rp(0)}</b></div><div class="price"><span>Kas seharusnya (modal awal + tunai)</span><b>${rp(shKasH(s,o))}</b></div><div class="price"><span>Selisih kas (dihitung - seharusnya)</span><b id="shDK">-</b></div>
 <h3 class="shh">3. Selisih & catatan</h3><div class="price"><span>Total selisih shift</span><b class="total" id="shSel">-</b></div>
 <label class="f"><span id="shNL">Catatan</span><textarea id="shNote" rows="2" maxlength="300" placeholder="Wajib diisi kalau ada selisih. Contoh: EDC belum settlement"></textarea></label>
 ${run.length?`<p class="note">${run.length} meja masih berjalan (${run.map(t=>xe(t.n)).join(', ')}). Tagihannya masuk ke shift berikutnya saat dibayar.</p>`:''}
 <div class="row"><button type="button" class="btn red" data-sh="close">Tutup shift & buat laporan</button><button type="button" class="btn ghost" data-act="dlgx">Batal</button></div>`);shCalc()}
function shRead(){const s=shOpen();if(!s)return null;const o=shSum(s),act={},sel={};let tot=0,miss='';
 shMs(o).forEach(m=>{const el=$('#shA_'+m),v=el?el.value.trim():'';if(v===''){if(!miss)miss=m;sel[m]=null;return}act[m]=Math.max(0,Math.round(+v||0));sel[m]=act[m]-(o.pm[m]||0);tot+=sel[m]});
 const pec={};let kas=0;SH_PEC.forEach(v=>{const n=Math.max(0,Math.floor(+(($('#shP_'+v)||{}).value||0)));if(n){pec[v]=n;kas+=n*v}});act.kas=kas;act.kasH=shKasH(s,o);sel.kas=kas-act.kasH;tot+=sel.kas;
 return {s,o,act,sel,tot,pec,miss}}
function shCalc(){const r=shRead();if(!r)return;const pill=v=>`<span class="pill ${shSelCls(v)}">${shSelTxt(v)}</span>`;
 SH_M.forEach(m=>{const el=$('#shD_'+m);if(el)el.innerHTML=r.sel[m]==null?'-':pill(r.sel[m])});
 $('#shKas').textContent=rp(r.act.kas);$('#shDK').innerHTML=pill(r.sel.kas);$('#shSel').innerHTML=r.miss?'Isi semua metode dulu':pill(r.tot);
 const nl=$('#shNL');if(nl)nl.textContent=r.tot||SH_M.some(m=>r.sel[m])||r.sel.kas?'Catatan selisih (wajib)':'Catatan (tidak wajib)'}
function shClose(){const r=shRead();if(!r)return;if(r.miss){toast('Isi jumlah aktual '+r.miss+' (isi 0 kalau tidak ada)');$('#shA_'+r.miss).focus();return}
 const note=$('#shNote').value.trim(),any=SH_M.some(m=>r.sel[m])||r.sel.kas;if(any&&note.length<3){toast('Ada selisih. Tulis catatan penyebabnya dulu.');$('#shNote').focus();return}
 const s=r.s;Object.assign(s,{tutup:Date.now(),cby:shWho(),sys:r.o,act:r.act,sel:r.sel,selT:r.tot,pec:r.pec,note,meja:tables.filter(t=>t.st==='play'||t.st==='bill').map(t=>t.n)});
 toast('Shift ditutup'+(r.tot?', selisih: '+shSelTxt(r.tot):', semua pas'));shRep(s.id)}
/* laporan satu shift (format struk 58 mm) */
function shRep(id){const s=shOf(curT).find(x=>x.id===id);if(!s)return;const o=s.tutup?s.sys:shSum(s),L=(a,v)=>`<div class="rl"><span>${a}</span><span>${v}</span></div>`,hr='<div class="hr"></div>',t=tOf(curT)||{};
 openDlg(`<h2>Laporan shift ${s.tutup?'':'(berjalan)'}</h2><div class="rcpt"><div style="text-align:center"><b>${xe((t.n||'CAFE MAHJONG').toUpperCase())}</b><br>LAPORAN SHIFT KAS<br>${xe(s.id)}</div>${hr}
 ${L('Buka',shDT(s.buka))}${L('Oleh',xe(s.by))}${s.tutup?L('Tutup',shDT(s.tutup))+L('Oleh',xe(s.cby||'-'))+L('Lama shift',shDur(s.buka,s.tutup)):''}${s.nb?L('Catatan buka',xe(s.nb)):''}${hr}
 ${L('Transaksi',o.n)}${L('Sewa meja',rp(o.sewa))}${L('F&B',rp(o.fb))}${L('Service',rp(o.sv))}${L('PB1',rp(o.tax))}${o.dp?L('DP booking dipotong','-'+rp(o.dp)):''}${o.rfn?L('Diterima sebelum refund',rp(o.gross))+L('Refund ('+o.rfn+')','-'+rp(o.rf))+Object.entries(o.rfm||{}).map(([m,v])=>L('&nbsp; refund '+xe(m),'-'+rp(v))).join(''):''}${L('<b>Total diterima</b>','<b>'+rp(o.tot)+'</b>')}${hr}
 ${Object.entries(o.pm).filter(([m,v])=>v||shMs(o).includes(m)).map(([m,v])=>L(xe(m)+' sistem',rp(v))+(s.act&&s.act[m]!=null?L('&nbsp; aktual',rp(s.act[m]))+L('&nbsp; selisih',shSelTxt(s.sel[m])):'')).join('')}${hr}
 ${L('Modal awal kas',rp(s.modal))}${shTn(o)?L('Tunai bersih',rp(shTn(o)))+L('Kas seharusnya',rp(s.act&&s.act.kasH!=null?s.act.kasH:shKasH(s,o))):''}${s.act?L('Kas fisik dihitung',rp(s.act.kas))+L('Selisih kas',shSelTxt(s.sel.kas)):''}
 ${s.tutup?hr+L('<b>TOTAL SELISIH</b>','<b>'+shSelTxt(s.selT)+'</b>')+(s.note?L('Catatan',xe(s.note)):'')+(s.meja&&s.meja.length?L('Pindah ke shift berikut',xe(s.meja.join(', '))):''):''}</div>
 <div class="row" style="margin-top:14px"><button class="btn" data-act="print">Cetak ke printer thermal 58 mm</button><button type="button" class="btn ghost" data-shx="${xe(s.id)}">Excel</button><button type="button" class="btn ghost" data-act="dlgx">Tutup</button></div>`)}
function shXl(ids){const S=shOf(curT).filter(s=>ids.includes(s.id)),t=tOf(curT)||{};if(!S.length){toast('Tidak ada shift untuk di-export');return}
 const H=['No','ID shift','Buka','Dibuka oleh','Tutup','Ditutup oleh','Transaksi','Refund','Total diterima (setelah refund)','Modal awal',...SH_M.flatMap(m=>[m+' sistem',m+' aktual',m+' selisih']),'Tunai sistem','Kas seharusnya','Kas fisik','Selisih kas','Total selisih','Catatan'];
 const rows=[H,...S.map((s,i)=>{const o=s.tutup?s.sys:shSum(s),a=s.act||{},e=s.sel||{};return [i+1,s.id,shDT(s.buka),s.by,s.tutup?shDT(s.tutup):'Berjalan',s.cby||'',o.n,o.rf||0,o.tot,s.modal,...SH_M.flatMap(m=>[o.pm[m]||0,a[m]??'',e[m]??'']),shTn(o),a.kasH??((+s.modal||0)+shTn(o)),a.kas??'',e.kas??'',s.selT??'',s.note||''] })];
 const tr=S.flatMap(s=>salesOf(curT).filter(x=>x.sh===s.id).map(x=>[s.id,new Date(x.at).toLocaleString('id-ID'),x.id,x.t,x.m,x.tot,x.by||'']));
 const rfS=rfOf(curT).filter(x=>x.st==='selesai'&&ids.includes(x.sh));dl(makeXlsx([{name:'Shift',rows,w:[5,16,20,16,20,16,10,12,14,12,...SH_M.flatMap(()=>[12,12,12]),12,14,12,12,12,40]},{name:'Transaksi',rows:[['ID shift','Waktu','No transaksi','Meja','Metode','Total','Kasir'],...tr],w:[16,20,16,10,26,12,16]},...(rfS.length?[{name:'Refund',rows:rfRows(rfS),w:[12,7,16,16,10,14,10,12,12,10,10,13,10,22,40,16,16,10,40]}]:[])]),'shift-'+(t.slug||'cafe')+'-'+(S.length===1?S[0].id:DMY().replace(/\//g,'-'))+'.xlsx')}
let shP='7';
V.shift=()=>{const s=shOpen(),now=Date.now(),lim={'7':7,'30':30,all:1e5}[shP],L=shOf(curT).filter(x=>x.tutup&&now-x.buka<=lim*864e5),sumSel=L.reduce((a,x)=>a+(+x.selT||0),0),o=s?shSum(s):null;
 return `<h1>Shift kas <span class="code">K-05</span></h1><p class="sub">Buka shift dengan modal awal, tutup dengan menghitung uang dan bukti pembayaran, lalu lihat selisihnya per kasir.</p>
 <div class="card" style="margin-bottom:16px">${s?`<div class="row" style="justify-content:space-between;align-items:start"><div><h2 style="margin:0">Shift berjalan <span class="pill p-ok">Buka</span></h2><p style="margin:6px 0 0;color:var(--mut)">Dibuka ${shDT(s.buka)} oleh ${xe(s.by)} · ${shDur(s.buka,now)}</p></div>${shCan()?`<button type="button" class="btn red" data-sh="closedlg">Tutup shift</button>`:''}</div>
  <div class="kpis" style="margin-top:12px"><div class="card kpi"><div class="l">Modal awal</div><div class="v"><small>Rp</small>${Math.round(s.modal).toLocaleString('id-ID')}</div></div><div class="card kpi"><div class="l">Transaksi</div><div class="v">${o.n}</div></div><div class="card kpi"><div class="l">Total diterima</div><div class="v"><small>Rp</small>${Math.round(o.tot).toLocaleString('id-ID')}</div><div class="d" style="color:var(--mut)">${PAY_ALL.filter(m=>payL().includes(m)||o.pm[m]).map(m=>m+' '+rp(o.pm[m]||0)).join(' · ')}</div></div></div>
  <button type="button" class="btn ghost" style="margin-top:10px" data-shr="${xe(s.id)}">Lihat laporan sementara</button>`
 :`<div class="row" style="justify-content:space-between;align-items:center"><div><h2 style="margin:0">Tidak ada shift berjalan</h2><p style="margin:6px 0 0;color:var(--mut)">Pembayaran di kasir terkunci sampai shift dibuka.</p></div>${shCan()?'<button type="button" class="btn red" data-sh="opendlg">Buka shift</button>':''}</div>`}</div>
 <div class="card"><div class="row" style="justify-content:space-between;align-items:center"><h2 style="margin:0">Riwayat shift</h2><div class="row" style="gap:8px"><div class="tabs" style="margin:0">${[['7','7 hari'],['30','30 hari'],['all','Semua']].map(([k,l])=>`<button type="button" class="cat ${shP===k?'on':''}" data-shp="${k}">${l}</button>`).join('')}</div><button type="button" class="btn ghost" data-shxa="1">Export Excel</button></div></div>
 ${L.length?`<p style="margin:10px 0 0;color:var(--mut)">${L.length} shift · total selisih <span class="pill ${shSelCls(sumSel)}">${shSelTxt(sumSel)}</span></p>
 <table class="t2 stack" style="margin-top:10px"><thead><tr><th>Buka</th><th>Kasir</th><th>Lama</th><th class="n">Transaksi</th><th class="n">Diterima</th><th class="n">Selisih</th><th></th></tr></thead><tbody>${L.map(x=>`<tr><td data-l="Buka">${shDT(x.buka)}</td><td data-l="Kasir">${xe(x.by)}${x.cby&&x.cby!==x.by?' → '+xe(x.cby):''}</td><td data-l="Lama">${shDur(x.buka,x.tutup)}</td><td class="n" data-l="Transaksi">${x.sys?x.sys.n:0}</td><td class="n" data-l="Diterima">${rp(x.sys?x.sys.tot:0)}</td><td class="n" data-l="Selisih"><span class="pill ${shSelCls(+x.selT||0)}">${shSelTxt(+x.selT||0)}</span>${x.note?`<br><small style="color:var(--mut)">${xe(x.note)}</small>`:''}</td><td><button type="button" class="btn ghost" data-shr="${xe(x.id)}">Lihat</button></td></tr>`).join('')}</tbody></table>`
 :'<p style="color:var(--mut);margin:10px 0 0">Belum ada shift yang ditutup di periode ini.</p>'}</div>`};
{const _vk=V.kasir;V.kasir=()=>{const h=_vk(),b=shBar();if(!b)return h;const i=h.indexOf('</p>');return i<0?b+h:h.slice(0,i+4)+b+h.slice(i+4)}}
/* tombol shift; pembayaran dikunci selama shift belum dibuka */
document.addEventListener('click',e=>{const b=e.target.closest('[data-sh],[data-shr],[data-shx],[data-shxa],[data-shp],[data-act="paynow"],[data-pp],[data-qzmk]');if(!b)return;const d=b.dataset;
 if(d.act==='paynow'||d.pp!=null||d.qzmk!=null){if(shNeed()&&!shOpen()){e.preventDefault();e.stopImmediatePropagation();toast('Buka shift kas dulu sebelum menerima pembayaran');shOpenDlg()}return}
 e.preventDefault();e.stopImmediatePropagation();
 if(d.sh==='opendlg'){if(shOpen()){toast('Shift sudah dibuka');rerender();return}shOpenDlg()}
 else if(d.sh==='open'){if(shOpen()){closeDlg();rerender();return}const v=+$('#shModal').value;if(!(v>=0)||$('#shModal').value===''){toast('Isi modal awal kas (boleh 0)');return}const now=Date.now();
  shOf(curT).unshift({id:'SH-'+now.toString(36).toUpperCase()+Math.floor(Math.random()*36).toString(36).toUpperCase(),buka:now,by:shWho(),uid:staff?staff.id:'',modal:Math.round(v),nb:$('#shNb').value.trim().slice(0,120),tutup:null});
  closeDlg();toast('Shift dibuka dengan modal '+rp(v));rerender()}
 else if(d.sh==='closedlg')shCloseDlg();
 else if(d.sh==='close'){shClose();rerender()}
 else if(d.shr)shRep(d.shr);
 else if(d.shx)shXl([d.shx]);
 else if(d.shxa){const now=Date.now(),lim={'7':7,'30':30,all:1e5}[shP];shXl(shOf(curT).filter(x=>now-x.buka<=lim*864e5).map(x=>x.id))}
 else if(d.shp){shP=d.shp;rerender()}},true);
document.addEventListener('input',e=>{const t=e.target;if(t&&t.classList&&t.classList.contains('shin'))shCalc()});
/* ===== Refund: pengembalian dana transaksi lunas (penuh, per item, per orang di pisah tagihan), persetujuan, struk 58 mm, laporan ===== */
const RF_WHY=['Pesanan salah','Makanan atau minuman bermasalah','Pesanan tidak datang','Meja atau fasilitas bermasalah','Salah tagih atau kelebihan bayar','Pelanggan batal','Lainnya'];
const RF_K=['sewa','fb','sv','tax'];
const rfCanOk=()=>['admin','spv','owner'].includes(role());
const rfLive=x=>x.st!=='ditolak';
const rfOfSale=id=>rfOf(curT).filter(x=>x.sale===id&&rfLive(x));
const rfWait=()=>rfOf(curT).filter(x=>x.st==='menunggu');
const rfFin=R=>rfOf(curT).filter(x=>x.st==='selesai'&&x.d>=R.s&&x.d<=R.e);
const rfSaleOf=id=>salesOf(curT).find(x=>x.id===id);
const rfPm=x=>x.pm&&Object.keys(x.pm).length?x.pm:{[x.m||'Lainnya']:+x.tot||0};
const rfWhoTxt=(x,r)=>r.who==null?'':'Orang '+(r.who+1)+(x&&x.ps&&x.ps[r.who]?' · '+x.ps[r.who].m:'');
const rfItemsTxt=it=>(it||[]).map(([n,q])=>q+'x '+n).join(', ');
function rfBadge(x){const L=rfOfSale(x.id);if(!L.length)return '';const ok=L.filter(r=>r.st==='selesai').reduce((a,r)=>a+(+r.tot||0),0),w=L.some(r=>r.st==='menunggu');
 return `<br><span class="pill ${ok>=x.tot?'p-bad':'p-info'}">${ok>=x.tot?'Refund penuh':ok?'Refund '+rp(ok):''}${w?(ok?' + ':'')+'Refund menunggu':''}</span>`}
/* nilai yang dibayar satu cakupan: seluruh transaksi (who=null) atau satu orang di pisah tagihan */
function rfBase(x,who){const fbG=(x.items||[]).reduce((a,[,q,p])=>a+q*p,0);
 if(who==null||!x.ps||!x.ps[who]){const tot=+x.tot||0,fb=+x.fb||0,sv=+x.sv||0,tax=+x.tax||0;return {tot,pm:{...rfPm(x)},items:(x.items||[]).map(([n,q,p])=>[n,q,p]),fb,sv,tax,sewa:tot-fb-sv-tax,fbG}}
 const P=x.ps[who],tot=+P.amt||0,g=(P.fb||[]).reduce((a,[,q,p])=>a+q*p,0),fb=fbG?Math.round((+x.fb||0)*g/fbG):0,xx=+P.x||0,st=(+x.sv||0)+(+x.tax||0),sv=st?Math.round(xx*(+x.sv||0)/st):0,tax=xx-sv;
 return {tot,pm:{[P.m]:tot},items:(P.fb||[]).map(([n,q,p])=>[n,q,p]),fb,sv,tax,sewa:tot-fb-sv-tax,fbG:g}}
/* sisa yang masih bisa di-refund */
function rfLeft(x,who,skip){const B=rfBase(x,who),L=rfOfSale(x.id).filter(r=>r.id!==skip&&(who==null||r.who===who||r.who==null)),o={...B,pm:{...B.pm},items:B.items.map(i=>i.slice())};
 L.forEach(r=>{o.tot-=+r.tot||0;RF_K.forEach(k=>o[k]-=(+r[k]||0));Object.entries(r.pm||{}).forEach(([m,v])=>{if(o.pm[m]!=null)o.pm[m]-=+v||0});(r.items||[]).forEach(([n,q])=>{const it=o.items.find(i=>i[0]===n);if(it)it[1]-=q})});
 o.items=o.items.filter(i=>i[1]>0);Object.keys(o.pm).forEach(m=>{if(o.pm[m]<=0)delete o.pm[m]});o.n=L.length;return o}
const rfCogs=(x,its,skip)=>{const used=rfOfSale(x.id).filter(r=>r.id!==skip).reduce((a,r)=>a+(+r.cogs||0),0),c=Math.round(its.filter(i=>i[3]).reduce((a,[n,q])=>{const m=menu.find(y=>y.n===n);return a+(m?hpp(m)*q:0)},0));return Math.max(0,Math.min(c,(+x.cogs||0)-used))};
let rfS=null,rfQ='',rfP='7';
function rfDlg(id){const x=rfSaleOf(id);if(!x){toast('Transaksi tidak ditemukan');return}if(x.pk){toast('Refund paket jam lewat menu Jual paket jam (saldo member ikut dihapus)');return}
 const P=x.ps&&x.ps.length?x.ps:null,L=rfOfSale(x.id);if(!rfS||rfS.sale!==id)rfS={sale:id,who:P?(L.length?0:-1):-1,mode:'penuh',sel:{},stk:{},sewa:false,m:'',cat:'',note:'',stkAll:false};
 if(P&&L.some(r=>r.who==null)){toast('Transaksi ini sudah di-refund semua');return}
 const who=rfS.who<0?null:rfS.who,K=rfLeft(x,who),t=tOf(curT)||{};if(!rfS.m||!K.pm[rfS.m])rfS.m=Object.entries(K.pm).sort((a,b)=>b[1]-a[1]).map(e=>e[0])[0]||'';
 const opt=(v,l,on)=>`<option value="${xe(v)}" ${on?'selected':''}>${xe(l)}</option>`;
 const whoSel=P?`<label class="f"><span>Refund untuk</span><select id="rfWho">${L.length?'':opt(-1,'Semua orang ('+rp(x.tot)+')',rfS.who<0)}${P.map((p,i)=>{const k=rfLeft(x,i);return opt(i,'Orang '+(i+1)+' · '+p.m+' · sisa '+rp(Math.max(0,k.tot)),rfS.who===i)}).join('')}</select></label>`:'';
 const done=K.tot<=0;
 openDlg(`<h2>Refund transaksi</h2><p style="margin-top:0">${xe(x.id)} · ${xe(x.t)} · ${shDT(x.at)}<br><small style="color:var(--mut)">${xe(x.m)} · dibayar ${rp(x.tot)}${L.length?' · sudah ada '+L.length+' refund':''}</small></p>
 ${whoSel}${done?'<div class="shlock"><b>Sudah di-refund semua</b><p style="margin:4px 0 0">Tidak ada sisa pembayaran yang bisa dikembalikan.</p></div><div class="row" style="margin-top:12px"><button type="button" class="btn ghost" data-act="dlgx">Tutup</button></div>':`
 <div class="cats" style="margin:6px 0 10px"><button type="button" class="cat ${rfS.mode==='penuh'?'on':''}" data-rfmode="penuh">Refund penuh</button><button type="button" class="cat ${rfS.mode==='item'?'on':''}" data-rfmode="item" ${rfS.who<0&&P?'disabled':''}>Pilih item</button></div>
 ${rfS.mode==='penuh'?`<div class="part"><small>Dikembalikan semua sisa pembayaran${who!=null?' orang '+(who+1):''}: sewa meja${K.items.length?', '+xe(rfItemsTxt(K.items)):''}, service, dan PB1.${(x.dp||0)&&who==null?' DP booking '+rp(x.dp)+' tidak ikut (diatur di booking).':''}</small></div>
  ${K.items.length?`<label class="cbl" style="margin-top:8px"><input type="checkbox" id="rfStkAll" ${rfS.stkAll?'checked':''}> <span style="flex:1">F&B belum diolah, kembalikan bahan resep ke stok</span></label>`:''}`
 :`${K.items.length?`<table class="t2"><thead><tr><th>Item</th><th class="n">Sisa</th><th>Refund</th><th>Belum diolah</th></tr></thead><tbody>${K.items.map(([n,q,p],j)=>`<tr><td>${xe(n)}<br><small style="color:var(--mut)">${rp(p)}</small></td><td class="n">${q}</td><td><input class="rfin" id="rfQ_${j}" data-n="${xe(n)}" type="number" inputmode="numeric" min="0" max="${q}" value="${rfS.sel[n]||0}" style="width:70px" aria-label="Jumlah refund ${xe(n)}"></td><td><input type="checkbox" class="rfin" id="rfK_${j}" data-n="${xe(n)}" ${rfS.stk[n]?'checked':''} style="width:auto" aria-label="${xe(n)} belum diolah"></td></tr>`).join('')}</tbody></table><p class="note" style="margin-top:4px">Centang <b>Belum diolah</b> kalau item belum dibuat dapur, supaya bahan resepnya dikembalikan ke stok.</p>`:'<p class="note">Tidak ada item F&B yang tersisa.</p>'}
  ${K.sewa>0?`<label class="cbl"><input type="checkbox" id="rfSewa" class="rfin" ${rfS.sewa?'checked':''}> <span style="flex:1">Kembalikan juga sewa meja (sisa ${rp(K.sewa)})</span></label>`:''}
  ${Object.keys(K.pm).length>1?`<label class="f"><span>Dikembalikan lewat</span><select id="rfM" class="rfin">${Object.entries(K.pm).map(([m,v])=>opt(m,m+' (sisa '+rp(v)+')',rfS.m===m)).join('')}</select></label>`:''}`}
 <label class="f"><span>Alasan refund (wajib)</span><select id="rfCat"><option value="">Pilih alasan</option>${RF_WHY.map(w=>opt(w,w,rfS.cat===w)).join('')}</select></label>
 <label class="f"><span id="rfNL">${rfS.cat==='Lainnya'?'Keterangan (wajib)':'Keterangan (tidak wajib)'}</span><textarea id="rfNote" rows="2" maxlength="200" placeholder="Contoh: kopi tumpah sebelum diminum">${xe(rfS.note)}</textarea></label>
 <div class="price"><span>Metode pengembalian</span><b id="rfMT">-</b></div><div class="price"><span><b>Total refund</b></span><b class="total" id="rfTot">-</b></div>
 <p class="note">${rfCanOk()?'Refund langsung diproses: omzet dan laporan shift berkurang, lalu struk refund dicetak.':'Kasir mengajukan refund dulu. Supervisor atau admin menyetujui di menu <b>Refund</b>, baru uang dikembalikan.'} Uang dikembalikan ke pelanggan secara manual sesuai metodenya (misalnya transfer balik), bukan otomatis lewat Midtrans.</p>
 <div class="row"><button type="button" class="btn red" data-rf="save">${rfCanOk()?'Proses refund':'Ajukan refund'}</button><button type="button" class="btn ghost" data-act="dlgx">Batal</button></div>`}`);rfCalcUI()}
function rfRead(){if(!rfS)return;const q=s=>$(s);if(q('#rfCat'))rfS.cat=q('#rfCat').value;if(q('#rfNote'))rfS.note=q('#rfNote').value;if(q('#rfStkAll'))rfS.stkAll=q('#rfStkAll').checked;if(q('#rfSewa'))rfS.sewa=q('#rfSewa').checked;if(q('#rfM'))rfS.m=q('#rfM').value;
 document.querySelectorAll('#dlg input[id^="rfQ_"]').forEach(e=>{rfS.sel[e.dataset.n]=Math.max(0,Math.floor(+e.value||0))});document.querySelectorAll('#dlg input[id^="rfK_"]').forEach(e=>{rfS.stk[e.dataset.n]=e.checked})}
/* hitung refund dari pilihan di dialog */
function rfBuild(){rfRead();const x=rfSaleOf(rfS.sale);if(!x)return {err:'Transaksi tidak ditemukan'};const who=rfS.who<0?null:rfS.who,K=rfLeft(x,who);if(K.tot<=0)return {err:'Sudah di-refund semua'};
 if(rfS.mode==='penuh'){const items=K.items.map(([n,q,p])=>[n,q,p,rfS.stkAll?1:0]);return {x,who,jenis:'penuh',items,sewa:K.sewa,fb:K.fb,sv:K.sv,tax:K.tax,tot:K.tot,pm:{...K.pm},cogs:rfCogs(x,items)}}
 const items=[];for(const [n,q,p] of K.items){const v=rfS.sel[n]||0;if(v>q)return {err:'Jumlah '+n+' melebihi sisa ('+q+')'};if(v>0)items.push([n,v,p,rfS.stk[n]?1:0])}
 if(!items.length&&!rfS.sewa)return {err:'Pilih item atau sewa meja yang di-refund'};
 const B=rfBase(x,who),g=items.reduce((a,[,q,p])=>a+q*p,0),fb=Math.min(K.fb,B.fbG?Math.round(g*B.fb/B.fbG):0),sewa=rfS.sewa?K.sewa:0,base=(+x.sewa||0)+(+x.fb||0),
  sv=Math.min(K.sv,base?Math.round((fb+sewa)*(+x.sv||0)/base):0),tax=Math.min(K.tax,base?Math.round((fb+sewa)*(+x.tax||0)/base):0);
 const allIt=items.length===K.items.length&&items.every(([n,q])=>K.items.find(i=>i[0]===n)[1]===q);
 if(allIt&&(rfS.sewa||K.sewa<=0))return {x,who,jenis:'penuh',items,sewa:K.sewa,fb:K.fb,sv:K.sv,tax:K.tax,tot:K.tot,pm:{...K.pm},cogs:rfCogs(x,items)};
 const tot=sewa+fb+sv+tax,m=rfS.m||Object.keys(K.pm)[0];if(tot<=0)return {err:'Nilai refund 0'};
 if(tot>K.tot)return {err:'Melebihi sisa pembayaran '+rp(K.tot)};if(!K.pm[m]||tot>K.pm[m])return {err:'Melebihi sisa pembayaran '+m+' '+rp(K.pm[m]||0)};
 return {x,who,jenis:'item',items,sewa,fb,sv,tax,tot,pm:{[m]:tot},cogs:rfCogs(x,items)}}
function rfCalcUI(){const a=$('#rfTot');if(!a)return;const r=rfBuild();a.textContent=r.err?r.err:rp(r.tot);$('#rfMT').textContent=r.err?'-':Object.entries(r.pm).map(([m,v])=>m+' '+rp(v)).join(' · ');const nl=$('#rfNL');if(nl)nl.textContent=rfS.cat==='Lainnya'?'Keterangan (wajib)':'Keterangan (tidak wajib)'}
const rfWhoMe=()=>staff?staff.nama:(role()==='owner'?'Owner':'-');
/* kembalikan bahan resep ke stok untuk item yang belum diolah */
function rfStock(r){const out=[];(r.items||[]).filter(i=>i[3]).forEach(([n,q])=>{const m=menu.find(y=>y.n===n);if(!m)return;Object.entries(rOf(m)).forEach(([k,v])=>{if(!stock[k])return;stock[k].q+=v*q;stAdj(k,v*q,'Refund '+r.id+': '+q+'x '+n+' belum diolah');out.push(k)})});return out.length}
function rfFinish(r){const sh=shOpen(),now=Date.now();Object.assign(r,{st:'selesai',d:dKey(now),ok:{at:now,by:rfWhoMe(),uid:staff?staff.id:'',role:role()},...(sh?{sh:sh.id}:{})});
 const n=rfStock(r);poOnRefund(r);(r.hist=r.hist||[]).push(shDT(now)+' · '+rfWhoMe()+' ('+(RL[role()]||role())+') '+(r.by===rfWhoMe()&&r.at>now-5000?'memproses':'menyetujui')+' refund '+rp(r.tot)+(n?', bahan dikembalikan ke stok':'')+(sh?'':', tanpa shift berjalan'));return n}
function rfSave(){const r=rfBuild();if(r.err){toast(r.err);return}const cat=rfS.cat,note=rfS.note.trim();if(!cat){toast('Pilih alasan refund dulu');$('#rfCat').focus();return}if(cat==='Lainnya'&&note.length<5){toast('Tulis keterangan alasan refund (minimal 5 huruf)');$('#rfNote').focus();return}
 const ok=rfCanOk();if(ok&&shNeed()&&!shOpen()){toast('Buka shift kas dulu supaya refund masuk laporan shift');closeDlg();shOpenDlg();return}
 const now=Date.now(),x=r.x,rec={id:'RF-'+now.toString(36).toUpperCase()+Math.floor(Math.random()*36).toString(36).toUpperCase(),sale:x.id,t:x.t,trAt:x.at,who:r.who,jenis:r.jenis,items:r.items,sewa:r.sewa,fb:r.fb,sv:r.sv,tax:r.tax,tot:r.tot,pm:r.pm,cogs:r.cogs,stk:r.items.some(i=>i[3])?1:0,why:cat+(note?': '+note:''),at:now,by:rfWhoMe(),uid:staff?staff.id:'',role:role(),st:'menunggu',hist:[shDT(now)+' · '+rfWhoMe()+' ('+(RL[role()]||role())+') '+(ok?'membuat':'mengajukan')+' refund '+rp(r.tot)+' · '+cat+(note?': '+note:'')]};
 rfOf(curT).unshift(rec);rfS=null;if(ok){rfFinish(rec);toast('Refund '+rp(rec.tot)+' diproses');rfRcpt(rec.id)}else{closeDlg();toast('Refund diajukan, menunggu persetujuan supervisor atau admin')}rerender()}
function rfApprove(id){if(!rfCanOk()){toast('Hanya supervisor atau admin yang bisa menyetujui refund');return}const r=rfOf(curT).find(x=>x.id===id);if(!r||r.st!=='menunggu')return;const x=rfSaleOf(r.sale);
 if(x){const K=rfLeft(x,r.who,r.id);if(r.tot>K.tot){toast('Refund melebihi sisa pembayaran transaksi ('+rp(Math.max(0,K.tot))+'). Tolak pengajuan ini.');return}}
 if(shNeed()&&!shOpen()){toast('Buka shift kas dulu supaya refund masuk laporan shift');shOpenDlg();return}
 if(x)r.cogs=rfCogs(x,r.items||[],r.id);rfFinish(r);toast('Refund '+r.id+' disetujui');rfRcpt(r.id);rerender()}
function rfRejectDlg(id){const r=rfOf(curT).find(x=>x.id===id);if(!r)return;openDlg(`<h2>Tolak refund</h2><p style="margin-top:0">${xe(r.id)} · ${xe(r.t)} · ${rp(r.tot)}<br><small>Diajukan ${xe(r.by)}: ${xe(r.why)}</small></p><label class="f"><span>Alasan penolakan (wajib)</span><textarea id="rfNo" rows="2" maxlength="200"></textarea></label><div class="row"><button type="button" class="btn red" data-rfnook="${xe(r.id)}">Tolak pengajuan</button><button type="button" class="btn ghost" data-act="dlgx">Batal</button></div>`)}
function rfReject(id){const r=rfOf(curT).find(x=>x.id===id),w=($('#rfNo')||{}).value||'';if(!r||r.st!=='menunggu'||!rfCanOk())return;if(w.trim().length<3){toast('Tulis alasan penolakan');return}const now=Date.now();
 Object.assign(r,{st:'ditolak',no:{at:now,by:rfWhoMe(),uid:staff?staff.id:'',why:w.trim().slice(0,200)}});(r.hist=r.hist||[]).push(shDT(now)+' · '+rfWhoMe()+' menolak: '+w.trim().slice(0,200));closeDlg();toast('Pengajuan refund ditolak');rerender()}
/* struk refund 58 mm */
function rfRcpt(id){const r=rfOf(curT).find(x=>x.id===id);if(!r)return;const x=rfSaleOf(r.sale),t=tOf(curT)||{},L=(a,v)=>`<div class="rl"><span>${a}</span><span>${v}</span></div>`,hr='<div class="hr"></div>';
 openDlg(`<h2>Struk refund ${r.st==='selesai'?'':'<span class="pill '+(r.st==='ditolak'?'p-bad':'p-info')+'">'+(r.st==='ditolak'?'Ditolak':'Menunggu')+'</span>'}</h2><div class="rcpt"><div style="text-align:center"><b>${xe((t.n||'CAFE MAHJONG').toUpperCase())}</b>${t.alamat?'<br>'+xe(t.alamat):''}${t.telp?'<br>Telp '+xe(t.telp):''}<br><b>STRUK REFUND</b><br>${xe(r.id)}</div>${hr}
 ${L('Tanggal',shDT(r.ok?r.ok.at:r.at))}${L('No transaksi',xe(r.sale))}${L('Tgl transaksi',shDT(r.trAt))}${L('Meja',xe(r.t))}${r.who!=null?L('Bagian',xe(rfWhoTxt(x,r))):''}${L('Jenis',r.jenis==='penuh'?'Refund penuh':'Refund sebagian')}${hr}
 ${(r.items||[]).map(([n,q,p,k])=>L(q+'x '+xe(n)+(k?'<br><small>bahan kembali ke stok</small>':''),rp(q*p))).join('')}${r.sewa?L('Sewa meja',rp(r.sewa)):''}${r.fb&&(r.items||[]).length?L('F&B setelah diskon',rp(r.fb)):''}${r.sv?L('Service',rp(r.sv)):''}${r.tax?L('PB1',rp(r.tax)):''}${hr}
 ${L('<b>TOTAL REFUND</b>','<b>'+rp(r.tot)+'</b>')}${Object.entries(r.pm||{}).map(([m,v])=>L('Dikembalikan via '+xe(m),rp(v))).join('')}${hr}
 ${L('Alasan',xe(r.why))}${L('Diajukan',xe(r.by))}${r.ok?L('Disetujui',xe(r.ok.by)):''}${r.no?L('Ditolak',xe(r.no.by))+L('Alasan tolak',xe(r.no.why)):''}${r.st==='selesai'&&!r.sh?L('Shift','tidak ada shift berjalan'):''}
 <div style="margin-top:18px">Tanda tangan pelanggan</div><div style="border-bottom:1px dashed #999;height:28px"></div><div style="text-align:center;margin-top:8px">Simpan struk ini sebagai bukti refund</div></div>
 <div class="row" style="margin-top:14px"><button class="btn" data-act="print">Cetak ke printer thermal 58 mm</button><button type="button" class="btn ghost" data-act="dlgx">Tutup</button></div>`)}
function rfRows(L){return [['Tanggal','Jam','No. refund','No. transaksi','Meja','Jenis','Orang','Sewa meja','F&B','Service','Pajak PB1','Total refund','COGS kembali','Metode','Item','Diajukan oleh','Disetujui oleh','Stok kembali','Alasan']].concat(L.slice().reverse().map(r=>{const d=new Date(r.ok?r.ok.at:r.at);return [r.d||dKey(d),p2(d.getHours())+'.'+p2(d.getMinutes()),r.id,r.sale,r.t,r.jenis==='penuh'?'Penuh':'Sebagian',r.who!=null?r.who+1:'',r.sewa||0,r.fb||0,r.sv||0,r.tax||0,r.tot||0,r.cogs||0,Object.entries(r.pm||{}).map(([m,v])=>m+' '+v).join(', '),rfItemsTxt(r.items),r.by||'',r.ok?r.ok.by:'',r.stk?'Ya':'Tidak',r.why||'']}))}
let rfAud=null;
V.refund=()=>{const now=Date.now(),lim={'1':1,'7':7,'30':30}[rfP]||7,S=salesOf(curT).filter(x=>now-x.at<=lim*864e5),W=rfWait(),H=rfOf(curT).filter(r=>r.st!=='menunggu').slice(0,60),ok=rfCanOk();
 const st=r=>`<span class="pill ${r.st==='selesai'?'p-ok':r.st==='ditolak'?'p-bad':'p-info'}">${r.st==='selesai'?'Selesai':r.st==='ditolak'?'Ditolak':'Menunggu'}</span>`;
 return `<h1>Refund <span class="code">K-06</span></h1><p class="sub">Kembalikan uang untuk transaksi yang sudah lunas: penuh, per item, atau per orang kalau tagihannya dipisah. ${ok?'Kamu bisa memproses dan menyetujui refund.':'Pengajuan kasir perlu disetujui supervisor atau admin.'}</p>
 ${W.length?`<div class="card" style="margin-bottom:16px;border-color:var(--amber)"><h2 style="margin-top:0">Menunggu persetujuan (${W.length})</h2>${W.map(r=>{const x=rfSaleOf(r.sale);return `<div class="part" style="margin-top:8px"><div class="row" style="justify-content:space-between;align-items:start"><div><b>${rp(r.tot)}</b> · ${xe(r.t)} · ${xe(r.sale)}${r.who!=null?' · '+xe(rfWhoTxt(x,r)):''}<br><small>${r.jenis==='penuh'?'Refund penuh':'Sebagian'}${(r.items||[]).length?': '+xe(rfItemsTxt(r.items)):''}${r.sewa?' + sewa meja':''}${r.stk?' · bahan kembali ke stok':''}<br>Diajukan ${xe(r.by)} · ${shDT(r.at)}<br>Alasan: ${xe(r.why)}</small></div>${ok?`<div class="row" style="gap:6px"><button type="button" class="btn red" style="padding:6px 12px;min-height:36px" data-rfok="${xe(r.id)}">Setujui</button><button type="button" class="btn ghost" style="padding:6px 12px;min-height:36px" data-rfno="${xe(r.id)}">Tolak</button></div>`:'<span class="pill p-info">Menunggu</span>'}</div></div>`}).join('')}</div>`:''}
 <div class="card" style="margin-bottom:16px"><div class="row" style="justify-content:space-between;align-items:center;gap:8px"><h2 style="margin:0">Transaksi lunas</h2><div class="tabs" style="margin:0">${[['1','Hari ini'],['7','7 hari'],['30','30 hari']].map(([k,l])=>`<button type="button" class="cat ${rfP===k?'on':''}" data-rfp="${k}">${l}</button>`).join('')}</div></div>
 <label class="f" style="margin-top:10px"><span>Cari no. transaksi, meja, atau nama pemain</span><input id="rfSearch" value="${xe(rfQ)}" placeholder="Contoh: VIP 1 atau TR-"></label>
 ${S.length?`<table class="t2 stack"><thead><tr><th>Waktu</th><th>No</th><th>Meja</th><th>Metode</th><th class="n">Dibayar</th><th></th></tr></thead><tbody>${S.slice(0,150).map(x=>{const q=(x.id+' '+x.t+' '+(x.who||'')+' '+x.m).toLowerCase(),K=rfLeft(x,null);return `<tr data-rfrow="${xe(q)}" ${rfQ&&!q.includes(rfQ.toLowerCase())?'style="display:none"':''}><td data-l="Waktu">${shDT(x.at)}</td><td data-l="No">${xe(x.id)}</td><td data-l="Meja">${xe(x.t)}${x.who?'<br><small style="color:var(--mut)">'+xe(x.who)+'</small>':''}</td><td data-l="Metode">${xe(x.m)}</td><td class="n" data-l="Dibayar"><b>${rp(x.tot)}</b>${rfBadge(x)}</td><td>${x.pk?(K.tot>0?'<a class="btn ghost" href="#jualjam">Lewat Jual paket jam</a>':''):K.tot>0?`<button type="button" class="btn ghost" data-rfs="${xe(x.id)}">Refund</button>`:''}</td></tr>`}).join('')}</tbody></table>`:'<p style="color:var(--mut);margin:0">Belum ada transaksi lunas di periode ini.</p>'}</div>
 <div class="card"><div class="row" style="justify-content:space-between;align-items:center"><h2 style="margin:0">Riwayat refund</h2>${(role()==='admin'||role()==='owner')&&CLOUD?'<button type="button" class="btn ghost" data-rfaud="1">Jejak audit server</button>':''}</div>
 ${H.length?`<table class="t2 stack" style="margin-top:10px"><thead><tr><th>Waktu</th><th>Transaksi</th><th class="n">Refund</th><th>Status</th><th></th></tr></thead><tbody>${H.map(r=>`<tr><td data-l="Waktu">${shDT(r.ok?r.ok.at:r.no?r.no.at:r.at)}</td><td data-l="Transaksi">${xe(r.sale)} · ${xe(r.t)}${r.who!=null?' · orang '+(r.who+1):''}<br><small style="color:var(--mut)">${xe(r.why)}</small></td><td class="n" data-l="Refund"><b>${rp(r.tot)}</b><br><small>${xe(Object.keys(r.pm||{}).join(', '))}</small></td><td data-l="Status">${st(r)}<br><small style="color:var(--mut)">${xe(r.ok?r.ok.by:r.no?r.no.by:r.by)}</small></td><td><button type="button" class="btn ghost" data-rfr="${xe(r.id)}">Struk</button> <button type="button" class="btn ghost" data-rfh="${xe(r.id)}">Jejak</button></td></tr>`).join('')}</tbody></table>`:'<p style="color:var(--mut);margin:10px 0 0">Belum ada refund.</p>'}
 ${rfAud?`<h3 class="shh">Jejak audit server</h3>${rfAud.length?rfAud.map(a=>`<div class="price" style="font-size:14px"><span>${shDT(new Date(a.at).getTime())} · ${xe(a.actor_name||'-')} · ${xe(String(a.action).replace('refund_','').replace(/_/g,' '))} ${xe(a.target||'')}</span><b>${a.detail&&a.detail.tot!=null?rp(a.detail.tot):''}</b></div>`).join(''):'<p class="note">Belum ada catatan.</p>'}`:''}</div>`};
function rfHist(id){const r=rfOf(curT).find(x=>x.id===id);if(!r)return;openDlg(`<h2>Jejak refund ${xe(r.id)}</h2>${(r.hist||[]).map(h=>`<div class="price" style="font-size:14px"><span>${xe(h)}</span></div>`).join('')||'<p>Belum ada catatan.</p>'}<div class="row" style="margin-top:12px"><button type="button" class="btn ghost" data-act="dlgx">Tutup</button></div>`)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-rfs],[data-rfmode],[data-rf],[data-rfok],[data-rfno],[data-rfnook],[data-rfr],[data-rfh],[data-rfp],[data-rfaud]');if(!b)return;const d=b.dataset;e.preventDefault();e.stopImmediatePropagation();
 if(d.rfs){rfS=null;rfDlg(d.rfs)}
 else if(d.rfmode){rfRead();rfS.mode=d.rfmode;rfDlg(rfS.sale)}
 else if(d.rf==='save')rfSave();
 else if(d.rfok)rfApprove(d.rfok);
 else if(d.rfno)rfRejectDlg(d.rfno);
 else if(d.rfnook)rfReject(d.rfnook);
 else if(d.rfr)rfRcpt(d.rfr);
 else if(d.rfh)rfHist(d.rfh);
 else if(d.rfp){rfP=d.rfp;rerender()}
 else if(d.rfaud){if(!window.CMB||!CMB.refundLog)return;CMB.refundLog(curT).then(L=>{rfAud=L;rerender()}).catch(er=>toast(er.message||String(er)))}},true);
document.addEventListener('change',e=>{const t=e.target;if(!t||!rfS||!$('#rfTot'))return;if(t.id==='rfWho'){rfRead();rfS.who=+t.value;rfS.sel={};rfS.stk={};rfS.m='';if(rfS.who<0)rfS.mode='penuh';rfDlg(rfS.sale)}else if(t.id==='rfCat'||t.id==='rfStkAll'||t.classList.contains('rfin'))rfCalcUI()});
document.addEventListener('input',e=>{const t=e.target;if(!t)return;if(t.id==='rfSearch'){rfQ=t.value;const q=rfQ.toLowerCase().trim();document.querySelectorAll('[data-rfrow]').forEach(r=>r.style.display=!q||r.dataset.rfrow.includes(q)?'':'none')}else if(t.classList&&t.classList.contains('rfin'))rfCalcUI()});
/* ===== Paket jam prabayar: admin membuat paket, kasir menjual dan memotong saldo, member melihat saldo sendiri ===== */
views.splice(views.findIndex(x=>x.id==='dapur'),0,{id:'jualjam',t:'Jual paket jam',s:'Saldo jam member',i:'clock',r:['user','spv','admin'],g:'Operasional'});
views.splice(views.findIndex(x=>x.id==='promo')+1,0,{id:'paketjam',t:'Paket jam',s:'Paket prabayar member',i:'clock',r:['admin'],g:'Pengaturan cafe'});
views.push({id:'saldojam',t:'Saldo paket jam',s:'',i:'clock',r:['tamu'],hide:true});
const PJ={pk:{},q:'',res:null,sel:null,hist:null,pid:'',m:'',my:null,myErr:'',busy:false,use:null,err:''};
function pjJam(m){m=Math.round(+m||0);const h=Math.floor(Math.abs(m)/60),r=Math.abs(m)%60;return (m<0?'-':'')+((h?h+' jam':'')+(h&&r?' ':'')+(r?r+' menit':'')||'0 jam')}
const pjExp=x=>new Date(x).toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'});
const pjSell=()=>['user','spv','admin','owner'].includes(role());
const pjAdm=()=>role()==='admin'||role()==='owner';
const pjRfOk=()=>['spv','admin','owner'].includes(role());
const pjMejaOk=(l,meja)=>!(l.meja||[]).length||(l.meja||[]).includes(meja);
const pjLive=l=>l.status==='aktif'&&!l.kedaluwarsa&&new Date(l.exp_at).getTime()>Date.now()&&l.sisa>0;
const pjId=p=>p+'-'+Date.now().toString(36).toUpperCase()+Math.floor(Math.random()*1296).toString(36).toUpperCase();
/* mode demo: tiruan fungsi server di memori (aturan sama dengan migrasi 20261205090000_paket_jam.sql) */
const PJD={pk:{},lots:[],mut:[]};
const pjDM=()=>ACCS.filter(a=>a.role==='tamu').map(a=>({id:'u:'+a.u,nama:a.nama,username:a.u,hp:a.hp||''}));
const pjDPk=t=>PJD.pk[t]||(PJD.pk[t]=[{id:'pk-demo-10',nama:'Paket 10 jam',menit:600,harga:135000,masa_hari:30,meja:[],aktif:true},{id:'pk-demo-vip',nama:'Paket VIP 5 jam',menit:300,harga:110000,masa_hari:60,meja:tables.filter(x=>/VIP/i.test(x.type||x.n)).map(x=>x.n),aktif:true}]);
const pjDSaldo=(t,mid)=>PJD.lots.filter(l=>l.t===t&&l.member===mid&&pjLive(l)).reduce((a,l)=>a+l.sisa,0);
const pjDMut=(t,mid,lot,jenis,menit,x)=>PJD.mut.unshift({id:PJD.mut.length+1,t,member:mid,lot:lot.id,nama:lot.nama,jenis,menit,at:new Date().toISOString(),by:rfWhoMe(),...x});
const PJA={
 paket:t=>CLOUD?CMB.pjPaket(t):Promise.resolve(pjDPk(t).map(x=>({...x}))),
 save:(t,p)=>{if(CLOUD)return CMB.pjPaketSave(t,p);const L=pjDPk(t);if(p.id){const i=L.findIndex(x=>x.id===p.id);if(i>=0)L[i]={...L[i],...p}}else L.push({...p,id:pjId('pk')});return Promise.resolve()},
 cari:(t,q)=>{if(CLOUD)return CMB.pjCari(t,q);q=(q||'').toLowerCase();return Promise.resolve(pjDM().filter(m=>!q||(m.nama+' '+m.username+' '+m.hp).toLowerCase().includes(q)).map(m=>({...m,saldo:pjDSaldo(t,m.id)})))},
 riwayat:(t,mid)=>{if(CLOUD)return CMB.pjRiwayat(t,mid);const m=pjDM().find(x=>x.id===mid)||{id:mid};return Promise.resolve({member:m,saldo:pjDSaldo(t,mid),lots:PJD.lots.filter(l=>l.t===t&&l.member===mid).map(l=>({...l,kedaluwarsa:new Date(l.exp_at).getTime()<=Date.now()})),mutasi:PJD.mut.filter(x=>x.t===t&&x.member===mid)})},
 saya:()=>{if(CLOUD)return CMB.pjSaya();const mid=member?'u:'+member.u:'';return PJA.riwayat(curT,mid).then(r=>({...r,paket:pjDPk(curT).filter(k=>k.aktif)}))},
 jual:(t,mid,pid,m,sale,sh)=>{if(CLOUD)return CMB.pjJual(t,mid,pid,m,sale,sh);const k=pjDPk(t).find(x=>x.id===pid);if(!k||!k.aktif)return Promise.reject(new Error('Paket tidak ditemukan atau sudah tidak dijual'));
  const l={id:pjId('LOT'),t,member:mid,nama:k.nama,menit:k.menit,sisa:k.menit,harga:k.harga,metode:m,meja:(k.meja||[]).slice(),exp_at:new Date(Date.now()+k.masa_hari*864e5).toISOString(),status:'aktif',sale_id:sale,created_at:new Date().toISOString(),by:rfWhoMe()};PJD.lots.push(l);pjDMut(t,mid,l,'beli',k.menit,{sale_id:sale,catatan:m+' '+k.harga});return Promise.resolve({id:l.id,nama:l.nama,menit:l.menit,harga:l.harga,exp_at:l.exp_at,saldo:pjDSaldo(t,mid)})},
 pakai:(t,mid,menit,meja,ref)=>{if(CLOUD)return CMB.pjPakai(t,mid,menit,meja,ref);const L=PJD.lots.filter(l=>l.t===t&&l.member===mid&&pjLive(l)&&pjMejaOk(l,meja)).sort((a,b)=>a.exp_at<b.exp_at?-1:1),av=L.reduce((a,l)=>a+l.sisa,0);
  if(av<menit)return Promise.reject(new Error('Saldo jam member untuk meja ini tinggal '+av+' menit'));let need=menit;const used=[];L.forEach(l=>{if(need<=0)return;const k=Math.min(need,l.sisa);l.sisa-=k;need-=k;pjDMut(t,mid,l,'pakai',-k,{meja,ref});used.push({lot:l.id,nama:l.nama,menit:k})});return Promise.resolve({menit,lots:used,saldo:pjDSaldo(t,mid)})},
 batal:(t,ref)=>{if(CLOUD)return CMB.pjBatal(t,ref);const net={};PJD.mut.filter(x=>x.t===t&&x.ref===ref&&(x.jenis==='pakai'||x.jenis==='batal')).forEach(x=>net[x.lot]=(net[x.lot]||0)+x.menit);let back=0,mid='';
  Object.entries(net).forEach(([id,v])=>{const l=PJD.lots.find(z=>z.id===id);if(v<0&&l&&l.status==='aktif'){l.sisa=Math.min(l.menit,l.sisa-v);back-=v;mid=l.member;pjDMut(t,l.member,l,'batal',-v,{ref})}});return Promise.resolve({menit:back,saldo:mid?pjDSaldo(t,mid):0})},
 kunci:(t,ref,sale)=>{if(CLOUD)return CMB.pjKunci(t,ref,sale);PJD.mut.forEach(x=>{if(x.t===t&&x.ref===ref&&!x.sale_id)x.sale_id=sale});return Promise.resolve()},
 refund:(t,lot,why)=>{if(CLOUD)return CMB.pjRefund(t,lot,why);const l=PJD.lots.find(z=>z.id===lot&&z.t===t);if(!l||l.status!=='aktif')return Promise.reject(new Error('Paket ini sudah di-refund'));if(l.sisa<=0)return Promise.reject(new Error('Saldo paket ini sudah habis dipakai'));
  const amt=l.sisa===l.menit?l.harga:Math.round(l.harga*l.sisa/l.menit/100)*100,s=l.sisa;Object.assign(l,{status:'refund',refund_amt:amt,refund_at:new Date().toISOString(),refund_by:rfWhoMe(),refund_why:why,sisa:0});pjDMut(t,l.member,l,'refund',-s,{sale_id:l.sale_id,catatan:'Refund '+amt+': '+why});return Promise.resolve({amt,sisa:s,menit:l.menit,harga:l.harga,metode:l.metode,sale_id:l.sale_id,nama:l.nama,member:l.member})}};
const pjErr=e=>toast((e&&e.message)||String(e));
function pjLoadPk(force){const t=curT;if(!force&&PJ.pk[t])return;PJ.pk[t]=PJ.pk[t]||[];PJA.paket(t).then(L=>{PJ.pk[t]=L;rerender()}).catch(e=>{PJ.err=e.message||String(e);rerender()})}
function pjLoadHist(){if(!PJ.sel)return;const t=curT,id=PJ.sel.id;PJA.riwayat(t,id).then(r=>{if(PJ.sel&&PJ.sel.id===id){PJ.hist=r;PJ.sel.saldo=r.saldo;rerender()}}).catch(pjErr)}
function pjSearch(){const t=curT;PJ.q=(($('#pjQ')||{}).value||'').trim();PJ.busy=true;rerender();PJA.cari(t,PJ.q).then(L=>{PJ.res=L;PJ.busy=false;rerender()}).catch(e=>{PJ.busy=false;pjErr(e);rerender()})}
const pjLotRow=(l,act)=>{const live=pjLive(l),st=l.status==='refund'?'<span class="pill p-bad">Refund</span>':(l.kedaluwarsa||new Date(l.exp_at).getTime()<=Date.now())?'<span class="pill p-bad">Kedaluwarsa</span>':l.sisa<=0?'<span class="pill">Habis</span>':'<span class="pill p-ok">Aktif</span>';
 return `<tr><td data-l="Paket"><b>${xe(l.nama)}</b><br><small style="color:var(--mut)">${(l.meja||[]).length?'Meja: '+xe(l.meja.join(', ')):'Semua meja'}</small></td><td class="n" data-l="Sisa"><b>${pjJam(l.sisa)}</b><br><small style="color:var(--mut)">dari ${pjJam(l.menit)}</small></td><td data-l="Berlaku sampai">${pjExp(l.exp_at)}<br>${st}</td>${act?`<td>${live&&pjRfOk()?`<button type="button" class="btn ghost sm" data-pj="rf" data-pjv="${xe(l.id)}">Refund sisa</button>`:''}${l.status==='refund'?`<small style="color:var(--mut)">${rp(l.refund_amt||0)}${l.refund_by?' · '+xe(l.refund_by):''}</small>`:''}</td>`:''}</tr>`};
const PJ_JN={beli:'Beli',pakai:'Pakai',batal:'Batal pakai',refund:'Refund'};
const pjMutRows=L=>L.length?`<table class="t2 stack"><thead><tr><th>Waktu</th><th>Keterangan</th><th class="n">Jam</th></tr></thead><tbody>${L.slice(0,60).map(x=>`<tr><td data-l="Waktu">${shDT(new Date(x.at).getTime())}</td><td data-l="Keterangan"><b>${PJ_JN[x.jenis]||xe(x.jenis)}</b> · ${xe(x.nama||'')}${x.meja?' · '+xe(x.meja):''}${x.sale_id?'<br><small style="color:var(--mut)">'+xe(x.sale_id)+'</small>':''}${x.by?'<br><small style="color:var(--mut)">oleh '+xe(x.by)+'</small>':''}</td><td class="n" data-l="Jam" style="color:${x.menit<0?'var(--red)':'var(--ok)'}"><b>${x.menit>0?'+':''}${pjJam(x.menit)}</b></td></tr>`).join('')}</tbody></table>`:'<p class="note">Belum ada riwayat.</p>';
V.jualjam=()=>{const t=curT;poLoadCfg();if(PJ.t!==t){PJ.t=t;PJ.sel=null;PJ.hist=null;PJ.res=null;PJ.err=''}pjLoadPk();const P=PJ.pk[t]||[],act=P.filter(k=>k.aktif),sel=PJ.sel,H=PJ.hist,sh=shOpen(),needSh=shNeed()&&!sh;
 if(!PJ.pid||!act.some(k=>k.id===PJ.pid))PJ.pid=act[0]?act[0].id:'';if(!payL().includes(PJ.m))PJ.m=payD();const pk=act.find(k=>k.id===PJ.pid);
 return `<h1>Jual paket jam <span class="code">K-07</span></h1><p class="sub">Jual paket jam ke member dan lihat saldonya. Saldo dipakai di Kasir untuk memotong sewa meja. 1 jam paket = 1 jam main untuk 1 orang.${pjAdm()?' Paket dibuat di <a href="#paketjam">Pengaturan cafe > Paket jam</a>.':''}</p>${PJ.err?`<p class="alert">${xe(PJ.err)}</p>`:''}
 <div class="grid g2"><div class="grid" style="align-content:start"><div class="card"><h2>Cari member</h2>
 <form id="pjF" class="row" style="gap:8px;flex-wrap:nowrap" onsubmit="return false"><input id="pjQ" value="${xe(PJ.q)}" placeholder="Nama, username, atau no HP" style="flex:1" aria-label="Cari member"><button type="submit" class="btn" data-pj="cari">${PJ.busy?'Mencari...':'Cari'}</button></form>
 ${PJ.res?(PJ.res.length?`<div style="margin-top:10px">${PJ.res.map(m=>`<div class="price"><span><b>${xe(m.nama||'-')}</b> <small style="color:var(--mut)">@${xe(m.username||'')}${m.hp?' · '+xe(m.hp):''}</small><br><small>Saldo ${pjJam(m.saldo||0)}</small></span><button type="button" class="btn ${sel&&sel.id===m.id?'':'ghost'} sm" data-pj="pilih" data-pjv="${xe(m.id)}">${sel&&sel.id===m.id?'Dipilih':'Pilih'}</button></div>`).join('')}</div>`:'<p class="note">Member tidak ditemukan. Member harus daftar dulu di aplikasi cafe ini.</p>'):'<p class="note">Cari member yang sudah daftar di aplikasi cafe ini. Kosongkan lalu tekan Cari untuk melihat semua.</p>'}</div>
 ${pjSell()?`<div class="card"><h2>Jual paket</h2>${!sel?'<p class="note" style="margin:0">Pilih member dulu.</p>':!act.length?`<p class="note" style="margin:0">Belum ada paket yang dijual.${pjAdm()?' Buat paket di menu Pengaturan cafe > Paket jam.':' Minta admin membuat paket.'}</p>`:needSh?`<div class="shlock"><b>Shift kas belum dibuka</b><p style="margin:4px 0 10px">Buka shift dulu supaya penjualan paket masuk laporan kas shift kamu.</p><button type="button" class="btn red" data-sh="opendlg">Buka shift</button></div>`:`
  <p style="margin-top:0">Untuk <b>${xe(sel.nama||'-')}</b> · saldo sekarang ${pjJam(sel.saldo||0)}</p>
  <label class="f"><span>Paket</span><select id="pjPk">${act.map(k=>`<option value="${xe(k.id)}" ${k.id===PJ.pid?'selected':''}>${xe(k.nama)} · ${pjJam(k.menit)} · ${rp(k.harga)}</option>`).join('')}</select></label>
  ${pk?`<p class="note" style="margin-top:-4px">Berlaku ${pk.masa_hari} hari sejak dibeli · ${(pk.meja||[]).length?'hanya meja '+xe(pk.meja.join(', ')):'semua meja'} · ${rp(Math.round(pk.harga/(pk.menit/60)))} per jam</p>`:''}
  <div class="f"><span>Metode bayar</span><div class="cats" style="margin:6px 0 0">${payL().map(m=>`<button type="button" class="cat ${PJ.m===m?'on':''}" data-pj="m" data-pjv="${m}">${m}</button>`).join('')}</div></div>
  <div class="price"><span><b>Total bayar</b></span><b class="total">${pk?rp(pk.harga):'-'}</b></div>
  <button type="button" class="btn red" style="width:100%;margin-top:8px" data-pj="jual" ${PJ.busy?'disabled':''}>Pembayaran diterima, aktifkan paket</button>
  <p class="note">Cek dulu bukti pembayaran ${xe(PJ.m)}. Penjualan masuk shift kas${sh?' '+xe(sh.id):''} dan Keuangan sebagai pendapatan sewa meja. Harga paket sudah final (tanpa service dan PB1).</p>`}</div>`:''}</div>
 <div class="grid" style="align-content:start"><div class="card"><h2>Saldo member${sel?': '+xe(sel.nama||'-'):''}</h2>${!sel?'<p class="note" style="margin:0">Pilih member untuk melihat saldo dan riwayat.</p>':!H?'<p class="note">Memuat...</p>':`
  <div class="price"><span>Saldo yang bisa dipakai</span><b class="total">${pjJam(H.saldo||0)}</b></div>
  ${(H.lots||[]).length?`<table class="t2 stack"><thead><tr><th>Paket</th><th class="n">Sisa</th><th>Berlaku sampai</th><th></th></tr></thead><tbody>${H.lots.map(l=>pjLotRow(l,true)).join('')}</tbody></table>`:'<p class="note">Belum pernah membeli paket.</p>'}
  ${pjRfOk()?'':'<p class="note">Refund sisa paket hanya bisa oleh supervisor atau admin.</p>'}
  <h3 class="shh">Riwayat</h3>${pjMutRows(H.mutasi||[])}`}</div>
 </div></div>`};
V.paketjam=()=>{const t=curT;if(PJ.t2!==t){PJ.t2=t;PJ.err=''}pjLoadPk();const P=PJ.pk[t]||[];
 return `<h1>Paket jam <span class="code">S-08</span></h1><p class="sub">Atur paket jam prabayar yang dijual kasir: jumlah jam, harga, masa berlaku, dan meja yang boleh. Penjualan dan saldo member ada di menu <a href="#jualjam">Jual paket jam</a>.</p>${PJ.err?`<p class="alert">${xe(PJ.err)}</p>`:''}<div style="max-width:820px"><div class="card"><div class="row" style="justify-content:space-between;align-items:center"><h2 style="margin:0">Daftar paket</h2><button type="button" class="btn ghost sm" data-pj="baru">+ Paket baru</button></div>
  ${P.length?`<table class="t2 stack" style="margin-top:10px"><thead><tr><th>Paket</th><th class="n">Harga</th><th>Berlaku</th><th></th></tr></thead><tbody>${P.map(k=>`<tr><td data-l="Paket"><b>${xe(k.nama)}</b> ${k.aktif?'':'<span class="pill p-bad">Tidak dijual</span>'}<br><small style="color:var(--mut)">${pjJam(k.menit)} · ${(k.meja||[]).length?xe(k.meja.join(', ')):'semua meja'}</small></td><td class="n" data-l="Harga">${rp(k.harga)}<br><small style="color:var(--mut)">${rp(Math.round(k.harga/(k.menit/60)))}/jam</small></td><td data-l="Berlaku">${k.masa_hari} hari</td><td><button type="button" class="btn ghost sm" data-pj="edit" data-pjv="${xe(k.id)}">Ubah</button></td></tr>`).join('')}</tbody></table>`:'<p class="note">Belum ada paket. Tekan + Paket baru.</p>'}</div></div>`};
function pjPkDlg(id){const k=id?(PJ.pk[curT]||[]).find(x=>x.id===id):null,v=k||{nama:'',menit:600,harga:0,masa_hari:30,meja:[],aktif:true},nr=tables.length?Math.min(...tables.map(x=>+x.rate||0)):0;
 openDlg(`<h2>${k?'Ubah paket':'Paket jam baru'}</h2>
 <label class="f"><span>Nama paket</span><input id="pkN" maxlength="60" value="${xe(v.nama)}" placeholder="Contoh: Paket 10 jam"></label>
 <div class="row" style="gap:10px;flex-wrap:nowrap"><label class="f" style="flex:1"><span>Jumlah jam</span><input id="pkJ" type="number" inputmode="decimal" min="0.5" step="0.5" value="${v.menit/60}"></label><label class="f" style="flex:1"><span>Harga (Rp)</span><input id="pkH" type="number" inputmode="numeric" min="0" step="1000" value="${v.harga||''}"></label></div>
 <label class="f"><span>Masa berlaku (hari sejak dibeli)</span><input id="pkM" type="number" inputmode="numeric" min="1" max="730" value="${v.masa_hari}"></label>
 <div class="f"><span>Boleh dipakai di meja</span><small style="color:var(--mut);display:block;margin-bottom:6px">Tidak dicentang semua = semua meja.</small>${tables.map((x,j)=>`<label class="cbl"><input type="checkbox" class="pkT" value="${xe(x.n)}" ${(v.meja||[]).includes(x.n)?'checked':''}> <span style="flex:1">${xe(x.n)} <small style="color:var(--mut)">${xe(x.type||'')} · ${rp(x.rate)}/jam/org</small></span></label>`).join('')}</div>
 <label class="cbl"><input type="checkbox" id="pkA" ${v.aktif?'checked':''}> <span style="flex:1">Dijual di kasir</span></label>
 ${nr?`<p class="note">Tarif normal termurah ${rp(nr)} per jam per orang. Harga paket per jam sebaiknya lebih murah supaya menarik.</p>`:''}
 <p class="note">Mengubah paket tidak mengubah saldo member yang sudah membeli.</p>
 <div class="row"><button type="button" class="btn red" data-pj="simpan" data-pjv="${k?xe(k.id):''}">Simpan paket</button><button type="button" class="btn ghost" data-act="dlgx">Batal</button></div>`)}
function pjPkSave(id){const nama=$('#pkN').value.trim(),menit=Math.round((+$('#pkJ').value||0)*60),harga=Math.round(+$('#pkH').value||0),masa_hari=Math.round(+$('#pkM').value||0),meja=[...document.querySelectorAll('#dlg .pkT:checked')].map(x=>x.value),aktif=$('#pkA').checked;
 if(!nama||/[<>]/.test(nama)){toast('Isi nama paket (tanpa tanda < >)');return}if(menit<30||menit>60000){toast('Jumlah jam minimal 0,5');return}if(harga<0||harga>1e8){toast('Harga tidak valid');return}if(masa_hari<1||masa_hari>730){toast('Masa berlaku 1 sampai 730 hari');return}
 PJA.save(curT,{id:id||undefined,nama,menit,harga,masa_hari,meja,aktif}).then(()=>{closeDlg();toast('Paket '+nama+' tersimpan');pjLoadPk(true)}).catch(pjErr)}
function pjSellGo(){const t=curT,sel=PJ.sel,k=(PJ.pk[t]||[]).find(x=>x.id===PJ.pid&&x.aktif);if(!sel||!k){toast('Pilih member dan paket dulu');return}if(shNeed()&&!shOpen()){toast('Buka shift kas dulu');shOpenDlg();return}
 const sh=shOpen(),now=Date.now(),sid=pjId('TR'),m=PJ.m;PJ.busy=true;rerender();
 PJA.jual(t,sel.id,k.id,m,sid,sh?sh.id:'').then(r=>{PJ.busy=false;if(t!==curT)return;const L=salesOf(t);
  L.unshift({id:sid,at:now,d:dKey(now),t:'Paket jam',m,sewa:k.harga,fb:0,sv:0,tax:0,dp:0,tot:k.harga,cogs:0,items:[],min:0,pl:0,who:sel.nama||'',by:rfWhoMe(),pm:{[m]:k.harga},pk:{lot:r.id,nama:k.nama,menit:k.menit,exp:r.exp_at,mid:sel.id,saldo:r.saldo},...(sh?{sh:sh.id}:{})});if(L.length>2000)L.length=2000;
  poPaket(L[0],sel);sel.saldo=r.saldo;if(PJ.res){const z=PJ.res.find(x=>x.id===sel.id);if(z)z.saldo=r.saldo}pjLoadHist();pjRcpt(sid);toast('Paket '+k.nama+' aktif untuk '+(sel.nama||'member'))}).catch(e=>{PJ.busy=false;pjErr(e);rerender()})}
function pjRcpt(id){const x=salesOf(curT).find(z=>z.id===id);if(!x||!x.pk)return;const t=tOf(curT)||{},L=(a,v)=>`<div class="rl"><span>${a}</span><span>${v}</span></div>`,hr='<div class="hr"></div>';
 openDlg(`<h2>Struk paket jam</h2><div class="rcpt"><div style="text-align:center"><b>${xe((t.n||'CAFE MAHJONG').toUpperCase())}</b>${t.alamat?'<br>'+xe(t.alamat):''}${t.telp?'<br>Telp '+xe(t.telp):''}<br>${shDT(x.at)}</div>${hr}
 ${L('No',xe(x.id))}${L('Kasir',xe(x.by||'-'))}${L('Member',xe(x.who||'-'))}${hr}${L('1x '+xe(x.pk.nama),rp(x.tot))}${L('Jam main',pjJam(x.pk.menit))}${L('Berlaku sampai',x.pk.exp?pjExp(x.pk.exp):'-')}${hr}
 ${L('<b>TOTAL</b>','<b>'+rp(x.tot)+'</b>')}${L('Bayar',xe(x.m))}${hr}${L('Saldo jam sekarang','<b>'+pjJam(x.pk.saldo||0)+'</b>')}${x.po&&x.po.dapat?L('Poin didapat','+'+x.po.dapat):''}<div style="text-align:center;margin-top:8px">Saldo dipakai saat bayar sewa meja.<br>Terima kasih, sampai main lagi</div></div>
 <div class="row" style="margin-top:14px"><button class="btn" data-act="print">Cetak ke printer thermal 58 mm</button><button type="button" class="btn ghost" data-act="dlgx">Tutup</button></div>`)}
function pjRfDlg(lot){const l=PJ.hist&&(PJ.hist.lots||[]).find(z=>z.id===lot);if(!l)return;const amt=l.sisa===l.menit?l.harga:Math.round(l.harga*l.sisa/l.menit/100)*100;
 openDlg(`<h2>Refund sisa paket</h2><p style="margin-top:0"><b>${xe(l.nama)}</b> · ${xe(PJ.sel?PJ.sel.nama:'')}<br><small style="color:var(--mut)">Dibeli ${shDT(new Date(l.created_at).getTime())} · ${xe(l.metode||'-')} ${rp(l.harga)}${l.sale_id?' · '+xe(l.sale_id):''}</small></p>
 <div class="price"><span>Sisa jam</span><b>${pjJam(l.sisa)} dari ${pjJam(l.menit)}</b></div><div class="price"><span><b>Uang dikembalikan</b><br><small style="color:var(--mut)">${l.sisa===l.menit?'Belum dipakai, kembali penuh':'Harga x sisa jam / total jam, dibulatkan Rp100'}</small></span><b class="total">${rp(amt)}</b></div>
 <label class="f"><span>Alasan refund (wajib)</span><select id="pjRW"><option value="">Pilih alasan</option>${['Pelanggan batal','Salah jual paket','Pelanggan pindah atau berhenti main','Lainnya'].map(w=>`<option>${w}</option>`).join('')}</select></label>
 <label class="f"><span>Keterangan</span><textarea id="pjRN" rows="2" maxlength="160"></textarea></label>
 <p class="note">Sisa jam paket ini langsung hangus. Refund masuk shift yang sedang berjalan dan mengurangi omzet. Uang dikembalikan manual lewat ${xe(l.metode||'metode bayar semula')}.</p>
 <div class="row"><button type="button" class="btn red" data-pj="rfok" data-pjv="${xe(l.id)}">Proses refund ${rp(amt)}</button><button type="button" class="btn ghost" data-act="dlgx">Batal</button></div>`)}
function pjRfGo(lot){if(!pjRfOk())return;const w=$('#pjRW').value,n=$('#pjRN').value.trim();if(!w){toast('Pilih alasan refund');return}if(w==='Lainnya'&&n.length<5){toast('Tulis keterangan alasan refund (minimal 5 huruf)');return}
 if(shNeed()&&!shOpen()){toast('Buka shift kas dulu supaya refund masuk laporan shift');closeDlg();shOpenDlg();return}
 const t=curT,why=w+(n?': '+n:''),l=(PJ.hist.lots||[]).find(z=>z.id===lot);
 PJA.refund(t,lot,why).then(r=>{const now=Date.now(),x=r.sale_id?salesOf(t).find(z=>z.id===r.sale_id):null,m=r.metode||(x&&x.m)||'Lainnya';
  const rec={id:pjId('RF'),sale:r.sale_id||'',t:'Paket jam',trAt:x?x.at:(l?new Date(l.created_at).getTime():now),who:null,jenis:r.amt>=r.harga?'penuh':'item',items:[],sewa:r.amt,fb:0,sv:0,tax:0,tot:r.amt,pm:{[m]:r.amt},cogs:0,stk:0,pk:{lot,nama:r.nama,menit:r.sisa},why:why+' (sisa '+pjJam(r.sisa)+' '+r.nama+')',at:now,by:rfWhoMe(),uid:staff?staff.id:'',role:role(),st:'menunggu',hist:[shDT(now)+' · '+rfWhoMe()+' ('+(RL[role()]||role())+') membuat refund paket jam '+rp(r.amt)+' · '+why]};
  if(r.amt>0){rfOf(t).unshift(rec);rfFinish(rec)}pjLoadHist();if(r.amt>0)rfRcpt(rec.id);else closeDlg();toast('Refund paket '+rp(r.amt)+' diproses')}).catch(pjErr)}
/* kasir: potong sewa meja dari saldo jam member */
function pjUseDlg(i){const tb=tables[i];if(!tb)return;const b=bill(tb),pl=tb.pl||4,cap=b.billed*pl,U=PJ.use&&PJ.use.i===i?PJ.use:(PJ.use={i,q:(tb.who||'').split(/[ +(]/)[0],res:null,sel:null,h:null,busy:false});
 const av=U.h?(U.h.lots||[]).filter(l=>pjLive(l)&&pjMejaOk(l,tb.n)).reduce((a,l)=>a+l.sisa,0):0,mx=Math.min(av,cap),opts=[];for(let m=30;m<=mx;m+=30)opts.push(m);if(mx>0&&!opts.includes(mx))opts.push(mx);const def=Math.min(mx,b.billed);
 openDlg(`<h2>Pakai saldo paket jam</h2><p style="margin-top:0">${xe(tb.n)} · ${b.billed/60} jam × ${pl} orang = <b>${pjJam(cap)}</b> main${tb.st==='play'?' (sesuai rencana/berjalan)':''}</p>
 <form id="pjUF" class="row" style="gap:8px;flex-wrap:nowrap" onsubmit="return false"><input id="pjUQ" value="${xe(U.q)}" placeholder="Nama, username, atau no HP member" style="flex:1" aria-label="Cari member"><button type="submit" class="btn" data-pj="ucari">${U.busy?'...':'Cari'}</button></form>
 ${U.res?(U.res.length?U.res.map(m=>`<div class="price"><span><b>${xe(m.nama||'-')}</b> <small style="color:var(--mut)">@${xe(m.username||'')}</small><br><small>Saldo ${pjJam(m.saldo||0)}</small></span><button type="button" class="btn ${U.sel&&U.sel.id===m.id?'':'ghost'} sm" data-pj="upilih" data-pjv="${xe(m.id)}" ${m.saldo>0?'':'disabled'}>${U.sel&&U.sel.id===m.id?'Dipilih':'Pilih'}</button></div>`).join(''):'<p class="note">Member tidak ditemukan.</p>'):''}
 ${U.sel?(!U.h?'<p class="note">Memuat saldo...</p>':av<=0?`<div class="shlock" style="margin-top:10px"><b>Saldo tidak bisa dipakai di ${xe(tb.n)}</b><p style="margin:4px 0 0">Saldo ${pjJam(U.h.saldo||0)}, tetapi paketnya untuk meja lain, sudah kedaluwarsa, atau habis.</p></div>`:`
  <div class="price" style="margin-top:10px"><span>Saldo ${xe(U.sel.nama||'')} yang berlaku di ${xe(tb.n)}</span><b>${pjJam(av)}</b></div>
  <label class="f"><span>Jam yang dipotong</span><select id="pjUM">${opts.map(m=>`<option value="${m}" ${m===def?'selected':''}>${pjJam(m)}${m%b.billed===0&&m/b.billed<=pl?' · '+(m/b.billed)+' orang':''}</option>`).join('')}</select></label>
  <p class="note">1 jam paket menanggung 1 jam main 1 orang. Kalau saldo kurang dari tagihan, sisanya dibayar normal.</p>
  <button type="button" class="btn red" style="width:100%" data-pj="upakai" data-pjv="${i}">Potong saldo</button>`):'<p class="note">Cari member yang punya paket jam di cafe ini.</p>'}
 <div class="row" style="margin-top:10px"><button type="button" class="btn ghost" data-act="dlgx">Tutup</button></div>`)}
function pjUseGo(i){const tb=tables[i],U=PJ.use;if(!tb||!U||!U.sel)return;const menit=+$('#pjUM').value||0;if(menit<1){toast('Pilih jam yang dipotong');return}const t=curT,ref=pjId('PJ');
 PJA.pakai(t,U.sel.id,menit,tb.n,ref).then(r=>{tb.pj={mid:U.sel.id,nm:U.sel.nama||'',menit,ref,sisa:r.saldo,at:Date.now()};PJ.use=null;saveT();closeDlg();toast(pjJam(menit)+' dipotong dari saldo '+(tb.pj.nm||'member'));rerender()}).catch(pjErr)}
function pjUnuse(i){const tb=tables[i];if(!tb||!tb.pj)return;const t=curT,ref=tb.pj.ref;PJA.batal(t,ref).then(r=>{if(tb.pj&&tb.pj.ref===ref)delete tb.pj;saveT();toast('Potongan dibatalkan, '+pjJam(r.menit)+' kembali ke saldo');rerender()}).catch(pjErr)}
function pjLock(ref,sale){PJA.kunci(curT,ref,sale).catch(e=>console.warn('kunci paket jam',e))}
function pjBox(tb,i){if(!pjSell())return '';if(tb.pj){const b=bill(tb);return `<div class="part" style="margin-top:12px"><div class="row" style="justify-content:space-between;align-items:center"><span><b>Paket jam</b> · ${xe(tb.pj.nm||'member')}<br><small>Dipotong ${pjJam(tb.pj.menit)} · sisa saldo ${pjJam(tb.pj.sisa||0)}</small></span><b style="color:var(--ok)">-${rp(b.pj)}</b></div><button type="button" class="btn ghost sm" style="margin-top:8px" data-pj="unuse" data-pjv="${i}" ${parts.some(p=>p.paid)?'disabled':''}>Batalkan potongan</button></div>`}
 return `<button type="button" class="btn ghost" style="width:100%;margin-top:12px" data-pj="use" data-pjv="${i}">Pakai saldo paket jam member</button>`}
/* pelanggan: saldo dan riwayat sendiri */
function pjMyLoad(){const mk=(member.id||member.u)+'|'+curT;if(PJ.myFor!==mk){PJ.myFor=mk;PJ.my=null;PJ.myErr=''}if(!PJ.my&&!PJ.myErr&&!PJ.myLd){PJ.myLd=1;PJA.saya().then(r=>{PJ.my=r||{saldo:0,lots:[],mutasi:[],paket:[]};PJ.myLd=0;rerender()}).catch(e=>{PJ.myErr=e.message||String(e);PJ.myLd=0;rerender()})}return PJ.my}
/* paket yang dijual = paket membership: tampil di tab Membership, bukan di Saldo jam */
const pjPaketCard=R=>R&&(R.paket||[]).length?`<div class="card" style="margin-bottom:14px"><h2>Paket membership</h2>${R.paket.map(k=>`<div class="price"><span><b>${xe(k.nama)}</b><br><small style="color:var(--mut)">${pjJam(k.menit)} · berlaku ${k.masa_hari} hari · ${(k.meja||[]).length?xe(k.meja.join(', ')):'semua meja'}</small></span><b>${rp(k.harga)}</b></div>`).join('')}<p class="note">Beli di kasir cafe. Sebutkan username kamu. Jam paket masuk ke Saldo jam.</p></div>`:'';
V.saldojam=()=>{if(!member)return V.akun();const R=pjMyLoad();
 return custHead('Saldo paket jam','P-12','Beli paket membership di kasir, lalu saldo jam dipakai saat bayar sewa meja.')+(PJ.myErr?`<p class="alert">${xe(PJ.myErr)}</p>`:!R?'<p class="note">Memuat...</p>':`
 <div class="grid g2"><div class="grid" style="align-content:start"><div class="card"><small style="color:var(--mut)">Saldo yang bisa dipakai</small><div class="total" style="font-size:32px">${pjJam(R.saldo||0)}</div>
 ${(R.lots||[]).length?`<table class="t2 stack" style="margin-top:10px"><thead><tr><th>Paket</th><th class="n">Sisa</th><th>Berlaku sampai</th></tr></thead><tbody>${R.lots.map(l=>pjLotRow(l,false)).join('')}</tbody></table>`:'<p class="note">Kamu belum punya paket jam.</p>'}
 <button type="button" class="btn ghost sm" style="margin-top:10px" data-pj="myref">Muat ulang</button></div>
 </div>
 <div class="card"><h2>Riwayat pemakaian</h2>${pjMutRows(R.mutasi||[])}</div></div>`)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-pj]');if(!b)return;const a=b.dataset.pj,v=b.dataset.pjv;e.preventDefault();e.stopImmediatePropagation();
 if(a==='cari')pjSearch();
 else if(a==='pilih'){const m=(PJ.res||[]).find(x=>x.id===v);if(!m)return;PJ.sel={...m};PJ.hist=null;rerender();pjLoadHist()}
 else if(a==='m'){PJ.m=v;rerender()}
 else if(a==='jual')pjSellGo();
 else if(a==='baru')pjPkDlg('');
 else if(a==='edit')pjPkDlg(v);
 else if(a==='simpan')pjPkSave(v);
 else if(a==='rf')pjRfDlg(v);
 else if(a==='rfok')pjRfGo(v);
 else if(a==='use'){PJ.use=null;pjUseDlg(+v)}
 else if(a==='ucari'){const U=PJ.use;if(!U)return;U.q=$('#pjUQ').value.trim();U.busy=true;pjUseDlg(U.i);PJA.cari(curT,U.q).then(L=>{U.res=L;U.busy=false;if(PJ.use===U)pjUseDlg(U.i)}).catch(er=>{U.busy=false;pjErr(er)})}
 else if(a==='upilih'){const U=PJ.use;if(!U)return;U.sel=(U.res||[]).find(x=>x.id===v)||null;U.h=null;pjUseDlg(U.i);if(U.sel)PJA.riwayat(curT,U.sel.id).then(r=>{U.h=r;if(PJ.use===U)pjUseDlg(U.i)}).catch(pjErr)}
 else if(a==='upakai')pjUseGo(+v);
 else if(a==='unuse')pjUnuse(+v);
 else if(a==='myref'){PJ.my=null;PJ.myErr='';rerender()}},true);
document.addEventListener('submit',e=>{const f=e.target;if(!f||(f.id!=='pjF'&&f.id!=='pjUF'))return;e.preventDefault();e.stopImmediatePropagation();const btn=f.querySelector('[data-pj]');btn&&btn.click()},true);
document.addEventListener('change',e=>{const t=e.target;if(t&&t.id==='pjPk'){PJ.pid=t.value;rerender()}});
/* ===== Poin dan level member: aturan per cafe (admin), poin dari transaksi lunas, tukar poin di kasir, level otomatis ===== */
views.splice(views.findIndex(x=>x.id==='jualjam'),0,{id:'poin',t:'Membership',s:'Member, poin & level',i:'star',r:['user','spv','admin'],g:'Operasional'});
views.splice(views.findIndex(x=>x.id==='paketjam'),0,{id:'aturanpoin',t:'Aturan membership',s:'Poin, level & voucher',i:'star',r:['admin'],g:'Pengaturan cafe'});
views.splice(views.findIndex(x=>x.id==='akun')+1,0,{id:'poinsaya',t:'Membership',s:'Poin & level saya',i:'star',r:['tamu'],g:'Utama'});
const PO={cfg:{},cfgLd:{},q:'',res:null,sel:null,hist:null,busy:false,my:null,myErr:'',pick:null,ed:null};
const PO_DEF={aktif:false,rp_per_poin:10000,poin_per_jam:0,nilai_poin:100,min_tukar:0,maks_persen:100,dasar:'poin',level:[],hadiah:[]};
const poN=v=>Math.round(+v||0).toLocaleString('id-ID');
const poAdm=()=>role()==='admin'||role()==='owner';
const poCfgOf=()=>PO.cfg[curT]||null;
const poOn=()=>{const c=poCfgOf();return !!(c&&c.aktif)};
function poHitung(bel,menit,c){c=c||poCfgOf();if(!c||!c.aktif)return 0;return Math.floor(Math.max(0,+bel||0)/c.rp_per_poin)+Math.floor(Math.max(0,+menit||0)*(+c.poin_per_jam||0)/60)}
function poLv(c,tp,tb){const v=c.dasar==='belanja'?Math.max(0,+tb||0):Math.max(0,+tp||0),L=(c.level||[]).slice().sort((a,b)=>a.min-b.min);let cur=null,nx=null;L.forEach(l=>{if(l.min<=v)cur=l;else if(!nx)nx=l});
 return {n:cur?cur.n:null,disc:cur?(+cur.disc||0):0,next:nx?nx.n:null,next_min:nx?nx.min:null,nilai:v,dasar:c.dasar}}
/* mode demo: tiruan fungsi server di memori (aturan sama dengan migrasi 20261206090000_poin_member.sql) */
const POD={cfg:{},m:{},mut:[]};
const poDCfg=t=>POD.cfg[t]||(POD.cfg[t]={...PO_DEF,aktif:true,poin_per_jam:5,min_tukar:20,maks_persen:50,level:[{n:'Bronze',min:0,disc:0},{n:'Silver',min:100,disc:5},{n:'Gold',min:500,disc:10}],hadiah:[{n:'Voucher Rp10.000',poin:90,nilai:10000},{n:'Voucher Rp25.000',poin:200,nilai:25000}]});
const poDM=(t,mid)=>POD.m[t+'|'+mid]||(POD.m[t+'|'+mid]={saldo:0,total_poin:0,total_belanja:0});
const poDInfo=(t,mid)=>{const m=poDM(t,mid);return {saldo:m.saldo,total_poin:m.total_poin,total_belanja:m.total_belanja,level:poLv(poDCfg(t),m.total_poin,m.total_belanja)}};
const poDUbah=(t,mid,jenis,poin,total,bel,nilai,sale,ref,cat)=>{const m=poDM(t,mid);m.saldo+=poin;m.total_poin+=total;m.total_belanja+=bel;POD.mut.unshift({id:POD.mut.length+1,t,member:mid,jenis,poin,belanja:bel,nilai:nilai||0,sale_id:sale||null,ref:ref||null,catatan:cat||'',at:new Date().toISOString(),by:rfWhoMe()})};
const poRej=m=>Promise.reject(new Error(m));
const poMutOf=(t,f)=>POD.mut.filter(x=>x.t===t&&f(x));
const PO_A={
 cfg:t=>CLOUD?CMB.poCfg(t):Promise.resolve({...poDCfg(t)}),
 save:(t,c)=>{if(CLOUD)return CMB.poCfgSave(t,c);POD.cfg[t]={...c,level:(c.level||[]).map(l=>({...l})).sort((a,b)=>a.min-b.min),hadiah:(c.hadiah||[]).map(h=>({...h}))};return Promise.resolve({...POD.cfg[t]})},
 cari:(t,q)=>{if(CLOUD)return CMB.poCari(t,q);q=(q||'').toLowerCase();return Promise.resolve(pjDM().filter(m=>!q||(m.nama+' '+m.username+' '+m.hp).toLowerCase().includes(q)).map(m=>{const i=poDInfo(t,m.id);return {...m,saldo:i.saldo,level:i.level.n,disc:i.level.disc}}))},
 riwayat:(t,mid)=>{if(CLOUD)return CMB.poRiwayat(t,mid);const m=pjDM().find(x=>x.id===mid)||{id:mid};return Promise.resolve({...poDInfo(t,mid),member:m,mutasi:poMutOf(t,x=>x.member===mid)})},
 saya:()=>{if(CLOUD)return CMB.poSaya();const mid=member?'u:'+member.u:'';return PO_A.riwayat(curT,mid).then(r=>({...r,cfg:{...poDCfg(curT)}}))},
 dapat:(t,mid,sale,bel,menit)=>{if(CLOUD)return CMB.poDapat(t,mid,sale,bel,menit);const c=poDCfg(t);if(!c.aktif)return poRej('Poin member belum diaktifkan di cafe ini');
  const o=poMutOf(t,x=>x.sale_id===sale&&x.jenis==='dapat')[0];if(o)return Promise.resolve({...poDInfo(t,mid),poin:o.poin,ulang:true});const n=poHitung(bel,menit,c);poDUbah(t,mid,'dapat',n,n,bel,0,sale,null,'');return Promise.resolve({...poDInfo(t,mid),poin:n})},
 tukar:(t,mid,poin,h,tag,ref)=>{if(CLOUD)return CMB.poTukar(t,mid,poin,h,tag,ref);const c=poDCfg(t);if(!c.aktif)return poRej('Poin member belum diaktifkan di cafe ini');let pt,nl,nm;
  if(h>=0){const x=(c.hadiah||[])[h];if(!x)return poRej('Voucher tidak ditemukan');pt=x.poin;nl=x.nilai;nm=x.n}else{pt=Math.round(+poin||0);if(pt<1)return poRej('Jumlah poin tidak valid');if(pt<c.min_tukar)return poRej('Minimal tukar '+c.min_tukar+' poin');nl=pt*c.nilai_poin;nm='Potongan poin'}
  const mx=Math.floor(tag*c.maks_persen/100);if(nl>mx)return poRej('Potongan poin maksimal '+c.maks_persen+' persen tagihan (Rp'+mx+')');
  if(poMutOf(t,x=>x.ref===ref&&(x.jenis==='tukar'||x.jenis==='batal')).reduce((a,x)=>a+x.poin,0)<0)return poRej('Tagihan ini sudah memakai poin. Batalkan dulu kalau mau diganti');
  if(poDM(t,mid).saldo<pt)return poRej('Saldo poin member tinggal '+poDM(t,mid).saldo);poDUbah(t,mid,'tukar',-pt,0,0,nl,null,ref,nm);return Promise.resolve({...poDInfo(t,mid),poin:pt,nilai:nl,nama:nm})},
 batal:(t,ref)=>{if(CLOUD)return CMB.poBatal(t,ref);const L=poMutOf(t,x=>x.ref===ref&&(x.jenis==='tukar'||x.jenis==='batal'));if(L.some(x=>x.jenis==='tukar'&&x.sale_id)&&!poAdm())return poRej('Tagihan sudah dibayar. Pembatalan hanya bisa oleh admin');
  const net=L.reduce((a,x)=>a+x.poin,0),mid=L.length?L[0].member:'';if(net<0)poDUbah(t,mid,'batal',-net,0,0,0,null,ref,'Batal tukar poin');return Promise.resolve({...(mid?poDInfo(t,mid):{}),poin:net<0?-net:0})},
 kunci:(t,ref,sale)=>{if(CLOUD)return CMB.poKunci(t,ref,sale);POD.mut.forEach(x=>{if(x.t===t&&x.ref===ref&&(x.jenis==='tukar'||x.jenis==='batal')&&!x.sale_id)x.sale_id=sale});return Promise.resolve()},
 refund:(t,sale,amt,full,ref)=>{if(CLOUD)return CMB.poRefund(t,sale,amt,full,ref);if(poMutOf(t,x=>x.ref===ref&&x.jenis==='refund').length)return Promise.resolve({poin:0,ulang:true});
  const d=poMutOf(t,x=>x.sale_id===sale&&x.jenis==='dapat')[0],tk=poMutOf(t,x=>x.sale_id===sale&&x.jenis==='tukar')[0],mid=d?d.member:tk?tk.member:'';if(!mid)return Promise.resolve({poin:0});
  const D=d?d.poin:0,B=d?d.belanja:0,R=poMutOf(t,x=>x.sale_id===sale&&x.jenis==='refund'),got=-R.reduce((a,x)=>a+x.poin,0),gotB=-R.reduce((a,x)=>a+x.belanja,0);let take=0,takeB=0,back=0;
  if(full){take=Math.max(D-got,0);takeB=Math.max(B-gotB,0)}else if(B>0){take=Math.min(Math.max(D-got,0),Math.round(D*amt/B));takeB=Math.min(Math.max(B-gotB,0),amt)}
  poDUbah(t,mid,'refund',-take,-take,-takeB,0,sale,ref,(full?'Refund penuh ':'Refund ')+amt);
  if(full){const net={};poMutOf(t,x=>x.sale_id===sale&&(x.jenis==='tukar'||x.jenis==='batal')&&x.ref).forEach(x=>net[x.ref]=(net[x.ref]||0)+x.poin);Object.entries(net).forEach(([rf,v])=>{if(v<0){poDUbah(t,mid,'batal',-v,0,0,0,sale,rf,'Poin tukar kembali (refund penuh)');back-=v}})}
  return Promise.resolve({...poDInfo(t,mid),poin:take,kembali:back,member:mid})},
 koreksi:(t,mid,poin,why)=>{if(CLOUD)return CMB.poKoreksi(t,mid,poin,why);if(!poAdm())return poRej('Koreksi poin hanya bisa oleh admin');poDUbah(t,mid,'koreksi',poin,poin,0,0,null,null,why);return Promise.resolve({...poDInfo(t,mid),poin})}};
function poLoadCfg(force){const t=curT;if(!t||(!force&&PO.cfgLd[t]))return;PO.cfgLd[t]=1;PO_A.cfg(t).then(c=>{PO.cfg[t]={...PO_DEF,...(c||{})};rerender()}).catch(e=>{PO.cfgLd[t]=0;console.warn('aturan poin',e)})}
/* tagihan: bagian sewa dari potongan poin (sisanya dari F&B), supaya laporan sewa/F&B tetap benar */
const poVs=b=>{const sw=b.sewa-b.hh-(b.pj||0),fb=b.f-b.mb;return b.vp&&(sw+fb)>0?Math.round(b.vp*sw/(sw+fb)):0};
function poLines(tb,b){if(!tb.po)return '';return `${b.ml?`<div class="price"><span>Diskon level ${xe(tb.po.lv||'')} ${b.mp}% F&B</span><b style="color:var(--ok)">-${rp(b.mb)}</b></div>`:''}${b.vp?`<div class="price"><span>Tukar ${poN(tb.po.pk)} poin${tb.po.hd&&tb.po.hd!=='Potongan poin'?' · '+xe(tb.po.hd):''}</span><b style="color:var(--ok)">-${rp(b.vp)}</b></div>`:''}`}
function poRcpt(t,b,pre){const p=t.po,on=poOn(),est=pre||!on?0:poHitung(b.tot+b.dp,b.billed),L=(a,v)=>`<div class="rl"><span>${a}</span><span>${v}</span></div>`;
 return L('Member',xe(p.nm||'-'))+(p.lv?L('Level',xe(p.lv)):'')+(p.pk?L('Poin ditukar','-'+poN(p.pk)):'')+(pre?L('Saldo poin',poN(p.saldo)):(on?L('Poin didapat','+'+poN(est)):'')+L('Saldo poin','<b>'+poN((+p.saldo||0)+est)+'</b>'))}
function poRec(t,b){const p=t.po,bel=Math.max(0,Math.round(b.tot+b.dp)),on=poOn(),est=on?poHitung(bel,b.billed):0;
 return {mid:p.mid,nm:p.nm||'',lv:p.lv||'',disc:b.ml?b.mp:0,pk:p.pk||0,val:b.vp||0,ref:p.ref||'',hd:p.hd||'',belanja:bel,menit:b.billed,dapat:est,saldo:(+p.saldo||0)+est,ok:on?0:1}}
function poSend(t,x){const p=x&&x.po;if(!p||p.ok||!(PO.cfg[t]&&PO.cfg[t].aktif))return Promise.resolve();
 return PO_A.dapat(t,p.mid,x.id,p.belanja,p.menit||0).then(r=>{Object.assign(p,{ok:1,dapat:r.poin,saldo:r.saldo,lv:(r.level&&r.level.n)||p.lv});delete p.gagal;if(t===curT)rerender()})
  .catch(e=>{p.gagal=(e&&e.message)||String(e);toast('Poin '+(p.nm||'member')+' belum tercatat: '+p.gagal+'. Kirim ulang dari menu Poin member.')})}
function poAfterSale(x,b){const p=x.po;if(!p)return;const t=curT;(p.pk&&p.ref?PO_A.kunci(t,p.ref,x.id):Promise.resolve()).catch(e=>console.warn('kunci poin',e)).then(()=>poSend(t,x))}
function poPaket(x,sel){if(!poOn()||!x||!sel)return;const bel=+x.tot||0,est=poHitung(bel,0);x.po={mid:sel.id,nm:sel.nama||'',belanja:bel,menit:0,dapat:est,saldo:null,ok:0};poSend(curT,x)}
function poOnRefund(r){const x=rfSaleOf(r.sale);if(!x||!x.po||!x.po.mid)return;const t=curT,full=rfLeft(x,null).tot<=0;
 PO_A.refund(t,x.id,Math.round(+r.tot||0),full,r.id).then(z=>{if(z&&!z.ulang&&(z.poin||z.kembali)){r.po={poin:z.poin||0,kembali:z.kembali||0};toast('Poin '+(x.po.nm||'member')+' dikurangi '+poN(z.poin||0)+(z.kembali?', '+poN(z.kembali)+' poin tukar dikembalikan':''))}})
  .catch(e=>toast('Poin member belum dikurangi: '+((e&&e.message)||e)))}
const poFails=()=>salesOf(curT).slice(0,500).filter(x=>x.po&&!x.po.ok&&x.po.gagal);
function poRetry(id){const x=salesOf(curT).find(z=>z.id===id);if(!x||!x.po)return;const rf=rfOfSale(x.id).filter(r=>r.st==='selesai').reduce((a,r)=>a+(+r.tot||0),0);if(rf)x.po.belanja=Math.max(0,x.po.belanja-rf);poSend(curT,x).then(()=>{if(x.po.ok)toast('Poin '+(x.po.nm||'member')+' tercatat: +'+poN(x.po.dapat));rerender()})}
/* kasir: pilih member, tukar poin */
function poBox(tb,i){if(!pjSell())return '';poLoadCfg();if(!poOn())return '';const p=tb.po,lock=parts.some(x=>x.paid);
 if(!p)return `<button type="button" class="btn ghost" style="width:100%;margin-top:8px" data-po="pick" data-pov="${i}">Member & poin</button>`;const b=bill(tb);
 return `<div class="part" style="margin-top:12px"><div class="row" style="justify-content:space-between;align-items:center"><span><b>Member</b> · ${xe(p.nm||'-')}${p.lv?` <span class="pill p-info">${xe(p.lv)}</span>`:''}<br><small>Saldo ${poN(p.saldo)} poin${p.disc?' · diskon level '+p.disc+'% F&B':''}</small></span>${b.vp?`<b style="color:var(--ok)">-${rp(b.vp)}</b>`:''}</div>
 <div class="row" style="gap:6px;margin-top:8px">${p.pk?`<button type="button" class="btn ghost sm" data-po="untukar" data-pov="${i}" ${lock?'disabled':''}>Batalkan tukar ${poN(p.pk)} poin</button>`:`<button type="button" class="btn ghost sm" data-po="tukar" data-pov="${i}" ${lock?'disabled':''}>Tukar poin</button><button type="button" class="btn ghost sm" data-po="lepas" data-pov="${i}" ${lock?'disabled':''}>Ganti member</button>`}</div>
 <small style="color:var(--mut);display:block;margin-top:6px">Poin masuk setelah tagihan lunas${poCfgOf().poin_per_jam?', termasuk bonus jam main':''}.</small></div>`}
function poPickDlg(i){const tb=tables[i];if(!tb)return;const U=PO.pick&&PO.pick.i===i?PO.pick:(PO.pick={i,q:(tb.who||'').split(/[ +(]/)[0],res:null,busy:false}),c=poCfgOf()||PO_DEF;
 openDlg(`<h2>Member & poin</h2><p style="margin-top:0">${xe(tb.n)}. Pilih member supaya poin masuk ke akunnya${(c.level||[]).some(l=>+l.disc)?' dan diskon levelnya dipakai':''}.</p>
 <form id="poPF" class="row" style="gap:8px;flex-wrap:nowrap" onsubmit="return false"><input id="poPQ" value="${xe(U.q)}" placeholder="Nama, username, atau no HP member" style="flex:1" aria-label="Cari member"><button type="submit" class="btn" data-po="pcari">${U.busy?'...':'Cari'}</button></form>
 ${U.res?(U.res.length?U.res.map(m=>`<div class="price"><span><b>${xe(m.nama||'-')}</b> <small style="color:var(--mut)">@${xe(m.username||'')}</small><br><small>${poN(m.saldo)} poin${m.level?' · '+xe(m.level):''}${m.disc?' · diskon '+m.disc+'% F&B':''}</small></span><button type="button" class="btn ghost sm" data-po="ppilih" data-pov="${xe(m.id)}">Pilih</button></div>`).join(''):'<p class="note">Member tidak ditemukan. Member harus daftar dulu di aplikasi cafe ini.</p>'):'<p class="note">Cari nama, username, atau no HP member.</p>'}
 <div class="row" style="margin-top:10px"><button type="button" class="btn ghost" data-act="dlgx">Tutup</button></div>`)}
function poTukarDlg(i){const tb=tables[i];if(!tb||!tb.po)return;const c=poCfgOf(),p=tb.po,b=bill(tb),tag=Math.max(0,Math.round(b.b0)),mx=Math.floor(tag*c.maks_persen/100),fm=Math.max(0,Math.min(+p.saldo||0,Math.floor(mx/c.nilai_poin)));
 const H=(c.hadiah||[]).map((h,k)=>({...h,k,ok:h.poin<=(+p.saldo||0)&&h.nilai<=mx}));
 openDlg(`<h2>Tukar poin</h2><p style="margin-top:0"><b>${xe(p.nm)}</b> · saldo <b>${poN(p.saldo)} poin</b><br><small style="color:var(--mut)">Tagihan sebelum potongan ${rp(tag)} · potongan maksimal ${c.maks_persen}% = ${rp(mx)}</small></p>
 ${H.length?`<h3 class="shh">Voucher</h3>${H.map(h=>`<div class="price"><span><b>${xe(h.n)}</b><br><small>${poN(h.poin)} poin · potongan ${rp(h.nilai)}</small></span><button type="button" class="btn ${h.ok?'red':'ghost'} sm" data-po="tvc" data-pov="${i}|${h.k}" ${h.ok?'':'disabled'}>Pakai</button></div>`).join('')}`:''}
 <h3 class="shh">Potongan langsung</h3><p class="note" style="margin-top:0">1 poin = ${rp(c.nilai_poin)}${c.min_tukar?' · minimal '+poN(c.min_tukar)+' poin':''}</p>
 ${fm>=Math.max(1,c.min_tukar)?`<div class="row" style="gap:8px;flex-wrap:nowrap"><input id="poTP" type="number" inputmode="numeric" min="${Math.max(1,c.min_tukar)}" max="${fm}" value="${fm}" style="flex:1" aria-label="Jumlah poin"><button type="button" class="btn red" data-po="tbebas" data-pov="${i}">Tukar</button></div><p class="note" id="poTV"></p>`:'<p class="note">Saldo poin belum cukup untuk potongan langsung.</p>'}
 <div class="row" style="margin-top:10px"><button type="button" class="btn ghost" data-act="dlgx">Tutup</button></div>`);poTV()}
function poTV(){const e=$('#poTP'),o=$('#poTV'),c=poCfgOf();if(!e||!o||!c)return;o.textContent=poN(+e.value||0)+' poin = potongan '+rp((+e.value||0)*c.nilai_poin)}
function poTukarGo(i,h,poin){const tb=tables[i];if(!tb||!tb.po)return;const p=tb.po,b=bill(tb),tag=Math.max(1,Math.round(b.b0)),ref=pjId('PO'),t=curT;
 PO_A.tukar(t,p.mid,poin,h,tag,ref).then(r=>{Object.assign(p,{pk:r.poin,val:r.nilai,hd:r.nama,ref,saldo:r.saldo});saveT();closeDlg();toast(poN(r.poin)+' poin ditukar, potongan '+rp(r.nilai));rerender()}).catch(pjErr)}
function poUntukar(i){const tb=tables[i];if(!tb||!tb.po||!tb.po.pk)return;const p=tb.po,ref=p.ref;PO_A.batal(curT,ref).then(r=>{if(tb.po===p){Object.assign(p,{pk:0,val:0,hd:''});if(r.saldo!=null)p.saldo=r.saldo}saveT();toast('Tukar poin dibatalkan, '+poN(r.poin)+' poin kembali');rerender()}).catch(pjErr)}
/* halaman staf: cari member, saldo, level, riwayat, aturan poin */
const PO_JN={dapat:'Dapat',tukar:'Tukar',batal:'Batal tukar',refund:'Refund',koreksi:'Koreksi'};
const poMutTxt=x=>x.jenis==='dapat'?'Belanja '+rp(x.belanja||0):x.jenis==='refund'?'Belanja dikembalikan '+rp(-(x.belanja||0)):x.jenis==='tukar'?xe(x.catatan||'')+' · '+rp(x.nilai||0):xe(x.catatan||'');
const poMutRows=L=>L.length?`<table class="t2 stack"><thead><tr><th>Waktu</th><th>Keterangan</th><th class="n">Poin</th></tr></thead><tbody>${L.slice(0,80).map(x=>`<tr><td data-l="Waktu">${shDT(new Date(x.at).getTime())}</td><td data-l="Keterangan"><b>${PO_JN[x.jenis]||xe(x.jenis)}</b> · ${poMutTxt(x)}${x.sale_id?'<br><small style="color:var(--mut)">'+xe(x.sale_id)+'</small>':''}${x.by?'<br><small style="color:var(--mut)">oleh '+xe(x.by)+'</small>':''}</td><td class="n" data-l="Poin" style="color:${x.poin<0?'var(--red)':'var(--ok)'}"><b>${x.poin>0?'+':''}${poN(x.poin)}</b></td></tr>`).join('')}</tbody></table>`:'<p class="note">Belum ada riwayat poin.</p>';
function poSummary(R){const lv=R.level||{},ds=lv.dasar==='belanja',need=lv.next_min!=null?Math.max(0,lv.next_min-(lv.nilai||0)):0;
 return `<div class="price"><span>Saldo poin</span><b class="total">${poN(R.saldo)}</b></div>
 <div class="price"><span>Level</span><b>${lv.n?xe(lv.n):'-'}${lv.disc?' · diskon '+lv.disc+'% F&B':''}</b></div>
 ${lv.next?`<div class="price"><span>Ke level ${xe(lv.next)}</span><b>kurang ${ds?rp(need):poN(need)+' poin'}</b></div><div style="height:6px;background:rgba(0,0,0,.08);border-radius:4px;overflow:hidden;margin:2px 0 8px"><div style="height:100%;width:${lv.next_min?Math.min(100,Math.round((lv.nilai||0)/lv.next_min*100)):0}%;background:var(--ok)"></div></div>`:''}
 <div class="price"><span>Total poin didapat</span><b>${poN(R.total_poin)}</b></div><div class="price"><span>Total belanja</span><b>${rp(R.total_belanja||0)}</b></div>`}
function poRulesTxt(c){const L=(c.level||[]).slice().sort((a,b)=>a.min-b.min);
 return `<div class="price"><span>Setiap belanja ${rp(c.rp_per_poin)}</span><b>1 poin</b></div>${c.poin_per_jam?`<div class="price"><span>Bonus per jam main</span><b>${poN(c.poin_per_jam)} poin</b></div>`:''}
 <div class="price"><span>Nilai tukar</span><b>1 poin = ${rp(c.nilai_poin)}</b></div><div class="price"><span>Batas tukar</span><b>${c.min_tukar?'min. '+poN(c.min_tukar)+' poin, ':''}maks. ${c.maks_persen}% tagihan</b></div>
 ${(c.hadiah||[]).length?`<h3 class="shh">Voucher</h3>${c.hadiah.map(h=>`<div class="price"><span>${xe(h.n)}</span><b>${poN(h.poin)} poin</b></div>`).join('')}`:''}
 ${L.length?`<h3 class="shh">Level (${c.dasar==='belanja'?'total belanja':'total poin'})</h3>${L.map(l=>`<div class="price"><span><b>${xe(l.n)}</b>${+l.disc?' · diskon '+l.disc+'% F&B':''}</span><b>${c.dasar==='belanja'?rp(l.min):poN(l.min)+' poin'}</b></div>`).join('')}`:''}`}
function poCfgForm(c){const e=PO.ed||(PO.ed=JSON.parse(JSON.stringify({...PO_DEF,...c})));const row='class="row" style="gap:6px;flex-wrap:nowrap;margin-top:6px"';
 return `<form class="card" id="poCF" onsubmit="return false"><h2>Aturan poin</h2>
 <label class="cbl"><input type="checkbox" id="pcA" ${e.aktif?'checked':''}> <span style="flex:1"><b>Aktifkan poin member</b><br><small style="color:var(--mut)">Kasir bisa memilih member di tagihan, memberi poin, dan menukar poin.</small></span></label>
 <h3 class="shh">Cara dapat poin</h3>
 <label class="f"><span>Setiap belanja berapa rupiah dapat 1 poin</span><input id="pcR" type="number" inputmode="numeric" min="100" step="1000" value="${e.rp_per_poin}"></label>
 <label class="f"><span>Bonus poin per jam main (0 = tidak ada)</span><input id="pcJ" type="number" inputmode="numeric" min="0" max="1000" value="${e.poin_per_jam}"></label>
 <p class="note" style="margin-top:-4px">Belanja = total yang dibayar member (termasuk DP booking). Bagian yang dibayar dengan poin atau saldo paket jam tidak dihitung. Penjualan paket jam ke member juga dapat poin.</p>
 <h3 class="shh">Tukar poin</h3>
 <div class="row" style="gap:10px;flex-wrap:nowrap"><label class="f" style="flex:1"><span>Nilai 1 poin (Rp)</span><input id="pcN" type="number" inputmode="numeric" min="1" value="${e.nilai_poin}"></label><label class="f" style="flex:1"><span>Minimal tukar (poin)</span><input id="pcM" type="number" inputmode="numeric" min="0" value="${e.min_tukar}"></label></div>
 <label class="f"><span>Potongan maksimal (% tagihan)</span><input id="pcP" type="number" inputmode="numeric" min="1" max="100" value="${e.maks_persen}"></label>
 <div class="f"><span>Voucher (opsional): nama, harga poin, nilai potongan Rp</span>${e.hadiah.map((h,k)=>`<div ${row}><input class="pcHn" data-k="${k}" value="${xe(h.n)}" placeholder="Nama voucher" maxlength="40" style="flex:2;min-width:0" aria-label="Nama voucher"><input class="pcHp" data-k="${k}" type="number" min="1" value="${h.poin}" style="flex:1;min-width:0" aria-label="Harga poin"><input class="pcHv" data-k="${k}" type="number" min="1" value="${h.nilai}" style="flex:1;min-width:0" aria-label="Nilai potongan Rp"><button type="button" class="btn ghost sm" data-po="hdel" data-pov="${k}" aria-label="Hapus voucher">×</button></div>`).join('')}<button type="button" class="btn ghost sm" style="margin-top:6px" data-po="hadd">+ Voucher</button></div>
 <h3 class="shh">Level member</h3>
 <label class="f"><span>Level naik otomatis berdasarkan</span><select id="pcD"><option value="poin" ${e.dasar==='poin'?'selected':''}>Total poin didapat</option><option value="belanja" ${e.dasar==='belanja'?'selected':''}>Total belanja (Rp)</option></select></label>
 <div class="f"><span>Nama level, ambang (${e.dasar==='belanja'?'Rp':'poin'}), diskon F&B %</span>${e.level.map((l,k)=>`<div ${row}><input class="pcLn" data-k="${k}" value="${xe(l.n)}" placeholder="Nama level" maxlength="30" style="flex:2;min-width:0" aria-label="Nama level"><input class="pcLm" data-k="${k}" type="number" min="0" value="${l.min}" style="flex:1;min-width:0" aria-label="Ambang"><input class="pcLd" data-k="${k}" type="number" min="0" max="100" value="${+l.disc||0}" style="flex:1;min-width:0" aria-label="Diskon F&B persen"><button type="button" class="btn ghost sm" data-po="ldel" data-pov="${k}" aria-label="Hapus level">×</button></div>`).join('')}<button type="button" class="btn ghost sm" style="margin-top:6px" data-po="ladd">+ Level</button></div>
 <p class="note">Diskon level berlaku otomatis untuk F&B saat member dipilih di kasir. Tidak ditumpuk dengan promo member baru: yang lebih besar yang dipakai.</p>
 <button type="button" class="btn red" style="width:100%;margin-top:10px" data-po="csave">Simpan aturan poin</button>
 <p class="note">Mengubah aturan tidak mengubah poin yang sudah didapat. Level dihitung ulang otomatis.</p></form>`}
function poCfgRead(){const e=PO.ed;if(!e||!$('#poCF'))return;const v=id=>Math.round(+(($(id)||{}).value)||0);
 Object.assign(e,{aktif:$('#pcA').checked,rp_per_poin:v('#pcR'),poin_per_jam:v('#pcJ'),nilai_poin:v('#pcN'),min_tukar:v('#pcM'),maks_persen:v('#pcP'),dasar:$('#pcD').value});
 const each=(cls,arr,k,f)=>document.querySelectorAll('#poCF .'+cls).forEach(x=>{const o=arr[+x.dataset.k];if(o)o[k]=f(x.value)});
 each('pcHn',e.hadiah,'n',x=>x.trim());each('pcHp',e.hadiah,'poin',x=>Math.round(+x||0));each('pcHv',e.hadiah,'nilai',x=>Math.round(+x||0));
 each('pcLn',e.level,'n',x=>x.trim());each('pcLm',e.level,'min',x=>Math.round(+x||0));each('pcLd',e.level,'disc',x=>Math.round(+x||0))}
function poCfgSave(){poCfgRead();const e=PO.ed;if(!e)return;const bad=s=>!s||/[<>]/.test(s);
 if(e.rp_per_poin<100||e.rp_per_poin>1e7){toast('Rupiah per poin 100 sampai 10.000.000');return}if(e.poin_per_jam<0||e.poin_per_jam>1000){toast('Bonus per jam 0 sampai 1000');return}
 if(e.nilai_poin<1||e.nilai_poin>1e6){toast('Nilai 1 poin minimal Rp1');return}if(e.min_tukar<0){toast('Minimal tukar tidak valid');return}if(e.maks_persen<1||e.maks_persen>100){toast('Potongan maksimal 1 sampai 100 persen');return}
 for(const h of e.hadiah){if(bad(h.n)||h.n.length>40){toast('Isi nama voucher (tanpa tanda < >)');return}if(h.poin<1||h.nilai<1){toast('Poin dan nilai voucher '+h.n+' minimal 1');return}}
 for(const l of e.level){if(bad(l.n)||l.n.length>30){toast('Isi nama level (tanpa tanda < >)');return}if(l.min<0){toast('Ambang level '+l.n+' tidak boleh minus');return}if(l.disc<0||l.disc>100){toast('Diskon level '+l.n+' 0 sampai 100 persen');return}}
 PO_A.save(curT,e).then(c=>{PO.cfg[curT]={...PO_DEF,...c};PO.ed=null;toast('Aturan poin tersimpan');rerender()}).catch(pjErr)}
function poLoadHist(){if(!PO.sel)return;const t=curT,id=PO.sel.id;PO_A.riwayat(t,id).then(r=>{if(PO.sel&&PO.sel.id===id){PO.hist=r;rerender()}}).catch(pjErr)}
function poSearch(){const t=curT;PO.q=(($('#poQ')||{}).value||'').trim();PO.busy=true;rerender();PO_A.cari(t,PO.q).then(L=>{PO.res=L;PO.busy=false;rerender()}).catch(e=>{PO.busy=false;pjErr(e);rerender()})}
function poKorDlg(){if(!PO.sel)return;openDlg(`<h2>Koreksi poin</h2><p style="margin-top:0">${xe(PO.sel.nama||'-')} · saldo ${poN(PO.hist?PO.hist.saldo:0)} poin</p>
 <label class="f"><span>Jumlah poin (pakai minus untuk mengurangi)</span><input id="pkP" type="number" inputmode="numeric" placeholder="Contoh: 50 atau -20"></label>
 <label class="f"><span>Alasan (wajib)</span><input id="pkW" maxlength="160" placeholder="Contoh: bonus ulang tahun"></label>
 <div class="row"><button type="button" class="btn red" data-po="korok">Simpan koreksi</button><button type="button" class="btn ghost" data-act="dlgx">Batal</button></div>`)}
function poKorGo(){const n=Math.round(+$('#pkP').value||0),w=$('#pkW').value.trim();if(!n){toast('Isi jumlah poin');return}if(w.length<3||/[<>]/.test(w)){toast('Tulis alasan koreksi');return}
 PO_A.koreksi(curT,PO.sel.id,n,w).then(()=>{closeDlg();toast('Koreksi '+(n>0?'+':'')+poN(n)+' poin tersimpan');poLoadHist()}).catch(pjErr)}
V.poin=()=>{const t=curT;if(PO.t!==t){PO.t=t;PO.sel=null;PO.hist=null;PO.res=null;PO.ed=null}poLoadCfg();if(!PO.res&&!PO.busy&&poCfgOf()){PO.busy=true;PO_A.cari(t,'').then(L=>{PO.res=L;PO.busy=false;rerender()}).catch(e=>{PO.busy=false;PO.res=[];pjErr(e)})}const c=poCfgOf(),sel=PO.sel,H=PO.hist,F=poFails();
 if(!c)return '<h1>Poin member</h1><p class="note">Memuat aturan poin...</p>';
 return `<h1>Membership <span class="code">K-08</span></h1><p class="sub">Member dapat poin dari transaksi lunas, naik level otomatis, dan bisa menukar poin jadi voucher atau potongan di kasir.</p>
 ${c.aktif?'':`<p class="alert">Membership belum aktif di cafe ini.${poAdm()?' Buka <a href="#aturanpoin">Pengaturan cafe > Aturan membership</a>, centang Aktifkan, lalu simpan.':' Minta admin mengaktifkan di Pengaturan cafe > Aturan membership.'}</p>`}
 ${F.length?`<div class="card" style="margin-bottom:16px;border-color:var(--amber)"><h2 style="margin-top:0">Poin belum tercatat (${F.length})</h2>${F.map(x=>`<div class="price"><span>${xe(x.id)} · ${xe(x.t)} · ${xe(x.po.nm||'')}<br><small style="color:var(--mut)">${xe(x.po.gagal||'')}</small></span><button type="button" class="btn ghost sm" data-po="kirim" data-pov="${xe(x.id)}">Kirim ulang</button></div>`).join('')}</div>`:''}
 <div class="grid g2"><div class="grid" style="align-content:start"><div class="card"><h2>Cari member</h2>
 <form id="poF" class="row" style="gap:8px;flex-wrap:nowrap" onsubmit="return false"><input id="poQ" value="${xe(PO.q)}" placeholder="Nama, username, atau no HP" style="flex:1" aria-label="Cari member"><button type="submit" class="btn" data-po="cari">${PO.busy?'Mencari...':'Cari'}</button></form>
 ${PO.res?(PO.res.length?`<div style="margin-top:10px">${PO.res.map(m=>`<div class="price"><span><b>${xe(m.nama||'-')}</b> <small style="color:var(--mut)">@${xe(m.username||'')}${m.hp?' · '+xe(m.hp):''}</small><br><small>${poN(m.saldo)} poin${m.level?' · '+xe(m.level):''}</small></span><button type="button" class="btn ${sel&&sel.id===m.id?'':'ghost'} sm" data-po="pilih" data-pov="${xe(m.id)}">${sel&&sel.id===m.id?'Dipilih':'Pilih'}</button></div>`).join('')}</div>`:'<p class="note">Member tidak ditemukan. Member harus daftar dulu di aplikasi cafe ini.</p>'):'<p class="note">Kosongkan lalu tekan Cari untuk melihat semua member, urut dari poin terbanyak.</p>'}</div>
 <div class="card"><h2>Poin member${sel?': '+xe(sel.nama||'-'):''}</h2>${!sel?'<p class="note" style="margin:0">Pilih member untuk melihat saldo, level, dan riwayat poin.</p>':!H?'<p class="note">Memuat...</p>':poSummary(H)+(poAdm()?'<button type="button" class="btn ghost sm" style="margin-top:10px" data-po="kor">Koreksi poin</button>':'')+'<h3 class="shh">Riwayat poin</h3>'+poMutRows(H.mutasi||[])}</div></div>
 <div class="grid" style="align-content:start"><div class="card"><h2>Aturan poin</h2>${poRulesTxt(c)}<p class="note">${poAdm()?'<a href="#aturanpoin">Ubah aturan, level, dan voucher</a>':'Aturan diatur admin cafe.'}</p></div></div></div>`};
V.aturanpoin=()=>{const t=curT;if(PO.t2!==t){PO.t2=t;PO.ed=null}poLoadCfg();const c=poCfgOf();if(!c)return '<h1>Aturan membership</h1><p class="note">Memuat...</p>';
 return `<h1>Aturan membership</h1><p class="sub">Atur cara member dapat poin, nilai tukar poin, voucher, dan level. Kasir memakai membership di menu Kasir (tombol Member & poin) dan melihat daftar member di menu Membership.</p><div class="grid g2">${poCfgForm(c)}<div class="card" style="align-self:start"><h2>Ringkasan aturan</h2>${poRulesTxt(c)}<p class="note"><a href="#poin">Lihat daftar member</a></p></div></div>`};
/* pelanggan: poin dan level sendiri */
function poMyKey(){const mk=(member.id||member.u)+'|'+curT;if(PO.myFor!==mk){PO.myFor=mk;PO.my=null;PO.myErr=''}if(!PO.my&&!PO.myErr&&!PO.myLd){PO.myLd=1;PO_A.saya().then(r=>{PO.my=r||{saldo:0,mutasi:[],cfg:{aktif:false}};PO.myLd=0;rerender()}).catch(e=>{PO.myErr=(e&&e.message)||String(e);PO.myLd=0;rerender()})}return PO.my}
function poMyShort(){if(!member)return 'Lihat poin';const R=poMyKey();return R&&R.cfg&&R.cfg.aktif?poN(R.saldo)+' poin'+(R.level&&R.level.n?' · '+xe(R.level.n):''):'Lihat poin'}
V.poinsaya=()=>{if(!member)return V.akun();const R=poMyKey(),PK=pjPaketCard(pjMyLoad());
 return custHead('Membership','P-13','Kumpulkan poin dari setiap pembayaran di kasir, naik level, lalu tukar poin jadi potongan.')+PK+(PO.myErr?`<p class="alert">${xe(PO.myErr)}</p>`:!R?'<p class="note">Memuat...</p>':!R.cfg||!R.cfg.aktif?(PK?'':'<div class="card"><p class="note" style="margin:0">Cafe ini belum memakai poin member.</p></div>'):`
 <div class="grid g2"><div class="grid" style="align-content:start"><div class="card">${poSummary(R)}<button type="button" class="btn ghost sm" style="margin-top:10px" data-po="myref">Muat ulang</button></div>
 <div class="card"><h2>Cara dapat dan tukar poin</h2>${poRulesTxt(R.cfg)}<p class="note">Sebutkan username kamu ke kasir saat bayar supaya poin masuk. Tukar poin juga di kasir.</p></div></div>
 <div class="card"><h2>Riwayat poin</h2>${poMutRows(R.mutasi||[])}</div></div>`)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-po]');if(!b)return;const a=b.dataset.po,v=b.dataset.pov;e.preventDefault();e.stopImmediatePropagation();
 if(a==='pick'){PO.pick=null;poPickDlg(+v)}
 else if(a==='pcari'){const U=PO.pick;if(!U)return;U.q=$('#poPQ').value.trim();U.busy=true;poPickDlg(U.i);PO_A.cari(curT,U.q).then(L=>{U.res=L;U.busy=false;if(PO.pick===U)poPickDlg(U.i)}).catch(er=>{U.busy=false;pjErr(er)})}
 else if(a==='ppilih'){const U=PO.pick;if(!U)return;const m=(U.res||[]).find(x=>x.id===v),tb=tables[U.i];if(!m||!tb)return;tb.po={mid:m.id,nm:m.nama||'',lv:m.level||'',disc:+m.disc||0,saldo:+m.saldo||0};PO.pick=null;saveT();closeDlg();toast((m.nama||'Member')+' dipilih'+(m.disc?', diskon level '+m.disc+'% F&B':''));rerender()}
 else if(a==='tukar')poTukarDlg(+v);
 else if(a==='tvc'){const[i,k]=v.split('|');poTukarGo(+i,+k,0)}
 else if(a==='tbebas'){const n=Math.round(+$('#poTP').value||0);if(n<1){toast('Isi jumlah poin');return}poTukarGo(+v,-1,n)}
 else if(a==='untukar')poUntukar(+v);
 else if(a==='lepas'){const tb=tables[+v];if(!tb||!tb.po)return;if(tb.po.pk){toast('Batalkan tukar poin dulu');return}delete tb.po;saveT();PO.pick=null;poPickDlg(+v);rerender()}
 else if(a==='cari')poSearch();
 else if(a==='pilih'){const m=(PO.res||[]).find(x=>x.id===v);if(!m)return;PO.sel={...m};PO.hist=null;rerender();poLoadHist()}
 else if(a==='kor')poKorDlg();
 else if(a==='korok')poKorGo();
 else if(a==='kirim')poRetry(v);
 else if(a==='hadd'||a==='ladd'||a==='hdel'||a==='ldel'){poCfgRead();const e2=PO.ed;if(!e2)return;
  if(a==='hadd')e2.hadiah.push({n:'Voucher Rp10.000',poin:Math.ceil(10000/Math.max(1,e2.nilai_poin)),nilai:10000});
  else if(a==='ladd'){const mx=e2.level.reduce((m,l)=>Math.max(m,+l.min||0),-1);e2.level.push({n:e2.level.length?'Level '+(e2.level.length+1):'Reguler',min:mx<0?0:mx+(e2.dasar==='belanja'?1000000:100),disc:0})}
  else if(a==='hdel')e2.hadiah.splice(+v,1);else e2.level.splice(+v,1);rerender()}
 else if(a==='csave')poCfgSave();
 else if(a==='myref'){PO.my=null;PO.myErr='';rerender()}},true);
document.addEventListener('submit',e=>{const f=e.target;if(!f||(f.id!=='poF'&&f.id!=='poPF'))return;e.preventDefault();e.stopImmediatePropagation();const btn=f.querySelector('[data-po]');btn&&btn.click()},true);
document.addEventListener('input',e=>{const t=e.target;if(t&&t.id==='poTP')poTV()});
document.addEventListener('change',e=>{const t=e.target;if(t&&t.id==='pcD'&&PO.ed){poCfgRead();rerender()}});
/* ===== Paket bundling meja (Meja & tarif): sewa meja beberapa jam + menu tertentu dengan satu harga ===== */
const bnToday=()=>dKey(Date.now());
const bnTypeOk=(k,tb)=>!(k.ty||[]).length||(k.ty||[]).includes(tb.type);
const bnDateOk=k=>{const d=bnToday();return (!k.dari||d>=k.dari)&&(!k.sampai||d<=k.sampai)};
const bnAvail=tb=>BUN.filter(k=>k.on!==false&&bnDateOk(k)&&bnTypeOk(k,tb));
const bnEd=()=>['admin','spv','owner'].includes(role());
const bnItemsTxt=it=>(it||[]).map(([n,q])=>q+'x '+n).join(', ');
const bnNorm=(k,rate,pl)=>Math.round(k.menit/60*rate*pl+(k.items||[]).reduce((a,[n,q])=>{const m=menu.find(x=>x.n===n);return a+(m?m.p*q:0)},0));
/* potongan paket: (sewa normal selama durasi paket + harga normal item paket yang ada di tagihan) - harga paket */
function bnD(tb,billed){const z={bs:0,bf:0,fi:0,ss:0,d:0};const k=tb.bn;if(!k)return z;const rate=tb.lockRate||tb.rate,pl=tb.pl||4,ss=Math.min(billed,+k.menit||0)/60*rate*pl;
 let fi=0;(k.items||[]).forEach(([n,q])=>{const x=(tb.fb||[]).find(y=>y[0]===n);if(x)fi+=Math.min(q,x[1])*x[2]});const tot=ss+fi,d=Math.max(0,Math.round(tot-(+k.harga||0)));if(!tot)return z;
 const bs=Math.round(d*ss/tot);return {bs,bf:d-bs,fi,ss,d}}
function bnCard(){const ed=bnEd();return `<div class="card" style="margin-top:16px"><div class="row" style="justify-content:space-between;align-items:center"><h2 style="margin:0">Paket bundling</h2>${ed?'<button type="button" class="btn ghost sm" data-bn="baru">+ Paket bundling</button>':''}</div>
 <p class="note" style="margin-top:6px">Satu harga untuk sewa meja beberapa jam plus menu tertentu, dipilih kasir saat mulai atau bayar meja. Harga paket belum termasuk service dan PB1. Beda dengan <b>Paket jam</b> (Pengaturan cafe): paket jam adalah saldo jam yang dibeli member di depan dan dipakai berkali-kali, paket bundling dipakai sekali untuk satu sesi meja.</p>
 ${BUN.length?`<table class="t2 stack"><thead><tr><th>Paket</th><th>Isi</th><th class="n">Harga</th><th>Berlaku</th><th></th></tr></thead><tbody>${BUN.map(k=>{const t0=tables.find(t=>bnTypeOk(k,t)),nr=t0?bnNorm(k,t0.rate,4):0;return `<tr><td data-l="Paket"><b>${xe(k.n)}</b> ${k.on===false?'<span class="pill p-bad">Tidak dijual</span>':bnDateOk(k)?'':'<span class="pill">Di luar periode</span>'}<br><small style="color:var(--mut)">${(k.ty||[]).length?xe(k.ty.join(', ')):'Semua tipe meja'}</small></td><td data-l="Isi">Meja ${pjJam(k.menit)}${(k.items||[]).length?'<br><small>'+xe(bnItemsTxt(k.items))+'</small>':''}</td><td class="n" data-l="Harga"><b>${rp(k.harga)}</b>${nr>k.harga?`<br><small style="color:var(--mut)">normal ${rp(nr)} (4 org)</small>`:''}</td><td data-l="Berlaku">${k.dari||k.sampai?`${k.dari?fmtD(k.dari):'...'} s/d ${k.sampai?fmtD(k.sampai):'...'}`:'Tanpa batas'}</td><td>${ed?`<button type="button" class="btn ghost sm" data-bn="edit" data-bnv="${xe(k.id)}">Ubah</button>`:''}</td></tr>`}).join('')}</tbody></table>`:'<p class="note">Belum ada paket bundling.</p>'}</div>`}
const _bnPromo=V.promo;V.promo=()=>_bnPromo()+bnCard();
function bnDlg(id){const k=id?BUN.find(x=>x.id===id):null,v=k||{n:'',menit:180,harga:0,ty:[],items:[],dari:'',sampai:'',on:true},q=n=>{const x=(v.items||[]).find(i=>i[0]===n);return x?x[1]:0};
 openDlg(`<h2>${k?'Ubah paket bundling':'Paket bundling baru'}</h2>
 <label class="f"><span>Nama paket</span><input id="bnN" maxlength="60" value="${xe(v.n)}" placeholder="Contoh: Paket Malam 3 jam + 4 Es teh"></label>
 <div class="row" style="gap:10px;flex-wrap:nowrap"><label class="f" style="flex:1"><span>Sewa meja (jam)</span><input id="bnJ" type="number" inputmode="decimal" min="0.5" step="0.5" value="${v.menit/60}"></label><label class="f" style="flex:1"><span>Harga paket (Rp)</span><input id="bnH" type="number" inputmode="numeric" min="0" step="1000" value="${v.harga||''}"></label></div>
 <div class="f"><span>Tipe meja yang boleh</span><small style="color:var(--mut);display:block;margin-bottom:6px">Tidak dicentang semua = semua tipe meja.</small>${tyList().map(x=>`<label class="cbl"><input type="checkbox" class="bnT" value="${xe(x)}" ${(v.ty||[]).includes(x)?'checked':''}> <span style="flex:1">${xe(x)}</span></label>`).join('')}</div>
 <div class="f"><span>Menu yang termasuk (jumlah)</span><div style="max-height:220px;overflow:auto;border:1px solid var(--line);border-radius:10px;padding:6px 10px">${menu.map((m,j)=>`<div class="price"><span>${xe(m.n)} <small style="color:var(--mut)">${rp(m.p)}</small></span><input class="bnI" data-n="${xe(m.n)}" type="number" inputmode="numeric" min="0" max="50" value="${q(m.n)}" style="width:70px" aria-label="Jumlah ${xe(m.n)}"></div>`).join('')||'<p class="note">Menu belum ada.</p>'}</div></div>
 <div class="row" style="gap:10px;flex-wrap:nowrap"><label class="f" style="flex:1"><span>Berlaku dari (boleh kosong)</span><input id="bnD1" type="date" value="${xe(v.dari||'')}"></label><label class="f" style="flex:1"><span>Sampai (boleh kosong)</span><input id="bnD2" type="date" value="${xe(v.sampai||'')}"></label></div>
 <label class="cbl"><input type="checkbox" id="bnA" ${v.on!==false?'checked':''}> <span style="flex:1">Dijual di kasir</span></label>
 <p class="note">Harga paket menggantikan sewa meja selama durasi paket dan harga menu yang termasuk. Lewat dari durasi atau pesanan tambahan ditagih normal. Service dan PB1 dihitung dari harga paket.</p>
 <div class="row"><button type="button" class="btn red" data-bn="simpan" data-bnv="${k?xe(k.id):''}">Simpan paket</button>${k?`<button type="button" class="btn ghost" data-bn="hapus" data-bnv="${xe(k.id)}">Hapus</button>`:''}<button type="button" class="btn ghost" data-act="dlgx">Batal</button></div>`)}
function bnSave(id){if(!bnEd())return;const n=$('#bnN').value.trim(),menit=Math.round((+$('#bnJ').value||0)*60),harga=Math.round(+$('#bnH').value||0),ty=[...document.querySelectorAll('#dlg .bnT:checked')].map(x=>x.value),
 items=[...document.querySelectorAll('#dlg .bnI')].map(x=>[x.dataset.n,Math.max(0,Math.min(50,Math.floor(+x.value||0)))]).filter(i=>i[1]>0),dari=$('#bnD1').value,sampai=$('#bnD2').value,on=$('#bnA').checked;
 if(!n||/[<>]/.test(n)){toast('Isi nama paket (tanpa tanda < >)');return}if(menit<30||menit>1440){toast('Sewa meja 0,5 sampai 24 jam');return}if(!(harga>0)||harga>1e8){toast('Isi harga paket');return}if(dari&&sampai&&dari>sampai){toast('Tanggal mulai harus sebelum tanggal selesai');return}
 const rec={id:id||'BN-'+Date.now().toString(36).toUpperCase(),n,menit,harga,ty,items,dari,sampai,on};const i=BUN.findIndex(x=>x.id===id);if(i>=0)BUN[i]=rec;else BUN.push(rec);saveT();closeDlg();toast('Paket '+n+' tersimpan');rerender()}
/* pesan item paket ke dapur dan masukkan ke tagihan meja (stok berkurang sesuai resep) */
function bnOrder(T,k){const add=(k.items||[]).map(([n,q])=>{const x=(T.fb||[]).find(y=>y[0]===n);return [n,Math.max(0,q-(x?x[1]:0))]}).filter(i=>i[1]>0);if(!add.length)return true;
 const need={};for(const [n,q] of add){const m=menu.find(x=>x.n===n);if(!m){toast('Menu '+n+' di paket sudah tidak ada. Ubah paketnya dulu.');return false}for(const [s,v] of Object.entries(rOf(m)))need[s]=(need[s]||0)+v*q}
 const short=Object.entries(need).filter(([s,v])=>!stock[s]||stock[s].q<v);if(short.length){toast('Bahan tidak cukup untuk paket: '+short.map(([s])=>stock[s]?stock[s].n:s).join(', '));return false}
 for(const [s,v] of Object.entries(need))stock[s].q-=v;T.fb=T.fb||[];add.forEach(([n,q])=>{const m=menu.find(x=>x.n===n),x=T.fb.find(y=>y[0]===n);x?x[1]+=q:T.fb.push([n,q,m.p])});
 ordAdd({t:T.n,who:T.who||'Walk-in',items:add,note:'Paket '+k.n,src:(RL[role()]||'Kasir')+' '+(staff?staff.nama.split(' ')[0]:'')});return true}
function bnApply(T,id){const k=BUN.find(x=>x.id===id);if(!T||!k)return false;if(!bnAvail(T).some(x=>x.id===id)){toast('Paket '+k.n+' tidak berlaku untuk meja ini');return false}if(T.bn){toast('Meja ini sudah memakai paket '+T.bn.n);return false}
 if(!bnOrder(T,k))return false;T.bn={id:k.id,n:k.n,menit:k.menit,harga:k.harga,items:(k.items||[]).map(i=>i.slice())};if(T.st==='play'&&T.planMin<k.menit){T.extra=(T.extra||0)+(k.menit-T.planMin);T.planMin=k.menit;if(remain(T)>15)T.warned=false}saveT();return true}
function bnBox(tb,i){if(tb.bn){const b=bill(tb);return `<div class="part" style="margin-top:12px"><div class="row" style="justify-content:space-between;align-items:center"><span><b>Paket ${xe(tb.bn.n)}</b> · ${rp(tb.bn.harga)}<br><small>Meja ${pjJam(tb.bn.menit)}${(tb.bn.items||[]).length?' + '+xe(bnItemsTxt(tb.bn.items)):''}</small></span><b style="color:var(--ok)">${b.bs+b.bf?'-'+rp(b.bs+b.bf):''}</b></div><button type="button" class="btn ghost sm" style="margin-top:8px" data-bn="lepas" data-bnv="${i}" ${parts.some(p=>p.paid)?'disabled':''}>Lepas paket</button></div>`}
 const L=bnAvail(tb);return L.length?`<button type="button" class="btn ghost" style="width:100%;margin-top:12px" data-bn="pilih" data-bnv="${i}">Pakai paket bundling</button>`:''}
function bnPickDlg(i){const tb=tables[i];if(!tb)return;const L=bnAvail(tb),rate=tb.lockRate||tb.rate,pl=tb.pl||4;
 openDlg(`<h2>Paket bundling · ${xe(tb.n)}</h2><p style="margin-top:0;color:var(--mut)">${pl} orang · tarif ${rp(rate)}/jam/orang. Menu paket langsung dikirim ke dapur.</p>${L.map(k=>{const nr=bnNorm(k,rate,pl);return `<div class="part"><div class="row" style="justify-content:space-between;align-items:center;gap:10px"><span><b>${xe(k.n)}</b><br><small>Meja ${pjJam(k.menit)}${(k.items||[]).length?' + '+xe(bnItemsTxt(k.items)):''}</small><br><small style="color:var(--mut)">Normal ${rp(nr)}${nr>k.harga?' · hemat '+rp(nr-k.harga):''}</small></span><button type="button" class="btn red sm" data-bn="pakai" data-bnv="${i}|${xe(k.id)}">${rp(k.harga)}</button></div></div>`}).join('')||'<p class="note">Tidak ada paket untuk meja ini.</p>'}
 <div class="row" style="margin-top:12px"><button type="button" class="btn ghost" data-act="dlgx">Tutup</button></div>`)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-bn]');if(!b)return;const a=b.dataset.bn,v=b.dataset.bnv||'';e.preventDefault();e.stopImmediatePropagation();
 if(a==='baru')bnDlg('');else if(a==='edit')bnDlg(v);else if(a==='simpan')bnSave(v);
 else if(a==='hapus'){if(!bnEd())return;const i=BUN.findIndex(x=>x.id===v);if(i>=0){const n=BUN[i].n;BUN.splice(i,1);saveT();closeDlg();toast('Paket '+n+' dihapus');rerender()}}
 else if(a==='pilih')bnPickDlg(+v);
 else if(a==='pakai'){const [i,id]=v.split('|');if(bnApply(tables[+i],id)){closeDlg();toast('Paket dipakai di '+tables[+i].n);rerender()}}
 else if(a==='lepas'){const T=tables[+v];if(!T||!T.bn)return;const n=T.bn.n;delete T.bn;saveT();toast('Paket '+n+' dilepas. Menu yang sudah dipesan tetap ditagih harga normal.');rerender()}},true);
document.addEventListener('change',e=>{const t=e.target;if(t&&t.id==='sBn'){const k=BUN.find(x=>x.id===t.value),s=$('#sPlan');if(k&&s&&[...s.options].some(o=>+o.value===k.menit))s.value=String(k.menit)}});
/* ===== QR kursi & skor sinkron ===== */
/* ===== QR kursi & skor sinkron =====
   Satu papan skor per sesi meja (server: tabel meja_skor). Kasir/staf membuat QR kursi dari meja yang sedang main.
   Pemain scan QR -> halaman "lihatskor" (tanpa login: hanya melihat). Member yang login bisa duduk di kursi, dan
   mencatat skor kalau kasir mengizinkan. Perhitungan skor memakai fungsi yang sama dengan Papan skor (deltas/score),
   jadi semua aturan (Sederhana, Hong Kong, Taiwan, Riichi, Traditional, Menang saja, ORAMA 108) tetap sama. */
const SKD=(()=>{ // tiruan server untuk mode demo (data di perangkat, antar tab lewat BroadcastChannel)
 const K='cm-skor-demo',RU=Object.keys(RULES),bc=('BroadcastChannel' in window)?new BroadcastChannel('cm-skor-demo'):null;
 const db=()=>{try{return JSON.parse(localStorage.getItem(K)||'{}')}catch(_){return {}}},put=o=>{try{localStorage.setItem(K,JSON.stringify(o))}catch(_){}};
 const hx=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
 const isSt=()=>['user','spv','admin','owner'].includes(role()),me=()=>member&&member.u?member.u:'';
 const nm=(n,k)=>{const s=String(n||'').replace(/\s+/g,' ').trim();if(!s)return 'Pemain '+(k+1);if(/[<>"'&`]/.test(s))throw new Error('Nama pemain tidak boleh berisi < > " \' & `');return s.slice(0,30)};
 const aktif=r=>r.status==='aktif'&&Date.now()-r.at<18*3600e3;
 const js=r=>{const st=isSt(),u=me();let saya=-1;const ks=r.kursi.map((x,i)=>{if(u&&x.uid===u)saya=i;return {n:x.n,akun:!!x.uid,saya:!!u&&x.uid===u,...(st?{u:x.u,uid:x.uid}:{})}}),a=aktif(r);
  if(!a&&!st&&saya<0)return {status:'tutup',meja:r.meja,cafe:r.cafe,slug:r.slug,tenant:r.tenant};
  return {status:a?'aktif':'tutup',meja:r.meja,tenant:r.tenant,slug:r.slug,cafe:r.cafe,rule:r.rule,kursi:ks,rounds:JSON.parse(JSON.stringify(r.rounds)),rcfg:{...r.rcfg},pemula:r.pemula,catat:r.catat,versi:r.versi,saya,staf:st,boleh:a&&(st||(r.catat&&saya>=0)),dibuat_at:new Date(r.at).toISOString(),...(st||(a&&saya>=0)?{token:r.token}:{}),...(st?{id:r.token}:{})}};
 const save=(o,r)=>{r.versi++;o[r.token]=r;put(o);bc&&bc.postMessage({tok:r.token,v:r.versi})};
 const get=t=>{const o=db(),r=o[t];if(!r||!aktif(r))throw new Error('Sesi skor meja ini sudah ditutup');return [o,r]};
 const sr=r=>{if(!r||typeof r!=='object'||!/^[A-Za-z0-9]{4,24}$/.test(r.id||''))throw new Error('Nomor ronde tidak valid');const o={id:r.id};
  for(const[k,v]of Object.entries(r)){if(['w','d','dl','k','pen'].includes(k)){if(v===null)o[k]=null;else if([0,1,2,3].includes(v))o[k]=v;else throw new Error('Kursi di data ronde tidak valid')}
   else if(k==='f'||k==='v'){if(typeof v!=='number')throw new Error('Nilai ronde harus angka');o[k]=v}else if(k==='how'){if(!['zimo','buang'].includes(v))throw new Error('Cara menang tidak valid');o[k]=v}
   else if(k==='ls'){if(!Array.isArray(v)||v.length!==4||v.some(x=>typeof x!=='number'))throw new Error('Skor tangan harus 4 angka');o.ls=v.slice()}}return o};
 const P=f=>new Promise((ok,no)=>setTimeout(()=>{try{ok(f())}catch(e){no(e)}},60));
 return {
  myId:()=>me(),
  skorBuka:(tid,meja,ru,ks)=>P(()=>{if(!isSt())throw new Error('Hanya kasir, supervisor, atau admin cafe ini yang bisa membuat QR kursi');if(!tables.some(t=>t.n===meja&&(t.st==='play'||t.st==='bill')))throw new Error('Meja '+meja+' belum dibuka. Mulai main dulu di kasir.');
   const o=db();let r=Object.values(o).find(x=>x.tenant===tid&&x.meja===meja&&aktif(x));if(r)return js(r);const t=tOf(tid)||{};
   r={token:hx(),tenant:tid,slug:t.slug||'',cafe:t.n||'',meja,status:'aktif',rule:RU.includes(ru)?ru:'sederhana',kursi:[0,1,2,3].map(k=>({n:nm(ks&&ks[k],k)})),rounds:[],rcfg:{n:null,rw:-1},pemula:false,catat:false,versi:0,at:Date.now()};save(o,r);return js(r)}),
  skorLihat:t=>P(()=>{const r=db()[t];return r?js(r):null}),
  skorAktif:tid=>P(()=>Object.values(db()).filter(x=>x.tenant===tid&&aktif(x)).map(js)),
  skorSimpan:(t,ops)=>P(()=>{const[o,r]=get(t),st=isSt(),u=me(),saya=r.kursi.findIndex(x=>u&&x.uid===u);if(!st&&!(r.catat&&saya>=0))throw new Error('Skor meja ini dicatat oleh kasir. Minta kasir mengizinkan pemain mencatat skor.');
   let R=r.rounds.slice();for(const op of ops){if(op.t==='add'){const x=sr(op.r);if(!R.some(y=>y.id===x.id))R.push(x)}else if(op.t==='del')R=R.filter(y=>y.id!==op.id);else if(op.t==='upd'){const x=sr(op.r);R=R.map(y=>y.id===x.id?x:y)}else if(op.t==='reset')R=[];
    else if(op.t==='meta'){if('rule' in op&&op.rule!==r.rule){if(!st)throw new Error('Aturan skor hanya bisa diganti kasir');if(!RU.includes(op.rule))throw new Error('Aturan skor tidak dikenal');r.rule=op.rule}if(op.rcfg)r.rcfg={n:op.rcfg.n==null?null:+op.rcfg.n,rw:+op.rcfg.rw};if('pemula' in op)r.pemula=!!op.pemula}
    else if(op.t==='kursi'){if(!st)throw new Error('Nama kursi hanya bisa diganti kasir');const n=nm(op.n,op.k);if(n!==r.kursi[op.k].n)r.kursi[op.k]={n}}else if(op.t==='catat'){if(!st)throw new Error('Hanya kasir yang bisa mengizinkan pemain mencatat skor');r.catat=!!op.on}else throw new Error('Perubahan skor tidak dikenal')}
   if(R.length>400)throw new Error('Maksimal 400 ronde per sesi');r.rounds=R;save(o,r);return js(r)}),
  skorDuduk:(t,k)=>P(()=>{const[o,r]=get(t),u=me();if(!u||role()!=='tamu')throw new Error('Masuk akun member dulu untuk duduk di kursi');const x=r.kursi[k];if(x.uid&&x.uid!==u)throw new Error('Kursi ini sudah dipakai akun lain. Pilih kursi lain atau minta kasir mengosongkannya.');
   r.kursi=r.kursi.map((y,i)=>i===k?{n:nm(String(member.nama||u).replace(/[<>"'&`]/g,''),i),uid:u,u}:y.uid===u?{n:'Pemain '+(i+1)}:y);save(o,r);return js(r)}),
  skorLepas:t=>P(()=>{const[o,r]=get(t),u=me();r.kursi=r.kursi.map((y,i)=>y.uid===u?{n:'Pemain '+(i+1)}:y);save(o,r);return js(r)}),
  skorTutup:(tid,meja)=>P(()=>{const o=db();let n=0;Object.values(o).forEach(r=>{if(r.tenant===tid&&r.meja===meja&&r.status==='aktif'){r.status='tutup';save(o,r);n++}});return n}),
  skorRiwayat:()=>P(()=>{const u=me();return u?Object.values(db()).filter(r=>r.kursi.some(x=>x.uid===u)).sort((a,b)=>b.at-a.at).map(js):[]}),
  skorDengar:(t,cb)=>{const f=e=>{const m=e.data||{};if(m.tok===t)cb({v:m.v})},g=e=>{if(e.key===K)cb({})};bc&&bc.addEventListener('message',f);addEventListener('storage',g);setTimeout(()=>cb({sub:'SUBSCRIBED'}),0);return ()=>{bc&&bc.removeEventListener('message',f);removeEventListener('storage',g)}}};
})();
const SKA=CLOUD?CMB:SKD;
const SKST=()=>['user','spv','admin'].includes(role())||(role()==='owner'&&ownerIn);
const skCanon=x=>Array.isArray(x)?x.map(skCanon):x&&typeof x==='object'?Object.keys(x).sort().reduce((o,k)=>(o[k]=skCanon(x[k]),o),{}):x;
const skRid=()=>Date.now().toString(36).slice(-5)+Math.random().toString(36).slice(2,8);
const skLbl=d=>({orama:'Permainan',trad:'Tangan'}[d&&d.rule]||'Ronde');
const skClean=n=>String(n||'').replace(/[<>"'&`]/g,'').replace(/\s+/g,' ').trim().slice(0,30);
const skUrl=(d,k)=>`${WEBU}?skor=${d.token}&k=${k}#${d.slug||(tOf(d.tenant)||{}).slug||''}-lihatskor`;
let SKB=null;           // papan skor yang tersambung ke sesi meja: {tok, d, base, busy, again, un, iv}
const SKV={tok:'',k:-1,d:null,err:'',un:null,iv:0,live:false,busy:false}; // halaman lihat skor
const SKM={};           // kasir: nama meja -> sesi aktif (untuk tombol dan pisah tagihan)
let skmFor='',skmAt=0;
// hitung skor dengan aturan sesi tanpa mengubah papan lokal
function skHitung(d){const sv=[rule,rounds,rCfg];try{rule=RULES[d.rule]?d.rule:'sederhana';rounds=d.rounds||[];rCfg=d.rcfg||{n:null,rw:-1};
 const s=score(),dl=curDealer(),g=games(),N=gTarget(),rw=roundWind(),win=[0,1,2,3].map(i=>seatW(i)),ord=s.map((v,i)=>[v,i]).sort((a,b)=>b[0]-a[0]);
 return {s,dl,g,N,rw,win,ord,showD:DEALER_RULES.includes(rule)}}finally{[rule,rounds,rCfg]=sv}}
const skSnap=()=>skCanon({rule,rounds,rcfg:{n:rCfg.n==null?null:rCfg.n,rw:rCfg.rw},pemula:!!oramaPemula,players:players.slice()});
function skApply(d){if(!SKB)return;SKB.d=d;if(d.status!=='aktif'){skLepasPapan('Sesi skor '+d.meja+' sudah ditutup. Papan kembali ke mode lokal.');return}
 rule=RULES[d.rule]?d.rule:'sederhana';rounds=JSON.parse(JSON.stringify(d.rounds||[]));rCfg={n:d.rcfg&&d.rcfg.n!=null?d.rcfg.n:null,rw:d.rcfg&&d.rcfg.rw!=null?d.rcfg.rw:-1};oramaPemula=!!d.pemula;
 (d.kursi||[]).forEach((x,i)=>{players[i]=x.n;if(SEATS[i])Object.assign(SEATS[i],{n:x.n,st:x.akun?'akun':'tamu',u:x.u||''})});SKB.base=JSON.stringify(skSnap())}
function skDiff(a,b){const ops=[],A=new Map(a.rounds.map(r=>[r.id,JSON.stringify(r)])),B=new Set(b.rounds.map(r=>r.id));
 if(a.rule!==b.rule)ops.push({t:'meta',rule:b.rule});
 if(!b.rounds.length&&a.rounds.length)ops.push({t:'reset'});else a.rounds.forEach(r=>{if(!B.has(r.id))ops.push({t:'del',id:r.id})});
 b.rounds.forEach(r=>{const j=JSON.stringify(r);if(!A.has(r.id))ops.push({t:'add',r});else if(A.get(r.id)!==j)ops.push({t:'upd',id:r.id,r})});
 if(JSON.stringify(a.rcfg)!==JSON.stringify(b.rcfg)||a.pemula!==b.pemula)ops.push({t:'meta',rcfg:b.rcfg,pemula:b.pemula});
 if(SKB&&SKB.d&&SKB.d.staf)b.players.forEach((n,k)=>{if(n!==a.players[k])ops.push({t:'kursi',k,n})});return ops}
// dipanggil setelah setiap render: kirim perubahan papan lokal ke server
function skPush(){if(!SKB||!SKB.d||SKB.busy)return;if(!SKB.d.boleh){if(SKB.base&&JSON.stringify(skSnap())!==SKB.base)skApply(SKB.d);return}
 const a0=JSON.parse(SKB.base);if(a0.rule!==rule&&rounds.length&&rounds.some(r=>!r.id))rounds=[];
 rounds.forEach(r=>{if(!r.id)r.id=skRid()});players.forEach((n,i)=>{const c=skClean(n)||('Pemain '+(i+1));if(c!==n)players[i]=c});
 const cur=skSnap(),cj=JSON.stringify(cur);if(cj===SKB.base)return;const ops=skDiff(a0,cur);if(!ops.length){SKB.base=cj;return}
 SKB.busy=true;const me=SKB;SKA.skorSimpan(me.tok,ops).then(d=>{me.busy=false;if(SKB!==me)return;const now=JSON.stringify(skSnap());
  if(now!==cj){me.base=cj;me.d=d;skPush();return}const was=JSON.stringify(skSnap());skApply(d);if(JSON.stringify(skSnap())!==was)skIdle()})
 .catch(err=>{me.busy=false;if(SKB!==me)return;toast(err.message);skTarik(true)})}
function skIdle(){const a=document.activeElement;if(dlgOpen||(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)&&a.closest('#view'))){clearTimeout(skIdle.t);skIdle.t=setTimeout(skIdle,900);return}rerender()}
// ambil isi terbaru (kabar realtime atau pemeriksaan berkala)
function skTarik(force){if(!SKB||SKB.busy)return;const me=SKB;if(!force&&JSON.stringify(skSnap())!==me.base){skPush();return}
 SKA.skorLihat(me.tok).then(d=>{if(SKB!==me||me.busy||!d)return;if(!force&&JSON.stringify(skSnap())!==me.base)return;if(d.versi===(me.d&&me.d.versi)&&!force)return;const was=JSON.stringify(skSnap());skApply(d);if(!SKB||JSON.stringify(skSnap())!==was||force)skIdle()}).catch(()=>{})}
function skPasang(d){skLepasPapan();if(!d||!d.token)return;SKB={tok:d.token,d:null,base:'',busy:false};skApply(d);const me=SKB;
 me.un=SKA.skorDengar(d.token,p=>{if(p.sub)return;if(SKB===me)skTarik()});me.iv=setInterval(()=>{if(SKB===me&&!document.hidden)skTarik()},6000)}
function skLepasPapan(msg){if(!SKB)return;const me=SKB;SKB=null;try{me.un&&me.un()}catch(_){}clearInterval(me.iv);
 rounds=[];rCfg={n:null,rw:-1};players.forEach((_,i)=>{players[i]='Pemain '+(i+1)});SEATS.forEach((x,i)=>Object.assign(x,{n:'Pemain '+(i+1),st:'tamu',u:''}));if(msg){toast(msg);skIdle()}}
// kasir: daftar sesi aktif per meja (dipakai tombol QR kursi dan label pisah tagihan)
function skmLoad(force){if(!SKST()||!curT)return;if(!force&&skmFor===curT&&Date.now()-skmAt<20000)return;skmFor=curT;skmAt=Date.now();const t0=curT;
 SKA.skorAktif(t0).then(L=>{if(curT!==t0)return;const was=JSON.stringify(SKM);Object.keys(SKM).forEach(k=>delete SKM[k]);(L||[]).forEach(d=>{SKM[d.meja]=d});if(JSON.stringify(SKM)!==was&&/kasir|skor$/.test(location.hash))skIdle()}).catch(()=>{})}
function skBuka(i,then){const t=tables[i];if(!t)return;const nm=SKM[t.n]?null:[0,1,2,3].map(k=>k===0?skClean((t.who||'').split(/[+,(]/)[0]):'');
 const go=(n)=>SKA.skorBuka(curT,t.n,SKM[t.n]?undefined:'sederhana',nm).then(d=>{SKM[t.n]=d;then(d)}).catch(err=>{if(n<2&&/belum dibuka/.test(err.message)){setTimeout(()=>go(n+1),2500);return}toast(err.message)});go(0)}
function skQrHtml(d,sz){const R=skHitung(d);return [0,1,2,3].map(k=>`<div class="skq"><b>${xe(d.meja)} · Kursi ${k+1}</b><small>${W4[R.win[k]]}${R.showD&&R.dl===k?' · dealer':''} · ${xe(d.kursi[k].n)}</small>${CMB.qrSvg(skUrl(d,k),sz)}</div>`).join('')}
function skQrDlg(d){openDlg(`<h2>QR kursi · ${xe(d.meja)}</h2><p style="margin-top:0;color:var(--mut)">Pemain scan QR di kursinya dengan kamera HP. Skor tampil langsung di HP tanpa pasang aplikasi, dan ikut berubah setiap kali skor dicatat. Member yang masuk akun bisa duduk di kursi supaya skornya masuk Riwayat skor. QR berhenti berlaku begitu meja dibayar atau dikosongkan.</p>
 <div class="skqg">${skQrHtml(d,150)}</div>
 <label class="cbl" style="margin:12px 0"><input type="checkbox" data-skizin="${xe(d.token)}" ${d.catat?'checked':''}> <span>Member yang duduk boleh mencatat skor dari HP-nya<br><small style="color:var(--mut)">Kalau tidak dicentang, hanya kasir yang mencatat. Pemain tanpa akun selalu hanya bisa melihat.</small></span></label>
 <div class="row"><button type="button" class="btn red" data-skpapan="${xe(d.token)}">Buka papan skor meja ini</button><button type="button" class="btn ghost" data-skpng="${xe(d.token)}">Simpan gambar QR (untuk dicetak)</button><button type="button" class="btn ghost" data-lcp="${xe(skUrl(d,0))}">Salin link</button><button type="button" class="btn ghost" data-sktutup="${xe(d.meja)}">Tutup sesi skor</button><button type="button" class="btn ghost" data-act="dlgx">Tutup</button></div>`)}
// gambar 2x2 QR kursi (PNG) untuk dicetak atau dikirim
function skPng(d){const W=1240,H=1500,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,H);x.fillStyle='#111';x.textAlign='center';
 x.font='700 44px sans-serif';x.fillText(((tOf(d.tenant)||{}).n||d.cafe||'Cafe Mahjong')+' · '+d.meja,W/2,70);x.font='28px sans-serif';x.fillText('Scan QR di kursimu untuk melihat skor langsung. Berlaku selama sesi meja ini.',W/2,115);
 const L=[0,1,2,3].map(k=>new Promise(ok=>{const im=new Image();im.onload=()=>ok(im);im.onerror=()=>ok(null);const sv=CMB.qrSvg(skUrl(d,k),480);im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(/xmlns=/.test(sv)?sv:sv.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '))}));
 return Promise.all(L).then(I=>{I.forEach((im,k)=>{const cx=(k%2)*W/2+W/4,cy=170+Math.floor(k/2)*660;x.font='700 40px sans-serif';x.fillText('KURSI '+(k+1),cx,cy+20);if(im)x.drawImage(im,cx-240,cy+40,480,480);x.font='26px sans-serif';x.fillText(d.meja,cx,cy+560)});
  return new Promise(ok=>c.toBlob(ok,'image/png'))}).then(b=>CMB.saveFile?CMB.saveFile(b,'qr-kursi-'+d.meja.toLowerCase().replace(/[^a-z0-9]+/g,'-')+'.png'):'').then(m=>m&&toast(m))}
const skKasirBtn=(t,i)=>t.st==='play'||t.st==='bill'?`<button type="button" class="btn ghost" style="width:100%;margin-top:10px" data-skqr="${i}">${SKM[t.n]?'QR kursi & skor meja (aktif)':'Buat QR kursi & skor sinkron'}</button>`:'';
// kartu di atas Papan skor: sambungkan papan ke meja
function skBindCard(){if(SKB&&SKB.d){const d=SKB.d,n=(d.kursi||[]).filter(x=>x.akun).length;return `<div class="card skbind" style="margin-bottom:16px"><div class="row" style="justify-content:space-between;align-items:center;gap:10px"><div style="flex:1;min-width:220px"><h2 style="margin:0">Skor ${xe(d.meja)} tersinkron <span class="pill p-ok">Langsung</span></h2><small style="color:var(--mut)">Setiap ronde yang disimpan langsung tampil di HP semua pemain di meja ini.${d.staf?` ${n} kursi terhubung akun member. Pemain ${d.catat?'yang duduk boleh':'tidak bisa'} mencatat skor.`:''}</small></div>
 <div class="row" style="gap:6px">${d.staf?`<button type="button" class="btn ghost sm" data-skqrt="${xe(d.token)}">QR kursi</button>`:''}<button type="button" class="btn ghost sm" data-sklihat="${xe(d.token)}">Tampilan pemain</button><button type="button" class="btn ghost sm" data-skputus="1">Lepas dari meja</button></div></div>
 <div class="seats" style="margin-top:12px">${(d.kursi||[]).map((x,i)=>`<div class="seat"><small style="color:var(--mut)">Kursi ${i+1}</small>${d.staf?`<input class="skn" data-skn="${i}" value="${xe(players[i])}" maxlength="30" aria-label="Nama kursi ${i+1}" ${x.akun?'readonly title="Terhubung akun member"':''}>`:`<b style="display:block">${xe(x.n)}</b>`}<div>${x.akun?`<span class="pill p-ok">Akun${d.staf&&x.u?' @'+xe(x.u):''}</span>`:'<span class="pill p-mut">Tamu</span>'}${x.saya?' <small>(kamu)</small>':''}</div></div>`).join('')}</div></div>`}
 if(!SKST())return '';const L=tables.map((t,i)=>[t,i]).filter(([t])=>t.st==='play'||t.st==='bill');if(!L.length)return '';
 return `<div class="card" style="margin-bottom:16px"><div class="row" style="align-items:end;gap:10px"><label class="f" style="margin:0;flex:1;min-width:200px"><span>Sambungkan papan skor ke meja (skor tampil di HP pemain lewat QR kursi)</span><select id="skMejaSel"><option value="">Pilih meja yang sedang main</option>${L.map(([t,i])=>`<option value="${i}">${xe(t.n)} · ${xe(t.who||'')}${SKM[t.n]?' · QR aktif':''}</option>`).join('')}</select></label></div></div>`}
// halaman pemain: lihat skor meja lewat QR (tanpa login)
function skvStart(){const q=new URLSearchParams(location.search),t=(q.get('skor')||'').toLowerCase();if(/^[a-f0-9]{32}$/.test(t)){SKV.tok=t;SKV.k=Math.max(-1,Math.min(3,parseInt(q.get('k')??'-1',10)));try{sessionStorage.setItem('cm-skor-tok',t+'|'+SKV.k)}catch(_){}}
 else if(!SKV.tok){try{const[a,b]=(sessionStorage.getItem('cm-skor-tok')||'').split('|');if(/^[a-f0-9]{32}$/.test(a)){SKV.tok=a;SKV.k=+b}}catch(_){}}}
function skvOn(){if(!SKV.tok)return;if(SKV.un&&SKV.on===SKV.tok)return;skvOff();SKV.on=SKV.tok;const t=SKV.tok;SKV.un=SKA.skorDengar(t,p=>{if(p.sub){SKV.live=p.sub==='SUBSCRIBED';return}skvTarik()});
 SKV.iv=setInterval(()=>{if(!document.hidden)skvTarik()},SKV.live?15000:4000);skvTarik()}
function skvOff(){try{SKV.un&&SKV.un()}catch(_){}SKV.un=null;SKV.on='';clearInterval(SKV.iv)}
function skvTarik(){if(!SKV.tok||SKV.busy)return;SKV.busy=true;const t=SKV.tok;SKA.skorLihat(t).then(d=>{SKV.busy=false;if(SKV.tok!==t)return;const was=JSON.stringify(SKV.d);SKV.d=d||{status:'hilang'};SKV.err='';if(JSON.stringify(SKV.d)!==was&&/lihatskor$/.test(location.hash))skIdle()})
 .catch(err=>{SKV.busy=false;SKV.err=err.message;if(/lihatskor$/.test(location.hash))skIdle()})}
V.lihatskor=()=>{skvStart();if(!SKV.tok)return `<h1>Skor meja</h1><div class="card" style="max-width:560px"><p style="margin:0">Scan QR di kursi meja mahjong dengan kamera HP untuk melihat skor meja itu secara langsung.</p></div>`;
 skvOn();const d=SKV.d;if(!d)return `<h1>Skor meja</h1><div class="card" style="max-width:560px"><p style="margin:0">${SKV.err?xe(SKV.err):'Memuat skor meja...'}</p></div>`;
 if(d.status!=='aktif')return `<h1>Skor ${xe(d.meja||'meja')}</h1><div class="card" style="max-width:560px"><h2 style="margin-top:0">${d.status==='hilang'?'QR tidak dikenal':'Sesi skor sudah ditutup'}</h2><p style="margin:0;color:var(--mut)">${d.status==='hilang'?'Kode QR ini tidak ditemukan. Minta QR kursi terbaru ke kasir.':'QR ini hanya berlaku selama meja dimainkan. Kalau meja dibuka lagi, minta kasir QR kursi yang baru.'}</p>${member?'<a href="#riwayatskor" class="btn ghost" style="text-decoration:none;display:inline-block;margin-top:12px">Lihat riwayat skor saya</a>':''}</div>`;
 const R=skHitung(d),lab=skLbl(d),lb=lab.toLowerCase(),RU=RULES[d.rule]||RULES.sederhana,k=SKV.k,fin=R.N&&R.g>=R.N,me=d.saya,
  nmK=i=>xe(d.kursi[i].n),cara=r=>r.k!=null?`${nmK(r.k)} kuartet ${r.v===6?'tertutup':'terbuka'} +${r.v}`:r.pen!=null?`Sanksi ${nmK(r.pen)} (lawan +5)`:r.w==null?'Seri':`${nmK(r.w)} ${d.rule==='trad'?'Mah Jong':r.how==='zimo'?'zimo':'dari buangan '+nmK(r.d)}${RU.u?' · '+Number(r.f).toLocaleString('id-ID'):''}`;
 const act=member&&role()==='tamu'?(me>=0?`<p style="margin:0 0 10px">Kamu duduk di <b>Kursi ${me+1}</b>. Skor sesi ini masuk ke Riwayat skor akunmu.</p><div class="row" style="gap:8px">${d.boleh?'<button type="button" class="btn red" data-skcatat="1">Catat skor dari HP ini</button>':''}${k>=0&&k!==me?`<button type="button" class="btn ghost" data-skduduk="${k}">Pindah ke Kursi ${k+1}</button>`:''}<button type="button" class="btn ghost" data-sklepas="1">Berdiri dari kursi</button></div>`
   :`<p style="margin:0 0 10px">Duduk di kursi supaya namamu tampil di papan dan skor sesi ini masuk Riwayat skor.</p><div class="row" style="gap:8px">${(k>=0?[k]:[0,1,2,3]).map(i=>`<button type="button" class="btn ${i===k?'red':'ghost'}" data-skduduk="${i}" ${d.kursi[i].akun?'disabled':''}>Duduk di Kursi ${i+1}${d.kursi[i].akun?' (terisi)':''}</button>`).join('')}</div>`)
  :d.staf?`<div class="row"><button type="button" class="btn red" data-skcatat="1">Buka papan skor kasir</button></div>`
  :`<p style="margin:0 0 10px;color:var(--mut)">Kamu melihat sebagai tamu. Skor dicatat oleh kasir${d.catat?' atau pemain yang masuk akun':''}.</p><button type="button" class="btn ghost" data-skmasuk="1">Masuk akun member untuk duduk di kursi</button>`;
 return `<h1>Skor ${xe(d.meja)} <span class="pill p-ok">${SKV.live?'Langsung':'Diperbarui tiap 4 detik'}</span></h1><p class="sub">${xe(d.cafe||'')} · ${xe(RU.n)}${k>=0?` · QR Kursi ${k+1}`:''}</p>
 <div class="players">${d.kursi.map((x,i)=>`<div class="pl ${R.ord[0][1]===i&&R.g?'lead':''} ${i===(me>=0?me:k)?'skme':''}"><div class="w">Kursi ${i+1} · ${W4[R.win[i]]}${R.showD&&R.dl===i&&!fin?' · dealer':''}</div><b>${xe(x.n)}</b><div class="s">${d.rule==='riichi'?R.s[i].toLocaleString('id-ID'):nf(R.s[i])}</div></div>`).join('')}</div>
 <div class="grid g2" style="margin-top:16px"><div class="card"><h2>${fin?`Sesi selesai (${R.N} ${lb})`:`${lab} ${R.g+1}${R.N?' dari '+R.N:''} · Angin ronde ${W4[R.rw]}`}</h2>${R.N?`<div class="prog"><i style="width:${Math.min(R.g,R.N)/R.N*100}%"></i></div>`:''}
 <h3 style="margin:14px 0 6px">Riwayat</h3>${d.rounds.length?`<div class="scroll"><table class="t2"><tbody>${d.rounds.slice().reverse().map((r,j)=>`<tr><td>${d.rounds.length-j}</td><td>${cara(r)}</td></tr>`).join('')}</tbody></table></div>`:'<p style="color:var(--mut);margin:0">Belum ada skor yang dicatat.</p>'}</div>
 <div class="grid" style="align-content:start"><div class="card"><h2>Peringkat</h2>${R.ord.map(([v,i],j)=>`<div class="rank"><div class="no ${j===0?'g':''}">${j+1}</div><div style="flex:1"><b>${nmK(i)}</b>${d.kursi[i].saya?' <small>(kamu)</small>':''}</div><b class="n">${v.toLocaleString('id-ID')}</b></div>`).join('')}</div><div class="card">${act}</div></div></div>`};
// label orang di pisah tagihan dari kursi sesi skor
const skOrang=(t,i)=>{const d=t&&SKM[t.n];return d&&d.kursi&&d.kursi[i]?' · Kursi '+(i+1)+': '+xe(d.kursi[i].n):''};
// riwayat skor member dari sesi meja tempat dia duduk
let SKR=null,skrAt=0;
function skrLoad(){if(!member||Date.now()-skrAt<15000)return;skrAt=Date.now();SKA.skorRiwayat().then(L=>{SKR=(L||[]).filter(d=>d.rounds);const was=SKH.length;SKH.splice(0,SKH.length,...SKH.filter(x=>!x.sk),...SKR.map(d=>{const R=skHitung(d);
 return {sk:1,d:new Date(d.dibuat_at).toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'})+' · '+d.meja+(d.status==='aktif'?' (berjalan)':''),m:(RULES[d.rule]||{}).n||d.rule,r:R.g,tok:d.token,p:d.kursi.map((x,i)=>[x.n,R.s[i],x.akun?'akun':'tamu',x.saya?member.u:undefined])}}));
 if(/riwayatskor$/.test(location.hash))skIdle()}).catch(()=>{})}
// dipanggil setelah setiap render
function skAfter(){try{const h=location.hash;if(SKB){skPush();if(/skor$/.test(h)&&!/lihatskor$/.test(h)&&SKB.d&&!SKB.d.staf){const s=$('#ruleSel');if(s)s.disabled=true}}
 if(!/lihatskor$/.test(h))skvOff();if(SKST()&&/kasir$|skor$/.test(h))skmLoad();if(member&&/riwayatskor$|akun$/.test(h))skrLoad();
 if(member&&role()==='tamu'&&SKV.tok){let b='';try{b=sessionStorage.getItem('cm-skor-back')||''}catch(_){}if(b){try{sessionStorage.removeItem('cm-skor-back')}catch(_){}skrAt=0;const s=ctxSlug();location.hash=(s?s+'-':'')+'lihatskor'}}}catch(e){console.warn(e)}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-skqr],[data-skqrt],[data-skpapan],[data-skpng],[data-sktutup],[data-skputus],[data-sklihat],[data-skduduk],[data-sklepas],[data-skcatat],[data-skmasuk]');if(!b)return;const d=b.dataset;
 if(d.skqr!=null){b.disabled=true;skBuka(+d.skqr,x=>{b.disabled=false;skQrDlg(x)});setTimeout(()=>{b.disabled=false},4000)}
 else if(d.skqrt){const x=SKB&&SKB.d&&SKB.d.token===d.skqrt?SKB.d:Object.values(SKM).find(y=>y.token===d.skqrt);if(x)skQrDlg(x)}
 else if(d.skpapan){const x=Object.values(SKM).find(y=>y.token===d.skpapan)||(SKB&&SKB.d);closeDlg();SKA.skorLihat(d.skpapan).then(v=>{if(!v||v.status!=='aktif'){toast('Sesi skor sudah ditutup');return}skPasang(v);skTab='papan';const s=ctxSlug();location.hash=(s?s+'-':'')+'skor';render()}).catch(err=>toast(err.message))}
 else if(d.skpng){const x=Object.values(SKM).find(y=>y.token===d.skpng)||(SKB&&SKB.d);if(x)skPng(x).catch(err=>toast(err.message||'Gambar QR gagal dibuat'))}
 else if(d.sktutup){SKA.skorTutup(curT,d.sktutup).then(()=>{delete SKM[d.sktutup];if(SKB&&SKB.d&&SKB.d.meja===d.sktutup)skLepasPapan();closeDlg();toast('Sesi skor '+d.sktutup+' ditutup. QR kursi tidak berlaku lagi.');rerender()}).catch(err=>toast(err.message))}
 else if(d.skputus){skLepasPapan();toast('Papan skor dilepas dari meja. Skor di HP pemain tetap tersimpan.');rerender()}
 else if(d.sklihat){SKV.tok=d.sklihat;SKV.k=-1;SKV.d=null;try{sessionStorage.setItem('cm-skor-tok',d.sklihat+'|-1')}catch(_){}const s=ctxSlug();location.hash=(s?s+'-':'')+'lihatskor'}
 else if(d.skduduk!=null){b.disabled=true;SKA.skorDuduk(SKV.tok,+d.skduduk).then(x=>{SKV.d=x;toast('Kamu duduk di Kursi '+(+d.skduduk+1));rerender()}).catch(err=>{b.disabled=false;toast(err.message)})}
 else if(d.sklepas){SKA.skorLepas(SKV.tok).then(x=>{SKV.d=x;toast('Kamu sudah berdiri dari kursi');rerender()}).catch(err=>toast(err.message))}
 else if(d.skcatat){SKA.skorLihat(SKV.tok).then(v=>{if(!v||!v.boleh){toast('Kasir belum mengizinkan pemain mencatat skor');SKV.d=v;rerender();return}skPasang(v);skTab='papan';const s=ctxSlug();location.hash=(s?s+'-':'')+'skor'}).catch(err=>toast(err.message))}
 else if(d.skmasuk){try{sessionStorage.setItem('cm-skor-back','1')}catch(_){}authStep='masuk';authMode='masuk';location.hash='akun'}});
document.addEventListener('change',e=>{const g=e.target;if(!g)return;
 if(g.id==='skMejaSel'&&g.value!==''){const i=+g.value;skBuka(i,x=>{skPasang(x);toast('Papan skor tersambung ke '+x.meja);rerender()})}
 else if(g.dataset&&g.dataset.skizin){SKA.skorSimpan(g.dataset.skizin,[{t:'catat',on:g.checked}]).then(x=>{SKM[x.meja]=x;if(SKB&&SKB.tok===x.token)SKB.d=x;toast(g.checked?'Member yang duduk sekarang bisa mencatat skor':'Hanya kasir yang mencatat skor')}).catch(err=>{g.checked=!g.checked;toast(err.message)})}
 else if(g.dataset&&g.dataset.skn!=null&&SKB){const i=+g.dataset.skn,n=skClean(g.value)||('Pemain '+(i+1));players[i]=n;if(SEATS[i])SEATS[i].n=n;skPush();rerender()}});

/* ===== Layar TV papan skor =====
   Link khusus per cafe (server: tabel layar_tv) dibuka di TV/monitor cafe tanpa login: ?tv=<token>#<slug>-tv.
   Menampilkan skor semua meja yang mencatat skor lewat QR kursi (meja_skor), meja lain yang sedang main, dan
   klasemen turnamen yang sedang berjalan kalau fitur turnamen sudah ada. Admin cafe membuat dan mencabut link
   di menu Layar TV. Perhitungan skor memakai skHitung (aturan yang sama dengan Papan skor). */
const TVD=(()=>{ // tiruan server untuk mode demo (data di perangkat, antar tab lewat BroadcastChannel)
 const K='cm-tv-demo',bc=('BroadcastChannel' in window)?new BroadcastChannel('cm-tv-demo'):null;
 const db=()=>{try{return JSON.parse(localStorage.getItem(K)||'{}')}catch(_){return {}}},put=o=>{try{localStorage.setItem(K,JSON.stringify(o))}catch(_){}};
 const hx=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
 const isAd=()=>role()==='admin'||role()==='owner';
 const js=r=>({id:r.id,tenant:r.tenant,nama:r.nama,aktif:r.aktif,dibuat_at:r.dibuat_at,dicabut_at:r.dicabut_at||null,dilihat_at:r.dilihat_at||null,...(r.aktif?{token:r.token}:{})});
 const P=f=>new Promise((ok,no)=>setTimeout(()=>{try{ok(f())}catch(e){no(e)}},60));
 const skAktif=r=>r.status==='aktif'&&Date.now()-r.at<18*3600e3;
 return {
  tvBuat:(tid,nama)=>P(()=>{if(!isAd())throw new Error('Hanya admin cafe ini atau owner yang bisa membuat link layar TV');let n=String(nama||'').replace(/\s+/g,' ').trim();if(!n)n='Layar TV';
   if(/[<>"'&`]/.test(n))throw new Error('Nama layar tidak boleh berisi < > " \' & `');const o=db();if(Object.values(o).filter(x=>x.tenant===tid&&x.aktif).length>=10)throw new Error('Maksimal 10 link layar TV aktif per cafe. Cabut link yang tidak dipakai dulu.');
   const r={id:hx(),token:hx(),tenant:tid,nama:n.slice(0,40),aktif:true,dibuat_at:new Date().toISOString()};o[r.id]=r;put(o);return js(r)}),
  tvDaftar:tid=>P(()=>{if(!isAd())throw new Error('Hanya admin cafe ini atau owner');const L=Object.values(db()).filter(x=>x.tenant===tid);
   return [...L.filter(x=>x.aktif).sort((a,b)=>b.dibuat_at<a.dibuat_at?-1:1),...L.filter(x=>!x.aktif).sort((a,b)=>(b.dicabut_at||'')<(a.dicabut_at||'')?-1:1).slice(0,20)].map(js)}),
  tvCabut:id=>P(()=>{const o=db(),r=o[id];if(!r||!isAd())throw new Error('Link layar TV tidak ditemukan');if(r.aktif){r.aktif=false;r.dicabut_at=new Date().toISOString();put(o);bc&&bc.postMessage({tok:r.token,st:'cabut'})}return js(r)}),
  tvLihat:tok=>P(()=>{const o=db(),r=Object.values(o).find(x=>x.token===tok);if(!r)return null;const t=tOf(r.tenant)||{};
   if(!r.aktif)return {status:'cabut',cafe:t.n||'',slug:t.slug||'',tenant:r.tenant};
   if(!r.dilihat_at||Date.now()-Date.parse(r.dilihat_at)>60000){r.dilihat_at=new Date().toISOString();put(o)}
   let sk={};try{sk=JSON.parse(localStorage.getItem('cm-skor-demo')||'{}')}catch(_){}
   const meja=Object.values(sk).filter(x=>x.tenant===r.tenant&&skAktif(x)).sort((a,b)=>a.meja<b.meja?-1:1).map(x=>({meja:x.meja,rule:x.rule,kursi:x.kursi.map(k=>({n:k.n,akun:!!k.uid})),rounds:JSON.parse(JSON.stringify(x.rounds)),rcfg:{...x.rcfg},pemula:!!x.pemula,versi:x.versi,dibuat_at:new Date(x.at).toISOString()}));
   let tur=[];try{const f=window.CM_TURNAMEN_TV;const v=typeof f==='function'?f(r.tenant):[];tur=Array.isArray(v)?v:[]}catch(_){}
   return {status:'aktif',cafe:t.n||'',slug:t.slug||'',tenant:r.tenant,nama:r.nama,meja,main:r.tenant===curT?tables.filter(x=>x.st==='play'||x.st==='bill').map(x=>({n:x.n,st:x.st})):[],turnamen:tur,waktu:new Date().toISOString()}}),
  tvDengar:(tok,cb)=>{const sb=('BroadcastChannel' in window)?new BroadcastChannel('cm-skor-demo'):null,f=e=>cb({v:Date.now()}),g=e=>{const m=e.data||{};if(m.tok===tok)cb({st:m.st})},h=e=>{if(e.key==='cm-skor-demo'||e.key===K)cb({})};
   sb&&sb.addEventListener('message',f);bc&&bc.addEventListener('message',g);addEventListener('storage',h);setTimeout(()=>cb({sub:'SUBSCRIBED'}),0);
   return ()=>{try{sb&&sb.close()}catch(_){}bc&&bc.removeEventListener('message',g);removeEventListener('storage',h)}}};
})();
const TVA=CLOUD?CMB:TVD;
if(!ico.tv)ico.tv='M3 5h18v12H3zM8 21h8M12 17v4';
views.splice(views.findIndex(x=>x.id==='tampilan')+1,0,{id:'layartv',t:'Layar TV',s:'Papan skor di TV cafe',i:'tv',r:['admin'],g:'Pengaturan cafe'});
views.push({id:'tv',t:'Layar TV',s:'',i:'tv',r:['tamu','user','spv','admin','dapur','owner'],hide:true});
const tvUrl=x=>{const s=(tOf(x.tenant)||{}).slug||'';return `${WEBU}?tv=${x.token}#${s?s+'-':''}tv`};
const TVS={tok:'',on:'',d:null,err:'',un:null,iv:0,live:false,busy:false,at:0,pg:0,tick:0,clk:0,lock:null,deb:0,cur:0};
const tvIsHash=()=>/(^#|-)tv$/.test(location.hash);
function tvTok(){if(TVS.tok)return TVS.tok;const t=(new URLSearchParams(location.search).get('tv')||'').toLowerCase();if(/^[a-f0-9]{32}$/.test(t))TVS.tok=t;return TVS.tok}
function tvTarik(){if(!TVS.tok||TVS.busy)return;TVS.busy=true;TVS.at=Date.now();const t=TVS.tok;
 TVA.tvLihat(t).then(d=>{TVS.busy=false;if(TVS.tok!==t)return;const a=JSON.stringify({...(TVS.d||{}),waktu:0}),n=d||{status:'hilang'},hadErr=!!TVS.err;TVS.d=n;TVS.err='';if((a!==JSON.stringify({...n,waktu:0})||hadErr)&&tvIsHash())rerender()})
 .catch(err=>{TVS.busy=false;const had=TVS.err;TVS.err=err.message||'Koneksi terputus';if(!had&&tvIsHash())rerender()})}
function tvOn(){const t=TVS.tok;if(!t||TVS.on===t)return;tvOff();TVS.on=t;
 TVS.un=TVA.tvDengar(t,p=>{if(p.sub){const l=p.sub==='SUBSCRIBED';if(l!==TVS.live){TVS.live=l;if(tvIsHash())rerender()}return}if(p.st==='cabut'){TVS.d={...(TVS.d||{}),status:'cabut'};if(tvIsHash())rerender();return}clearTimeout(TVS.deb);TVS.deb=setTimeout(tvTarik,400)});
 TVS.iv=setInterval(()=>{if(document.hidden||!tvIsHash())return;if(!TVS.live||Date.now()-TVS.at>20000)tvTarik()},5000);
 TVS.tick=setInterval(()=>{if(!tvIsHash()||!TVS.d||TVS.d.status!=='aktif')return;TVS.pg++;const e=document.querySelector('.tv');if(e&&e.dataset.rot==='1')rerender()},12000);
 TVS.clk=setInterval(()=>{const e=document.getElementById('tvJam');if(e)e.textContent=tvJam()},10000);tvTarik()}
function tvOff(){try{TVS.un&&TVS.un()}catch(_){}TVS.un=null;TVS.on='';clearInterval(TVS.iv);clearInterval(TVS.tick);clearInterval(TVS.clk)}
const tvJam=()=>{const d=new Date();return p2(d.getHours())+'.'+p2(d.getMinutes())};
function tvLock(){try{if(!TVS.lock&&navigator.wakeLock&&!document.hidden)navigator.wakeLock.request('screen').then(l=>{TVS.lock=l;l.addEventListener('release',()=>{TVS.lock=null})}).catch(()=>{})}catch(_){}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&document.body.classList.contains('tvmode')){tvLock();tvTarik()}});
addEventListener('hashchange',()=>{const on=tvIsHash();document.body.classList.toggle('tvmode',on);if(!on)tvOff()});
document.addEventListener('fullscreenchange',()=>{if(tvIsHash())rerender()});
document.addEventListener('mousemove',()=>{const e=document.querySelector('.tv');if(!e)return;e.classList.remove('nocur');clearTimeout(TVS.cur);TVS.cur=setTimeout(()=>{const x=document.querySelector('.tv');x&&x.classList.add('nocur')},3000)});
function tvCara(d,r){const nm=i=>xe(((d.kursi||[])[i]||{}).n||('Kursi '+(i+1))),RU=RULES[d.rule]||RULES.sederhana;
 return r.k!=null?`${nm(r.k)} kuartet ${r.v===6?'tertutup':'terbuka'}`:r.pen!=null?`Sanksi untuk ${nm(r.pen)}`:r.w==null?'Seri':`${nm(r.w)} ${d.rule==='trad'?'Mah Jong':r.how==='zimo'?'menang zimo':r.d!=null?'menang dari buangan '+nm(r.d):'menang'}${RU.u&&r.f!=null?' · '+Number(r.f).toLocaleString('id-ID'):''}`}
function tvKartu(d){let R;try{R=skHitung(d)}catch(_){return ''}const RU=RULES[d.rule]||RULES.sederhana,lb=skLbl(d),fin=R.N&&R.g>=R.N,last=(d.rounds||[])[d.rounds.length-1];
 const st=fin?`Selesai · ${R.N} ${lb.toLowerCase()}`:`${lb} ${R.g+1}${R.N?' dari '+R.N:''}${R.showD?' · Angin '+W4[R.rw]:''}`;
 return `<div class="tvc"><div class="tvch"><b>${xe(d.meja)}</b><span>${xe(RU.n)}<br>${st}</span></div>
 ${R.ord.map(([v,i],j)=>`<div class="tvr ${j===0&&R.g?'r1':''}"><span class="no">${j+1}</span><span class="nm">${xe((d.kursi[i]||{}).n||'')}<small>Kursi ${i+1} · ${W4[R.win[i]]}${R.showD&&R.dl===i&&!fin?' · dealer':''}${fin&&j===0&&R.g?' · juara':''}</small></span><span class="sc ${v<0?'neg':''}">${d.rule==='riichi'?v.toLocaleString('id-ID'):nf(v)}</span></div>`).join('')}
 <div class="tvlast">${last?'Terakhir: '+tvCara(d,last):'Belum ada skor yang dicatat'}</div></div>`}
function tvTurnamen(T,pg){const t=T[pg%T.length],K=(t.klasemen||[]).slice(0,12);
 return `<div class="tvt"><h2>${xe(t.nama||'Turnamen')}</h2><div class="bb">Klasemen${t.babak?' · '+xe(t.babak):''}${T.length>1?` · ${pg%T.length+1}/${T.length}`:''}</div>
 ${K.length?`<table><tbody>${K.map((k,j)=>`<tr><td style="width:2.2em">${xe(k.no!=null?k.no:j+1)}</td><td>${xe(k.nama||'')}</td><td class="n">${xe(k.poin!=null?Number(k.poin).toLocaleString('id-ID'):'')}</td>${K.some(x=>x.main!=null)?`<td class="n" style="opacity:.7;font-weight:500">${k.main!=null?xe(k.main)+' main':''}</td>`:''}</tr>`).join('')}</tbody></table>`:'<p style="opacity:.75;margin:0">Klasemen belum ada.</p>'}</div>`}
V.tv=()=>{document.body.classList.add('tvmode');tvTok();tvLock();const d=TVS.d,t=d&&d.tenant?tOf(d.tenant):null,fs=!!(document.fullscreenElement||document.webkitFullscreenElement);
 const head=(sub)=>`<div class="tvtop">${t?tLogo(t,Math.round(Math.max(44,Math.min(96,innerWidth*.035)))):''}<div><h1>${xe((d&&d.cafe)||(t&&t.n)||window.APP_NAME||'Cafe Mahjong')}</h1><div class="sub">${sub}</div></div>
  <span class="tvlive ${TVS.err||!TVS.live?'off':''}"><i></i>${TVS.err?'Koneksi terputus, mencoba lagi':TVS.live?'Langsung':'Diperbarui tiap 5 detik'}</span><span class="tvjam" id="tvJam">${tvJam()}</span>${fs?'':'<button type="button" class="tvfs" data-tvfs="1">Layar penuh</button>'}</div>`;
 const msg=(h,p)=>`<div class="tv">${head('Papan skor')}<div class="tvmsg"><div><h2>${h}</h2><p>${p}</p></div></div></div>`;
 if(!TVS.tok)return msg('Layar TV papan skor','Buka link layar TV yang dibuat admin cafe di menu <b>Layar TV</b>. Link itu berisi kode khusus cafe.');
 tvOn();if(!d)return msg(TVS.err?'Tidak bisa memuat skor':'Memuat papan skor...',TVS.err?xe(TVS.err)+'. Mencoba lagi otomatis.':'Sebentar ya.');
 if(d.status==='hilang')return msg('Link tidak dikenal','Kode di link ini tidak ditemukan. Minta admin cafe membuat link layar TV yang baru.');
 if(d.status==='cabut')return msg('Link layar TV sudah dicabut','Admin cafe sudah mencabut link ini, jadi skor tidak ditampilkan lagi. Minta admin membuat link baru di menu Layar TV.');
 if(d.status!=='aktif')return msg('Cafe sedang tidak aktif','Papan skor cafe ini sementara tidak ditampilkan.');
 const M=d.meja||[],T=(d.turnamen||[]).filter(x=>x&&typeof x==='object'),wt=T.length>0,cap=wt?4:6,pages=Math.max(1,Math.ceil(M.length/cap)),pg=TVS.pg%pages,P=M.slice(pg*cap,pg*cap+cap);
 const n=P.length,cols=n<=1?1:wt?2:n<=4?2:3,ada=new Set(M.map(x=>x.meja)),lain=(d.main||[]).filter(x=>!ada.has(x.n)),rot=pages>1||T.length>1;
 const grid=n?`<div class="tvgrid" style="grid-template-columns:repeat(${cols},minmax(0,1fr))">${P.map(tvKartu).join('')}</div>`
  :`<div class="tvmsg"><div><h2>Belum ada meja yang mencatat skor</h2><p>Skor tampil di sini begitu kasir membuat QR kursi di meja yang sedang main (Kasir > ketuk meja > Buat QR kursi & skor sinkron).</p></div></div>`;
 return `<div class="tv" data-rot="${rot?1:0}">${head(`Papan skor langsung · ${M.length} meja mencatat skor`)}
 <div class="tvbody ${wt?'wt':''}">${grid}${wt?tvTurnamen(T,TVS.pg):''}</div>
 <div class="tvfoot">${lain.length?`<span>Juga sedang main: ${lain.map(x=>xe(x.n)+(x.st==='bill'?' (menunggu bayar)':'')).join(' · ')}</span>`:''}<span>Scan QR di kursi untuk melihat skor mejamu di HP.</span>${pages>1?`<span class="pg">Halaman ${pg+1} dari ${pages}</span>`:''}</div></div>`};
// admin: kelola link TV
const TVL={L:null,for:'',busy:false,err:''};
function tvlLoad(force){if(!curT)return;if(!force&&(TVL.busy||(TVL.for===curT&&TVL.L)))return;TVL.busy=true;const t0=curT;
 TVA.tvDaftar(t0).then(L=>{TVL.busy=false;if(curT!==t0)return;TVL.for=t0;TVL.L=L||[];TVL.err='';if(/layartv$/.test(location.hash))rerender()})
 .catch(e=>{TVL.busy=false;if(curT!==t0)return;TVL.for=t0;TVL.L=[];TVL.err=e.message;if(/layartv$/.test(location.hash))rerender()})}
const tvTgl=s=>s?new Date(s).toLocaleString('id-ID',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}):'-';
V.layartv=()=>{document.body.classList.remove('tvmode');tvlLoad();const L=TVL.for===curT?TVL.L:null,A=L?L.filter(x=>x.aktif):[],C=L?L.filter(x=>!x.aktif):[];
 const row=x=>{const u=tvUrl(x),wa='https://wa.me/?text='+encodeURIComponent('Link layar TV papan skor '+tName(curT)+' ('+x.nama+'): '+u);
  return `<div class="part" style="margin-bottom:10px"><div class="row" style="justify-content:space-between;align-items:center;gap:8px"><div><b>${xe(x.nama)}</b><br><small style="color:var(--mut)">Dibuat ${xe(tvTgl(x.dibuat_at))} · ${x.dilihat_at?'terakhir tampil '+xe(lyAgo(x.dilihat_at)):'belum pernah dibuka'}</small></div><span class="pill p-ok">Aktif</span></div>
  <div class="row" style="flex-wrap:nowrap;gap:6px;margin-top:8px"><input readonly value="${xe(u)}" style="flex:1;min-width:0;font-size:12px" aria-label="Link ${xe(x.nama)}"><button type="button" class="btn ghost sm" style="flex:none" data-lcp="${xe(u)}">Salin link</button></div>
  <div class="row" style="gap:6px;margin-top:8px"><a class="btn ghost sm" href="${xe(u)}" target="_blank" rel="noopener" style="text-decoration:none">Buka</a><a class="btn ghost sm" href="${xe(wa)}" target="_blank" rel="noopener" style="text-decoration:none">Kirim lewat WA</a><button type="button" class="btn ghost sm" data-tvqr="${xe(x.id)}">Tampilkan QR</button><button type="button" class="btn ghost sm" data-tvcabut="${xe(x.id)}">Cabut</button></div></div>`};
 return `<h1>Layar TV papan skor</h1><p class="sub">Tampilkan skor semua meja yang sedang main di TV atau monitor cafe. Link dibuka di browser TV tanpa login dan berubah sendiri setiap kali skor dicatat.</p>
 <div class="grid g2" style="align-items:start"><form class="card" id="tvF"><h2>Buat link TV baru</h2><label class="f"><span>Nama layar (supaya mudah dikenali)</span><input id="tvNm" maxlength="40" placeholder="Contoh: TV dekat kasir"></label><button class="btn red" style="width:100%">Buat link TV</button>
 <p class="note" style="margin-bottom:0">Satu link untuk satu TV. Maksimal 10 link aktif. Siapa pun yang memegang link bisa melihat skor (tanpa nama akun atau nomor HP), jadi cabut link yang tidak dipakai lagi.</p></form>
 <div class="card"><h2>Cara memasang di TV</h2><ol style="margin:0;padding-left:20px;line-height:1.6"><li>Buat link, beri nama sesuai letak TV-nya.</li><li>Di TV (Smart TV, Android TV box, atau laptop yang disambung HDMI) buka browser seperti Chrome, lalu buka linknya. Paling mudah: tekan <b>Kirim lewat WA</b>, lalu buka pesan itu dari WhatsApp Web di TV atau laptop.</li><li>Tekan <b>Layar penuh</b> di pojok kanan atas layar TV.</li><li>Skor tampil untuk meja yang dibuatkan QR kursi di Kasir (ketuk meja > <b>Buat QR kursi & skor sinkron</b>). Meja lain yang sedang main ditulis di bagian bawah. Klasemen turnamen yang sedang berjalan ikut tampil di samping.</li><li>Kalau link tersebar ke orang lain atau TV tidak dipakai lagi, tekan <b>Cabut</b>. Layar itu langsung berhenti menampilkan skor.</li></ol></div></div>
 <div class="card" style="margin-top:16px"><h2>Link TV aktif${A.length?' ('+A.length+')':''}</h2>${TVL.err?`<p class="note">${xe(TVL.err)}</p>`:''}${!L?'<p style="color:var(--mut);margin:0">Memuat...</p>':A.length?A.map(row).join(''):'<p style="color:var(--mut);margin:0">Belum ada link TV. Buat link pertama di atas.</p>'}</div>
 ${C.length?`<div class="card" style="margin-top:16px"><h2>Sudah dicabut</h2>${C.map(x=>`<div class="price"><span>${xe(x.nama)}<br><small style="color:var(--mut)">Dibuat ${xe(tvTgl(x.dibuat_at))}</small></span><small style="color:var(--mut)">Dicabut ${xe(tvTgl(x.dicabut_at))}</small></div>`).join('')}</div>`:''}`};
document.addEventListener('click',e=>{const b=e.target.closest('[data-tvfs],[data-tvqr],[data-tvcabut],[data-tvcabutok]');if(!b)return;const d=b.dataset;
 if(d.tvfs){const el=document.documentElement,f=el.requestFullscreen||el.webkitRequestFullscreen;if(f)try{const p=f.call(el);p&&p.catch&&p.catch(()=>toast('Layar penuh tidak didukung browser ini. Pakai tombol layar penuh di remote/browser TV.'))}catch(_){}else toast('Layar penuh tidak didukung browser ini. Pakai tombol layar penuh di remote/browser TV.')}
 else if(d.tvqr){const x=(TVL.L||[]).find(y=>y.id===d.tvqr);if(!x||!x.token)return;const u=tvUrl(x);openDlg(`<h2>QR layar TV · ${xe(x.nama)}</h2><p style="margin-top:0;color:var(--mut)">Pindai dengan kamera HP atau tablet yang akan disambungkan ke TV (HDMI atau cast), lalu buka linknya di browser.</p><div style="text-align:center;background:#fff;border-radius:10px;padding:12px">${CMB.qrSvg(u,220)}</div><div class="row" style="justify-content:flex-end;margin-top:12px"><button type="button" class="btn ghost" data-lcp="${xe(u)}">Salin link</button><button type="button" class="btn ghost" data-act="dlgx">Tutup</button></div>`)}
 else if(d.tvcabut){const x=(TVL.L||[]).find(y=>y.id===d.tvcabut);if(!x)return;openDlg(`<h2>Cabut link ${xe(x.nama)}?</h2><p style="margin-top:0">TV yang memakai link ini langsung berhenti menampilkan skor, dan link tidak bisa dipakai lagi. Kalau TV itu masih dipakai, buat link baru lalu buka di TV.</p><div class="row" style="justify-content:flex-end"><button type="button" class="btn ghost" data-act="dlgx">Batal</button><button type="button" class="btn red" data-tvcabutok="${xe(x.id)}">Cabut link</button></div>`)}
 else if(d.tvcabutok){b.disabled=true;TVA.tvCabut(d.tvcabutok).then(x=>{closeDlg();toast('Link '+x.nama+' dicabut. TV itu tidak menampilkan skor lagi.');const L=TVL.L||[],k=L.findIndex(y=>y.id===x.id);if(k>=0)L[k]=x;rerender();tvlLoad(true)}).catch(err=>{b.disabled=false;toast(err.message)})}});
document.addEventListener('submit',e=>{const f=e.target;if(!f||f.id!=='tvF')return;e.preventDefault();e.stopImmediatePropagation();const bt=f.querySelector('button.red');bt&&(bt.disabled=true);
 TVA.tvBuat(curT,($('#tvNm')||{}).value||'').then(x=>{toast('Link '+x.nama+' dibuat. Salin atau kirim linknya ke TV.');TVL.L=[x,...(TVL.L||[])];TVL.for=curT;rerender();tvlLoad(true)}).catch(err=>{bt&&(bt.disabled=false);toast(err.message)})},true);
if(tvTok()&&!tvIsHash()){const h=location.hash.slice(1),v=views.find(x=>h.endsWith('-'+x.id));history.replaceState(null,'',location.pathname+location.search+'#'+(!h||views.some(x=>x.id===h)?'tv':v?h.slice(0,-v.id.length)+'tv':h+'-tv'))}
if(tvIsHash())document.body.classList.add('tvmode');

/* ===== Panggil staf & antrian meja =====
   Pemain di meja memanggil staf lewat halaman QR kursi (tanpa login pun bisa) atau lewat akun member (menu Panggil staf).
   Kasir/supervisor/admin mendapat kartu besar + bunyi di halaman mana pun, lalu menandai ditangani/selesai di menu
   "Panggilan & antrian". Antrian meja: staf menambah tamu walk-in, member ambil antrian dari aplikasi, staf memanggil
   antrian berikutnya saat meja kosong (bisa kirim WA), lalu mendudukkannya di meja lewat Kasir. */
const LY_AL={waktu:'Tambah waktu',tagihan:'Minta tagihan',pesan:'Pesan makanan/minuman',bantuan:'Butuh bantuan'};
const LY_ST={baru:'Baru',ditangani:'Ditangani',selesai:'Selesai',batal:'Dibatalkan',tunggu:'Menunggu',dipanggil:'Dipanggil',duduk:'Sudah duduk',lewat:'Tidak datang'};
const LYD=(()=>{ // tiruan server untuk mode demo (data di perangkat, antar tab lewat BroadcastChannel)
 const K='cm-layan-demo',bc=('BroadcastChannel' in window)?new BroadcastChannel('cm-layan-demo'):null,HT=/[<>"'&`]/;
 const db=()=>{try{const o=JSON.parse(localStorage.getItem(K)||'{}');o.p=o.p||[];o.a=o.a||[];o.id=o.id||1;return o}catch(_){return {p:[],a:[],id:1}}};
 const put=o=>{try{localStorage.setItem(K,JSON.stringify(o))}catch(_){}bc&&bc.postMessage({v:Date.now()})};
 const isSt=()=>['user','spv','admin','owner'].includes(role()),meU=()=>member&&member.u?member.u:'';
 const tx=(s,n,l)=>{const v=String(s||'').replace(/\s+/g,' ').trim();if(HT.test(v))throw new Error(l+' tidak boleh berisi < > " \' & `');return v.slice(0,n)};
 const sesi=t=>{let o={};try{o=JSON.parse(localStorage.getItem('cm-skor-demo')||'{}')}catch(_){}const r=o[t];return r&&r.status==='aktif'&&Date.now()-r.at<18*3600e3?r:null};
 const mejaOf=(tid,m)=>tid===curT?tables.find(t=>t.n===m):null;
 const sisa=t=>t&&t.st==='play'&&t.startMs?Math.floor(remain(t)):null;
 const pj=(r,st)=>{const o={id:r.id,meja:r.meja,kursi:r.kursi,alasan:r.alasan,menit:r.menit,catatan:r.catatan,status:r.status,ulang:r.ulang,dibuat_at:r.dibuat_at,diulang_at:r.diulang_at,ditangani_at:r.ditangani_at,selesai_at:r.selesai_at};if(st)Object.assign(o,{nama:r.nama,member:!!r.uid,ditangani_nama:r.ditangani_nama});return o};
 const aj=(o,a,st)=>{const x={id:a.id,no:a.no,tgl:a.tgl,orang:a.orang,tipe:a.tipe,status:a.status,meja:a.meja,dibuat_at:a.dibuat_at,dipanggil_at:a.dipanggil_at,selesai_at:a.selesai_at,sumber:a.sumber,nama:a.nama,
  depan:a.status==='tunggu'?o.a.filter(b=>b.t===a.t&&b.status==='tunggu'&&b.tgl===a.tgl&&b.no<a.no).length:null};if(st)Object.assign(x,{hp:a.hp,catatan:a.catatan,member:!!a.uid,oleh_nama:a.oleh_nama});return x};
 const buat=(tid,meja,kursi,al,mn,cat,nama,uid)=>{if(!LY_AL[al])throw new Error('Pilih alasan memanggil staf');if(mn!=null&&(al!=='waktu'||![30,60,120].includes(mn)))throw new Error('Tambahan waktu tidak valid');const c=tx(cat,120,'Catatan');
  const T=mejaOf(tid,meja);if(T&&!['play','bill'].includes(T.st))throw new Error('Meja '+meja+' sedang tidak dipakai. Panggil staf hanya untuk meja yang sedang main.');
  const o=db(),now=new Date().toISOString(),r=o.p.find(x=>x.t===tid&&x.meja===meja&&x.alasan===al&&['baru','ditangani'].includes(x.status));
  if(r){if(Date.now()-Date.parse(r.diulang_at||r.dibuat_at)<20000)return r;Object.assign(r,{ulang:r.ulang+1,diulang_at:now,status:'baru',menit:mn??r.menit,catatan:c||r.catatan});put(o);return r}
  const n={id:o.id++,t:tid,meja,kursi:kursi??null,alasan:al,menit:mn??null,catatan:c,nama:nama||'Tamu',uid:uid||null,status:'baru',ulang:0,dibuat_at:now};o.p.push(n);put(o);return n};
 const P=f=>new Promise((ok,no)=>setTimeout(()=>{try{ok(f())}catch(e){no(e)}},60));
 const today=()=>isoD(0);
 return {
  layanQr:(tok,al,mn,cat,k)=>P(()=>{const s=sesi(tok);if(!s)throw new Error('QR ini sudah tidak berlaku. Panggil staf langsung atau minta QR baru ke kasir.');const u=meU();
   const nm=u?String(member.nama||u).replace(/[<>"'&`]/g,''):(k!=null&&s.kursi[k]?s.kursi[k].n:'Tamu');return pj(buat(s.tenant,s.meja,k,al,mn,cat,nm,u),false)}),
  layanStatusQr:tok=>P(()=>{const s=sesi(tok);if(!s)return {aktif:false};const T=mejaOf(s.tenant,s.meja),o=db();
   return {aktif:true,meja:s.meja,st:T?T.st:'play',sisa:sisa(T),panggil:o.p.filter(x=>x.t===s.tenant&&x.meja===s.meja&&Date.parse(x.dibuat_at)>=s.at&&(['baru','ditangani'].includes(x.status)||Date.now()-Date.parse(x.selesai_at||0)<30*60e3)).reverse().map(x=>pj(x,false))}}),
  layanMember:(tid,meja,al,mn,cat)=>P(()=>{const u=meU();if(!u||role()!=='tamu')throw new Error('Masuk akun dulu untuk memanggil staf');return pj(buat(tid,meja,null,al,mn,cat,String(member.nama||u).replace(/[<>"'&`]/g,''),u),false)}),
  layanSaya:tid=>P(()=>{const u=meU();if(!u)return null;let sk={};try{sk=JSON.parse(localStorage.getItem('cm-skor-demo')||'{}')}catch(_){}
   return {meja:tid===curT?tables.filter(t=>['play','bill'].includes(t.st)).map(t=>({n:t.n,st:t.st,sisa:sisa(t)})):[],duduk:Object.values(sk).filter(r=>r.tenant===tid&&r.status==='aktif'&&r.kursi.some(x=>x.uid===u)).map(r=>r.meja),
    panggil:db().p.filter(x=>x.t===tid&&x.uid===u&&(['baru','ditangani'].includes(x.status)||Date.now()-Date.parse(x.selesai_at||0)<30*60e3)).reverse().map(x=>pj(x,false))}}),
  layanDaftar:tid=>P(()=>{if(!isSt())throw new Error('Hanya kasir, supervisor, atau admin cafe ini');const L=db().p.filter(x=>x.t===tid&&(['baru','ditangani'].includes(x.status)||Date.now()-Date.parse(x.dibuat_at)<3*3600e3));
   const op=x=>['baru','ditangani'].includes(x.status)?1:0;return L.sort((a,b)=>op(b)-op(a)||Date.parse(b.diulang_at||b.dibuat_at)-Date.parse(a.diulang_at||a.dibuat_at)).map(x=>pj(x,true))}),
  layanUbah:(id,st)=>P(()=>{if(!isSt())throw new Error('Panggilan tidak ditemukan');if(!['ditangani','selesai','batal'].includes(st))throw new Error('Status panggilan tidak dikenal');const o=db(),r=o.p.find(x=>x.id===id);if(!r)throw new Error('Panggilan tidak ditemukan');
   const now=new Date().toISOString();r.status=st;if(st==='ditangani'||!r.ditangani_at)r.ditangani_at=now;r.ditangani_nama=staff?staff.nama:'Owner';r.selesai_at=st==='ditangani'?null:now;put(o);return pj(r,true)}),
  antriTambah:(tid,a)=>P(()=>{const st=isSt(),o=db();const n=+a.orang||4;if(n<1||n>12)throw new Error('Jumlah orang 1 sampai 12');let nm,hp,uid=null;
   if(st){nm=tx(a.nama,40,'Nama');if(!nm)throw new Error('Isi nama tamu');hp=String(a.hp||'').replace(/[^0-9+]/g,'')}
   else{const u=meU();if(!u)throw new Error('Masuk akun dulu untuk ambil antrian');if(o.a.some(x=>x.t===tid&&x.uid===u&&['tunggu','dipanggil'].includes(x.status)))throw new Error('Kamu sudah ada di antrian. Batalkan dulu kalau mau ambil ulang.');
    nm=String(member.nama||u).replace(/[<>"'&`]/g,'').slice(0,40);hp=String(member.hp||'').replace(/[^0-9+]/g,'');uid=u}
   if(hp.length>20)throw new Error('Nomor HP terlalu panjang');const d=today(),no=o.a.filter(x=>x.t===tid&&x.tgl===d).reduce((m,x)=>Math.max(m,x.no),0)+1;
   const r={id:o.id++,t:tid,tgl:d,no,nama:nm,hp,orang:n,tipe:tx(a.tipe,40,'Tipe meja'),catatan:tx(a.catatan,120,'Catatan'),uid,sumber:st?'staf':'member',status:'tunggu',meja:null,dibuat_at:new Date().toISOString()};o.a.push(r);put(o);return aj(o,r,st)}),
  antriDaftar:tid=>P(()=>{if(!isSt())throw new Error('Hanya kasir, supervisor, atau admin cafe ini');const o=db(),d=today(),act=x=>['tunggu','dipanggil'].includes(x.status)?1:0;
   return o.a.filter(x=>x.t===tid&&(act(x)||x.tgl===d)).sort((a,b)=>act(b)-act(a)||(a.tgl<b.tgl?-1:a.tgl>b.tgl?1:a.no-b.no)).map(x=>aj(o,x,true))}),
  antriSaya:tid=>P(()=>{const u=meU();if(!u)return null;const o=db(),L=o.a.filter(x=>x.t===tid&&x.uid===u).sort((a,b)=>(['tunggu','dipanggil'].includes(b.status)?1:0)-(['tunggu','dipanggil'].includes(a.status)?1:0)||b.id-a.id),a=L[0];
   return {saya:a&&(['tunggu','dipanggil'].includes(a.status)||Date.now()-Date.parse(a.selesai_at||0)<2*3600e3)?aj(o,a,false):null,tunggu:o.a.filter(x=>x.t===tid&&x.status==='tunggu').length}}),
  antriUbah:(id,st,meja)=>P(()=>{if(!isSt())throw new Error('Antrian tidak ditemukan');const o=db(),a=o.a.find(x=>x.id===id);if(!a)throw new Error('Antrian tidak ditemukan');if(!LY_ST[st]||st==='baru')throw new Error('Status antrian tidak dikenal');
   if(['duduk','batal','lewat'].includes(a.status)&&st!=='tunggu')throw new Error('Antrian ini sudah selesai');
   if(st==='dipanggil'){if(!meja)throw new Error('Pilih meja untuk antrian ini');const T=mejaOf(a.t,meja);if(T&&['play','bill'].includes(T.st))throw new Error('Meja '+meja+' masih dipakai')}
   const now=new Date().toISOString();a.status=st;a.meja=st==='tunggu'?null:(meja||a.meja);a.dipanggil_at=st==='dipanggil'?now:st==='tunggu'?null:a.dipanggil_at;a.selesai_at=['duduk','batal','lewat'].includes(st)?now:null;a.oleh_nama=staff?staff.nama:'Owner';put(o);return aj(o,a,true)}),
  antriBatalSaya:id=>P(()=>{const u=meU(),o=db(),a=o.a.find(x=>x.id===id&&x.uid===u);if(!a)throw new Error('Antrian tidak ditemukan');if(!['tunggu','dipanggil'].includes(a.status))throw new Error('Antrian ini sudah selesai');a.status='batal';a.selesai_at=new Date().toISOString();a.oleh_nama='Dibatalkan member';put(o);return aj(o,a,false)}),
  layanDengar:(tid,cb)=>{const f=e=>cb({v:(e.data||{}).v}),g=e=>{if(e.key===K)cb({})};bc&&bc.addEventListener('message',f);addEventListener('storage',g);setTimeout(()=>cb({sub:'SUBSCRIBED'}),0);return ()=>{bc&&bc.removeEventListener('message',f);removeEventListener('storage',g)}}};
})();
const LYA=CLOUD?CMB:LYD;
const LY={calls:[],q:[],for:'',at:0,busy:false,un:null,unFor:'',live:false,seen:null,pop:[],shut:{},prevT:'',
 qr:null,qrTok:'',qrAt:0,qrBusy:false,qrMn:60,
 my:null,myFor:'',myAt:0,mq:null,mqAt:0,mqSt:'',mqBusy:false,meSel:'',meMn:60,prefill:null};
const lyAgo=s=>{const m=Math.max(0,Math.floor((Date.now()-Date.parse(s))/60000));return m<1?'baru saja':m<60?m+' menit lalu':Math.floor(m/60)+' jam '+(m%60)+' menit lalu'};
const lyTunggu=s=>{const m=Math.max(0,Math.floor((Date.now()-Date.parse(s))/60000));return m<60?m+' menit':Math.floor(m/60)+' j '+(m%60)+' m'};
const lyMn=m=>m===30?'30 menit':m===60?'1 jam':m===120?'2 jam':'';
const lyAlTxt=x=>LY_AL[x.alasan]+(x.alasan==='waktu'&&x.menit?' +'+lyMn(x.menit):'');
const lyOpen=x=>x.status==='baru'||x.status==='ditangani';
const lyWait=()=>LY.q.filter(a=>a.status==='tunggu');
const lyN=()=>LY.calls.filter(x=>x.status==='baru').length;
const lyTi=n=>tables.findIndex(t=>t.n===n);
// bunyi "ding-dong" + getar untuk staf dan member
function lyBunyi(){try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const c=lyBunyi.c||(lyBunyi.c=new C());if(c.state==='suspended')c.resume();
 [[880,0],[660,.28]].forEach(([f,t])=>{const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,c.currentTime+t);g.gain.exponentialRampToValueAtTime(.35,c.currentTime+t+.02);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+t+.5);o.connect(g).connect(c.destination);o.start(c.currentTime+t);o.stop(c.currentTime+t+.55)})}catch(_){}
 try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(_){}}
// ---------- staf: ambil daftar, kartu besar di halaman mana pun ----------
function lySeen(){if(!LY.seen){LY.seen={};try{LY.seen=JSON.parse(sessionStorage.getItem('cm-layan-seen')||'{}')}catch(_){}}return LY.seen}
function lyLoad(force){if(!SKST()||!curT||LY.busy)return;if(!force&&LY.for===curT&&Date.now()-LY.at<(LY.live?20000:8000))return;LY.busy=true;const t0=curT;LY.at=Date.now();
 Promise.all([LYA.layanDaftar(t0),LYA.antriDaftar(t0)]).then(([C,Q])=>{LY.busy=false;if(curT!==t0)return;const was=JSON.stringify([LY.calls,LY.q]);LY.for=t0;LY.calls=C||[];LY.q=Q||[];
  const S=lySeen(),nw=LY.calls.filter(x=>x.status==='baru'&&S[x.id]!==(x.diulang_at||x.dibuat_at));
  if(nw.length){nw.forEach(x=>{S[x.id]=x.diulang_at||x.dibuat_at;delete LY.shut[x.id]});try{sessionStorage.setItem('cm-layan-seen',JSON.stringify(S))}catch(_){}lyBunyi();
   nw.slice(0,3).forEach(x=>{CMB.notifyLocal&&document.hidden&&CMB.notifyLocal('Panggilan '+x.meja,lyAlTxt(x)+(x.catatan?' · '+x.catatan:''))})}
  lyPopDraw();if(JSON.stringify([LY.calls,LY.q])!==was){try{nav(pick())}catch(_){}if(/layan$|kasir$/.test(location.hash))skIdle()}})
 .catch(()=>{LY.busy=false})}
function lyListen(){const want=(SKST()||(member&&role()==='tamu'))&&curT?curT:'';if(LY.unFor===want)return;try{LY.un&&LY.un()}catch(_){}LY.un=null;LY.unFor=want;LY.live=false;if(!want)return;
 LY.un=LYA.layanDengar(want,p=>{if(p.sub){LY.live=p.sub==='SUBSCRIBED';return}if(SKST())lyLoad(true);if(member&&role()==='tamu'){lyMyLoad(true);lyMqTick(true)}})}
setInterval(()=>{try{if(document.hidden)return;if(SKST())lyLoad();if(member&&role()==='tamu')lyMqTick()}catch(_){}},4000);
function lyPopDraw(){let el=$('#lyPop');if(!el){el=document.createElement('div');el.id='lyPop';el.className='lypop';el.setAttribute('role','alert');document.body.appendChild(el)}
 const L=SKST()&&!/layan$/.test(location.hash)?LY.calls.filter(x=>x.status==='baru'&&!LY.shut[x.id]).slice(0,3):[];
 el.classList.toggle('hide',!L.length);el.innerHTML=L.map(x=>{const i=lyTi(x.meja);return `<div class="lyc"><div class="row" style="justify-content:space-between;gap:8px;align-items:start"><div><small>Panggilan staf${x.ulang?' · dipanggil '+(x.ulang+1)+'×':''}</small><b class="lym">${xe(x.meja)}</b><b>${xe(lyAlTxt(x))}</b>${x.catatan?`<div>"${xe(x.catatan)}"</div>`:''}<small>${x.kursi!=null?'Kursi '+(x.kursi+1)+' · ':''}${xe(x.nama||'Tamu')} · ${lyAgo(x.diulang_at||x.dibuat_at)}</small></div><button type="button" class="lyx" data-lyshut="${x.id}" aria-label="Sembunyikan">×</button></div>
 <div class="row" style="gap:6px;margin-top:8px">${x.alasan==='waktu'&&x.menit&&i>=0&&tables[i].st==='play'?`<button type="button" class="btn red sm" data-lyext="${x.id}">Tambah ${lyMn(x.menit)} ke ${xe(x.meja)}</button>`:''}<button type="button" class="btn ${x.alasan==='waktu'&&x.menit?'ghost':'red'} sm" data-lyst="${x.id}|ditangani">Saya tangani</button><button type="button" class="btn ghost sm" data-lygo="1">Lihat semua</button></div></div>`}).join('')}
// ---------- staf: halaman Panggilan & antrian ----------
const lyTypes=()=>[...new Set(tables.map(t=>t.type).filter(Boolean))];
const lyWa=(a)=>{let h=String(a.hp||'').replace(/[^0-9]/g,'');if(!h)return '';if(h[0]==='0')h='62'+h.slice(1);const cf=(tOf(curT)||{}).n||'cafe';
 return 'https://wa.me/'+h+'?text='+encodeURIComponent(`Halo ${a.nama}, giliran antrian no. ${a.no} di ${cf} sudah tiba.${a.meja?' '+a.meja+' sudah siap.':''} Silakan datang ke kasir. Terima kasih.`)};
function lyCallCard(x){const i=lyTi(x.meja),op=lyOpen(x);return `<div class="part lyrow ${x.status==='baru'?'lynew':''}"><div class="row" style="justify-content:space-between;gap:8px;align-items:start"><div style="flex:1;min-width:200px"><b>${xe(x.meja)} · ${xe(lyAlTxt(x))}</b>${x.ulang?` <span class="pill p-warn">dipanggil ${x.ulang+1}×</span>`:''}<br>
 <small style="color:var(--mut)">${x.kursi!=null?'Kursi '+(x.kursi+1)+' · ':''}${xe(x.nama||'Tamu')}${x.member?' (member)':''} · ${lyAgo(x.diulang_at||x.dibuat_at)}${x.ditangani_nama?' · '+(x.status==='ditangani'?'ditangani ':'oleh ')+xe(x.ditangani_nama):''}</small>${x.catatan?`<div style="margin-top:4px">"${xe(x.catatan)}"</div>`:''}</div>
 <span class="pill ${x.status==='baru'?'p-bad':x.status==='ditangani'?'p-warn':'p-mut'}">${LY_ST[x.status]}</span></div>
 ${op?`<div class="row" style="gap:6px;margin-top:8px">${x.alasan==='waktu'&&x.menit&&i>=0&&tables[i].st==='play'?`<button type="button" class="btn red sm" data-lyext="${x.id}">Tambah ${lyMn(x.menit)} ke meja</button>`:''}${x.status==='baru'?`<button type="button" class="btn ${x.alasan==='waktu'&&x.menit?'ghost':'red'} sm" data-lyst="${x.id}|ditangani">Saya tangani</button>`:''}<button type="button" class="btn ghost sm" data-lyst="${x.id}|selesai">Selesai</button>${i>=0?`<button type="button" class="btn ghost sm" data-gokasir="${i}">Buka meja di kasir</button>`:''}<button type="button" class="btn ghost sm" data-lyst="${x.id}|batal">Batalkan</button></div>`:''}</div>`}
function lyQRow(a){const act=a.status==='tunggu'||a.status==='dipanggil',wa=lyWa(a);return `<div class="part lyrow ${a.status==='dipanggil'?'lynew':''}"><div class="row" style="justify-content:space-between;gap:8px;align-items:start"><div style="flex:1;min-width:200px"><b>No. ${a.no} · ${xe(a.nama)}</b> <small>${a.orang} orang${a.tipe?' · '+xe(a.tipe):''}</small><br>
 <small style="color:var(--mut)">${a.member?'Member (dari aplikasi)':'Walk-in'}${a.hp?' · '+xe(a.hp):''} · ${a.status==='tunggu'?'menunggu '+lyTunggu(a.dibuat_at):a.status==='dipanggil'?'dipanggil ke '+xe(a.meja||'-')+' '+lyAgo(a.dipanggil_at):LY_ST[a.status]+(a.meja?' · '+xe(a.meja):'')+(a.oleh_nama?' · '+xe(a.oleh_nama):'')}</small>${a.catatan?`<div style="margin-top:4px">"${xe(a.catatan)}"</div>`:''}</div>
 <span class="pill ${a.status==='dipanggil'?'p-bad':a.status==='tunggu'?'p-warn':a.status==='duduk'?'p-ok':'p-mut'}">${LY_ST[a.status]}</span></div>
 ${act?`<div class="row" style="gap:6px;margin-top:8px">${a.status==='tunggu'?`<button type="button" class="btn red sm" data-lyqp="${a.id}">Panggil ke meja</button>`:`<button type="button" class="btn red sm" data-lyqd="${a.id}">Dudukkan di ${xe(a.meja||'meja')}</button>`}${wa?`<a class="btn ghost sm" href="${xe(wa)}" target="_blank" rel="noopener" style="text-decoration:none">Kirim WA</a>`:''}${a.status==='dipanggil'?`<button type="button" class="btn ghost sm" data-lyqs="${a.id}|tunggu">Kembalikan ke antrian</button>`:''}<button type="button" class="btn ghost sm" data-lyqs="${a.id}|lewat">Tidak datang</button><button type="button" class="btn ghost sm" data-lyqs="${a.id}|batal">Batal</button></div>`
 :a.status!=='duduk'?`<div class="row" style="margin-top:6px"><button type="button" class="btn ghost sm" data-lyqs="${a.id}|tunggu">Masukkan lagi ke antrian</button></div>`:''}</div>`}
V.layan=()=>{lyLoad();const C=LY.calls,O=C.filter(lyOpen),H=C.filter(x=>!lyOpen(x)),Q=LY.q.filter(a=>a.status==='tunggu'||a.status==='dipanggil'),D=LY.q.filter(a=>!(a.status==='tunggu'||a.status==='dipanggil')),
 F=tables.map((t,i)=>[t,i]).filter(([t])=>t.st==='free'),W=lyWait(),ty=lyTypes();
 return `<h1>Panggilan & antrian <span class="pill p-ok">${LY.live?'Langsung':'Diperbarui berkala'}</span></h1><p class="sub">Panggilan staf dari HP pemain (QR kursi atau akun member) dan antrian meja. Panggilan baru juga muncul sebagai kartu besar berbunyi di halaman mana pun.</p>
 <div class="grid g2"><div class="card"><h2>Panggilan aktif ${O.length?`<span class="pill p-bad">${O.length}</span>`:''}</h2>${O.length?O.map(lyCallCard).join(''):'<p style="color:var(--mut);margin:0">Tidak ada panggilan. Pemain bisa memanggil staf dari halaman QR kursi atau menu Panggil staf di aplikasi member.</p>'}
 ${H.length?`<details style="margin-top:12px"><summary>Riwayat 3 jam terakhir (${H.length})</summary>${H.map(lyCallCard).join('')}</details>`:''}</div>
 <div class="grid" style="align-content:start">${F.length&&W.length?`<div class="card"><h2>Meja kosong</h2>${F.map(([t,i])=>{const nx=W.find(a=>!a.tipe||a.tipe===t.type)||W[0];return `<div class="row" style="justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px"><span><b>${xe(t.n)}</b> <small>${xe(t.type||'')}</small></span><button type="button" class="btn red sm" data-lyqnext="${xe(t.n)}">Panggil no. ${nx.no} (${xe(nx.nama)})</button></div>`}).join('')}</div>`:''}
 <div class="card"><h2>Antrian meja ${W.length?`<span class="pill p-warn">${W.length} menunggu</span>`:''}</h2>${Q.length?Q.map(lyQRow).join(''):'<p style="color:var(--mut);margin:0 0 8px">Belum ada antrian.</p>'}
 <form id="lyQF" style="margin-top:12px"><h3 style="margin:0 0 8px">Tambah antrian walk-in</h3><div class="row" style="gap:8px"><label class="f" style="flex:2;min-width:160px"><span>Nama</span><input id="lyQN" maxlength="40" required></label><label class="f" style="flex:1;min-width:130px"><span>No HP (untuk WA)</span><input id="lyQH" inputmode="tel" maxlength="20"></label></div>
 <div class="row" style="gap:8px"><label class="f" style="flex:1"><span>Jumlah orang</span><select id="lyQO">${[4,3,2,1,5,6,8].map(n=>`<option value="${n}">${n} orang</option>`).join('')}</select></label><label class="f" style="flex:1"><span>Tipe meja</span><select id="lyQT"><option value="">Mana saja</option>${ty.map(t=>`<option>${xe(t)}</option>`).join('')}</select></label></div>
 <label class="f"><span>Catatan (tidak wajib)</span><input id="lyQC" maxlength="120"></label><button class="btn red" style="width:100%">Tambah ke antrian</button></form>
 ${D.length?`<details style="margin-top:12px"><summary>Selesai hari ini (${D.length})</summary>${D.map(lyQRow).join('')}</details>`:''}</div></div></div>`};
function lyPanggilDlg(id,meja){const a=LY.q.find(x=>x.id===id);if(!a)return;const F=tables.filter(t=>t.st==='free'),pref=F.filter(t=>!a.tipe||t.type===a.tipe),L=pref.length?pref:F;
 if(!F.length){toast('Belum ada meja kosong. Tunggu meja selesai dibayar.');return}
 openDlg(`<h2>Panggil no. ${a.no} · ${xe(a.nama)}</h2><p style="margin-top:0;color:var(--mut)">${a.orang} orang${a.tipe?' · minta '+xe(a.tipe):''}. Pilih meja kosong. ${a.member?'Member langsung dapat notifikasi di aplikasinya.':a.hp?'Setelah itu tekan Kirim WA untuk mengabari tamu.':'Panggil nama tamu di ruang tunggu.'}</p>
 <label class="f"><span>Meja</span><select id="lyPM">${F.map(t=>`<option value="${xe(t.n)}" ${(meja?t.n===meja:t===L[0])?'selected':''}>${xe(t.n)} · ${xe(t.type||'')}${a.tipe&&t.type!==a.tipe?' (beda tipe)':''}</option>`).join('')}</select></label>
 <div class="row"><button type="button" class="btn red" data-lyqgo="${a.id}">Panggil sekarang</button><button type="button" class="btn ghost" data-act="dlgx">Batal</button></div>`)}
function lyQSet(id,st,meja,then){LYA.antriUbah(id,st,meja).then(a=>{const k=LY.q.findIndex(x=>x.id===id);if(k>=0)LY.q[k]=a;then&&then(a);lyLoad(true);rerender()}).catch(err=>toast(err.message))}
// kasir: kartu antrian di meja kosong + isi otomatis form mulai main setelah "Dudukkan"
function lyKasirCard(tb){if(!SKST()||tb.st!=='free')return '';const W=lyWait(),D=LY.q.filter(a=>a.status==='dipanggil'&&a.meja===tb.n);if(!W.length&&!D.length)return '';
 return `<div class="part" style="margin-bottom:12px;border-color:var(--red)">${D.length?D.map(a=>`<b>No. ${a.no} · ${xe(a.nama)}</b> sudah dipanggil ke meja ini.<div class="row" style="gap:6px;margin-top:6px"><button type="button" class="btn red sm" data-lyqd="${a.id}">Dudukkan sekarang</button></div>`).join('')
  :(()=>{const nx=W.find(a=>!a.tipe||a.tipe===tb.type)||W[0];return `<b>${W.length} antrian menunggu.</b> Berikutnya no. ${nx.no} · ${xe(nx.nama)} (${nx.orang} orang${nx.tipe?', '+xe(nx.tipe):''}).<div class="row" style="gap:6px;margin-top:6px"><button type="button" class="btn red sm" data-lyqnext="${xe(tb.n)}">Panggil ke ${xe(tb.n)}</button><a class="btn ghost sm" href="#layan" style="text-decoration:none">Lihat antrian</a></div>`})()}</div>`}
{const _vk=V.kasir;V.kasir=()=>{const h=_vk(),tb=tables[selTable];return tb&&tb.st==='free'?h.replace('<form id="startF">',lyKasirCard(tb)+'<form id="startF">'):h}}
function lyDuduk(id){const a=LY.q.find(x=>x.id===id);if(!a)return;lyQSet(id,'duduk',null,x=>{const i=lyTi(x.meja);toast('No. '+x.no+' '+x.nama+' duduk di '+(x.meja||'meja')+'. Isi durasi lalu mulai main.');
 if(i>=0&&tables[i].st==='free'){selTable=i;startPl=[2,3,4].includes(x.orang)?x.orang:4;LY.prefill={meja:x.meja,nama:x.nama,at:Date.now()};const s=ctxSlug();location.hash=(s?s+'-':'')+'kasir'}})}
// ---------- halaman QR kursi: tombol Panggil staf + tawaran tambah waktu ----------
function lyQrLoad(force){const t=SKV.tok;if(!t||LY.qrBusy)return;if(!force&&LY.qrTok===t&&Date.now()-LY.qrAt<(LY.live?15000:6000))return;LY.qrBusy=true;LY.qrAt=Date.now();
 LYA.layanStatusQr(t).then(d=>{LY.qrBusy=false;if(SKV.tok!==t)return;const was=JSON.stringify(LY.qr),old=LY.qr&&LY.qrTok===t?LY.qr.panggil||[]:[];LY.qrTok=t;LY.qr=d;
  (d&&d.panggil||[]).forEach(x=>{const o=old.find(y=>y.id===x.id);if(o&&o.status==='baru'&&x.status==='ditangani'){toast('Staf sedang menuju mejamu ('+LY_AL[x.alasan].toLowerCase()+')');lyBunyi()}});
  if(JSON.stringify(d)!==was&&/lihatskor$/.test(location.hash))skIdle()}).catch(()=>{LY.qrBusy=false})}
function lyCallsBox(L){return L&&L.length?`<div style="margin-top:10px">${L.map(x=>`<div class="row" style="justify-content:space-between;gap:8px;margin:4px 0"><span>${xe(lyAlTxt(x))}${x.catatan?` <small>"${xe(x.catatan)}"</small>`:''}<br><small style="color:var(--mut)">${lyAgo(x.diulang_at||x.dibuat_at)}</small></span><span class="pill ${x.status==='baru'?'p-warn':x.status==='ditangani'?'p-ok':'p-mut'}">${x.status==='baru'?'Menunggu staf':x.status==='ditangani'?'Staf menuju meja':x.status==='selesai'?'Selesai':'Dibatalkan'}</span></div>`).join('')}</div>`:''}
function lyAskBox(pfx,mn,busy){return `<div class="lyask"><div class="lyal">${Object.entries(LY_AL).map(([k,l])=>`<button type="button" class="btn ${k==='bantuan'?'ghost':'ghost'}" data-${pfx}="${k}" ${busy?'disabled':''}>${l}</button>`).join('')}</div>
 <div class="row" style="gap:6px;align-items:center;margin-top:8px"><small>Tambah waktu:</small>${[30,60,120].map(m=>`<button type="button" class="cat ${mn===m?'on':''}" data-${pfx}mn="${m}">+${lyMn(m)}</button>`).join('')}</div>
 <label class="f" style="margin:8px 0 0"><span>Catatan untuk staf (tidak wajib)</span><input id="${pfx}Cat" maxlength="120" placeholder="Misalnya: es teh 2, bayar QRIS"></label></div>`}
function lyQrCard(d){const S=LY.qrTok===SKV.tok?LY.qr:null,op=S&&S.panggil?S.panggil:[];return `<div class="card" style="margin-top:16px" id="lyQrC"><h2>Panggil staf</h2><p style="margin:0 0 10px;color:var(--mut)">Tekan salah satu. Kasir langsung mendapat panggilan dari ${xe(d.meja)}${SKV.k>=0?' Kursi '+(SKV.k+1):''}.</p>${lyAskBox('lyq',LY.qrMn)}${lyCallsBox(op)}</div>`}
function lyQrBanner(){const S=LY.qrTok===SKV.tok?LY.qr:null;if(!S||!S.aktif||S.sisa==null||S.sisa>10)return '';const ada=(S.panggil||[]).some(x=>x.alasan==='waktu'&&lyOpen(x));
 return `<div class="card lywarn" style="margin:12px 0"><b>${S.sisa>0?'Waktu main tinggal '+S.sisa+' menit':'Waktu main sudah habis'}</b>${ada?'<br><small>Permintaan tambah waktu sudah dikirim ke kasir.</small>':`<br><small>Mau lanjut main? Kasir akan menambah waktunya.</small><div class="row" style="gap:6px;margin-top:8px">${[30,60].map(m=>`<button type="button" class="btn red sm" data-lyqw="${m}">Tambah ${lyMn(m)}</button>`).join('')}</div>`}</div>`}
{const _vl=V.lihatskor;V.lihatskor=()=>{const h=_vl(),d=SKV.d;if(!d||d.status!=='aktif'||!SKV.tok)return h;lyQrLoad();const i=h.indexOf('</p>');return (i>=0?h.slice(0,i+4)+lyQrBanner()+h.slice(i+4):h)+lyQrCard(d)}}
function lyQrSend(al,mn,b){const c=($('#lyqCat')||{}).value||'';b&&(b.disabled=true);LYA.layanQr(SKV.tok,al,al==='waktu'?mn:null,c,SKV.k>=0?SKV.k:null).then(()=>{toast('Staf sudah dipanggil: '+LY_AL[al].toLowerCase()+'. Tunggu sebentar ya.');const e=$('#lyqCat');if(e)e.value='';lyQrLoad(true)})
 .catch(err=>{b&&(b.disabled=false);toast(err.message)})}
// ---------- member: Panggil staf & Antrian meja ----------
function lyMyLoad(force){if(!member||role()!=='tamu'||!curT||LY.myBusy)return;const k=(member.id||member.u)+'|'+curT;if(!force&&LY.myFor===k&&Date.now()-LY.myAt<8000)return;LY.myBusy=true;LY.myAt=Date.now();
 LYA.layanSaya(curT).then(d=>{LY.myBusy=false;const was=JSON.stringify(LY.my);LY.myFor=k;LY.my=d;if(d&&!LY.meSel)LY.meSel=(d.duduk&&d.duduk[0])||(d.meja&&d.meja.length===1?d.meja[0].n:'');if(JSON.stringify(d)!==was&&/panggil$/.test(location.hash))skIdle()}).catch(()=>{LY.myBusy=false})}
V.panggil=()=>{if(!member)return V.akun();lyMyLoad();const d=LY.my&&LY.myFor===(member.id||member.u)+'|'+curT?LY.my:null,M=d?d.meja:[];
 return custHead('Panggil staf','P-14',`${xe((tOf(curT)||{}).n||'')} · panggil kasir ke mejamu`)+`<div class="card" style="max-width:640px">${!d?'<p style="margin:0">Memuat meja...</p>':!M.length?'<p style="margin:0">Belum ada meja yang sedang main. Panggil staf hanya bisa untuk meja yang sedang dipakai.</p>':`
 <label class="f"><span>Meja kamu</span><select id="lyMM"><option value="">Pilih meja</option>${M.map(m=>`<option value="${xe(m.n)}" ${LY.meSel===m.n?'selected':''}>${xe(m.n)}${(d.duduk||[]).includes(m.n)?' (kamu duduk di sini)':''}${m.sisa!=null?' · sisa '+(m.sisa>0?m.sisa+' menit':'habis'):m.st==='bill'?' · menunggu bayar':''}</option>`).join('')}</select></label>
 ${lyAskBox('lym',LY.meMn)}`}${d?lyCallsBox(d.panggil):''}<p class="note" style="margin-bottom:0">Di meja ada QR kursi? Scan QR itu juga bisa untuk memanggil staf dan melihat skor.</p></div>`};
function lyMqTick(force){if(!member||role()!=='tamu'||!curT)return;const on=/antrian$/.test(location.hash),a=LY.mq&&LY.mq.saya,act=a&&(a.status==='tunggu'||a.status==='dipanggil');
 if(!force&&!on&&!act&&LY.mqAt)return;if(!force&&Date.now()-LY.mqAt<(on?6000:15000))return;if(LY.mqBusy)return;LY.mqBusy=true;LY.mqAt=Date.now();const t0=curT;
 LYA.antriSaya(t0).then(d=>{LY.mqBusy=false;if(curT!==t0)return;const was=JSON.stringify(LY.mq),s=d&&d.saya,old=LY.mqSt;LY.mq=d;LY.mqSt=s?s.id+'|'+s.status:'';
  if(s&&s.status==='dipanggil'&&old&&old!==LY.mqSt){lyBunyi();CMB.notifyLocal&&CMB.notifyLocal('Giliranmu!','Antrian no. '+s.no+': silakan ke '+(s.meja||'kasir'));toast('Giliranmu! Silakan ke '+(s.meja||'kasir'))}
  if(JSON.stringify(d)!==was&&/antrian$/.test(location.hash))skIdle()}).catch(()=>{LY.mqBusy=false})}
V.antrian=()=>{if(!member)return V.akun();lyMqTick();const d=LY.mq,a=d&&d.saya,ty=lyTypes(),act=a&&(a.status==='tunggu'||a.status==='dipanggil');
 return custHead('Antrian meja','P-15',`${xe((tOf(curT)||{}).n||'')} · ambil antrian saat semua meja penuh`)+`<div class="card" style="max-width:640px">${!d?'<p style="margin:0">Memuat antrian...</p>':act?`
 <div class="lynum ${a.status==='dipanggil'?'on':''}"><small>Nomor antrian kamu</small><b>${a.no}</b>${a.status==='dipanggil'?`<div class="lygo">Giliranmu! Silakan ke ${xe(a.meja||'kasir')}</div>`:`<div>${a.depan?a.depan+' antrian di depanmu':'Kamu berikutnya'}</div>`}<small>${a.orang} orang${a.tipe?' · '+xe(a.tipe):''} · ambil ${lyAgo(a.dibuat_at)}</small></div>
 <p class="note">Halaman ini diperbarui otomatis. HP akan berbunyi dan muncul notifikasi saat giliranmu.</p><button type="button" class="btn ghost" data-lymqx="${a.id}">Batalkan antrian</button>`:`
 ${a?`<p style="margin:0 0 12px">Antrian no. ${a.no} kamu: <b>${LY_ST[a.status]}</b>${a.meja?' di '+xe(a.meja):''}.</p>`:''}<p style="margin:0 0 12px">${d.tunggu?`Ada <b>${d.tunggu}</b> antrian menunggu sekarang.`:'Belum ada antrian. Kalau ada meja kosong, langsung datang ke kasir.'}</p>
 <form id="lyMQF"><label class="f"><span>Jumlah orang</span><select id="lyMO">${[4,3,2,1].map(n=>`<option value="${n}">${n} orang</option>`).join('')}</select></label>
 ${ty.length>1?`<label class="f"><span>Tipe meja</span><select id="lyMT"><option value="">Mana saja</option>${ty.map(t=>`<option>${xe(t)}</option>`).join('')}</select></label>`:''}
 <label class="f"><span>Catatan (tidak wajib)</span><input id="lyMC" maxlength="120"></label><button class="btn red" style="width:100%">Ambil antrian</button></form>`}</div>`};
// ---------- menu, badge, dan pemicu setelah render ----------
views.splice(views.findIndex(x=>x.id==='dapur'),0,{id:'layan',t:'Panggilan & antrian',s:'Panggil staf & antrian meja',i:'bell',r:['user','spv','admin'],g:'Operasional'});
views.splice(views.findIndex(x=>x.id==='poinsaya')+1,0,{id:'panggil',t:'Panggil staf',s:'Dari meja',i:'bell',r:['tamu'],g:'Utama'},{id:'antrian',t:'Antrian meja',s:'Nomor & giliran',i:'clock',r:['tamu'],g:'Utama'});
if(!ico.bell)ico.bell='M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0';
function lyAfter(){try{const h=location.hash;lyListen();if(SKST()){lyLoad();
  const fr=tables.map(t=>t.n+':'+t.st).join(',');if(LY.prevT&&LY.prevT!==fr&&LY.for===curT){const nowFree=tables.filter(t=>t.st==='free'&&LY.prevT.split(',').includes(t.n+':bill'));if(nowFree.length&&lyWait().length)toast(nowFree[0].n+' kosong. '+lyWait().length+' antrian menunggu: panggil dari kartu di meja itu.')}LY.prevT=fr;
  if(LY.prefill){const t=tables[selTable],P=LY.prefill;if(!t||t.n!==P.meja||t.st!=='free'||Date.now()-P.at>600000)LY.prefill=null;else if(/kasir$/.test(h)){const w=$('#sWho');if(w&&!w.value&&document.activeElement!==w)w.value=P.nama}}}
 lyPopDraw();if(/lihatskor$/.test(h)&&SKV.tok&&SKV.d&&SKV.d.status==='aktif'){if(SKV.d.tenant&&!SKST()&&LY.unFor!==SKV.d.tenant){try{LY.un&&LY.un()}catch(_){}LY.unFor=SKV.d.tenant;LY.un=LYA.layanDengar(SKV.d.tenant,p=>{if(!p.sub)lyQrLoad(true)})}lyQrLoad()}
 if(member&&role()==='tamu'){if(/panggil$/.test(h))lyMyLoad();lyMqTick()}}catch(e){console.warn(e)}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-lyshut],[data-lyst],[data-lyext],[data-lygo],[data-lyqp],[data-lyqgo],[data-lyqd],[data-lyqs],[data-lyqnext],[data-lyq],[data-lyqmn],[data-lyqw],[data-lym],[data-lymmn],[data-lymqx]');if(!b)return;const d=b.dataset;
 if(d.lyshut){LY.shut[d.lyshut]=1;lyPopDraw()}
 else if(d.lyst){const[id,st]=d.lyst.split('|');b.disabled=true;LYA.layanUbah(+id,st).then(x=>{const k=LY.calls.findIndex(y=>y.id===x.id);if(k>=0)LY.calls[k]=x;toast(st==='ditangani'?'Panggilan '+x.meja+' kamu tangani':st==='selesai'?'Panggilan selesai':'Panggilan dibatalkan');lyPopDraw();lyLoad(true);rerender()}).catch(err=>{b.disabled=false;toast(err.message)})}
 else if(d.lyext){const x=LY.calls.find(y=>y.id===+d.lyext);if(!x)return;const i=lyTi(x.meja);if(i<0||tables[i].st!=='play'){toast(x.meja+' sedang tidak main');return}ext(i,x.menit);saveT();LYA.layanUbah(x.id,'selesai').then(()=>{lyLoad(true)}).catch(()=>{});x.status='selesai';lyPopDraw()}
 else if(d.lygo){const s=ctxSlug();location.hash=(s?s+'-':'')+'layan'}
 else if(d.lyqp)lyPanggilDlg(+d.lyqp);
 else if(d.lyqnext){const t=tables.find(z=>z.n===d.lyqnext),W=lyWait(),nx=t&&(W.find(a=>!a.tipe||a.tipe===t.type)||W[0]);if(nx)lyPanggilDlg(nx.id,d.lyqnext)}
 else if(d.lyqgo){const m=($('#lyPM')||{}).value;if(!m){toast('Pilih meja');return}b.disabled=true;lyQSet(+d.lyqgo,'dipanggil',m,a=>{closeDlg();toast('No. '+a.no+' '+a.nama+' dipanggil ke '+a.meja+(a.member?'. Member mendapat notifikasi.':''));const w=lyWa(a);if(w&&!a.member)setTimeout(()=>openDlg(`<h2>Kabari lewat WA?</h2><p style="margin-top:0">No. ${a.no} ${xe(a.nama)} dipanggil ke ${xe(a.meja)}.</p><div class="row"><a class="btn red" href="${xe(w)}" target="_blank" rel="noopener" style="text-decoration:none" data-act="dlgx">Kirim WA</a><button type="button" class="btn ghost" data-act="dlgx">Tidak perlu</button></div>`),50)})}
 else if(d.lyqd)lyDuduk(+d.lyqd);
 else if(d.lyqs){const[id,st]=d.lyqs.split('|');lyQSet(+id,st,null,a=>toast('No. '+a.no+': '+LY_ST[a.status].toLowerCase()))}
 else if(d.lyqmn){LY.qrMn=+d.lyqmn;rerender()}
 else if(d.lyq)lyQrSend(d.lyq,LY.qrMn,b);
 else if(d.lyqw)lyQrSend('waktu',+d.lyqw,b);
 else if(d.lymmn){LY.meMn=+d.lymmn;rerender()}
 else if(d.lym){const m=($('#lyMM')||{}).value;if(!m){toast('Pilih meja kamu dulu');return}LY.meSel=m;const c=($('#lymCat')||{}).value||'';b.disabled=true;LYA.layanMember(curT,m,d.lym,d.lym==='waktu'?LY.meMn:null,c).then(()=>{toast('Staf sudah dipanggil ke '+m+'. Tunggu sebentar ya.');lyMyLoad(true)}).catch(err=>{b.disabled=false;toast(err.message)})}
 else if(d.lymqx){b.disabled=true;LYA.antriBatalSaya(+d.lymqx).then(x=>{toast('Antrian no. '+x.no+' dibatalkan');lyMqTick(true)}).catch(err=>{b.disabled=false;toast(err.message)})}});
document.addEventListener('change',e=>{const g=e.target;if(g&&g.id==='lyMM')LY.meSel=g.value});
document.addEventListener('submit',e=>{const f=e.target;if(!f||(f.id!=='lyQF'&&f.id!=='lyMQF'))return;e.preventDefault();e.stopImmediatePropagation();const bt=f.querySelector('button.red');bt&&(bt.disabled=true);
 if(f.id==='lyQF'){LYA.antriTambah(curT,{nama:$('#lyQN').value,hp:$('#lyQH').value,orang:+$('#lyQO').value,tipe:$('#lyQT').value,catatan:$('#lyQC').value}).then(a=>{toast('No. '+a.no+' '+a.nama+' masuk antrian');LY.q.push(a);lyLoad(true);rerender()}).catch(err=>{bt&&(bt.disabled=false);toast(err.message)})}
 else LYA.antriTambah(curT,{orang:+$('#lyMO').value,tipe:($('#lyMT')||{}).value||'',catatan:$('#lyMC').value}).then(a=>{toast('Kamu dapat antrian no. '+a.no);CMB.askNotifyPermission&&CMB.askNotifyPermission();lyMqTick(true)}).catch(err=>{bt&&(bt.disabled=false);toast(err.message)})},true);
/* ===== Turnamen =====
   Admin/supervisor membuat turnamen (nama, tanggal, aturan skor, jumlah babak, peserta), menyusun meja tiap babak (acak dengan
   menghindari lawan yang sama, atau swiss: peringkat berdekatan satu meja), lalu hasil tiap meja diisi kasir: manual atau diambil
   dari papan skor meja (QR kursi) yang sudah ada. Klasemen = jumlah skor bersih semua babak, lalu jumlah juara meja.
   Server: tabel turnamen + fungsi turnamen_* (lihat migrasi 20261212090000_turnamen.sql). Mode demo: data di perangkat. */
const TN_ST={siap:'Belum mulai',berjalan:'Berjalan',selesai:'Selesai'};
// klasemen (sama dengan turnamen_klasemen di server)
function tnKlas(t){const S={};(t.peserta||[]).forEach((p,o)=>S[p.id]={id:p.id,nama:p.n,o,poin:0,main:0,juara:0});
 (t.babak||[]).forEach(b=>(b.meja||[]).forEach(m=>{if(!Array.isArray(m.h))return;const mx=Math.max(...m.h);m.k.forEach((id,i)=>{const r=S[id];if(!r)return;r.poin+=+m.h[i];r.main++;if(+m.h[i]===mx)r.juara++})}));
 return Object.values(S).sort((a,b)=>b.poin-a.poin||b.juara-a.juara||a.nama.toLowerCase().localeCompare(b.nama.toLowerCase())||a.o-b.o).map((r,i)=>({no:i+1,id:r.id,nama:r.nama,poin:Math.round(r.poin*100)/100,main:r.main,juara:r.juara}))}
const tnInfo=t=>({disusun:(t.babak||[]).length,selesai:(t.babak||[]).filter(b=>(b.meja||[]).length&&b.meja.every(m=>Array.isArray(m.h))).length});
const TND=(()=>{ // tiruan server untuk mode demo
 const K='cm-turnamen-demo',HT=/[<>"'&`]/,RU=Object.keys(RULES);
 const tx=(s,n,l)=>{const v=String(s??'').replace(/\s+/g,' ').trim();if(HT.test(v))throw new Error(l+' tidak boleh berisi < > " \' & `');return v.slice(0,n)};
 const isSt=()=>['user','spv','admin','owner'].includes(role()),isPg=()=>['spv','admin','owner'].includes(role());
 const contoh=()=>{const N=['Budi','Sinta','Andi','Rina','Joko','Dewi','Eko','Fajar'],ps=N.map((n,i)=>({id:'p'+(i+1),n}));
  return {id:'tn-contoh',tenant:'kmg',nama:'Turnamen Sabtu Ceria',tanggal:isoD(0),rule:'sederhana',ronde_n:3,susun:'acak',status:'berjalan',catatan:'Babak 45 menit, 4 permainan per babak',peserta:ps,
   babak:[{meja:[{m:'Meja 1',k:['p1','p2','p3','p4'],h:[12000,-3000,-6000,-3000],sesi:null},{m:'Meja 2',k:['p5','p6','p7','p8'],h:[-4000,9000,-2000,-3000],sesi:null}],libur:[]},
          {meja:[{m:'Meja 1',k:['p1','p6','p3','p8'],h:null,sesi:null},{m:'Meja 2',k:['p5','p2','p7','p4'],h:null,sesi:null}],libur:[]}],versi:1,dibuat_at:new Date().toISOString()}};
 const db=()=>{try{const s=localStorage.getItem(K);if(s)return JSON.parse(s)}catch(_){}const o={L:[contoh()]};put(o);return o};
 const put=o=>{try{localStorage.setItem(K,JSON.stringify(o))}catch(_){}};
 const js=(t,st)=>{const o=JSON.parse(JSON.stringify(t));if(!st)o.babak=o.babak.map(b=>({meja:b.meja.map(m=>({m:m.m,k:m.k,h:m.h})),libur:b.libur}));o.info=tnInfo(t);o.klasemen=tnKlas(t);return o};
 const get=(o,id,pg)=>{const t=o.L.find(x=>x.id===id&&x.tenant===curT);if(!t||!(pg?isPg():isSt()))throw new Error('Turnamen tidak ditemukan');return t};
 const sv=(o,t)=>{t.versi++;put(o);return js(t,true)};
 const P=f=>new Promise((ok,no)=>setTimeout(()=>{try{ok(f())}catch(e){no(e)}},60));
 return {
  tnDaftar:tid=>P(()=>{if(!isSt())throw new Error('Hanya kasir, supervisor, atau admin cafe ini');return db().L.filter(t=>t.tenant===tid).sort((a,b)=>a.tanggal<b.tanggal?1:a.tanggal>b.tanggal?-1:Date.parse(b.dibuat_at)-Date.parse(a.dibuat_at)).map(t=>js(t,true))}),
  tnMember:tid=>P(()=>{if(!member)return [];return db().L.filter(t=>t.tenant===tid&&t.status!=='siap').map(t=>js(t,false))}),
  tnSimpan:(tid,id,d)=>P(()=>{if(!isPg())throw new Error('Hanya admin atau supervisor cafe ini yang bisa mengatur turnamen');const o=db();let t=id?get(o,id,true):null;
   const nm=tx(d.nama??(t&&t.nama),60,'Nama turnamen');if(!nm)throw new Error('Isi nama turnamen');const ru=d.rule??(t?t.rule:'sederhana');if(!RU.includes(ru))throw new Error('Aturan skor tidak dikenal');
   const rn=d.ronde_n??(t?t.ronde_n:4);if(!Number.isInteger(rn)||rn<1||rn>20)throw new Error('Jumlah babak 1 sampai 20');if(t&&rn<t.babak.length)throw new Error('Sudah ada '+t.babak.length+' babak yang disusun');
   let ps=t?t.peserta:[];if(d.peserta){if(t&&t.babak.length)throw new Error('Peserta tidak bisa diganti setelah meja babak 1 disusun. Betulkan nama saja.');ps=[];
    d.peserta.forEach(x=>{const n=tx(x,30,'Nama peserta');if(!n)return;if(ps.some(y=>y.n.toLowerCase()===n.toLowerCase()))throw new Error('Nama peserta '+n+' tertulis dua kali');ps.push({id:'p'+(ps.length+1),n})})}
   if(d.ganti_nama)Object.entries(d.ganti_nama).forEach(([k,v])=>{const n=tx(v,30,'Nama peserta');if(!n)throw new Error('Nama peserta tidak boleh kosong');if(ps.some(y=>y.id!==k&&y.n.toLowerCase()===n.toLowerCase()))throw new Error('Nama peserta '+n+' sudah dipakai');ps=ps.map(y=>y.id===k?{id:k,n}:y)});
   if(ps.length>128)throw new Error('Maksimal 128 peserta');
   const f={nama:nm,tanggal:d.tanggal||(t?t.tanggal:isoD(0)),rule:ru,ronde_n:rn,susun:d.susun||(t?t.susun:'acak'),catatan:tx(d.catatan??(t?t.catatan:''),200,'Catatan'),peserta:ps};
   if(!t){t={id:'tn-'+Date.now().toString(36),tenant:tid,status:'siap',babak:[],versi:0,dibuat_at:new Date().toISOString(),...f};o.L.push(t)}else Object.assign(t,f);return sv(o,t)}),
  tnBabak:(id,no,mj)=>P(()=>{const o=db(),t=get(o,id,true),nb=t.babak.length;if(t.status==='selesai')throw new Error('Turnamen sudah selesai. Buka lagi dulu kalau mau mengubah.');
   if(no<1||no>nb+1)throw new Error('Susun babak '+(nb+1)+' dulu');if(no>t.ronde_n)throw new Error('Turnamen ini hanya '+t.ronde_n+' babak');
   if(no<=nb&&t.babak[no-1].meja.some(m=>Array.isArray(m.h)))throw new Error('Babak '+no+' sudah ada hasil meja. Hapus hasilnya dulu kalau mau menyusun ulang.');if(no<nb)throw new Error('Babak berikutnya sudah disusun.');
   const ids=t.peserta.map(p=>p.id),pakai=[];const M=mj.map(e=>{if(!Array.isArray(e.k)||e.k.length!==4)throw new Error('Setiap meja harus 4 peserta');const m=tx(e.m,60,'Nama meja');if(!m)throw new Error('Isi nama meja');
    e.k.forEach(p=>{if(!ids.includes(p))throw new Error('Peserta tidak dikenal');if(pakai.includes(p))throw new Error('Satu peserta hanya boleh duduk di satu meja');pakai.push(p)});return {m,k:e.k.slice(),h:null,sesi:null}});
   if(!M.length)throw new Error('Pembagian meja tidak valid');const lb=ids.filter(p=>!pakai.includes(p));if(lb.length>3)throw new Error('Masih ada '+lb.length+' peserta tanpa meja. Tambah meja.');
   t.babak[no-1]={meja:M,libur:lb};t.status='berjalan';return sv(o,t)}),
  tnBabakHapus:id=>P(()=>{const o=db(),t=get(o,id,true),nb=t.babak.length;if(!nb)throw new Error('Belum ada babak');if(t.babak[nb-1].meja.some(m=>Array.isArray(m.h)))throw new Error('Babak '+nb+' sudah ada hasil meja. Hapus hasilnya dulu.');
   t.babak.pop();if(!t.babak.length)t.status='siap';return sv(o,t)}),
  tnHasil:(id,no,i,h,sesi)=>P(()=>{const o=db(),t=get(o,id,false);if(t.status==='selesai')throw new Error('Turnamen sudah selesai. Buka lagi dulu kalau mau mengubah hasil.');const m=t.babak[no-1]&&t.babak[no-1].meja[i];if(!m)throw new Error('Meja tidak ditemukan');
   if(h!=null&&(!Array.isArray(h)||h.length!==4||h.some(x=>typeof x!=='number'||!isFinite(x)||Math.abs(x)>1e8)))throw new Error('Hasil meja harus 4 angka');m.h=h?h.map(x=>Math.round(x*100)/100):null;m.sesi=h?sesi||null:null;return sv(o,t)}),
  tnStatus:(id,st)=>P(()=>{const o=db(),t=get(o,id,true);if(!['berjalan','selesai'].includes(st))throw new Error('Status turnamen tidak dikenal');if(!t.babak.length)throw new Error(st==='selesai'?'Belum ada babak yang dimainkan':'Susun meja babak 1 dulu');t.status=st;return sv(o,t)}),
  tnHapus:id=>P(()=>{const o=db();get(o,id,true);if(!['admin','owner'].includes(role()))throw new Error('Hanya admin cafe yang bisa menghapus turnamen');o.L=o.L.filter(x=>x.id!==id);put(o);return true}),
  tnSkorSesi:(tid,meja)=>P(()=>{if(!isSt())throw new Error('Hanya staf cafe ini');let o={};try{o=JSON.parse(localStorage.getItem('cm-skor-demo')||'{}')}catch(_){}
   return Object.values(o).filter(r=>r.tenant===tid&&r.meja===meja&&Date.now()-r.at<24*3600e3).sort((a,b)=>b.at-a.at).slice(0,10).map(r=>r.token)}).then(L=>Promise.all(L.map(k=>SKA.skorLihat(k)))).then(L=>L.filter(Boolean)),
  tv:tid=>db().L.filter(t=>t.tenant===tid&&t.status==='berjalan').slice(0,3).map(t=>({nama:t.nama,status:t.status,babak:'Babak '+Math.max(t.babak.length,1)+' dari '+t.ronde_n,klasemen:tnKlas(t).map(k=>({no:k.no,nama:k.nama,poin:k.poin,main:k.main}))}))};
})();
const TNA=CLOUD?CMB:TND;
if(!CLOUD)window.CM_TURNAMEN_TV=tid=>{try{return TND.tv(tid)}catch(_){return []}};
const TRN={L:[],for:'',at:0,busy:false,err:'',sel:'',tab:'klas',edit:null,draft:null};
const tnPg=()=>['spv','admin'].includes(role())||(role()==='owner'&&ownerIn);
const tnAdm=()=>role()==='admin'||(role()==='owner'&&ownerIn);
const tnStaf=()=>typeof SKST==='function'&&SKST();
const tnNum=v=>{const n=Math.round(+v*100)/100;return (n>0?'+':'')+n.toLocaleString('id-ID')};
const tnNama=(t,id)=>((t.peserta||[]).find(p=>p.id===id)||{}).n||'?';
const tnCur=()=>TRN.L.find(t=>t.id===TRN.sel)||null;
const tnTgl=s=>{try{return new Date(s+'T00:00:00').toLocaleDateString('id-ID',{weekday:'short',day:'numeric',month:'short',year:'numeric'})}catch(_){return s}};
function tnLoad(force){if(!curT||TRN.busy)return;const stf=tnStaf(),mem=!stf&&member&&role()==='tamu';if(!stf&&!mem)return;const k=curT+'|'+(stf?'s':'m');
 if(!force&&TRN.for===k&&Date.now()-TRN.at<10000)return;TRN.busy=true;TRN.at=Date.now();const t0=curT;
 (stf?TNA.tnDaftar(t0):TNA.tnMember(t0)).then(L=>{TRN.busy=false;if(curT!==t0)return;const was=JSON.stringify(TRN.L);TRN.for=k;TRN.L=L||[];TRN.err='';
  if(!TRN.L.some(t=>t.id===TRN.sel)){const a=TRN.L.find(t=>t.status==='berjalan')||TRN.L[0];TRN.sel=a?a.id:'';TRN.tab='klas'}
  if(JSON.stringify(TRN.L)!==was&&/turnamen$/.test(location.hash))skIdle()}).catch(e=>{TRN.busy=false;TRN.err=e.message;if(/turnamen$/.test(location.hash))skIdle()})}
setInterval(()=>{try{if(!document.hidden&&/turnamen$/.test(location.hash))tnLoad()}catch(_){}},5000);
function tnPut(t){const i=TRN.L.findIndex(x=>x.id===t.id);if(i>=0)TRN.L[i]=t;else TRN.L.unshift(t);TRN.sel=t.id}
function tnDo(p,ok){return p.then(t=>{if(t&&t.id)tnPut(t);ok&&ok(t);TRN.at=Date.now();rerender();return t}).catch(e=>{toast(e.message);throw e})}
// ---------- susun meja ----------
function tnSusun(t,no,cara){const ids=t.peserta.map(p=>p.id),B=t.babak.slice(0,no-1),lib={},met={};
 B.forEach(b=>{(b.libur||[]).forEach(id=>lib[id]=(lib[id]||0)+1);(b.meja||[]).forEach(m=>m.k.forEach(a=>m.k.forEach(c=>{if(a<c)met[a+'|'+c]=(met[a+'|'+c]||0)+1})))});
 const K=tnKlas({...t,babak:B}),rk={};K.forEach(k=>rk[k.id]=k.no);const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const nL=ids.length%4,sw=cara==='swiss'&&B.length;
 const L=nL?sh(ids).sort((a,b)=>(lib[a]||0)-(lib[b]||0)||(sw?rk[b]-rk[a]:0)).slice(0,nL):[],play=ids.filter(x=>!L.includes(x));
 const cost=g=>{let c=0;for(let i=0;i<g.length;i+=4)for(let a=i;a<i+4;a++)for(let b=a+1;b<i+4;b++){const x=g[a]<g[b]?g[a]+'|'+g[b]:g[b]+'|'+g[a];c+=met[x]||0}return c};
 let best;if(sw)best=play.slice().sort((a,b)=>rk[a]-rk[b]);else{best=sh(play);let bc=cost(best);for(let n=0;n<400&&bc>0;n++){const g=sh(play),c=cost(g);if(c<bc){best=g;bc=c}}}
 const nm=tnMejaList(),M=[];for(let i=0;i<best.length;i+=4)M.push({m:nm[i/4]||('Meja T'+(i/4+1)),k:best.slice(i,i+4)});return {no,meja:M,libur:L,cara}}
const tnMejaList=()=>tables.map(t=>t.n);
const tnCost=(t,no,M)=>{const met={};t.babak.slice(0,no-1).forEach(b=>(b.meja||[]).forEach(m=>m.k.forEach(a=>m.k.forEach(c=>{if(a<c)met[a+'|'+c]=1}))));let c=0;M.forEach(m=>m.k.forEach(a=>m.k.forEach(b=>{if(a<b&&met[a+'|'+b])c++})));return c};
// ---------- tampilan ----------
function tnKlasHtml(t,hl){const K=t.klasemen||tnKlas(t);if(!K.length)return '<p style="color:var(--mut);margin:0">Belum ada peserta.</p>';
 return `<div class="scroll"><table class="t2 tnk"><thead><tr><th>#</th><th>Peserta</th><th class="n">Main</th><th class="n">Juara meja</th><th class="n">Skor</th></tr></thead><tbody>${K.map(k=>`<tr class="${hl&&k.nama.toLowerCase()===hl?'tnme':''}"><td><b class="tnno ${k.no<=3&&k.main?'tnr'+k.no:''}">${k.no}</b></td><td>${xe(k.nama)}</td><td class="n">${k.main}</td><td class="n">${k.juara}</td><td class="n"><b>${tnNum(k.poin)}</b></td></tr>`).join('')}</tbody></table></div>`}
function tnMejaCard(t,no,i,m,ed){const R=RULES[t.rule]||{},ada=Array.isArray(m.h),mx=ada?Math.max(...m.h):null;
 return `<div class="part tnmeja"><div class="row" style="justify-content:space-between;align-items:center;gap:8px"><b>${xe(m.m)}</b><span class="pill ${ada?'p-ok':'p-warn'}">${ada?'Hasil masuk':'Belum ada hasil'}</span></div>
 <form data-tnhf="${no}|${i}">${m.k.map((id,k)=>`<div class="row tnseat" style="gap:8px;align-items:center"><small style="width:52px;color:var(--mut)">Kursi ${k+1}</small><span style="flex:1">${xe(tnNama(t,id))}${ada&&m.h[k]===mx?' <span class="pill p-ok">juara</span>':''}</span>
  ${ed?`<input type="number" step="any" inputmode="decimal" name="h${k}" value="${ada?m.h[k]:''}" placeholder="0" aria-label="Skor ${xe(tnNama(t,id))}" style="width:110px">`:`<b>${ada?tnNum(m.h[k]):'-'}</b>`}</div>`).join('')}
 ${ed?`<div class="row" style="gap:6px;margin-top:8px;flex-wrap:wrap"><button class="btn red sm">Simpan hasil</button><button type="button" class="btn ghost sm" data-tnambil="${no}|${i}">Ambil dari papan skor</button><button type="button" class="btn ghost sm" data-tnqr="${no}|${i}">QR kursi & papan skor</button>${ada?`<button type="button" class="btn ghost sm" data-tnhx="${no}|${i}">Hapus hasil</button>`:''}</div>`:''}</form></div>`}
function tnBabakHtml(t,no){const b=t.babak[no-1],ed=tnStaf()&&t.status!=='selesai',last=no===t.babak.length,ada=b.meja.some(m=>Array.isArray(m.h));
 return `${b.libur&&b.libur.length?`<p class="note" style="margin-top:0">Libur babak ini: ${b.libur.map(id=>xe(tnNama(t,id))).join(', ')}</p>`:''}
 <div class="grid g2">${b.meja.map((m,i)=>tnMejaCard(t,no,i,m,ed)).join('')}</div>
 ${ed?`<p class="note">Skor diisi skor bersih tiap pemain di akhir babak (menang plus, kalah minus). Tekan <b>Ambil dari papan skor</b> kalau meja memakai papan skor/QR kursi: skor akhir dihitung dengan aturan papan itu.</p>`:''}
 ${tnPg()&&last&&!ada&&t.status!=='selesai'?`<div class="row" style="gap:6px"><button type="button" class="btn ghost sm" data-tnsusun="${no}">Susun ulang babak ${no}</button><button type="button" class="btn ghost sm" data-tnbx="1">Hapus babak ${no}</button></div>`:''}`}
function tnDraftHtml(t){const D=TRN.draft,P=t.peserta,ML=tnMejaList(),rep=tnCost(t,D.no,D.meja);
 return `<div class="card"><h2>Susun meja babak ${D.no}</h2><div class="row" style="gap:8px;align-items:end;flex-wrap:wrap"><label class="f" style="margin:0;min-width:200px"><span>Cara susun</span><select id="tnCara"><option value="acak" ${D.cara==='acak'?'selected':''}>Acak, hindari lawan yang sama</option><option value="swiss" ${D.cara==='swiss'?'selected':''} ${D.no===1?'disabled':''}>Swiss: peringkat berdekatan satu meja</option></select></label><button type="button" class="btn ghost" data-tnacak="1">Susun lagi</button></div>
 <p class="note">${P.length} peserta, ${D.meja.length} meja${D.libur.length?', '+D.libur.length+' libur':''}. ${rep?`<b>${rep} pasangan pernah bertemu</b> di babak sebelumnya.`:D.no>1?'Tidak ada lawan yang bertemu lagi.':''} Ganti nama di kotak pilihan untuk menukar kursi.</p>
 <div class="grid g2">${D.meja.map((m,i)=>`<div class="part"><label class="f" style="margin:0 0 6px"><span>Meja</span><select data-tndm="${i}">${[...new Set([...ML,m.m])].map(n=>`<option ${n===m.m?'selected':''}>${xe(n)}</option>`).join('')}</select></label>
  ${m.k.map((id,k)=>`<div class="row" style="gap:8px;align-items:center;margin-top:4px"><small style="width:52px;color:var(--mut)">Kursi ${k+1}</small><select data-tnds="${i}|${k}" style="flex:1">${P.map(p=>`<option value="${xe(p.id)}" ${p.id===id?'selected':''}>${xe(p.n)}</option>`).join('')}</select></div>`).join('')}</div>`).join('')}</div>
 ${D.libur.length?`<p style="margin:10px 0 0">Libur: ${D.libur.map(id=>xe(tnNama(t,id))).join(', ')}</p>`:''}
 <div class="row" style="gap:6px;margin-top:12px"><button type="button" class="btn red" data-tndsave="1">Simpan pembagian meja</button><button type="button" class="btn ghost" data-tndx="1">Batal</button></div></div>`}
function tnFormHtml(t){const E=t||{},ro=t&&t.babak.length;return `<div class="card" style="max-width:720px"><h2>${t?'Ubah turnamen':'Turnamen baru'}</h2><form id="tnF">
 <label class="f"><span>Nama turnamen</span><input id="tnN" maxlength="60" required value="${xe(E.nama||'')}" placeholder="Misalnya: Turnamen Sabtu Ceria"></label>
 <div class="row" style="gap:8px"><label class="f" style="flex:1;min-width:150px"><span>Tanggal</span><input type="date" id="tnD" value="${xe(E.tanggal||isoD(0))}"></label><label class="f" style="flex:1;min-width:120px"><span>Jumlah babak</span><input type="number" id="tnR" min="${ro||1}" max="20" value="${E.ronde_n||4}"></label></div>
 <div class="row" style="gap:8px"><label class="f" style="flex:1;min-width:200px"><span>Aturan skor</span><select id="tnRu">${Object.entries(RULES).map(([k,x])=>`<option value="${k}" ${k===(E.rule||'sederhana')?'selected':''}>${xe(x.n)}</option>`).join('')}</select></label>
 <label class="f" style="flex:1;min-width:200px"><span>Cara susun meja</span><select id="tnS"><option value="acak" ${E.susun!=='swiss'?'selected':''}>Acak, hindari lawan yang sama</option><option value="swiss" ${E.susun==='swiss'?'selected':''}>Swiss (mulai babak 2)</option></select></label></div>
 ${ro?`<h3 style="margin:8px 0">Nama peserta</h3><p class="note" style="margin-top:0">Meja sudah disusun, jadi peserta tidak bisa ditambah atau dikurangi. Nama masih bisa dibetulkan.</p>${t.peserta.map(p=>`<label class="f"><span>${xe(p.id.replace('p','Peserta '))}</span><input data-tnpn="${xe(p.id)}" maxlength="30" value="${xe(p.n)}"></label>`).join('')}`
 :`<label class="f"><span>Peserta (satu nama per baris)</span><textarea id="tnP" rows="8" placeholder="Budi&#10;Sinta&#10;Andi&#10;Rina">${xe((E.peserta||[]).map(p=>p.n).join('\n'))}</textarea></label><p class="note" style="margin-top:-4px">Paling baik kelipatan 4. Kalau tidak, 1 sampai 3 peserta libur bergantian tiap babak.</p>`}
 <label class="f"><span>Catatan (tidak wajib)</span><input id="tnC" maxlength="200" value="${xe(E.catatan||'')}" placeholder="Misalnya: 1 babak = 8 permainan"></label>
 <div class="row" style="gap:6px"><button class="btn red">${t?'Simpan':'Buat turnamen'}</button><button type="button" class="btn ghost" data-tnex="1">Batal</button></div></form></div>`}
function tnDetail(t){const I=t.info||tnInfo(t),nb=t.babak.length,pg=tnPg(),next=nb+1,
  bisaSusun=pg&&t.status!=='selesai'&&next<=t.ronde_n&&(nb===0||I.selesai===nb),tabs=[['klas','Klasemen'],...t.babak.map((_,i)=>['b'+(i+1),'Babak '+(i+1)]),['peserta','Peserta ('+t.peserta.length+')']];
 if(!tabs.some(x=>x[0]===TRN.tab))TRN.tab='klas';
 return `<div class="card" style="margin-bottom:16px"><div class="row" style="justify-content:space-between;gap:10px;align-items:start;flex-wrap:wrap"><div><h2 style="margin:0">${xe(t.nama)} <span class="pill ${t.status==='berjalan'?'p-ok':t.status==='selesai'?'p-mut':'p-warn'}">${TN_ST[t.status]}</span></h2>
 <small style="color:var(--mut)">${tnTgl(t.tanggal)} · ${xe((RULES[t.rule]||{}).n||t.rule)} · ${t.peserta.length} peserta · babak ${Math.max(nb,0)} dari ${t.ronde_n}${I.selesai?' ('+I.selesai+' selesai)':''}</small>${t.catatan?`<div style="margin-top:4px">${xe(t.catatan)}</div>`:''}</div>
 ${pg?`<div class="row" style="gap:6px;flex-wrap:wrap">${t.status!=='selesai'?`<button type="button" class="btn ghost sm" data-tned="1">Ubah</button>`:''}${t.status==='berjalan'?`<button type="button" class="btn ghost sm" data-tnst="selesai">Selesaikan turnamen</button>`:t.status==='selesai'?`<button type="button" class="btn ghost sm" data-tnst="berjalan">Buka lagi</button>`:''}${tnAdm()?`<button type="button" class="btn ghost sm" data-tndel="1">Hapus</button>`:''}</div>`:''}</div>
 ${bisaSusun&&!TRN.draft?`<div class="part" style="margin-top:12px;border-color:var(--red)"><b>${nb===0?'Turnamen siap dimulai.':'Babak '+nb+' selesai.'}</b> Susun meja babak ${next}.${t.peserta.length<4?' <span style="color:var(--red)">Minimal 4 peserta.</span>':''}<div class="row" style="margin-top:6px"><button type="button" class="btn red sm" data-tnsusun="${next}" ${t.peserta.length<4?'disabled':''}>Susun meja babak ${next}</button></div></div>`
  :pg&&t.status==='berjalan'&&nb>=t.ronde_n&&I.selesai===nb?`<div class="part" style="margin-top:12px;border-color:var(--red)"><b>Semua babak selesai.</b> Cek klasemen lalu tekan Selesaikan turnamen.</div>`:''}</div>
 ${TRN.draft&&TRN.draft.id===t.id?tnDraftHtml(t):`<div class="tabs">${tabs.map(([k,l])=>`<button type="button" class="cat ${TRN.tab===k?'on':''}" data-tntab="${k}">${l}</button>`).join('')}</div>
 <div class="card">${TRN.tab==='klas'?tnKlasHtml(t):TRN.tab==='peserta'?`<div class="tnps">${t.peserta.map((p,i)=>`<span class="pill p-mut">${i+1}. ${xe(p.n)}</span>`).join(' ')||'<p style="color:var(--mut)">Belum ada peserta.</p>'}</div>`:tnBabakHtml(t,+TRN.tab.slice(1))}</div>`}`}
function tnMemberView(){const L=TRN.L,me=String(member&&member.nama||'').toLowerCase();
 if(!L.length)return `<div class="card" style="max-width:640px"><p style="margin:0">${TRN.err?xe(TRN.err):TRN.for?'Belum ada turnamen yang berjalan di cafe ini.':'Memuat turnamen...'}</p></div>`;
 return L.map(t=>{const nb=t.babak.length,b=nb?t.babak[nb-1]:null,mine=b&&b.meja.find(m=>m.k.some(id=>tnNama(t,id).toLowerCase()===me));
  return `<div class="card" style="margin-bottom:16px"><h2 style="margin:0">${xe(t.nama)} <span class="pill ${t.status==='berjalan'?'p-ok':'p-mut'}">${TN_ST[t.status]}</span></h2><small style="color:var(--mut)">${tnTgl(t.tanggal)} · ${xe((RULES[t.rule]||{}).n||t.rule)} · babak ${nb} dari ${t.ronde_n}</small>
  ${mine&&t.status==='berjalan'?`<div class="part" style="margin-top:10px;border-color:var(--red)"><b>Kamu main di ${xe(mine.m)} (babak ${nb})</b><br><small>Lawan: ${mine.k.filter(id=>tnNama(t,id).toLowerCase()!==me).map(id=>xe(tnNama(t,id))).join(', ')}</small></div>`:''}
  <h3 style="margin:14px 0 6px">Klasemen</h3>${tnKlasHtml(t,me)}
  ${b&&t.status==='berjalan'?`<details style="margin-top:12px"><summary>Pembagian meja babak ${nb}</summary>${b.meja.map(m=>`<div class="price"><span>${xe(m.m)}</span><b>${m.k.map(id=>xe(tnNama(t,id))).join(', ')}</b></div>`).join('')}</details>`:''}</div>`}).join('')}
V.turnamen=()=>{tnLoad();if(!tnStaf()){if(!member)return V.akun();return custHead('Turnamen','P-16',`${xe((tOf(curT)||{}).n||'')} · klasemen dan pembagian meja`)+tnMemberView()}
 const t=tnCur(),pg=tnPg();
 return `<h1>Turnamen</h1><p class="sub">Buat turnamen, susun meja tiap babak, isi hasil meja (manual atau dari papan skor), dan lihat klasemen. ${pg?'':'Kasir bisa mengisi hasil meja; turnamen dibuat admin atau supervisor.'}</p>
 ${TRN.err?`<div class="card" style="margin-bottom:12px"><b>${xe(TRN.err)}</b></div>`:''}
 <div class="tabs">${TRN.L.map(x=>`<button type="button" class="cat ${x.id===TRN.sel&&!TRN.edit?'on':''}" data-tnsel="${xe(x.id)}">${xe(x.nama)}${x.status==='berjalan'?' ●':''}</button>`).join('')}${pg?`<button type="button" class="cat ${TRN.edit==='baru'?'on':''}" data-tnnew="1">+ Turnamen baru</button>`:''}</div>
 ${TRN.edit==='baru'?tnFormHtml(null):TRN.edit&&t?tnFormHtml(t):t?tnDetail(t):`<div class="card" style="max-width:640px"><p style="margin:0">${TRN.for?'Belum ada turnamen.'+(pg?' Tekan <b>+ Turnamen baru</b> untuk membuat.':''):'Memuat turnamen...'}</p></div>`}`};
// ---------- ambil skor dari papan skor meja ----------
function tnNet(d){const h=skHitung(d),st=(RULES[d.rule]||{}).start||0;return h.s.map(v=>Math.round((v-st)*100)/100)}
function tnPeta(t,m,d){const ks=(d.kursi||[]).map(x=>String(x.n||'').toLowerCase()),ix=m.k.map(id=>ks.indexOf(tnNama(t,id).toLowerCase()));return ix.every(i=>i>=0)&&new Set(ix).size===4?ix:[0,1,2,3]}
function tnAmbil(no,i){const t=tnCur();if(!t)return;const m=t.babak[no-1].meja[i];
 TNA.tnSkorSesi(curT,m.m).then(L=>{L=(L||[]).filter(d=>d.rounds&&d.rounds.length);if(!L.length){toast('Belum ada papan skor berisi skor di '+m.m+' dalam 24 jam terakhir');return}
  TRN.ambil={no,i,L};openDlg(`<h2>Ambil skor · ${xe(m.m)}</h2><p style="margin-top:0;color:var(--mut)">Pilih papan skor meja ini. Skor bersih tiap pemain dihitung dengan aturan papan itu lalu disimpan sebagai hasil meja babak ${no}.</p>
  ${L.map((d,j)=>{const N=tnNet(d),ix=tnPeta(t,m,d);return `<div class="part"><b>${new Date(d.dibuat_at).toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'})} · ${xe((RULES[d.rule]||{}).n||d.rule)} · ${d.rounds.length} ronde</b> <span class="pill ${d.status==='aktif'?'p-ok':'p-mut'}">${d.status==='aktif'?'aktif':'ditutup'}</span>
   ${m.k.map((id,k)=>`<div class="price"><span>${xe(tnNama(t,id))} <small style="color:var(--mut)">(kursi papan: ${xe((d.kursi[ix[k]]||{}).n||'')})</small></span><b>${tnNum(N[ix[k]])}</b></div>`).join('')}
   <button type="button" class="btn red sm" data-tnpakai="${j}" style="margin-top:6px">Pakai skor ini</button></div>`}).join('')}
  <div class="row" style="margin-top:10px"><button type="button" class="btn ghost" data-act="dlgx">Batal</button></div>`)}).catch(e=>toast(e.message))}
function tnQr(no,i){const t=tnCur();if(!t)return;const m=t.babak[no-1].meja[i],nm=m.k.map(id=>tnNama(t,id));
 SKA.skorBuka(curT,m.m,t.rule,nm).then(d=>{const ops=[];if(!(d.rounds||[]).length){nm.forEach((n,k)=>{if((d.kursi[k]||{}).n!==n)ops.push({t:'kursi',k,n})});if(d.rule!==t.rule)ops.push({t:'meta',rule:t.rule})}
  else if(nm.some((n,k)=>(d.kursi[k]||{}).n!==n))toast('Papan skor '+m.m+' sudah berisi skor. Tekan Reset di papan skor kalau babak baru dimulai.');
  return ops.length?SKA.skorSimpan(d.token,ops):d}).then(d=>{SKM[d.meja]=d;skQrDlg(d)}).catch(e=>toast(/belum dibuka/.test(e.message)?m.m+' belum dibuka di Kasir. Mulai main di Kasir dulu, lalu tekan lagi.':e.message))}
// ---------- menu & tombol ----------
if(!ico.trophy)ico.trophy='M8 4h8v5a4 4 0 0 1-8 0zM8 6H5v1a3 3 0 0 0 3 3M16 6h3v1a3 3 0 0 1-3 3M12 13v4M9 20h6M10 17h4';
views.splice(views.findIndex(x=>x.id==='skor')+1,0,{id:'turnamen',t:'Turnamen',s:'Babak, meja & klasemen',i:'trophy',r:['tamu','user','spv','admin'],g:()=>role()==='tamu'?'Utama':'Operasional'});
document.addEventListener('click',e=>{const b=e.target.closest('[data-tnsel],[data-tnnew],[data-tnex],[data-tned],[data-tntab],[data-tnsusun],[data-tnacak],[data-tndsave],[data-tndx],[data-tnbx],[data-tnst],[data-tndel],[data-tnambil],[data-tnpakai],[data-tnqr],[data-tnhx]');if(!b)return;const d=b.dataset,t=tnCur();
 if(d.tnsel){TRN.sel=d.tnsel;TRN.edit=null;TRN.draft=null;TRN.tab='klas';rerender()}
 else if(d.tnnew){TRN.edit='baru';TRN.draft=null;rerender()}
 else if(d.tnex){TRN.edit=null;rerender()}
 else if(d.tned){TRN.edit=TRN.sel;TRN.draft=null;rerender()}
 else if(d.tntab){TRN.tab=d.tntab;rerender()}
 else if(d.tnsusun&&t){const no=+d.tnsusun;TRN.draft={id:t.id,...tnSusun(t,no,no>1?t.susun:'acak')};rerender()}
 else if(d.tnacak&&t&&TRN.draft){const c=($('#tnCara')||{}).value||TRN.draft.cara;TRN.draft={id:t.id,...tnSusun(t,TRN.draft.no,c)};rerender()}
 else if(d.tndx){TRN.draft=null;rerender()}
 else if(d.tndsave&&t&&TRN.draft){const D=TRN.draft,all=D.meja.flatMap(m=>m.k);if(new Set(all).size!==all.length){toast('Ada peserta yang duduk di dua kursi. Periksa lagi.');return}
  const nm=D.meja.map(m=>m.m);if(new Set(nm).size!==nm.length){toast('Ada dua meja dengan nama sama');return}b.disabled=true;
  tnDo(TNA.tnBabak(t.id,D.no,D.meja.map(m=>({m:m.m,k:m.k}))),()=>{toast('Meja babak '+D.no+' disimpan');TRN.tab='b'+D.no;TRN.draft=null}).catch(()=>{b.disabled=false})}
 else if(d.tnbx&&t){b.disabled=true;tnDo(TNA.tnBabakHapus(t.id),x=>{toast('Babak dihapus');TRN.tab='klas'}).catch(()=>{b.disabled=false})}
 else if(d.tnst&&t){b.disabled=true;tnDo(TNA.tnStatus(t.id,d.tnst),x=>toast(x.status==='selesai'?'Turnamen selesai. Juara: '+((x.klasemen||[])[0]||{}).nama:'Turnamen dibuka lagi')).catch(()=>{b.disabled=false})}
 else if(d.tndel&&t){if(TRN.hapus!==t.id){TRN.hapus=t.id;toast('Tekan Hapus sekali lagi untuk menghapus '+t.nama);setTimeout(()=>{TRN.hapus=''},4000);return}TRN.hapus='';
  TNA.tnHapus(t.id).then(()=>{TRN.L=TRN.L.filter(x=>x.id!==t.id);TRN.sel='';toast('Turnamen dihapus');tnLoad(true);rerender()}).catch(err=>toast(err.message))}
 else if(d.tnambil){const[no,i]=d.tnambil.split('|').map(Number);tnAmbil(no,i)}
 else if(d.tnpakai&&TRN.ambil&&t){const A=TRN.ambil,sd=A.L[+d.tnpakai],m=t.babak[A.no-1].meja[A.i],N=tnNet(sd),ix=tnPeta(t,m,sd);b.disabled=true;
  tnDo(TNA.tnHasil(t.id,A.no,A.i,m.k.map((_,k)=>N[ix[k]]),sd.id||null),()=>{closeDlg();toast('Hasil '+m.m+' diambil dari papan skor')}).catch(()=>{b.disabled=false})}
 else if(d.tnqr){const[no,i]=d.tnqr.split('|').map(Number);tnQr(no,i)}
 else if(d.tnhx&&t){const[no,i]=d.tnhx.split('|').map(Number);tnDo(TNA.tnHasil(t.id,no,i,null,null),()=>toast('Hasil meja dihapus')).catch(()=>{})}});
document.addEventListener('change',e=>{const g=e.target;if(!g||!g.dataset||!TRN.draft)return;const D=TRN.draft;
 if(g.dataset.tndm!=null){D.meja[+g.dataset.tndm].m=g.value}
 else if(g.dataset.tnds){const[i,k]=g.dataset.tnds.split('|').map(Number),old=D.meja[i].k[k],nw=g.value;
  // tukar: peserta yang dipilih pindah ke kursi ini, yang lama pindah ke kursi asal peserta itu (atau ke daftar libur)
  let swp=false;D.meja.forEach(m=>m.k.forEach((id,j)=>{if(id===nw&&!swp){m.k[j]=old;swp=true}}));if(!swp){const li=D.libur.indexOf(nw);if(li>=0)D.libur[li]=old}D.meja[i].k[k]=nw;rerender()}
 else if(g.id==='tnCara')D.cara=g.value});
document.addEventListener('submit',e=>{const f=e.target;if(!f||!(f.id==='tnF'||(f.dataset&&f.dataset.tnhf)))return;e.preventDefault();e.stopImmediatePropagation();const bt=f.querySelector('button.red');
 if(f.dataset.tnhf){const t=tnCur();if(!t)return;const[no,i]=f.dataset.tnhf.split('|').map(Number),h=[0,1,2,3].map(k=>{const v=f.elements['h'+k].value.trim().replace(',','.');return v===''?NaN:+v});
  if(h.some(x=>!isFinite(x))){toast('Isi skor keempat pemain (boleh 0 atau minus)');return}bt&&(bt.disabled=true);
  tnDo(TNA.tnHasil(t.id,no,i,h,null),x=>{toast('Hasil '+x.babak[no-1].meja[i].m+' disimpan');if(x.info&&x.info.selesai===x.babak.length&&no===x.babak.length)toast('Babak '+no+' selesai. Klasemen diperbarui.')}).catch(()=>{bt&&(bt.disabled=false)});return}
 const t=TRN.edit&&TRN.edit!=='baru'?tnCur():null,o={nama:$('#tnN').value,tanggal:$('#tnD').value||isoD(0),ronde_n:parseInt($('#tnR').value,10),rule:$('#tnRu').value,susun:$('#tnS').value,catatan:$('#tnC').value};
 if(!o.ronde_n||o.ronde_n<1||o.ronde_n>20){toast('Jumlah babak 1 sampai 20');return}
 if($('#tnP'))o.peserta=$('#tnP').value.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
 else{const g={};f.querySelectorAll('[data-tnpn]').forEach(x=>{const p=t.peserta.find(y=>y.id===x.dataset.tnpn);if(p&&x.value.trim()!==p.n)g[p.id]=x.value});if(Object.keys(g).length)o.ganti_nama=g}
 bt&&(bt.disabled=true);tnDo(TNA.tnSimpan(curT,t?t.id:null,o),x=>{TRN.edit=null;TRN.tab='klas';toast(t?'Turnamen disimpan':'Turnamen '+x.nama+' dibuat dengan '+x.peserta.length+' peserta')}).catch(()=>{bt&&(bt.disabled=false)})},true);
/* ===== Tugas sekarang =====
   Satu daftar kerjaan untuk kasir, supervisor, dan admin (dan owner di Mode owner), diurutkan dari yang paling mendesak:
   panggilan staf, meja lewat waktu atau hampir habis, meja menunggu bayar, pesanan siap diantar, antrian yang bisa
   dipanggil, meja yang harus kosong untuk booking, booking yang telat, shift belum dibuka, dan (supervisor/admin)
   DP serta refund yang menunggu. Semua dihitung dari data yang sudah ada di perangkat, tanpa tabel baru. */
const TG={lastN:-1,f:'semua'};
const tgMn=m=>{m=Math.max(0,Math.round(m));return m<60?m+' menit':Math.floor(m/60)+' jam'+(m%60?' '+(m%60)+' menit':'')};
const tgWaBk=b=>{let h=String(b.hp||'').replace(/[^0-9]/g,'');if(!h)return '';if(h[0]==='0')h='62'+h.slice(1);const cf=(tOf(curT)||{}).n||'cafe';
 return 'https://wa.me/'+h+'?text='+encodeURIComponent(`Halo ${b.n}, kami dari ${cf}. Booking ${b.t} jam ${clock(b.s)} (kode ${b.id}) masih kami tahan. Apakah jadi datang? Terima kasih.`)};
const tgAdm=()=>['spv','admin'].includes(role())||(role()==='owner'&&ownerIn);
const tgBtn=(attr,l,red)=>`<button type="button" class="btn ${red?'red':'ghost'} sm" ${attr}>${l}</button>`;
const tgLink=(h,l)=>`<a class="btn ghost sm" href="#${h}" style="text-decoration:none">${l}</a>`;
function tgList(){if(!SKST()||!curT)return [];const T=[],now=Date.now(),nh=nowH(),seen=new Set();
 const add=(lv,g,t,d,a,age)=>T.push({lv,g,t,d,a:a||'',age:age||0});
 // 1. panggilan staf dari HP pemain
 if(LY.for===curT)LY.calls.filter(lyOpen).forEach(x=>{const i=lyTi(x.meja),w=x.alasan==='waktu'&&x.menit&&i>=0&&tables[i].st==='play';
  add(x.status==='baru'?3:2,'panggil',`${x.meja}: ${lyAlTxt(x)}`,`${x.status==='baru'?'Pemain memanggil staf':'Sedang ditangani'+(x.ditangani_nama?' '+x.ditangani_nama:'')} · ${x.kursi!=null?'Kursi '+(x.kursi+1)+' · ':''}${x.nama||'Tamu'} · ${lyAgo(x.diulang_at||x.dibuat_at)}${x.catatan?' · "'+x.catatan+'"':''}`,
   (w?tgBtn(`data-lyext="${x.id}"`,`Tambah ${lyMn(x.menit)}`,true):'')+(x.status==='baru'?tgBtn(`data-lyst="${x.id}|ditangani"`,'Saya tangani',!w):'')+tgBtn(`data-lyst="${x.id}|selesai"`,'Selesai')+(i>=0?tgBtn(`data-gokasir="${i}"`,'Buka meja'):''),now-Date.parse(x.diulang_at||x.dibuat_at))});
 // 2. meja: lewat waktu, hampir habis, menunggu bayar, booking sudah datang
 tables.forEach((t,i)=>{if(t.st==='play'){const r=remain(t);
   if(r<=0)add(3,'meja',`${t.n} lewat waktu ${tgMn(-r)}`,`${t.who||'Tamu'} · rencana ${hm(t.planMin)} jam. Tanyakan mau tambah waktu atau selesai.`,tgBtn(`data-ext="${i}|30"`,'+30 menit',true)+tgBtn(`data-ext="${i}|60"`,'+1 jam')+tgBtn(`data-end="${i}"`,'Akhiri & tagih'),-r*MIN);
   else if(r<=10)add(2,'meja',`${t.n} sisa ${tgMn(r)}`,`${t.who||'Tamu'} · tawarkan tambah waktu sebelum habis.`,tgBtn(`data-ext="${i}|30"`,'+30 menit')+tgBtn(`data-ext="${i}|60"`,'+1 jam')+tgBtn(`data-gokasir="${i}"`,'Buka meja'),0)}
  else if(t.st==='bill')add(2,'meja',`Tagih ${t.n}`,`${t.who||'Tamu'} · main sudah selesai, tagihan belum dibayar.`,tgBtn(`data-gokasir="${i}"`,'Buka tagihan',true),0);
  else if(t.st==='book'&&t.bk){const x=findBk(t.bk);if(x&&x.b.k==='hadir'){seen.add(t.bk);add(2,'booking',`Mulai main ${t.n}`,`Tamu booking ${t.who||''} (${t.bk}) sudah datang. Isi lama main lalu jalankan timer.`,tgBtn(`data-gokasir="${i}"`,'Buka di kasir',true),0)}}});
 // 3. pesanan F&B
 ordsOf(curT).forEach(o=>{const m=(now-(o.ts||now))/MIN,it=o.items.map(([n,q])=>q+'× '+n).join(', ');
  if(o.st==='siap')add(3,'pesanan',`Antar pesanan ke ${o.t}`,`${it} · ${o.who||''} · siap ${agoTxt(o.ts)}`,tgBtn(`data-tgantar="${xe(o.id)}"`,'Sudah diantar',true),m*MIN);
  else if((o.st==='baru'||o.st==='proses')&&m>15)add(2,'pesanan',`Pesanan ${o.t} sudah ${tgMn(m)}`,`${it} · status ${OST[o.st][0].toLowerCase()}. Cek ke dapur.`,canSee(views.find(v=>v.id==='dapur'))?tgLink('dapur','Lihat dapur'):'',m*MIN)});
 // 4. antrian meja
 if(LY.for===curT){const W=lyWait(),F=tables.filter(t=>t.st==='free');
  if(W.length&&F.length){const t=F.find(t=>W.some(a=>!a.tipe||a.tipe===t.type))||F[0],nx=W.find(a=>!a.tipe||a.tipe===t.type)||W[0];
   add(3,'antrian',`Panggil antrian no. ${nx.no} ke ${t.n}`,`${nx.nama} · ${nx.orang} orang${nx.tipe?' · minta '+nx.tipe:''} · menunggu ${lyTunggu(nx.dibuat_at)}. ${W.length>1?(W.length-1)+' antrian lain menunggu.':''}`,tgBtn(`data-lyqnext="${xe(t.n)}"`,'Panggil',true)+tgLink('layan','Lihat antrian'),now-Date.parse(nx.dibuat_at))}
  LY.q.filter(a=>a.status==='dipanggil').forEach(a=>{const m=(now-Date.parse(a.dipanggil_at||a.dibuat_at))/MIN,wa=lyWa(a);
   add(m>10?2:1,'antrian',`No. ${a.no} ${a.nama} dipanggil ke ${a.meja||'meja'}`,`Dipanggil ${lyAgo(a.dipanggil_at||a.dibuat_at)}.${m>10?' Belum datang lebih dari 10 menit.':''}`,tgBtn(`data-lyqd="${a.id}"`,'Dudukkan',true)+(wa?`<a class="btn ghost sm" href="${xe(wa)}" target="_blank" rel="noopener" style="text-decoration:none">Kirim WA</a>`:'')+tgBtn(`data-lyqs="${a.id}|lewat"`,'Tidak datang'),m*MIN)})}
 // 5. booking hari ini
 (bookings[0]||[]).forEach(b=>{if(/^W-/.test(b.id)||seen.has(b.id)||b.k!=='dp')return;const dm=(b.s-nh)*60,i=tables.findIndex(t=>t.n===b.t),tb=tables[i],busy=busyNow(0,b.t,b),wa=tgWaBk(b);
  if(dm<=60&&dm>-15&&busy)add(3,'booking',`${b.t} harus kosong jam ${clock(b.s)}`,`Booking ${b.n} (${b.id}) mulai ${dm>0?tgMn(dm)+' lagi':'sekarang'}, meja masih dipakai${tb&&tb.st==='play'?' sampai sekitar '+clock(nh+Math.max(remain(tb),0)/60):''}. Ingatkan pemain atau pindahkan booking.`,tgBtn(`data-tgmv="${xe(b.id)}"`,'Pindah meja booking',true)+(i>=0?tgBtn(`data-gokasir="${i}"`,'Buka '+xe(b.t)):''),0);
  else if(dm<=-15)add(2,'booking',`Booking ${b.n} telat ${tgMn(-dm)}`,`${b.t} jam ${clock(b.s)} (${b.id})${b.dp?' · DP '+rp(b.dp):''}. Hubungi tamu atau tandai datang.`,tgBtn(`data-cf="${xe(b.id)}"`,'Tamu datang',true)+(wa?`<a class="btn ghost sm" href="${xe(wa)}" target="_blank" rel="noopener" style="text-decoration:none">Kirim WA</a>`:'')+tgLink('booking','Lihat booking'),-dm*MIN);
  else if(dm<=30&&!busy)add(1,'booking',`Siapkan ${b.t} untuk jam ${clock(b.s)}`,`Booking ${b.n} (${b.id}) ${dm>0?'datang '+tgMn(dm)+' lagi':'sudah waktunya'}${b.pl?' · '+b.pl+' orang':''}.`,tgBtn(`data-cf="${xe(b.id)}"`,'Tamu datang'),0)});
 // 6. kas dan persetujuan
 if(shNeed()&&!shOpen())add(3,'kas','Buka shift kas','Pembayaran di kasir terkunci sampai shift dibuka dan modal awal diisi.',tgBtn('data-sh="opendlg"','Buka shift',true),0);
 if(tgAdm()){const V1=allBk().filter(({b})=>b.k==='verif').length,R=rfWait().length,S=low().length;
  if(V1)add(2,'kas',`Cek ${V1} bukti DP booking`,'Tamu sudah mengirim bukti transfer DP. Cocokkan dengan mutasi lalu setujui atau tolak.',tgLink('verif','Verifikasi DP'),0);
  if(R)add(2,'kas',`Setujui ${R} refund`,'Kasir mengajukan refund. Uang baru dikembalikan setelah disetujui.',tgLink('refund','Buka refund'),0);
  if(S)add(1,'stok',`${S} bahan hampir habis`,low().slice(0,4).map(s=>s.n).join(', ')+(S>4?', ...':'')+'. Belanja atau koreksi stok di gudang.',tgLink('gudang','Buka gudang'),0)}
 return T.sort((a,b)=>b.lv-a.lv||b.age-a.age)}
const TG_LV={3:['Segera','p-bad'],2:['Perlu','p-warn'],1:['Info','p-mut']};
const TG_G={semua:'Semua',panggil:'Panggilan',meja:'Meja',pesanan:'Pesanan',antrian:'Antrian',booking:'Booking',kas:'Kas & persetujuan',stok:'Stok'};
function tgN(){try{return tgList().filter(x=>x.lv>=2).length}catch(_){return 0}}
const tgRow=x=>`<div class="part tgrow tg${x.lv}"><div class="row" style="justify-content:space-between;gap:8px;align-items:start;flex-wrap:nowrap"><div style="flex:1;min-width:0"><b>${xe(x.t)}</b><br><small style="color:var(--mut)">${xe(x.d)}</small></div><span class="pill ${TG_LV[x.lv][1]}">${TG_LV[x.lv][0]}</span></div>${x.a?`<div class="row" style="gap:6px;margin-top:8px">${x.a}</div>`:''}</div>`;
V.tugas=()=>{lyLoad();const L=tgList(),G=[...new Set(L.map(x=>x.g))],f=G.includes(TG.f)?TG.f:'semua',S=f==='semua'?L:L.filter(x=>x.g===f),n3=L.filter(x=>x.lv===3).length;
 return `<h1>Tugas sekarang <span class="pill ${n3?'p-bad':'p-ok'}">${n3?n3+' segera':'Aman'}</span></h1><p class="sub">Kerjaan staf yang perlu dikerjakan sekarang, urut dari yang paling mendesak. Daftar ini diperbarui sendiri setiap beberapa detik. Tekan tombol di kartu untuk langsung mengerjakannya.</p>
 ${L.length?`<div class="tabs">${['semua',...G].map(k=>`<button class="cat ${f===k?'on':''}" data-tgf="${k}">${TG_G[k]} (${k==='semua'?L.length:L.filter(x=>x.g===k).length})</button>`).join('')}</div>`:''}
 <div class="card" style="max-width:860px">${S.length?S.map(tgRow).join(''):`<p style="margin:0"><b>Tidak ada tugas.</b></p><p style="color:var(--mut);margin:6px 0 0">Semua meja aman, tidak ada panggilan, pesanan, atau antrian yang menunggu. Tugas baru akan muncul di sini dan di atas peta meja Kasir.</p>`}</div>`};
// ringkasan di atas peta meja Kasir
{const _vk=V.kasir;V.kasir=()=>{const h=_vk();if(!SKST())return h;const L=tgList().filter(x=>x.lv>=2&&x.t!=='Buka shift kas');if(!L.length)return h;const k='<div class="grid g2"><div class="floor">';
 const box=`<div class="card tgbox"><div class="row" style="justify-content:space-between;align-items:center;gap:8px"><h2 style="margin:0">Tugas sekarang <span class="pill ${L.some(x=>x.lv===3)?'p-bad':'p-warn'}">${L.length}</span></h2><a class="btn ghost sm" href="#tugas" style="text-decoration:none">Lihat semua</a></div>${L.slice(0,2).map(tgRow).join('')}${L.length>2?`<small style="color:var(--mut)">+${L.length-2} tugas lain di menu Tugas sekarang</small>`:''}</div>`;
 return h.includes(k)?h.replace(k,box+k):h}}
views.splice(views.findIndex(x=>x.id==='kasir'),0,{id:'tugas',t:'Tugas sekarang',s:'Kerjaan staf saat ini',i:'check',r:['user','spv','admin'],g:'Operasional'});
document.addEventListener('click',e=>{const b=e.target.closest('[data-tgf],[data-tgantar],[data-tgmv]');if(!b)return;const d=b.dataset;
 if(d.tgf){TG.f=d.tgf;rerender()}
 else if(d.tgantar){if(!SKST()){toast('Hanya kasir, supervisor, atau admin');return}const o=ordsOf(curT).find(x=>x.id===d.tgantar);if(!o||o.st!=='siap'){rerender();return}o.st='antar';const nm=staff?staff.nama.split(' ')[0]:'';o.log.push(`${OST.antar[0]} ${hhmm(Date.now())}${nm?' oleh '+nm:''}`);toast(`${o.id} sudah diantar ke ${o.t}`);rerender()}
 else if(d.tgmv){if(!findBk(d.tgmv))return;moveId=d.tgmv;bkF='aktif';const s=ctxSlug();location.hash=(s?s+'-':'')+'booking';toast('Pilih meja pengganti untuk booking ini')}});
setInterval(()=>{try{if(document.hidden||!SKST())return;const n=tgN();if(n!==TG.lastN){TG.lastN=n;nav(pick())}if(/tugas$/.test(location.hash))skIdle()}catch(_){}},10000);
window.CMApp=BR;
if(window.CMB&&window.CMB.attach)window.CMB.attach(BR);else render();


}
