/* ALL THE WORK LIVES HERE. To add a post, add one line.
   P(name, arabic name, folder/file, number of slides, instagram code)   V(name, arabic, video number, instagram code)
   R(name, arabic, cover image, instagram code) = a reel that opens on Instagram */
const P=(en,ar,f,n=1,ig)=>({en,ar,ig,pics:Array.from({length:n},(_,i)=>`img/${f}${n>1||/-$/.test(f)?(/-$/.test(f)?'':'-')+i:''}.jpg`)});
const E=(en,ar,p,n)=>({en,ar,pics:Array.from({length:n},(_,i)=>`img/egypt/p${p}-${i+1}.jpg`)});
const V=(en,ar,n,ig)=>({en,ar,ig,video:n}),R=(en,ar,cover,ig)=>({en,ar,ig,cover});
const WORK={
 egypt:[
  {bg:'#037ef3',fg:'#fff',posts:[E('Project Merath','مشروع ميراث','11',4)]},
  {bg:'#f48924',fg:'#0b2545',posts:[E('25 November','25 نوفمبر','10',6)]},
  {bg:'#ffc845',fg:'#0b2545',posts:[E('Discover Jordan','اكتشف الأردن','05',6)]},
  {bg:'#0a5fc4',fg:'#fff',posts:[E('United Nations Day','يوم الأمم المتحدة','06',5)]},
  {bg:'#0b2545',fg:'#fff',posts:[E('6 October','6 أكتوبر','04',9)]},
  {bg:'#f85a40',fg:'#0b1a30',posts:[E('Breast Cancer Awareness','التوعية بسرطان الثدي','03',6)]},
  {bg:'#30c39e',fg:'#0b2545',posts:[E('POV: You’re on exchange','POV: إنت في تبادل','07',7)]},
  {bg:'#037ef3',fg:'#fff',posts:[E('International Day of Peace','اليوم العالمي للسلام','02',1)]},
  {bg:'#e9f3fe',fg:'#0b2545',posts:[E('World Mental Health Day','اليوم العالمي للصحة النفسية','09',2)]},
  {bg:'#ffc845',fg:'#0b2545',posts:[E('Day of the Girl Child','اليوم الدولي للفتاة','08',2)]}],
 b2b:[
  {en:'Momentum',ar:'أورد مومنتم',bg:'#8a0508',fg:'#fff',posts:[P('Momentum','مومنتم','b2b/momentum-',1,'DagK4xHITdA'),P('The winner: Mansoura','الفايز: المنصورة','b2b/mansoura-',1,'DagLljPIpUK'),P('The nomination','الترشيحات','b2b/nomination-',1,'DagMCFRooKw')]},
  {en:'July and August',ar:'يوليو وأغسطس',bg:'#140405',fg:'#fff',posts:[P('PXP tracker','PXP tracker','b2b/pxp-',1,'DalDjZ4Ifax'),P('July commission meeting','اجتماع يوليو','b2b/commission-',1,'Da84P23iD-l'),P('Raised is now live','Raised بقى لايف','b2b/raised-',1,'DceJcsXoBHC')]},
  {en:'A new MCVP',ar:'MCVP جديد',bg:'#e7e5e1',fg:'#a5080c',posts:[P('Thank you, Ahmed Salem','شكرًا أحمد سالم','b2b/thanks-',1,'DblRdscIUyu'),P('The letter','الرسالة','b2b/letter-',1,'DblS1QSIC1B'),P('Checking in: Abdelrahman Yaser','عبد الرحمن ياسر','b2b/checkin-',1,'DblT65FIV5K')]},
  {en:'Boss mode',ar:'Boss mode',bg:'#b3090e',fg:'#fff',posts:[P('Boss mode','Boss mode','b2b/boss',3,'DcuJ3iUjSqn'),P('Build to scale','Build to scale','b2b/build',2,'DcuKFPeDR0d'),P('Market domination','Market domination','b2b/market-',1,'DcuJ-jwNLdE'),P('Who’s on top?','مين في القمة؟','b2b/ontop',3,'Dcwxf48iE7f')]},
  {en:'Who are we?',ar:'إحنا مين؟',bg:'#1a1616',fg:'#fff',solo:1,posts:[P('The EDT team','فريق الـ EDT','b2b/whoarewe',9,'DdXcWmDiECR')]},
  {en:'The investigation',ar:'التحقيق',bg:'#21160e',fg:'#ecd3a4',posts:[P('Every clue counts','كل دليل مهم','b2b/clue',2,'Dec72THCLin'),P('Only one leads','واحد بس في الصدارة','b2b/race',2,'Dec7sK3iGZr'),P('Under investigation','تحت التحقيق','b2b/top-',1,'Dec7_93oECr'),P('The prime suspect','المشتبه الأول','b2b/suspect',2,'Defdp75iPZC')]},
  {en:'Dream Month',ar:'Dream Month',bg:'#070203',fg:'#fff',posts:[R('The teaser','التيزر','img/b2b/dreamreel.jpg','Dfk4RmMRHH3'),P('Dream Month','Dream Month','b2b/dream',2,'DfnmX8JiLML'),P('From empty to alive','من فاضي لمليان','b2b/alive',2,'DfnmiclCIfT'),P('Who fills the house?','مين يملى المسرح؟','b2b/house-',1,'DfnmQ5bIwgg')]},
  {en:'VPs Summit',ar:'VPs Summit',bg:'#dcdad6',fg:'#a5080c',posts:[P('The invitation','الدعوة','b2b/invite',1,'DhAiPM3ouwl'),P('Meet our Facis','الفاسيز','b2b/facis',6,'Dg-66WvCICE'),P('The agenda','الأجندة','b2b/agenda',2,'Dg-57HPCNIz')]},
  {bg:'#dcdad6',fg:'#a5080c',posts:[V('The recap','ملخص اليوم',5,'DhVbJTHgEjQ'),V('Thank you, Facis','شكرًا يا فاسيز',3),V('Thank you, VPs','شكرًا يا VPs',4)]},
  {en:'Gala Night',ar:'Gala Night',bg:'#3a0002',fg:'#f8dfb1',posts:[P('Gala Night','ليلة الجالا','b2b/gala',1,'DhQfgQCyLKb'),P('The nominees','المرشحين','b2b/nominees',2,'DhQf0FUklvZ'),P('And the award goes to…','والجايزة تروح لـ…','b2b/award',1,'DhQfc_skosG')]},
  {en:'Alaa: from B2B to LCP',ar:'علاء: من B2B لـ LCP',bg:'#0a1f66',fg:'#fff',solo:1,posts:[V('From B2B to LCP','من B2B لـ LCP',2,'DhbgXDTgu8r')]}],
 eye:[
  {bg:'#b6de0a',fg:'#000',posts:[P('The Third Eye, GTA style','The Third Eye بستايل GTA','eye/gta',8,'Df-X2CLoXnq')]},
  {bg:'#0d3f22',fg:'#b6de0a',posts:[P('Ten eyes, one vision','عشر عيون، رؤية واحدة','eye/ten',5,'DhGb7oBiBmV')]},
  {en:'Reels',ar:'الريلز',bg:'#050705',fg:'#b6de0a',reels:1,posts:[V('The Third Eye Trees','شجر The Third Eye',6,'Dha3MpYoQCw'),V('Many stories, one AIESEC','حكايات كتير، أيزيك واحدة',1,'DhWFgAtq0yG'),R('We need a new marketing team','محتاجين فريق ماركتنج جديد','img/eye/live.jpg','Dg5kTGUIJW0'),R('The hardest working function','أكتر فانكشن بتشتغل','img/eye/team.jpg','DgGLllpqNrP'),R('Together in every frame','مع بعض في كل كادر','img/eye/2026.jpg','DhTOYqqIUfg')]}]
};
