(()=>{var td=Object.create;var Xi=Object.defineProperty;var ed=Object.getOwnPropertyDescriptor;var f8=Object.getOwnPropertyNames;var m8=Object.getPrototypeOf,g8=Object.prototype.hasOwnProperty;var id=(t,e)=>(e=Symbol[t])?e:Symbol.for("Symbol."+t),Qi=t=>{throw TypeError(t)};var b8=(t,e,i)=>e in t?Xi(t,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):t[e]=i;var Xc=(t,e)=>Xi(t,"name",{value:e,configurable:!0});var od=t=>e=>{var i=t[e];if(i)return i();throw new Error("Module not found in bundle: "+e)};var h=(t,e,i)=>()=>{if(i)throw i[0];try{return t&&(e=t(t=0)),e}catch(o){throw i=[o],o}};var ie=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(i){throw e=0,i}},f=(t,e)=>{for(var i in e)Xi(t,i,{get:e[i],enumerable:!0})},v8=(t,e,i,o)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of f8(e))!g8.call(t,s)&&s!==i&&Xi(t,s,{get:()=>e[s],enumerable:!(o=ed(e,s))||o.enumerable});return t};var y8=(t,e,i)=>(i=t!=null?td(m8(t)):{},v8(e||!t||!t.__esModule?Xi(i,"default",{value:t,enumerable:!0}):i,t));var Ne=t=>[,,,td(t?.[id("metadata")]??null)],sd=["class","method","getter","setter","accessor","field","value","get","set"],jo=t=>t!==void 0&&typeof t!="function"?Qi("Function expected"):t,$8=(t,e,i,o,s)=>({kind:sd[t],name:e,metadata:o,addInitializer:n=>i._?Qi("Already initialized"):s.push(jo(n||null))}),qe=(t,e)=>b8(e,id("metadata"),t[3]),_=(t,e,i,o)=>{for(var s=0,n=t[e>>1],r=n&&n.length;s<r;s++)e&1?n[s].call(i):o=n[s].call(i,o);return o},F=(t,e,i,o,s,n)=>{var r,a,l,c,u,d=e&7,p=!!(e&8),m=!!(e&16),b=d>3?t.length+1:d?p?1:2:0,y=sd[d+5],x=d>3&&(t[b-1]=[]),w=t[b]||(t[b]=[]),k=d&&(!m&&!p&&(s=s.prototype),d<5&&(d>3||!m)&&ed(d<4?s:{get[i](){return Ji(this,n)},set[i](A){return Qc(this,n,A)}},i));d?m&&d<4&&Xc(n,(d>2?"set ":d>1?"get ":"")+i):Xc(s,i);for(var T=o.length-1;T>=0;T--)c=$8(d,i,l={},t[3],w),d&&(c.static=p,c.private=m,u=c.access={has:m?A=>w8(s,A):A=>i in A},d^3&&(u.get=m?A=>(d^1?Ji:k8)(A,s,d^4?n:k.get):A=>A[i]),d>2&&(u.set=m?(A,S)=>Qc(A,s,S,d^4?n:k.set):(A,S)=>A[i]=S)),a=(0,o[T])(d?d<4?m?n:k[y]:d>4?void 0:{get:k.get,set:k.set}:s,c),l._=1,d^4||a===void 0?jo(a)&&(d>4?x.unshift(a):d?m?n=a:k[y]=a:s=a):typeof a!="object"||a===null?Qi("Object expected"):(jo(r=a.get)&&(k.get=r),jo(r=a.set)&&(k.set=r),jo(r=a.init)&&x.unshift(r));return d||qe(t,s),k&&Xi(s,i,k),m?d^4?n:k:s};var Vr=(t,e,i)=>e.has(t)||Qi("Cannot "+i),w8=(t,e)=>Object(e)!==e?Qi('Cannot use the "in" operator on this value'):t.has(e),Ji=(t,e,i)=>(Vr(t,e,"read from private field"),i?i.call(t):e.get(t)),H=(t,e,i)=>e.has(t)?Qi("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,i),Qc=(t,e,i,o)=>(Vr(t,e,"write to private field"),o?o.call(t,i):e.set(t,i),i),k8=(t,e,i)=>(Vr(t,e,"access private method"),i);var vd={};f(vd,{default:()=>O8});var O8,yd=h(()=>{O8={cancelled:"Gekanselleer.",notAllowed:"Gekanselleer. Dit word nie meer hier toegelaat nie.",fileTooLarge:t=>`Die lêer is te groot. Die limiet is ${t}.`}});var $d={};f($d,{default:()=>P8});var P8,wd=h(()=>{P8={cancelled:"Gekanselleer.",notAllowed:"Gekanselleer. Dit word nie meer hier toegelaat nie.",fileTooLarge:t=>`Die lêer is te groot. Die limiet is ${t}.`}});var kd={};f(kd,{default:()=>N8});var N8,xd=h(()=>{N8={cancelled:"ተሰርዟል።",notAllowed:"ተሰርዟል። ይህ እዚህ ከአሁን በኋላ አይፈቀድም።",fileTooLarge:t=>`ፋይሉ በጣም ትልቅ ነው። ገደቡ ${t} ነው።`}});var _d={};f(_d,{default:()=>L8});var L8,Sd=h(()=>{L8={cancelled:"تم الإلغاء.",notAllowed:"تم الإلغاء. لم يعد هذا مسموحًا هنا.",fileTooLarge:t=>`الملف كبير جدًا. الحد الأقصى هو ${t}.`}});var Ed={};f(Ed,{default:()=>I8});var I8,Ad=h(()=>{I8={cancelled:"Ləğv edildi.",notAllowed:"Ləğv edildi. Buna artıq burada icazə verilmir.",fileTooLarge:t=>`Fayl çox böyükdür. Hədd ${t} təşkil edir.`}});var Td={};f(Td,{default:()=>R8});var R8,Cd=h(()=>{R8={cancelled:"Скасавана.",notAllowed:"Скасавана. Тут гэта больш не дазволена.",fileTooLarge:t=>`Файл занадта вялікі. Максімальны памер — ${t}.`}});var zd={};f(zd,{default:()=>D8});var D8,Md=h(()=>{D8={cancelled:"Отказано.",notAllowed:"Отказано. Това вече не е позволено тук.",fileTooLarge:t=>`Файлът е твърде голям. Максималният размер е ${t}.`}});var Od={};f(Od,{default:()=>j8});var j8,Pd=h(()=>{j8={cancelled:"বাতিল করা হয়েছে।",notAllowed:"বাতিল করা হয়েছে। এখানে এটি আর অনুমোদিত নয়।",fileTooLarge:t=>`ফাইলটি খুব বড়। সর্বোচ্চ আকার ${t}।`}});var Nd={};f(Nd,{default:()=>F8});var F8,Ld=h(()=>{F8={cancelled:"Otkazano.",notAllowed:"Otkazano. Ovo ovdje više nije dozvoljeno.",fileTooLarge:t=>`Datoteka je prevelika. Najveća veličina je ${t}.`}});var Id={};f(Id,{default:()=>B8});var B8,Rd=h(()=>{B8={cancelled:"Cancel·lat.",notAllowed:"Cancel·lat. Ja no es permet aquí.",fileTooLarge:t=>`El fitxer és massa gran. La mida màxima és de ${t}.`}});var Dd={};f(Dd,{default:()=>H8});var H8,jd=h(()=>{H8={cancelled:"Cancel·lat.",notAllowed:"Cancel·lat. Ja no es permet ací.",fileTooLarge:t=>`El fitxer és massa gran. La mida màxima és de ${t}.`}});var Fd={};f(Fd,{default:()=>W8});var W8,Bd=h(()=>{W8={cancelled:"هەڵوەشێنرایەوە.",notAllowed:"هەڵوەشێنرایەوە. ئەمە چیتر لێرە ڕێگەپێدراو نییە.",fileTooLarge:t=>`فایلەکە زۆر گەورەیە. گەورەترین قەبارە ${t} ـە.`}});var Hd={};f(Hd,{default:()=>q8});var q8,Wd=h(()=>{q8={cancelled:"هەڵوەشێنرایەوە.",notAllowed:"هەڵوەشێنرایەوە. ئەمە چیتر لێرە ڕێگەپێدراو نییە.",fileTooLarge:t=>`فایلەکە زۆر گەورەیە. گەورەترین قەبارە ${t} ـە.`}});var qd={};f(qd,{default:()=>V8});var V8,Vd=h(()=>{V8={cancelled:"Zrušeno.",notAllowed:"Zrušeno. Zde to už není povoleno.",fileTooLarge:t=>`Soubor je příliš velký. Maximální velikost je ${t}.`}});var Ud={};f(Ud,{default:()=>U8});var U8,Kd=h(()=>{U8={cancelled:"Wedi'i ganslo.",notAllowed:"Wedi'i ganslo. Nid yw hyn yn cael ei ganiatáu yma mwyach.",fileTooLarge:t=>`Mae’r ffeil yn rhy fawr. Y maint mwyaf yw ${t}.`}});var Gd={};f(Gd,{default:()=>K8});var K8,Zd=h(()=>{K8={cancelled:"Annulleret.",notAllowed:"Annulleret. Det er ikke længere tilladt her.",fileTooLarge:t=>`Filen er for stor. Den maksimale størrelse er ${t}.`}});var Yd={};f(Yd,{default:()=>G8});var G8,Jd=h(()=>{G8={cancelled:"Abgebrochen.",notAllowed:"Abgebrochen. Das ist hier nicht mehr erlaubt.",fileTooLarge:t=>`Die Datei ist zu groß. Die Höchstgröße beträgt ${t}.`}});var Xd={};f(Xd,{default:()=>Z8});var Z8,Qd=h(()=>{Z8={cancelled:"ކެންސަލް ކުރެވުނު.",notAllowed:"ކެންސަލް ކުރެވުނު. މިތަނުގައި މިކަން އިތުރަށް ހުއްދަ ނުވެއެވެ.",fileTooLarge:t=>`ފައިލު މާ ބޮޑުވެއްޖެ. އެންމެ ބޮޑު ސައިޒަކީ ${t} އެވެ.`}});var tu={};f(tu,{default:()=>Y8});var Y8,eu=h(()=>{Y8={cancelled:"Ακυρώθηκε.",notAllowed:"Ακυρώθηκε. Αυτό δεν επιτρέπεται πλέον εδώ.",fileTooLarge:t=>`Το αρχείο είναι πολύ μεγάλο. Το μέγιστο μέγεθος είναι ${t}.`}});var iu={};f(iu,{default:()=>J8});var J8,ou=h(()=>{J8={cancelled:"Cancelado.",notAllowed:"Cancelado. Ya no se permite aquí.",fileTooLarge:t=>`El archivo es demasiado grande. El tamaño máximo es de ${t}.`}});var su={};f(su,{default:()=>X8});var X8,nu=h(()=>{X8={cancelled:"Tühistatud.",notAllowed:"Tühistatud. Siin pole see enam lubatud.",fileTooLarge:t=>`Fail on liiga suur. Suurim lubatud maht on ${t}.`}});var ru={};f(ru,{default:()=>Q8});var Q8,au=h(()=>{Q8={cancelled:"Ezeztatu da.",notAllowed:"Ezeztatu da. Hemen ez dago onartuta jada.",fileTooLarge:t=>`Fitxategia handiegia da. Gehieneko tamaina ${t} da.`}});var lu={};f(lu,{default:()=>tz});var tz,cu=h(()=>{tz={cancelled:"لغو شد.",notAllowed:"لغو شد. این کار دیگر در اینجا مجاز نیست.",fileTooLarge:t=>`فایل خیلی بزرگ است. حداکثر اندازه ${t} است.`}});var du={};f(du,{default:()=>ez});var ez,uu=h(()=>{ez={cancelled:"Peruttu.",notAllowed:"Peruttu. Tämä ei ole enää sallittua täällä.",fileTooLarge:t=>`Tiedosto on liian suuri. Enimmäiskoko on ${t}.`}});var pu={};f(pu,{default:()=>iz});var iz,hu=h(()=>{iz={cancelled:"Kinansela.",notAllowed:"Kinansela. Hindi na ito pinapayagan dito.",fileTooLarge:t=>`Masyadong malaki ang file. Ang maximum na laki ay ${t}.`}});var fu={};f(fu,{default:()=>oz});var oz,mu=h(()=>{oz={cancelled:"Annulé.",notAllowed:"Annulé. Ce n’est plus autorisé ici.",fileTooLarge:t=>`Le fichier est trop volumineux. La taille maximale est de ${t}.`}});var gu={};f(gu,{default:()=>sz});var sz,bu=h(()=>{sz={cancelled:"Cealaithe.",notAllowed:"Cealaithe. Níl sé seo ceadaithe anseo a thuilleadh.",fileTooLarge:t=>`Tá an comhad rómhór. Is é ${t} an t-uasmhéid.`}});var vu={};f(vu,{default:()=>nz});var nz,yu=h(()=>{nz={cancelled:"Cancelado.",notAllowed:"Cancelado. Isto xa non está permitido aquí.",fileTooLarge:t=>`O ficheiro é demasiado grande. O tamaño máximo é de ${t}.`}});var $u={};f($u,{default:()=>rz});var rz,wu=h(()=>{rz={cancelled:"રદ કર્યું.",notAllowed:"રદ કર્યું. અહીં હવે આની મંજૂરી નથી.",fileTooLarge:t=>`ફાઇલ ખૂબ મોટી છે. મહત્તમ કદ ${t} છે.`}});var ku={};f(ku,{default:()=>az});var az,xu=h(()=>{az={cancelled:"An soke.",notAllowed:"An soke. Ba a ƙara yarda da wannan a nan ba.",fileTooLarge:t=>`Fayil ɗin ya yi girma sosai. Iyakar girman fayil ita ce ${t}.`}});var _u={};f(_u,{default:()=>lz});var lz,Su=h(()=>{lz={cancelled:"בוטל.",notAllowed:"בוטל. פעולה זו אינה מותרת עוד כאן.",fileTooLarge:t=>`הקובץ גדול מדי. הגודל המרבי הוא ${t}.`}});var Eu={};f(Eu,{default:()=>cz});var cz,Au=h(()=>{cz={cancelled:"रद्द किया गया।",notAllowed:"रद्द किया गया। यहाँ अब इसकी अनुमति नहीं है।",fileTooLarge:t=>`फ़ाइल बहुत बड़ी है। अधिकतम आकार ${t} है।`}});var Tu={};f(Tu,{default:()=>dz});var dz,Cu=h(()=>{dz={cancelled:"Otkazano.",notAllowed:"Otkazano. Ovo ovdje više nije dopušteno.",fileTooLarge:t=>`Datoteka je prevelika. Najveća dopuštena veličina je ${t}.`}});var zu={};f(zu,{default:()=>uz});var uz,Mu=h(()=>{uz={cancelled:"Megszakítva.",notAllowed:"Megszakítva. Ez itt már nem engedélyezett.",fileTooLarge:t=>`A fájl túl nagy. A legnagyobb megengedett méret ${t}.`}});var Ou={};f(Ou,{default:()=>pz});var pz,Pu=h(()=>{pz={cancelled:"Չեղարկվեց։",notAllowed:"Չեղարկվեց։ Սա այստեղ այլևս թույլատրված չէ։",fileTooLarge:t=>`Ֆայլը չափազանց մեծ է։ Առավելագույն չափը ${t} է։`}});var Nu={};f(Nu,{default:()=>hz});var hz,Lu=h(()=>{hz={cancelled:"Dibatalkan.",notAllowed:"Dibatalkan. Hal ini tidak diizinkan lagi di sini.",fileTooLarge:t=>`Berkas terlalu besar. Ukuran maksimum adalah ${t}.`}});var Iu={};f(Iu,{default:()=>fz});var fz,Ru=h(()=>{fz={cancelled:"Hætt við.",notAllowed:"Hætt við. Þetta er ekki lengur leyfilegt hér.",fileTooLarge:t=>`Skráin er of stór. Hámarksstærð er ${t}.`}});var Du={};f(Du,{default:()=>mz});var mz,ju=h(()=>{mz={cancelled:"Annullato.",notAllowed:"Annullato. Qui non è più consentito.",fileTooLarge:t=>`Il file è troppo grande. La dimensione massima è di ${t}.`}});var Fu={};f(Fu,{default:()=>gz});var gz,Bu=h(()=>{gz={cancelled:"キャンセルしました。",notAllowed:"キャンセルしました。ここでは、この操作はできなくなりました。",fileTooLarge:t=>`ファイルが大きすぎます。上限は ${t} です。`}});var Hu={};f(Hu,{default:()=>bz});var bz,Wu=h(()=>{bz={cancelled:"Dibatalake.",notAllowed:"Dibatalake. Iki ora diidini maneh ing kene.",fileTooLarge:t=>`Berkas kegedhèn. Ukuran paling gedhé yaiku ${t}.`}});var qu={};f(qu,{default:()=>vz});var vz,Vu=h(()=>{vz={cancelled:"გაუქმებულია.",notAllowed:"გაუქმებულია. ეს მოქმედება აქ აღარ არის დაშვებული.",fileTooLarge:t=>`ფაილი ზედმეტად დიდია. მაქსიმალური ზომაა ${t}.`}});var Uu={};f(Uu,{default:()=>yz});var yz,Ku=h(()=>{yz={cancelled:"Бас тартылды.",notAllowed:"Бас тартылды. Бұған енді мұнда рұқсат жоқ.",fileTooLarge:t=>`Файл тым үлкен. Ең үлкен рұқсат етілген өлшем — ${t}.`}});var Gu={};f(Gu,{default:()=>$z});var $z,Zu=h(()=>{$z={cancelled:"បានបោះបង់។",notAllowed:"បានបោះបង់។ មិនអនុញ្ញាតឱ្យធ្វើបែបនេះនៅទីនេះទៀតទេ។",fileTooLarge:t=>`ឯកសារធំពេក។ ទំហំអតិបរមាគឺ ${t}។`}});var Yu={};f(Yu,{default:()=>wz});var wz,Ju=h(()=>{wz={cancelled:"ರದ್ದುಗೊಳಿಸಲಾಗಿದೆ.",notAllowed:"ರದ್ದುಗೊಳಿಸಲಾಗಿದೆ. ಇಲ್ಲಿ ಇದಕ್ಕೆ ಇನ್ನು ಅನುಮತಿ ಇಲ್ಲ.",fileTooLarge:t=>`ಫೈಲ್ ತುಂಬಾ ದೊಡ್ಡದಾಗಿದೆ. ಗರಿಷ್ಠ ಗಾತ್ರ ${t}.`}});var Xu={};f(Xu,{default:()=>kz});var kz,Qu=h(()=>{kz={cancelled:"취소되었습니다.",notAllowed:"취소되었습니다. 여기서는 더 이상 허용되지 않습니다.",fileTooLarge:t=>`파일이 너무 큽니다. 최대 크기는 ${t}입니다.`}});var tp={};f(tp,{default:()=>xz});var xz,ep=h(()=>{xz={cancelled:"Hate betalkirin.",notAllowed:"Hate betalkirin. Êdî li vir destûr tune ye.",fileTooLarge:t=>`Pel pir mezin e. Mezinahiya herî zêde ${t} e.`}});var ip={};f(ip,{default:()=>_z});var _z,op=h(()=>{_z={cancelled:"هاتە بەتالکرن.",notAllowed:"هاتە بەتالکرن. ئێدی ل ڤێرێ مفا نینە.",fileTooLarge:t=>`پەڕگەکە زۆر گەورەیە. گەورەترین قەبارە ${t} ـە.`}});var sp={};f(sp,{default:()=>Sz});var Sz,np=h(()=>{Sz={cancelled:"Hate betalkirin.",notAllowed:"Hate betalkirin. Êdî li vir destûr tune ye.",fileTooLarge:t=>`Pel pir mezin e. Mezinahiya herî zêde ${t} e.`}});var rp={};f(rp,{default:()=>Ez});var Ez,ap=h(()=>{Ez={cancelled:"Жокко чыгарылды.",notAllowed:"Жокко чыгарылды. Буга эми бул жерде уруксат жок.",fileTooLarge:t=>`Файл өтө чоң. Эң чоң уруксат берилген өлчөм — ${t}.`}});var lp={};f(lp,{default:()=>Az});var Az,cp=h(()=>{Az={cancelled:"Omissum est.",notAllowed:"Omissum est. Hoc hic iam non licet.",fileTooLarge:t=>`Fasciculus nimis magnus est. Magnitudo maxima est ${t}.`}});var dp={};f(dp,{default:()=>Tz});var Tz,up=h(()=>{Tz={cancelled:"Ofgebrach.",notAllowed:"Ofgebrach. Dat ass hei net méi erlaabt.",fileTooLarge:t=>`De Fichier ass ze grouss. Déi maximal Gréisst ass ${t}.`}});var pp={};f(pp,{default:()=>Cz});var Cz,hp=h(()=>{Cz={cancelled:"ຍົກເລີກແລ້ວ.",notAllowed:"ຍົກເລີກແລ້ວ. ບໍ່ອະນຸຍາດໃຫ້ເຮັດສິ່ງນີ້ຢູ່ບ່ອນນີ້ອີກຕໍ່ໄປ.",fileTooLarge:t=>`ໄຟລ໌ໃຫຍ່ເກີນໄປ. ຂະໜາດສູງສຸດແມ່ນ ${t}.`}});var fp={};f(fp,{default:()=>zz});var zz,mp=h(()=>{zz={cancelled:"Atšaukta.",notAllowed:"Atšaukta. Čia to daugiau daryti negalima.",fileTooLarge:t=>`Failas per didelis. Didžiausias leidžiamas dydis yra ${t}.`}});var gp={};f(gp,{default:()=>Mz});var Mz,bp=h(()=>{Mz={cancelled:"Atcelts.",notAllowed:"Atcelts. Šeit tas vairs nav atļauts.",fileTooLarge:t=>`Fails ir pārāk liels. Maksimālais izmērs ir ${t}.`}});var vp={};f(vp,{default:()=>Oz});var Oz,yp=h(()=>{Oz={cancelled:"Откажано.",notAllowed:"Откажано. Ова повеќе не е дозволено тука.",fileTooLarge:t=>`Датотеката е преголема. Максималната големина е ${t}.`}});var $p={};f($p,{default:()=>Pz});var Pz,wp=h(()=>{Pz={cancelled:"റദ്ദാക്കി.",notAllowed:"റദ്ദാക്കി. ഇവിടെ ഇത് ഇനി അനുവദനീയമല്ല.",fileTooLarge:t=>`ഫയൽ വളരെ വലുതാണ്. പരമാവധി വലുപ്പം ${t} ആണ്.`}});var kp={};f(kp,{default:()=>Nz});var Nz,xp=h(()=>{Nz={cancelled:"Болиулсан.",notAllowed:"Болиулсан. Энд үүнийг хийхийг больж зөвшөөрөхгүй.",fileTooLarge:t=>`Файл хэт том байна. Зөвшөөрөгдөх дээд хэмжээ нь ${t}.`}});var _p={};f(_p,{default:()=>Lz});var Lz,Sp=h(()=>{Lz={cancelled:"रद्द केले.",notAllowed:"रद्द केले. येथे आता हे करण्यास परवानगी नाही.",fileTooLarge:t=>`फाइल खूप मोठी आहे. कमाल आकार ${t} आहे.`}});var Ep={};f(Ep,{default:()=>Iz});var Iz,Ap=h(()=>{Iz={cancelled:"Dibatalkan.",notAllowed:"Dibatalkan. Perkara ini tidak lagi dibenarkan di sini.",fileTooLarge:t=>`Fail terlalu besar. Saiz maksimum ialah ${t}.`}});var Tp={};f(Tp,{default:()=>Rz});var Rz,Cp=h(()=>{Rz={cancelled:"Ikkanċellat.",notAllowed:"Ikkanċellat. Dan m'għadux permess hawn.",fileTooLarge:t=>`Il-fajl huwa kbir wisq. Id-daqs massimu huwa ${t}.`}});var zp={};f(zp,{default:()=>Dz});var Dz,Mp=h(()=>{Dz={cancelled:"ပယ်ဖျက်လိုက်ပါပြီ။",notAllowed:"ပယ်ဖျက်လိုက်ပါပြီ။ ဤနေရာတွင် ၎င်းကို ဆက်၍ ခွင့်မပြုတော့ပါ။",fileTooLarge:t=>`ဖိုင်ကြီးလွန်းနေသည်။ အများဆုံး အရွယ်အစားမှာ ${t} ဖြစ်သည်။`}});var Op={};f(Op,{default:()=>jz});var jz,Pp=h(()=>{jz={cancelled:"Avbrutt.",notAllowed:"Avbrutt. Dette er ikke lenger tillatt her.",fileTooLarge:t=>`Filen er for stor. Maksimal størrelse er ${t}.`}});var Np={};f(Np,{default:()=>Fz});var Fz,Lp=h(()=>{Fz={cancelled:"रद्द गरियो।",notAllowed:"रद्द गरियो। यहाँ अब यसको अनुमति छैन।",fileTooLarge:t=>`फाइल धेरै ठूलो छ। अधिकतम आकार ${t} हो।`}});var Ip={};f(Ip,{default:()=>Bz});var Bz,Rp=h(()=>{Bz={cancelled:"Geannuleerd.",notAllowed:"Geannuleerd. Dit is hier niet meer toegestaan.",fileTooLarge:t=>`Het bestand is te groot. De maximale grootte is ${t}.`}});var Dp={};f(Dp,{default:()=>Hz});var Hz,jp=h(()=>{Hz={cancelled:"Avbrote.",notAllowed:"Avbrote. Dette er ikkje lenger tillate her.",fileTooLarge:t=>`Fila er for stor. Maksimal storleik er ${t}.`}});var Fp={};f(Fp,{default:()=>Wz});var Wz,Bp=h(()=>{Wz={cancelled:"Avbrutt.",notAllowed:"Avbrutt. Dette er ikke lenger tillatt her.",fileTooLarge:t=>`Filen er for stor. Maksimal størrelse er ${t}.`}});var Hp={};f(Hp,{default:()=>qz});var qz,Wp=h(()=>{qz={cancelled:"Haqameera.",notAllowed:"Haqameera. Kun asitti ammas hin hayyamamu.",fileTooLarge:t=>`Faayilichi baay’ee guddaadha. Hammichi guddaan hayyamamu ${t} dha.`}});var qp={};f(qp,{default:()=>Vz});var Vz,Vp=h(()=>{Vz={cancelled:"ବାତିଲ କରାଯାଇଛି।",notAllowed:"ବାତିଲ କରାଯାଇଛି। ଏଠାରେ ଏହା ଆଉ ଅନୁମୋଦିତ ନୁହେଁ।",fileTooLarge:t=>`ଫାଇଲଟି ବହୁତ ବଡ଼। ସର୍ବାଧିକ ଆକାର ${t}।`}});var Up={};f(Up,{default:()=>Uz});var Uz,Kp=h(()=>{Uz={cancelled:"ਰੱਦ ਕੀਤਾ ਗਿਆ।",notAllowed:"ਰੱਦ ਕੀਤਾ ਗਿਆ। ਇੱਥੇ ਹੁਣ ਇਸ ਦੀ ਇਜਾਜ਼ਤ ਨਹੀਂ ਹੈ।",fileTooLarge:t=>`ਫ਼ਾਈਲ ਬਹੁਤ ਵੱਡੀ ਹੈ। ਵੱਧ ਤੋਂ ਵੱਧ ਆਕਾਰ ${t} ਹੈ।`}});var Gp={};f(Gp,{default:()=>Kz});var Kz,Zp=h(()=>{Kz={cancelled:"Anulowano.",notAllowed:"Anulowano. To nie jest już tutaj dozwolone.",fileTooLarge:t=>`Plik jest za duży. Maksymalny rozmiar to ${t}.`}});var Yp={};f(Yp,{default:()=>Gz});var Gz,Jp=h(()=>{Gz={cancelled:"لغوه شو.",notAllowed:"لغوه شو. دا دلته نور اجازه نلري.",fileTooLarge:t=>`دوتنه ډېره لویه ده. تر ټولو لوی منل شوی حجم ${t} دی.`}});var Xp={};f(Xp,{default:()=>Zz});var Zz,Qp=h(()=>{Zz={cancelled:"Cancelado.",notAllowed:"Cancelado. Já não é permitido aqui.",fileTooLarge:t=>`O ficheiro é demasiado grande. O tamanho máximo é de ${t}.`}});var th={};f(th,{default:()=>Yz});var Yz,eh=h(()=>{Yz={cancelled:"Cancelado.",notAllowed:"Cancelado. Isso não é mais permitido aqui.",fileTooLarge:t=>`O arquivo é muito grande. O tamanho máximo é de ${t}.`}});var ih={};f(ih,{default:()=>Jz});var Jz,oh=h(()=>{Jz={cancelled:"Cancelado.",notAllowed:"Cancelado. Já não é permitido aqui.",fileTooLarge:t=>`O ficheiro é demasiado grande. O tamanho máximo é de ${t}.`}});var sh={};f(sh,{default:()=>Xz});var Xz,nh=h(()=>{Xz={cancelled:"Anulat.",notAllowed:"Anulat. Acest lucru nu mai este permis aici.",fileTooLarge:t=>`Fișierul este prea mare. Dimensiunea maximă este de ${t}.`}});var rh={};f(rh,{default:()=>Qz});var Qz,ah=h(()=>{Qz={cancelled:"Отменено.",notAllowed:"Отменено. Здесь это больше не разрешено.",fileTooLarge:t=>`Файл слишком большой. Максимальный размер — ${t}.`}});var lh={};f(lh,{default:()=>t7});var t7,ch=h(()=>{t7={cancelled:"අවලංගු කරන ලදී.",notAllowed:"අවලංගු කරන ලදී. මෙහි මෙය තවදුරටත් අවසර නැත.",fileTooLarge:t=>`ගොනුව ඉතා විශාලයි. උපරිම ප්‍රමාණය ${t} වේ.`}});var dh={};f(dh,{default:()=>e7});var e7,uh=h(()=>{e7={cancelled:"Zrušené.",notAllowed:"Zrušené. Tu to už nie je povolené.",fileTooLarge:t=>`Súbor je príliš veľký. Maximálna veľkosť je ${t}.`}});var ph={};f(ph,{default:()=>i7});var i7,hh=h(()=>{i7={cancelled:"Preklicano.",notAllowed:"Preklicano. Tu to ni več dovoljeno.",fileTooLarge:t=>`Datoteka je prevelika. Največja dovoljena velikost je ${t}.`}});var fh={};f(fh,{default:()=>o7});var o7,mh=h(()=>{o7={cancelled:"Waa la joojiyay.",notAllowed:"Waa la joojiyay. Tan halkan mar dambe lama oggola.",fileTooLarge:t=>`Faylku aad buu u weyn yahay. Cabbirka ugu badan waa ${t}.`}});var gh={};f(gh,{default:()=>s7});var s7,bh=h(()=>{s7={cancelled:"Anuluar.",notAllowed:"Anuluar. Kjo nuk lejohet më këtu.",fileTooLarge:t=>`Skedari është shumë i madh. Madhësia maksimale është ${t}.`}});var vh={};f(vh,{default:()=>n7});var n7,yh=h(()=>{n7={cancelled:"Отказано.",notAllowed:"Отказано. Ово овде више није дозвољено.",fileTooLarge:t=>`Датотека је превелика. Највећа дозвољена величина је ${t}.`}});var $h={};f($h,{default:()=>r7});var r7,wh=h(()=>{r7={cancelled:"Отказано.",notAllowed:"Отказано. Ово овде више није дозвољено.",fileTooLarge:t=>`Датотека је превелика. Највећа дозвољена величина је ${t}.`}});var kh={};f(kh,{default:()=>a7});var a7,xh=h(()=>{a7={cancelled:"Otkazano.",notAllowed:"Otkazano. Ovo ovde više nije dozvoljeno.",fileTooLarge:t=>`Datoteka je prevelika. Najveća dozvoljena veličina je ${t}.`}});var _h={};f(_h,{default:()=>l7});var l7,Sh=h(()=>{l7={cancelled:"Otkazano.",notAllowed:"Otkazano. Ovo ovdje više nije dozvoljeno.",fileTooLarge:t=>`Datoteka je prevelika. Najveća dozvoljena veličina je ${t}.`}});var Eh={};f(Eh,{default:()=>c7});var c7,Ah=h(()=>{c7={cancelled:"Отказано.",notAllowed:"Отказано. Ово овдје више није дозвољено.",fileTooLarge:t=>`Датотека је превелика. Највећа дозвољена величина је ${t}.`}});var Th={};f(Th,{default:()=>d7});var d7,Ch=h(()=>{d7={cancelled:"Avbrutet.",notAllowed:"Avbrutet. Det här är inte längre tillåtet här.",fileTooLarge:t=>`Filen är för stor. Den största tillåtna storleken är ${t}.`}});var zh={};f(zh,{default:()=>u7});var u7,Mh=h(()=>{u7={cancelled:"Imeghairiwa.",notAllowed:"Imeghairiwa. Hii hairuhusiwi tena hapa.",fileTooLarge:t=>`Faili ni kubwa mno. Ukubwa wa juu unaoruhusiwa ni ${t}.`}});var Oh={};f(Oh,{default:()=>p7});var p7,Ph=h(()=>{p7={cancelled:"ரத்துசெய்யப்பட்டது.",notAllowed:"ரத்துசெய்யப்பட்டது. இங்கே இது இனி அனுமதிக்கப்படாது.",fileTooLarge:t=>`கோப்பு மிகவும் பெரிதாக உள்ளது. அதிகபட்ச அளவு ${t}.`}});var Nh={};f(Nh,{default:()=>h7});var h7,Lh=h(()=>{h7={cancelled:"రద్దు చేయబడింది.",notAllowed:"రద్దు చేయబడింది. ఇక్కడ ఇది ఇకపై అనుమతించబడదు.",fileTooLarge:t=>`ఫైల్ చాలా పెద్దది. గరిష్ఠ పరిమాణం ${t}.`}});var Ih={};f(Ih,{default:()=>f7});var f7,Rh=h(()=>{f7={cancelled:"Бекор карда шуд.",notAllowed:"Бекор карда шуд. Ин амал дигар дар ин ҷо иҷозат дода намешавад.",fileTooLarge:t=>`Файл аз ҳад калон аст. Андозаи ҳадди аксар ${t} аст.`}});var Dh={};f(Dh,{default:()=>m7});var m7,jh=h(()=>{m7={cancelled:"ยกเลิกแล้ว",notAllowed:"ยกเลิกแล้ว ไม่อนุญาตให้ทำสิ่งนี้ที่นี่อีกต่อไป",fileTooLarge:t=>`ไฟล์ใหญ่เกินไป ขนาดสูงสุดคือ ${t}`}});var Fh={};f(Fh,{default:()=>g7});var g7,Bh=h(()=>{g7={cancelled:"ተሰሪዙ።",notAllowed:"ተሰሪዙ። እዚ ኣብዚ ደሓር ኣይፍቀድን።",fileTooLarge:t=>`እቲ ፋይል ኣዝዩ ዓቢ እዩ። እቲ ዝለዓለ መጠን ${t} እዩ።`}});var Hh={};f(Hh,{default:()=>b7});var b7,Wh=h(()=>{b7={cancelled:"Ýatyryldy.",notAllowed:"Ýatyryldy. Munuň üçin bu ýerde indi rugsat ýok.",fileTooLarge:t=>`Faýl örän uly. Iň uly rugsat edilýän ölçeg ${t}.`}});var qh={};f(qh,{default:()=>v7});var v7,Vh=h(()=>{v7={cancelled:"Yu rausim.",notAllowed:"Yu rausim. Em i no inap mekim long hia nau.",fileTooLarge:t=>`Fail i bikpela tumas. Em i no ken winim ${t}.`}});var Uh={};f(Uh,{default:()=>y7});var y7,Kh=h(()=>{y7={cancelled:"İptal edildi.",notAllowed:"İptal edildi. Buna artık burada izin verilmiyor.",fileTooLarge:t=>`Dosya çok büyük. En büyük dosya boyutu ${t}.`}});var Gh={};f(Gh,{default:()=>$7});var $7,Zh=h(()=>{$7={cancelled:"Скасовано.",notAllowed:"Скасовано. Тут це більше не дозволено.",fileTooLarge:t=>`Файл завеликий. Максимальний розмір — ${t}.`}});var Yh={};f(Yh,{default:()=>w7});var w7,Jh=h(()=>{w7={cancelled:"منسوخ کر دیا گیا۔",notAllowed:"منسوخ کر دیا گیا۔ اب یہاں اس کی اجازت نہیں ہے۔",fileTooLarge:t=>`فائل بہت بڑی ہے۔ زیادہ سے زیادہ حجم ${t} ہے۔`}});var Xh={};f(Xh,{default:()=>k7});var k7,Qh=h(()=>{k7={cancelled:"Bekor qilindi.",notAllowed:"Bekor qilindi. Bunga endi bu yerda ruxsat yo‘q.",fileTooLarge:t=>`Fayl juda katta. Ruxsat etilgan eng katta hajm ${t}.`}});var tf={};f(tf,{default:()=>x7});var x7,ef=h(()=>{x7={cancelled:"Đã hủy.",notAllowed:"Đã hủy. Thao tác này không còn được phép ở đây.",fileTooLarge:t=>`Tệp quá lớn. Dung lượng tối đa là ${t}.`}});var of={};f(of,{default:()=>_7});var _7,sf=h(()=>{_7={cancelled:"已经取消。",notAllowed:"已经取消。呢度而家唔准咁做。",fileTooLarge:t=>`档案太大。上限系 ${t}。`}});var nf={};f(nf,{default:()=>S7});var S7,rf=h(()=>{S7={cancelled:"已經取消。",notAllowed:"已經取消。呢度而家唔准咁做。",fileTooLarge:t=>`檔案太大。上限係 ${t}。`}});var af={};f(af,{default:()=>E7});var E7,lf=h(()=>{E7={cancelled:"已取消。",notAllowed:"已取消。此处不再允许该操作。",fileTooLarge:t=>`文件过大。大小上限为 ${t}。`}});var cf={};f(cf,{default:()=>A7});var A7,df=h(()=>{A7={cancelled:"已取消。",notAllowed:"已取消。此处不再允许该操作。",fileTooLarge:t=>`文件过大。大小上限为 ${t}。`}});var uf={};f(uf,{default:()=>T7});var T7,pf=h(()=>{T7={cancelled:"已取消。",notAllowed:"已取消。此處不再允許該操作。",fileTooLarge:t=>`檔案過大。大小上限為 ${t}。`}});var Gs,Zs,ea,mf,qo,gf,P,Ys,ia,oa=h(()=>{Gs=globalThis,Zs=Gs.ShadowRoot&&(Gs.ShadyCSS===void 0||Gs.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ea=Symbol(),mf=new WeakMap,qo=class{constructor(e,i,o){if(this._$cssResult$=!0,o!==ea)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=i}get styleSheet(){let e=this.o,i=this.t;if(Zs&&e===void 0){let o=i!==void 0&&i.length===1;o&&(e=mf.get(i)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),o&&mf.set(i,e))}return e}toString(){return this.cssText}},gf=t=>new qo(typeof t=="string"?t:t+"",void 0,ea),P=(t,...e)=>{let i=t.length===1?t[0]:e.reduce((o,s,n)=>o+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[n+1],t[0]);return new qo(i,t,ea)},Ys=(t,e)=>{if(Zs)t.adoptedStyleSheets=e.map(i=>i instanceof CSSStyleSheet?i:i.styleSheet);else for(let i of e){let o=document.createElement("style"),s=Gs.litNonce;s!==void 0&&o.setAttribute("nonce",s),o.textContent=i.cssText,t.appendChild(o)}},ia=Zs?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let i="";for(let o of e.cssRules)i+=o.cssText;return gf(i)})(t):t});var C7,z7,M7,O7,P7,N7,Js,bf,L7,I7,Vo,fi,Xs,vf,Ue,Uo=h(()=>{oa();oa();({is:C7,defineProperty:z7,getOwnPropertyDescriptor:M7,getOwnPropertyNames:O7,getOwnPropertySymbols:P7,getPrototypeOf:N7}=Object),Js=globalThis,bf=Js.trustedTypes,L7=bf?bf.emptyScript:"",I7=Js.reactiveElementPolyfillSupport,Vo=(t,e)=>t,fi={toAttribute(t,e){switch(e){case Boolean:t=t?L7:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=t!==null;break;case Number:i=t===null?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch{i=null}}return i}},Xs=(t,e)=>!C7(t,e),vf={attribute:!0,type:String,converter:fi,reflect:!1,useDefault:!1,hasChanged:Xs};Symbol.metadata??=Symbol("metadata"),Js.litPropertyMetadata??=new WeakMap;Ue=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,i=vf){if(i.state&&(i.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((i=Object.create(i)).wrapped=!0),this.elementProperties.set(e,i),!i.noAccessor){let o=Symbol(),s=this.getPropertyDescriptor(e,o,i);s!==void 0&&z7(this.prototype,e,s)}}static getPropertyDescriptor(e,i,o){let{get:s,set:n}=M7(this.prototype,e)??{get(){return this[i]},set(r){this[i]=r}};return{get:s,set(r){let a=s?.call(this);n?.call(this,r),this.requestUpdate(e,a,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??vf}static _$Ei(){if(this.hasOwnProperty(Vo("elementProperties")))return;let e=N7(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Vo("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Vo("properties"))){let i=this.properties,o=[...O7(i),...P7(i)];for(let s of o)this.createProperty(s,i[s])}let e=this[Symbol.metadata];if(e!==null){let i=litPropertyMetadata.get(e);if(i!==void 0)for(let[o,s]of i)this.elementProperties.set(o,s)}this._$Eh=new Map;for(let[i,o]of this.elementProperties){let s=this._$Eu(i,o);s!==void 0&&this._$Eh.set(s,i)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let i=[];if(Array.isArray(e)){let o=new Set(e.flat(1/0).reverse());for(let s of o)i.unshift(ia(s))}else e!==void 0&&i.push(ia(e));return i}static _$Eu(e,i){let o=i.attribute;return o===!1?void 0:typeof o=="string"?o:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,i=this.constructor.elementProperties;for(let o of i.keys())this.hasOwnProperty(o)&&(e.set(o,this[o]),delete this[o]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ys(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,i,o){this._$AK(e,o)}_$ET(e,i){let o=this.constructor.elementProperties.get(e),s=this.constructor._$Eu(e,o);if(s!==void 0&&o.reflect===!0){let n=(o.converter?.toAttribute!==void 0?o.converter:fi).toAttribute(i,o.type);this._$Em=e,n==null?this.removeAttribute(s):this.setAttribute(s,n),this._$Em=null}}_$AK(e,i){let o=this.constructor,s=o._$Eh.get(e);if(s!==void 0&&this._$Em!==s){let n=o.getPropertyOptions(s),r=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:fi;this._$Em=s;let a=r.fromAttribute(i,n.type);this[s]=a??this._$Ej?.get(s)??a,this._$Em=null}}requestUpdate(e,i,o,s=!1,n){if(e!==void 0){let r=this.constructor;if(s===!1&&(n=this[e]),o??=r.getPropertyOptions(e),!((o.hasChanged??Xs)(n,i)||o.useDefault&&o.reflect&&n===this._$Ej?.get(e)&&!this.hasAttribute(r._$Eu(e,o))))return;this.C(e,i,o)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,i,{useDefault:o,reflect:s,wrapped:n},r){o&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,r??i??this[e]),n!==!0||r!==void 0)||(this._$AL.has(e)||(this.hasUpdated||o||(i=void 0),this._$AL.set(e,i)),s===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(i){Promise.reject(i)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,n]of this._$Ep)this[s]=n;this._$Ep=void 0}let o=this.constructor.elementProperties;if(o.size>0)for(let[s,n]of o){let{wrapped:r}=n,a=this[s];r!==!0||this._$AL.has(s)||a===void 0||this.C(s,void 0,n,a)}}let e=!1,i=this._$AL;try{e=this.shouldUpdate(i),e?(this.willUpdate(i),this._$EO?.forEach(o=>o.hostUpdate?.()),this.update(i)):this._$EM()}catch(o){throw e=!1,this._$EM(),o}e&&this._$AE(i)}willUpdate(e){}_$AE(e){this._$EO?.forEach(i=>i.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(i=>this._$ET(i,this[i])),this._$EM()}updated(e){}firstUpdated(e){}};Ue.elementStyles=[],Ue.shadowRootOptions={mode:"open"},Ue[Vo("elementProperties")]=new Map,Ue[Vo("finalized")]=new Map,I7?.({ReactiveElement:Ue}),(Js.reactiveElementVersions??=[]).push("2.1.2")});function Cf(t,e){if(!la(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return $f!==void 0?$f.createHTML(e):e}function Ai(t,e,i=t,o){if(e===wt)return e;let s=o!==void 0?i._$Co?.[o]:i._$Cl,n=Zo(e)?void 0:e._$litDirective$;return s?.constructor!==n&&(s?._$AO?.(!1),n===void 0?s=void 0:(s=new n(t),s._$AT(t,i,o)),o!==void 0?(i._$Co??=[])[o]=s:i._$Cl=s),s!==void 0&&(e=Ai(t,s._$AS(t,e.values),s,o)),e}var na,yf,Qs,$f,ra,Ke,aa,R7,Ei,Go,Zo,la,Ef,sa,Ko,wf,kf,_i,xf,_f,Af,ca,v,xe,Tf,wt,M,Sf,Si,zf,Yo,tn,to,Ti,en,on,sn,nn,Mf,D7,Of,qt=h(()=>{na=globalThis,yf=t=>t,Qs=na.trustedTypes,$f=Qs?Qs.createPolicy("lit-html",{createHTML:t=>t}):void 0,ra="$lit$",Ke=`lit$${Math.random().toFixed(9).slice(2)}$`,aa="?"+Ke,R7=`<${aa}>`,Ei=document,Go=()=>Ei.createComment(""),Zo=t=>t===null||typeof t!="object"&&typeof t!="function",la=Array.isArray,Ef=t=>la(t)||typeof t?.[Symbol.iterator]=="function",sa=`[ 	
\f\r]`,Ko=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,wf=/-->/g,kf=/>/g,_i=RegExp(`>|${sa}(?:([^\\s"'>=/]+)(${sa}*=${sa}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),xf=/'/g,_f=/"/g,Af=/^(?:script|style|textarea|title)$/i,ca=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),v=ca(1),xe=ca(2),Tf=ca(3),wt=Symbol.for("lit-noChange"),M=Symbol.for("lit-nothing"),Sf=new WeakMap,Si=Ei.createTreeWalker(Ei,129);zf=(t,e)=>{let i=t.length-1,o=[],s,n=e===2?"<svg>":e===3?"<math>":"",r=Ko;for(let a=0;a<i;a++){let l=t[a],c,u,d=-1,p=0;for(;p<l.length&&(r.lastIndex=p,u=r.exec(l),u!==null);)p=r.lastIndex,r===Ko?u[1]==="!--"?r=wf:u[1]!==void 0?r=kf:u[2]!==void 0?(Af.test(u[2])&&(s=RegExp("</"+u[2],"g")),r=_i):u[3]!==void 0&&(r=_i):r===_i?u[0]===">"?(r=s??Ko,d=-1):u[1]===void 0?d=-2:(d=r.lastIndex-u[2].length,c=u[1],r=u[3]===void 0?_i:u[3]==='"'?_f:xf):r===_f||r===xf?r=_i:r===wf||r===kf?r=Ko:(r=_i,s=void 0);let m=r===_i&&t[a+1].startsWith("/>")?" ":"";n+=r===Ko?l+R7:d>=0?(o.push(c),l.slice(0,d)+ra+l.slice(d)+Ke+m):l+Ke+(d===-2?a:m)}return[Cf(t,n+(t[i]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),o]},Yo=class t{constructor({strings:e,_$litType$:i},o){let s;this.parts=[];let n=0,r=0,a=e.length-1,l=this.parts,[c,u]=zf(e,i);if(this.el=t.createElement(c,o),Si.currentNode=this.el.content,i===2||i===3){let d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(s=Si.nextNode())!==null&&l.length<a;){if(s.nodeType===1){if(s.hasAttributes())for(let d of s.getAttributeNames())if(d.endsWith(ra)){let p=u[r++],m=s.getAttribute(d).split(Ke),b=/([.?@])?(.*)/.exec(p);l.push({type:1,index:n,name:b[2],strings:m,ctor:b[1]==="."?en:b[1]==="?"?on:b[1]==="@"?sn:Ti}),s.removeAttribute(d)}else d.startsWith(Ke)&&(l.push({type:6,index:n}),s.removeAttribute(d));if(Af.test(s.tagName)){let d=s.textContent.split(Ke),p=d.length-1;if(p>0){s.textContent=Qs?Qs.emptyScript:"";for(let m=0;m<p;m++)s.append(d[m],Go()),Si.nextNode(),l.push({type:2,index:++n});s.append(d[p],Go())}}}else if(s.nodeType===8)if(s.data===aa)l.push({type:2,index:n});else{let d=-1;for(;(d=s.data.indexOf(Ke,d+1))!==-1;)l.push({type:7,index:n}),d+=Ke.length-1}n++}}static createElement(e,i){let o=Ei.createElement("template");return o.innerHTML=e,o}};tn=class{constructor(e,i){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=i}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:i},parts:o}=this._$AD,s=(e?.creationScope??Ei).importNode(i,!0);Si.currentNode=s;let n=Si.nextNode(),r=0,a=0,l=o[0];for(;l!==void 0;){if(r===l.index){let c;l.type===2?c=new to(n,n.nextSibling,this,e):l.type===1?c=new l.ctor(n,l.name,l.strings,this,e):l.type===6&&(c=new nn(n,this,e)),this._$AV.push(c),l=o[++a]}r!==l?.index&&(n=Si.nextNode(),r++)}return Si.currentNode=Ei,s}p(e){let i=0;for(let o of this._$AV)o!==void 0&&(o.strings!==void 0?(o._$AI(e,o,i),i+=o.strings.length-2):o._$AI(e[i])),i++}},to=class t{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,i,o,s){this.type=2,this._$AH=M,this._$AN=void 0,this._$AA=e,this._$AB=i,this._$AM=o,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,i=this._$AM;return i!==void 0&&e?.nodeType===11&&(e=i.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,i=this){e=Ai(this,e,i),Zo(e)?e===M||e==null||e===""?(this._$AH!==M&&this._$AR(),this._$AH=M):e!==this._$AH&&e!==wt&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Ef(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==M&&Zo(this._$AH)?this._$AA.nextSibling.data=e:this.T(Ei.createTextNode(e)),this._$AH=e}$(e){let{values:i,_$litType$:o}=e,s=typeof o=="number"?this._$AC(e):(o.el===void 0&&(o.el=Yo.createElement(Cf(o.h,o.h[0]),this.options)),o);if(this._$AH?._$AD===s)this._$AH.p(i);else{let n=new tn(s,this),r=n.u(this.options);n.p(i),this.T(r),this._$AH=n}}_$AC(e){let i=Sf.get(e.strings);return i===void 0&&Sf.set(e.strings,i=new Yo(e)),i}k(e){la(this._$AH)||(this._$AH=[],this._$AR());let i=this._$AH,o,s=0;for(let n of e)s===i.length?i.push(o=new t(this.O(Go()),this.O(Go()),this,this.options)):o=i[s],o._$AI(n),s++;s<i.length&&(this._$AR(o&&o._$AB.nextSibling,s),i.length=s)}_$AR(e=this._$AA.nextSibling,i){for(this._$AP?.(!1,!0,i);e!==this._$AB;){let o=yf(e).nextSibling;yf(e).remove(),e=o}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},Ti=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,i,o,s,n){this.type=1,this._$AH=M,this._$AN=void 0,this.element=e,this.name=i,this._$AM=s,this.options=n,o.length>2||o[0]!==""||o[1]!==""?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=M}_$AI(e,i=this,o,s){let n=this.strings,r=!1;if(n===void 0)e=Ai(this,e,i,0),r=!Zo(e)||e!==this._$AH&&e!==wt,r&&(this._$AH=e);else{let a=e,l,c;for(e=n[0],l=0;l<n.length-1;l++)c=Ai(this,a[o+l],i,l),c===wt&&(c=this._$AH[l]),r||=!Zo(c)||c!==this._$AH[l],c===M?e=M:e!==M&&(e+=(c??"")+n[l+1]),this._$AH[l]=c}r&&!s&&this.j(e)}j(e){e===M?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},en=class extends Ti{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===M?void 0:e}},on=class extends Ti{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==M)}},sn=class extends Ti{constructor(e,i,o,s,n){super(e,i,o,s,n),this.type=5}_$AI(e,i=this){if((e=Ai(this,e,i,0)??M)===wt)return;let o=this._$AH,s=e===M&&o!==M||e.capture!==o.capture||e.once!==o.once||e.passive!==o.passive,n=e!==M&&(o===M||s);s&&this.element.removeEventListener(this.name,this,o),n&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},nn=class{constructor(e,i,o){this.element=e,this.type=6,this._$AN=void 0,this._$AM=i,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(e){Ai(this,e)}},Mf={M:ra,P:Ke,A:aa,C:1,L:zf,R:tn,D:Ef,V:Ai,I:to,H:Ti,N:on,U:sn,B:en,F:nn},D7=na.litHtmlPolyfillSupport;D7?.(Yo,to),(na.litHtmlVersions??=[]).push("3.3.3");Of=(t,e,i)=>{let o=i?.renderBefore??e,s=o._$litPart$;if(s===void 0){let n=i?.renderBefore??null;o._$litPart$=s=new to(e.insertBefore(Go(),n),n,void 0,i??{})}return s._$AI(t),s}});var da,de,j7,Pf=h(()=>{Uo();Uo();qt();qt();da=globalThis,de=class extends Ue{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let i=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Of(i,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return wt}};de._$litElement$=!0,de.finalized=!0,da.litElementHydrateSupport?.({LitElement:de});j7=da.litElementPolyfillSupport;j7?.({LitElement:de});(da.litElementVersions??=[]).push("4.2.2")});var Nf=h(()=>{});var O=h(()=>{Uo();qt();Pf();Nf()});var Zm={};f(Zm,{default:()=>K9});var K9,Ym=h(()=>{K9={selection:t=>t===0?"Keuse is opgehef.":t===1?"1 item gekies.":`${t} items gekies.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Verskuif.":`${t} items verskuif.`,notMoved:"Nie verskuif nie.",port:(t,e)=>`${t} van ${e}`,linkPort:t=>`Koppel vanaf ${t}`,wiring:(t,e)=>e===1?`Verbinding vanaf ${t}. 1 poort aanvaar dit. Pyltjiesleutels kies, Enter koppel, Escape kanselleer.`:`Verbinding vanaf ${t}. ${e} poorte aanvaar dit. Pyltjiesleutels kies, Enter koppel, Escape kanselleer.`,target:(t,e,i)=>`${t}, ${e} van ${i}.`,noTarget:"Geen poort aanvaar hierdie verbinding nie.",connected:(t,e)=>`${t} is aan ${e} gekoppel.`,notConnected:"Nie gekoppel nie."}});var Jm={};f(Jm,{default:()=>G9});var G9,Xm=h(()=>{G9={selection:t=>t===0?"Keuse is opgehef.":t===1?"1 item gekies.":`${t} items gekies.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Verskuif.":`${t} items verskuif.`,notMoved:"Nie verskuif nie.",port:(t,e)=>`${t} van ${e}`,linkPort:t=>`Koppel vanaf ${t}`,wiring:(t,e)=>e===1?`Verbinding vanaf ${t}. 1 poort aanvaar dit. Pyltjiesleutels kies, Enter koppel, Escape kanselleer.`:`Verbinding vanaf ${t}. ${e} poorte aanvaar dit. Pyltjiesleutels kies, Enter koppel, Escape kanselleer.`,target:(t,e,i)=>`${t}, ${e} van ${i}.`,noTarget:"Geen poort aanvaar hierdie verbinding nie.",connected:(t,e)=>`${t} is aan ${e} gekoppel.`,notConnected:"Nie gekoppel nie."}});var Qm={};f(Qm,{default:()=>Z9});var Z9,tg=h(()=>{Z9={selection:t=>t===0?"ምርጫው ጸድቷል።":t===1?"1 ንጥል ተመርጧል።":`የተመረጡ ንጥሎች፦ ${t}።`,moving:(t,e)=>`x ${t}፣ y ${e}።`,moved:t=>t===1?"ተንቀሳቅሷል።":`የተንቀሳቀሱ ንጥሎች፦ ${t}።`,notMoved:"አልተንቀሳቀሰም።",port:(t,e)=>`${e} ${t}`,linkPort:t=>`ከ${t} አገናኝ`,wiring:(t,e)=>e===1?`ከ${t} የሚነሳ ሽቦ። 1 ወደብ ይቀበለዋል። የቀስት ቁልፎች ይመርጣሉ፣ Enter ያገናኛል፣ Escape ይሰርዛል።`:`ከ${t} የሚነሳ ሽቦ። የሚቀበሉት ወደቦች፦ ${e}። የቀስት ቁልፎች ይመርጣሉ፣ Enter ያገናኛል፣ Escape ይሰርዛል።`,target:(t,e,i)=>`${t}፣ ${e} ከ${i}።`,noTarget:"ይህን ሽቦ የሚቀበል ወደብ የለም።",connected:(t,e)=>`${t} ከ${e} ጋር ተገናኝቷል።`,notConnected:"አልተገናኘም።"}});var eg={};f(eg,{default:()=>Y9});var Y9,ig=h(()=>{Y9={selection:t=>t===0?"تم مسح التحديد.":t===1?"تم تحديد عنصر واحد.":`العناصر المحددة: ${t}.`,moving:(t,e)=>`x ${t}، y ${e}.`,moved:t=>t===1?"تم النقل.":`العناصر المنقولة: ${t}.`,notMoved:"لم يتم النقل.",port:(t,e)=>`${t} في ${e}`,linkPort:t=>`الاتصال من ${t}`,wiring:(t,e)=>e===1?`توصيل من ${t}. منفذ واحد يقبله. استخدم مفاتيح الأسهم للاختيار، وEnter للتوصيل، وEscape للإلغاء.`:`توصيل من ${t}. المنافذ التي تقبله: ${e}. استخدم مفاتيح الأسهم للاختيار، وEnter للتوصيل، وEscape للإلغاء.`,target:(t,e,i)=>`${t}، ${e} من ${i}.`,noTarget:"لا يوجد منفذ يقبل هذا التوصيل.",connected:(t,e)=>`تم توصيل ${t} بـ ${e}.`,notConnected:"لم يتم التوصيل."}});var og={};f(og,{default:()=>J9});var J9,sg=h(()=>{J9={selection:t=>t===0?"Seçim ləğv edildi.":t===1?"1 element seçildi.":`Seçilmiş elementlərin sayı: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Köçürüldü.":`Köçürülən elementlərin sayı: ${t}.`,notMoved:"Köçürülmədi.",port:(t,e)=>`${e}: ${t}`,linkPort:t=>`Əlaqəni buradan başlat: ${t}`,wiring:(t,e)=>e===1?`Əlaqənin başlanğıcı: ${t}. 1 port qəbul edir. Seçmək üçün ox düymələri, birləşdirmək üçün Enter, ləğv etmək üçün Escape.`:`Əlaqənin başlanğıcı: ${t}. Qəbul edən portların sayı: ${e}. Seçmək üçün ox düymələri, birləşdirmək üçün Enter, ləğv etmək üçün Escape.`,target:(t,e,i)=>`${t}, ${e} / ${i}.`,noTarget:"Heç bir port bu əlaqəni qəbul etmir.",connected:(t,e)=>`Birləşdirildi: ${t} və ${e}.`,notConnected:"Birləşdirilmədi."}});var ng={};f(ng,{default:()=>X9});var X9,rg=h(()=>{X9={selection:t=>t===0?"Выбар скасаваны.":t===1?"Абраны 1 элемент.":`Абрана элементаў: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Перамешчана.":`Перамешчана элементаў: ${t}.`,notMoved:"Не перамешчана.",port:(t,e)=>`${t}: ${e}`,linkPort:t=>`Злучыць ад ${t}`,wiring:(t,e)=>e===1?`Злучэнне ад «${t}». Яго прымае 1 порт. Стрэлкі — выбар, Enter — злучыць, Escape — скасаваць.`:`Злучэнне ад «${t}». Партоў, якія яго прымаюць: ${e}. Стрэлкі — выбар, Enter — злучыць, Escape — скасаваць.`,target:(t,e,i)=>`${t}, ${e} з ${i}.`,noTarget:"Ніводны порт не прымае гэтае злучэнне.",connected:(t,e)=>`«${t}» злучаны з «${e}».`,notConnected:"Не злучана."}});var ag={};f(ag,{default:()=>Q9});var Q9,lg=h(()=>{Q9={selection:t=>t===0?"Изборът е премахнат.":t===1?"Избран е 1 елемент.":`Избрани елементи: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Преместено.":`Преместени елементи: ${t}.`,notMoved:"Не е преместено.",port:(t,e)=>`${t} на ${e}`,linkPort:t=>`Свързване от ${t}`,wiring:(t,e)=>e===1?`Връзка от ${t}. Приема я 1 порт. Със стрелките избирате, с Enter свързвате, с Escape откажете.`:`Връзка от ${t}. Портове, които я приемат: ${e}. Със стрелките избирате, с Enter свързвате, с Escape откажете.`,target:(t,e,i)=>`${t}, ${e} от ${i}.`,noTarget:"Никой порт не приема тази връзка.",connected:(t,e)=>`${t} е свързан с ${e}.`,notConnected:"Не е свързано."}});var cg={};f(cg,{default:()=>tM});var tM,dg=h(()=>{tM={selection:t=>t===0?"নির্বাচন সরানো হয়েছে।":t===1?"1টি আইটেম নির্বাচিত।":`নির্বাচিত আইটেম: ${t}।`,moving:(t,e)=>`x ${t}, y ${e}।`,moved:t=>t===1?"সরানো হয়েছে।":`সরানো আইটেম: ${t}।`,notMoved:"সরানো হয়নি।",port:(t,e)=>`${t} (${e})`,linkPort:t=>`${t} থেকে সংযোগ করুন`,wiring:(t,e)=>e===1?`${t} থেকে তার টানা হচ্ছে। 1টি পোর্ট এটি গ্রহণ করে। বেছে নিতে তীর কী, সংযুক্ত করতে Enter এবং বাতিল করতে Escape চাপুন।`:`${t} থেকে তার টানা হচ্ছে। এটি গ্রহণ করে এমন পোর্ট: ${e}টি। বেছে নিতে তীর কী, সংযুক্ত করতে Enter এবং বাতিল করতে Escape চাপুন।`,target:(t,e,i)=>`${t}, ${i}টির মধ্যে ${e}।`,noTarget:"কোনো পোর্ট এই তার গ্রহণ করে না।",connected:(t,e)=>`${t} ও ${e} সংযুক্ত হয়েছে।`,notConnected:"সংযুক্ত হয়নি।"}});var ug={};f(ug,{default:()=>eM});var eM,pg=h(()=>{eM={selection:t=>t===0?"Odabir je poništen.":t===1?"Odabran je 1 element.":`Odabrani elementi: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Premješteno.":`Premješteni elementi: ${t}.`,notMoved:"Nije premješteno.",port:(t,e)=>`${t} na ${e}`,linkPort:t=>`Poveži od ${t}`,wiring:(t,e)=>e===1?`Veza od ${t}. Prihvata je 1 priključak. Strelicama birate, tipkom Enter povezujete, tipkom Escape odustajete.`:`Veza od ${t}. Priključci koji je prihvataju: ${e}. Strelicama birate, tipkom Enter povezujete, tipkom Escape odustajete.`,target:(t,e,i)=>`${t}, ${e} od ${i}.`,noTarget:"Nijedan priključak ne prihvata ovu vezu.",connected:(t,e)=>`${t} je povezano s ${e}.`,notConnected:"Nije povezano."}});var hg={};f(hg,{default:()=>iM});var iM,fg=h(()=>{iM={selection:t=>t===0?"Selecció esborrada.":t===1?"1 element seleccionat.":`Elements seleccionats: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Mogut.":`Elements moguts: ${t}.`,notMoved:"No s’ha mogut.",port:(t,e)=>`${t} de ${e}`,linkPort:t=>`Connecta des de ${t}`,wiring:(t,e)=>e===1?`Cable des de ${t}. 1 port l’accepta. Les fletxes trien, Retorn connecta, Esc cancel·la.`:`Cable des de ${t}. Ports que l’accepten: ${e}. Les fletxes trien, Retorn connecta, Esc cancel·la.`,target:(t,e,i)=>`${t}, ${e} de ${i}.`,noTarget:"Cap port accepta aquest cable.",connected:(t,e)=>`${t} connectat amb ${e}.`,notConnected:"No connectat."}});var mg={};f(mg,{default:()=>oM});var oM,gg=h(()=>{oM={selection:t=>t===0?"Selecció esborrada.":t===1?"1 element seleccionat.":`Elements seleccionats: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Mogut.":`Elements moguts: ${t}.`,notMoved:"No s’ha mogut.",port:(t,e)=>`${t} de ${e}`,linkPort:t=>`Connecta des de ${t}`,wiring:(t,e)=>e===1?`Cable des de ${t}. 1 port l’accepta. Les fletxes trien, Retorn connecta, Esc cancel·la.`:`Cable des de ${t}. Ports que l’accepten: ${e}. Les fletxes trien, Retorn connecta, Esc cancel·la.`,target:(t,e,i)=>`${t}, ${e} de ${i}.`,noTarget:"Cap port accepta este cable.",connected:(t,e)=>`${t} connectat amb ${e}.`,notConnected:"No connectat."}});var bg={};f(bg,{default:()=>sM});var sM,vg=h(()=>{sM={selection:t=>t===0?"هەڵبژاردن لابرا.":t===1?"1 بڕگە هەڵبژێردرا.":`بڕگە هەڵبژێردراوەکان: ${t}.`,moving:(t,e)=>`x ${t}، y ${e}.`,moved:t=>t===1?"جوولێنرا.":`بڕگە جوولێنراوەکان: ${t}.`,notMoved:"نەجوولێنرا.",port:(t,e)=>`${t}ی ${e}`,linkPort:t=>`بەستنەوە لە ${t}`,wiring:(t,e)=>e===1?`تێل لە ${t}. 1 دەرگا وەریدەگرێت. کلیلەکانی تیر هەڵدەبژێرن، Enter دەبەستێتەوە، Escape هەڵدەوەشێنێتەوە.`:`تێل لە ${t}. ئەو دەرگایانەی وەریدەگرن: ${e}. کلیلەکانی تیر هەڵدەبژێرن، Enter دەبەستێتەوە، Escape هەڵدەوەشێنێتەوە.`,target:(t,e,i)=>`${t}، ${e} لە ${i}.`,noTarget:"هیچ دەرگایەک ئەم تێلە وەرناگرێت.",connected:(t,e)=>`${t} بە ${e} بەسترایەوە.`,notConnected:"نەبەسترایەوە."}});var yg={};f(yg,{default:()=>nM});var nM,$g=h(()=>{nM={selection:t=>t===0?"هەڵبژاردن لابرا.":t===1?"1 بڕگە هەڵبژێردرا.":`بڕگە هەڵبژێردراوەکان: ${t}.`,moving:(t,e)=>`x ${t}، y ${e}.`,moved:t=>t===1?"جوولێنرا.":`بڕگە جوولێنراوەکان: ${t}.`,notMoved:"نەجوولێنرا.",port:(t,e)=>`${t}ی ${e}`,linkPort:t=>`بەستنەوە لە ${t}`,wiring:(t,e)=>e===1?`تێل لە ${t}. 1 دەرگا وەریدەگرێت. کلیلەکانی تیر هەڵدەبژێرن، Enter دەبەستێتەوە، Escape هەڵدەوەشێنێتەوە.`:`تێل لە ${t}. ئەو دەرگایانەی وەریدەگرن: ${e}. کلیلەکانی تیر هەڵدەبژێرن، Enter دەبەستێتەوە، Escape هەڵدەوەشێنێتەوە.`,target:(t,e,i)=>`${t}، ${e} لە ${i}.`,noTarget:"هیچ دەرگایەک ئەم تێلە وەرناگرێت.",connected:(t,e)=>`${t} بە ${e} بەسترایەوە.`,notConnected:"نەبەسترایەوە."}});var wg={};f(wg,{default:()=>rM});var rM,kg=h(()=>{rM={selection:t=>t===0?"Výběr zrušen.":t===1?"Vybrána 1 položka.":`Vybrané položky: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Přesunuto.":`Přesunuté položky: ${t}.`,notMoved:"Nepřesunuto.",port:(t,e)=>`${t} – ${e}`,linkPort:t=>`Propojit z: ${t}`,wiring:(t,e)=>e===1?`Vodič z: ${t}. Přijímá ho 1 port. Šipkami vyberte, klávesou Enter propojte, klávesou Escape zrušte.`:`Vodič z: ${t}. Porty, které ho přijímají: ${e}. Šipkami vyberte, klávesou Enter propojte, klávesou Escape zrušte.`,target:(t,e,i)=>`${t}, ${e} z ${i}.`,noTarget:"Žádný port tento vodič nepřijímá.",connected:(t,e)=>`Propojeno: ${t} a ${e}.`,notConnected:"Nepropojeno."}});var xg={};f(xg,{default:()=>aM});var aM,_g=h(()=>{aM={selection:t=>t===0?"Dewis wedi'i glirio.":t===1?"Dewiswyd 1 eitem.":`Eitemau wedi'u dewis: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Wedi symud.":`Eitemau wedi'u symud: ${t}.`,notMoved:"Heb symud.",port:(t,e)=>`${t}, nod: ${e}`,linkPort:t=>`Dechrau cysylltu: ${t}`,wiring:(t,e)=>e===1?`Gwifren yn dechrau: ${t}. Mae 1 porth yn ei derbyn. Mae'r allweddi saeth yn dewis, mae Enter yn cysylltu, mae Escape yn canslo.`:`Gwifren yn dechrau: ${t}. Pyrth sy'n ei derbyn: ${e}. Mae'r allweddi saeth yn dewis, mae Enter yn cysylltu, mae Escape yn canslo.`,target:(t,e,i)=>`${t}, ${e} o ${i}.`,noTarget:"Nid oes unrhyw borth yn derbyn y wifren hon.",connected:(t,e)=>`Cysylltwyd: ${t}, cyrchfan: ${e}.`,notConnected:"Heb gysylltu."}});var Sg={};f(Sg,{default:()=>lM});var lM,Eg=h(()=>{lM={selection:t=>t===0?"Markering ophævet.":t===1?"1 element valgt.":`${t} elementer valgt.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Flyttet.":`${t} elementer flyttet.`,notMoved:"Ikke flyttet.",port:(t,e)=>`${t} på ${e}`,linkPort:t=>`Forbind fra ${t}`,wiring:(t,e)=>e===1?`Forbindelse fra ${t}. 1 port accepterer den. Piletaster vælger, Enter forbinder, Escape annullerer.`:`Forbindelse fra ${t}. ${e} porte accepterer den. Piletaster vælger, Enter forbinder, Escape annullerer.`,target:(t,e,i)=>`${t}, ${e} af ${i}.`,noTarget:"Ingen port accepterer denne forbindelse.",connected:(t,e)=>`${t} er forbundet med ${e}.`,notConnected:"Ikke forbundet."}});var Ag={};f(Ag,{default:()=>cM});var cM,Tg=h(()=>{cM={selection:t=>t===0?"Auswahl aufgehoben.":t===1?"1 Element ausgewählt.":`${t} Elemente ausgewählt.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Verschoben.":`${t} Elemente verschoben.`,notMoved:"Nicht verschoben.",port:(t,e)=>`${t} an ${e}`,linkPort:t=>`Verbindung beginnen bei ${t}`,wiring:(t,e)=>`Verbindung von ${t}. ${e===1?"1 Anschluss nimmt":`${e} Anschlüsse nehmen`} sie an. Pfeiltasten wählen aus, Eingabetaste verbindet, Escape bricht ab.`,target:(t,e,i)=>`${t}, ${e} von ${i}.`,noTarget:"Kein Anschluss nimmt diese Verbindung an.",connected:(t,e)=>`${t} mit ${e} verbunden.`,notConnected:"Nicht verbunden."}});var Cg={};f(Cg,{default:()=>dM});var dM,zg=h(()=>{dM={selection:t=>t===0?"ހޮވުން ފޮހެލެވުނު.":t===1?"އެއް އައިޓަމް ހޮވިއްޖެ.":`ހޮވި އައިޓަމްތައް: ${t}.`,moving:(t,e)=>`x ${t}، y ${e}.`,moved:t=>t===1?"ގެންދެވުނު.":`ގެންދެވުނު އައިޓަމްތައް: ${t}.`,notMoved:"ނުގެންދެވުނު.",port:(t,e)=>`${e} ގެ ${t}`,linkPort:t=>`${t} އިން ގުޅުއްވާ`,wiring:(t,e)=>e===1?`${t} އިން ވަޔަރު. އެއް ޕޯޓެއް އެ ބަލައިގަންނަނީ. އެރޯ ކީތަކުން ހޮވާ، Enter އިން ގުޅުވާ، Escape އިން ކެންސަލް ކުރެއެވެ.`:`${t} އިން ވަޔަރު. އެ ބަލައިގަންނަ ޕޯޓްތައް: ${e}. އެރޯ ކީތަކުން ހޮވާ، Enter އިން ގުޅުވާ، Escape އިން ކެންސަލް ކުރެއެވެ.`,target:(t,e,i)=>`${t}، ${i} ގެ ތެރެއިން ${e}.`,noTarget:"އެއްވެސް ޕޯޓެއް މި ވަޔަރު ބަލައެއް ނުގަނެ.",connected:(t,e)=>`${t} އަދި ${e} ގުޅުވިއްޖެ.`,notConnected:"ނުގުޅުވި."}});var Mg={};f(Mg,{default:()=>uM});var uM,Og=h(()=>{uM={selection:t=>t===0?"Η επιλογή καταργήθηκε.":t===1?"Επιλέχθηκε 1 στοιχείο.":`Επιλέχθηκαν ${t} στοιχεία.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Μετακινήθηκε.":`Μετακινήθηκαν ${t} στοιχεία.`,notMoved:"Δεν μετακινήθηκε.",port:(t,e)=>`${t} του στοιχείου «${e}»`,linkPort:t=>`Σύνδεση από «${t}»`,wiring:(t,e)=>e===1?`Σύνδεση από «${t}». Τη δέχεται 1 θύρα. Τα πλήκτρα βελών επιλέγουν, το Enter συνδέει, το Escape ακυρώνει.`:`Σύνδεση από «${t}». Τη δέχονται ${e} θύρες. Τα πλήκτρα βελών επιλέγουν, το Enter συνδέει, το Escape ακυρώνει.`,target:(t,e,i)=>`${t}, ${e} από ${i}.`,noTarget:"Καμία θύρα δεν δέχεται αυτή τη σύνδεση.",connected:(t,e)=>`Το «${t}» συνδέθηκε με το «${e}».`,notConnected:"Δεν συνδέθηκε."}});var Pg={};f(Pg,{default:()=>pM});var pM,Ng=h(()=>{pM={selection:t=>t===0?"Selección borrada.":t===1?"1 elemento seleccionado.":`Elementos seleccionados: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Movido.":`Elementos movidos: ${t}.`,notMoved:"No se movió.",port:(t,e)=>`${t} de ${e}`,linkPort:t=>`Conectar desde ${t}`,wiring:(t,e)=>e===1?`Cable desde ${t}. 1 puerto lo acepta. Las flechas eligen, Intro conecta, Esc cancela.`:`Cable desde ${t}. Puertos que lo aceptan: ${e}. Las flechas eligen, Intro conecta, Esc cancela.`,target:(t,e,i)=>`${t}, ${e} de ${i}.`,noTarget:"Ningún puerto acepta este cable.",connected:(t,e)=>`${t} conectado con ${e}.`,notConnected:"No conectado."}});var Lg={};f(Lg,{default:()=>hM});var hM,Ig=h(()=>{hM={selection:t=>t===0?"Valik tühistatud.":t===1?"Valitud 1 üksus.":`Valitud üksusi: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Teisaldatud.":`Teisaldatud üksusi: ${t}.`,notMoved:"Ei teisaldatud.",port:(t,e)=>`${t} – ${e}`,linkPort:t=>`Alusta ühendamist: ${t}`,wiring:(t,e)=>e===1?`Juhe: ${t}. Selle võtab vastu 1 port. Vali nooleklahvidega, ühenda klahviga Enter, tühista klahviga Escape.`:`Juhe: ${t}. Seda vastuvõtvaid porte: ${e}. Vali nooleklahvidega, ühenda klahviga Enter, tühista klahviga Escape.`,target:(t,e,i)=>`${t}, ${e}, kokku ${i}.`,noTarget:"Ükski port ei võta seda juhet vastu.",connected:(t,e)=>`Ühendatud: ${t} ja ${e}.`,notConnected:"Ühendamata."}});var Rg={};f(Rg,{default:()=>fM});var fM,Dg=h(()=>{fM={selection:t=>t===0?"Hautapena garbitu da.":t===1?"Elementu 1 hautatu da.":`Hautatutako elementuak: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Mugitu da.":`Mugitutako elementuak: ${t}.`,notMoved:"Ez da mugitu.",port:(t,e)=>`${e}(r)en ${t}`,linkPort:t=>`Konektatu ${t} atetik`,wiring:(t,e)=>e===1?`Kablea ${t} atetik. Ate 1ek onartzen du. Geziek aukeratzen dute, Sartuk konektatzen du, Esc-ek ezeztatzen du.`:`Kablea ${t} atetik. Onartzen duten ateak: ${e}. Geziek aukeratzen dute, Sartuk konektatzen du, Esc-ek ezeztatzen du.`,target:(t,e,i)=>`${t}, ${i}tik ${e}.`,noTarget:"Ez dago kable hau onartzen duen aterik.",connected:(t,e)=>`${t} eta ${e} konektatu dira.`,notConnected:"Ez da konektatu."}});var jg={};f(jg,{default:()=>mM});var mM,Fg=h(()=>{mM={selection:t=>t===0?"انتخاب برداشته شد.":t===1?"یک مورد انتخاب شد.":`موارد انتخاب‌شده: ${t}.`,moving:(t,e)=>`x ${t}، y ${e}.`,moved:t=>t===1?"جابه‌جا شد.":`موارد جابه‌جاشده: ${t}.`,notMoved:"جابه‌جا نشد.",port:(t,e)=>`${t} از ${e}`,linkPort:t=>`اتصال از ${t}`,wiring:(t,e)=>e===1?`اتصال از ${t}. یک درگاه آن را می‌پذیرد. با کلیدهای جهت‌دار انتخاب کنید، با Enter وصل کنید، با Escape لغو کنید.`:`اتصال از ${t}. درگاه‌هایی که آن را می‌پذیرند: ${e}. با کلیدهای جهت‌دار انتخاب کنید، با Enter وصل کنید، با Escape لغو کنید.`,target:(t,e,i)=>`${t}، ${e} از ${i}.`,noTarget:"هیچ درگاهی این اتصال را نمی‌پذیرد.",connected:(t,e)=>`${t} به ${e} وصل شد.`,notConnected:"وصل نشد."}});var Bg={};f(Bg,{default:()=>gM});var gM,Hg=h(()=>{gM={selection:t=>t===0?"Valinta tyhjennetty.":t===1?"1 kohde valittu.":`Valittuja kohteita: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Siirretty.":`Siirrettyjä kohteita: ${t}.`,notMoved:"Ei siirretty.",port:(t,e)=>`${t} – ${e}`,linkPort:t=>`Aloita yhdistäminen: ${t}`,wiring:(t,e)=>e===1?`Johdin: ${t}. Sen hyväksyy 1 portti. Valitse nuolinäppäimillä, yhdistä Enter-näppäimellä, peruuta Escape-näppäimellä.`:`Johdin: ${t}. Sen hyväksyviä portteja: ${e}. Valitse nuolinäppäimillä, yhdistä Enter-näppäimellä, peruuta Escape-näppäimellä.`,target:(t,e,i)=>`${t}, ${e}, yhteensä ${i}.`,noTarget:"Mikään portti ei hyväksy tätä johdinta.",connected:(t,e)=>`Yhdistetty: ${t} ja ${e}.`,notConnected:"Ei yhdistetty."}});var Wg={};f(Wg,{default:()=>bM});var bM,qg=h(()=>{bM={selection:t=>t===0?"Na-clear ang pagpili.":t===1?"1 item ang napili.":`Mga napiling item: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Inilipat.":`Mga inilipat na item: ${t}.`,notMoved:"Hindi inilipat.",port:(t,e)=>`${t} ng ${e}`,linkPort:t=>`Kumonekta mula sa ${t}`,wiring:(t,e)=>e===1?`Wire mula sa ${t}. 1 port ang tumatanggap nito. Pumipili ang mga arrow key, kumokonekta ang Enter, kumakansela ang Escape.`:`Wire mula sa ${t}. Mga port na tumatanggap nito: ${e}. Pumipili ang mga arrow key, kumokonekta ang Enter, kumakansela ang Escape.`,target:(t,e,i)=>`${t}, ${e} sa ${i}.`,noTarget:"Walang port na tumatanggap sa wire na ito.",connected:(t,e)=>`Nakakonekta ang ${t} sa ${e}.`,notConnected:"Hindi nakakonekta."}});var Vg={};f(Vg,{default:()=>vM});var vM,Ug=h(()=>{vM={selection:t=>t===0?"Sélection effacée.":t===1?"1 élément sélectionné.":`${t} éléments sélectionnés.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Déplacé.":`${t} éléments déplacés.`,notMoved:"Non déplacé.",port:(t,e)=>`${t} de ${e}`,linkPort:t=>`Relier depuis ${t}`,wiring:(t,e)=>e===1?`Fil depuis ${t}. 1 port l’accepte. Les flèches choisissent, Entrée relie, Échap annule.`:`Fil depuis ${t}. ${e} ports l’acceptent. Les flèches choisissent, Entrée relie, Échap annule.`,target:(t,e,i)=>`${t}, ${e} sur ${i}.`,noTarget:"Aucun port n’accepte ce fil.",connected:(t,e)=>`${t} relié à ${e}.`,notConnected:"Non relié."}});var Kg={};f(Kg,{default:()=>yM});var yM,Gg=h(()=>{yM={selection:t=>t===0?"Roghnú glanta.":t===1?"Roghnaíodh 1 mhír.":`Míreanna roghnaithe: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Bogtha.":`Míreanna bogtha: ${t}.`,notMoved:"Gan bogadh.",port:(t,e)=>`${t}, nód: ${e}`,linkPort:t=>`Tosaigh nasc ag ${t}`,wiring:(t,e)=>e===1?`Nasc a thosaíonn ag ${t}. Glacann port amháin leis. Roghnaíonn na heochracha saigheada, nascann Enter, cealaíonn Escape.`:`Nasc a thosaíonn ag ${t}. Poirt a ghlacann leis: ${e}. Roghnaíonn na heochracha saigheada, nascann Enter, cealaíonn Escape.`,target:(t,e,i)=>`${t}, ${e} as ${i}.`,noTarget:"Níl aon phort a ghlacann leis an nasc seo.",connected:(t,e)=>`Nasctha: ${t} agus ${e}.`,notConnected:"Gan nascadh."}});var Zg={};f(Zg,{default:()=>$M});var $M,Yg=h(()=>{$M={selection:t=>t===0?"Selección borrada.":t===1?"1 elemento seleccionado.":`Elementos seleccionados: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Movido.":`Elementos movidos: ${t}.`,notMoved:"Non se moveu.",port:(t,e)=>`${t} de ${e}`,linkPort:t=>`Conectar desde ${t}`,wiring:(t,e)=>e===1?`Cable desde ${t}. 1 porto acéptao. As frechas escollen, Intro conecta, Esc cancela.`:`Cable desde ${t}. Portos que o aceptan: ${e}. As frechas escollen, Intro conecta, Esc cancela.`,target:(t,e,i)=>`${t}, ${e} de ${i}.`,noTarget:"Ningún porto acepta este cable.",connected:(t,e)=>`${t} conectado con ${e}.`,notConnected:"Non conectado."}});var Jg={};f(Jg,{default:()=>wM});var wM,Xg=h(()=>{wM={selection:t=>t===0?"પસંદગી દૂર કરી.":t===1?"1 આઇટમ પસંદ કરી.":`પસંદ કરેલી આઇટમ: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"ખસેડ્યું.":`ખસેડેલી આઇટમ: ${t}.`,notMoved:"ખસેડ્યું નથી.",port:(t,e)=>`${t} (${e})`,linkPort:t=>`${t} થી જોડો`,wiring:(t,e)=>e===1?`${t} થી વાયર જોડાઈ રહ્યો છે. 1 પોર્ટ તેને સ્વીકારે છે. પસંદ કરવા માટે એરો કી, જોડવા માટે Enter અને રદ કરવા માટે Escape દબાવો.`:`${t} થી વાયર જોડાઈ રહ્યો છે. તેને સ્વીકારતા પોર્ટ: ${e}. પસંદ કરવા માટે એરો કી, જોડવા માટે Enter અને રદ કરવા માટે Escape દબાવો.`,target:(t,e,i)=>`${t}, ${i} માંથી ${e}.`,noTarget:"કોઈ પોર્ટ આ વાયરને સ્વીકારતું નથી.",connected:(t,e)=>`${t} અને ${e} જોડાયા.`,notConnected:"જોડાયું નથી."}});var Qg={};f(Qg,{default:()=>kM});var kM,tb=h(()=>{kM={selection:t=>t===0?"An share zaɓin.":t===1?"An zaɓi abu 1.":`Abubuwan da aka zaɓa: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"An motsa.":`Abubuwan da aka motsa: ${t}.`,notMoved:"Ba a motsa ba.",port:(t,e)=>`${t} na ${e}`,linkPort:t=>`Haɗa daga ${t}`,wiring:(t,e)=>e===1?`Waya daga ${t}. Tasha 1 tana karɓarta. Maɓallan kibiya suna zaɓa, Enter yana haɗawa, Escape yana sokewa.`:`Waya daga ${t}. Tashoshin da ke karɓarta: ${e}. Maɓallan kibiya suna zaɓa, Enter yana haɗawa, Escape yana sokewa.`,target:(t,e,i)=>`${t}, ${e} cikin ${i}.`,noTarget:"Babu tashar da ke karɓar wannan wayar.",connected:(t,e)=>`An haɗa ${t} da ${e}.`,notConnected:"Ba a haɗa ba."}});var eb={};f(eb,{default:()=>xM});var xM,ib=h(()=>{xM={selection:t=>t===0?"הבחירה בוטלה.":t===1?"פריט אחד נבחר.":`פריטים שנבחרו: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"הועבר.":`פריטים שהועברו: ${t}.`,notMoved:"לא הועבר.",port:(t,e)=>`${t} של ${e}`,linkPort:t=>`חיבור מתוך ${t}`,wiring:(t,e)=>e===1?`חוט מתוך ${t}. יציאה אחת מקבלת אותו. מקשי החיצים בוחרים, Enter מחבר, Escape מבטל.`:`חוט מתוך ${t}. יציאות שמקבלות אותו: ${e}. מקשי החיצים בוחרים, Enter מחבר, Escape מבטל.`,target:(t,e,i)=>`${t}, ${e} מתוך ${i}.`,noTarget:"אין יציאה שמקבלת חוט זה.",connected:(t,e)=>`${t} חובר אל ${e}.`,notConnected:"לא חובר."}});var ob={};f(ob,{default:()=>_M});var _M,sb=h(()=>{_M={selection:t=>t===0?"चयन हटाया गया।":t===1?"1 आइटम चुना गया।":`चुने गए आइटम: ${t}।`,moving:(t,e)=>`x ${t}, y ${e}।`,moved:t=>t===1?"हिलाया गया।":`हिलाए गए आइटम: ${t}।`,notMoved:"नहीं हिलाया गया।",port:(t,e)=>`${e} का ${t}`,linkPort:t=>`${t} से कनेक्ट करें`,wiring:(t,e)=>e===1?`${t} से तार जोड़ा जा रहा है। 1 पोर्ट इसे स्वीकार करता है। चुनने के लिए तीर कुंजियाँ, जोड़ने के लिए Enter और रद्द करने के लिए Escape दबाएँ।`:`${t} से तार जोड़ा जा रहा है। इसे स्वीकार करने वाले पोर्ट: ${e}। चुनने के लिए तीर कुंजियाँ, जोड़ने के लिए Enter और रद्द करने के लिए Escape दबाएँ।`,target:(t,e,i)=>`${t}, ${i} में से ${e}।`,noTarget:"कोई भी पोर्ट इस तार को स्वीकार नहीं करता।",connected:(t,e)=>`${t} को ${e} से जोड़ा गया।`,notConnected:"जोड़ा नहीं गया।"}});var nb={};f(nb,{default:()=>SM});var SM,rb=h(()=>{SM={selection:t=>t===0?"Odabir je poništen.":t===1?"Odabran je 1 element.":`Odabrani elementi: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Premješteno.":`Premješteni elementi: ${t}.`,notMoved:"Nije premješteno.",port:(t,e)=>`${t} na ${e}`,linkPort:t=>`Poveži od ${t}`,wiring:(t,e)=>e===1?`Veza od ${t}. Prihvaća je 1 priključak. Strelicama birate, tipkom Enter povezujete, tipkom Escape odustajete.`:`Veza od ${t}. Priključci koji je prihvaćaju: ${e}. Strelicama birate, tipkom Enter povezujete, tipkom Escape odustajete.`,target:(t,e,i)=>`${t}, ${e} od ${i}.`,noTarget:"Nijedan priključak ne prihvaća ovu vezu.",connected:(t,e)=>`${t} je povezano s ${e}.`,notConnected:"Nije povezano."}});var ab={};f(ab,{default:()=>EM});var EM,lb=h(()=>{EM={selection:t=>t===0?"Kijelölés megszüntetve.":t===1?"1 elem kijelölve.":`Kijelölt elemek: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Áthelyezve.":`Áthelyezett elemek: ${t}.`,notMoved:"Nem lett áthelyezve.",port:(t,e)=>`${t} – ${e}`,linkPort:t=>`Kapcsolat indítása: ${t}`,wiring:(t,e)=>e===1?`Vezeték innen: ${t}. 1 csatlakozó fogadja el. A nyílbillentyűkkel válasszon, az Enter billentyűvel kapcsoljon össze, az Esc billentyűvel vonja vissza.`:`Vezeték innen: ${t}. Az elfogadó csatlakozók száma: ${e}. A nyílbillentyűkkel válasszon, az Enter billentyűvel kapcsoljon össze, az Esc billentyűvel vonja vissza.`,target:(t,e,i)=>`${t}, ${e}. a(z) ${i} közül.`,noTarget:"Egyik csatlakozó sem fogadja el ezt a vezetéket.",connected:(t,e)=>`Összekapcsolva: ${t} és ${e}.`,notConnected:"Nincs összekapcsolva."}});var cb={};f(cb,{default:()=>AM});var AM,db=h(()=>{AM={selection:t=>t===0?"Ընտրությունը չեղարկվեց։":t===1?"Ընտրված է 1 տարր։":`Ընտրված տարրերի քանակը՝ ${t}։`,moving:(t,e)=>`x ${t}, y ${e}։`,moved:t=>t===1?"Տեղափոխվեց։":`Տեղափոխված տարրերի քանակը՝ ${t}։`,notMoved:"Չտեղափոխվեց։",port:(t,e)=>`${e}՝ ${t}`,linkPort:t=>`Սկսել կապը այստեղից՝ ${t}`,wiring:(t,e)=>e===1?`Կապի սկիզբը՝ ${t}։ Այն ընդունում է 1 պորտ։ Ընտրելու համար՝ սլաքների ստեղները, կապելու համար՝ Enter, չեղարկելու համար՝ Escape։`:`Կապի սկիզբը՝ ${t}։ Այն ընդունող պորտերի քանակը՝ ${e}։ Ընտրելու համար՝ սլաքների ստեղները, կապելու համար՝ Enter, չեղարկելու համար՝ Escape։`,target:(t,e,i)=>`${t}, ${e}՝ ${i}-ից։`,noTarget:"Ոչ մի պորտ չի ընդունում այս կապը։",connected:(t,e)=>`Կապվեցին՝ ${t} և ${e}։`,notConnected:"Չկապվեց։"}});var ub={};f(ub,{default:()=>TM});var TM,pb=h(()=>{TM={selection:t=>t===0?"Pilihan dihapus.":t===1?"1 item dipilih.":`${t} item dipilih.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Dipindahkan.":`${t} item dipindahkan.`,notMoved:"Tidak dipindahkan.",port:(t,e)=>`${t} pada ${e}`,linkPort:t=>`Hubungkan dari ${t}`,wiring:(t,e)=>e===1?`Kabel dari ${t}. 1 port dapat menerimanya. Tombol panah memilih, Enter menghubungkan, Escape membatalkan.`:`Kabel dari ${t}. ${e} port dapat menerimanya. Tombol panah memilih, Enter menghubungkan, Escape membatalkan.`,target:(t,e,i)=>`${t}, ${e} dari ${i}.`,noTarget:"Tidak ada port yang menerima kabel ini.",connected:(t,e)=>`${t} dihubungkan ke ${e}.`,notConnected:"Tidak terhubung."}});var hb={};f(hb,{default:()=>CM});var CM,fb=h(()=>{CM={selection:t=>t===0?"Val fellt niður.":t===1?"1 atriði valið.":`Valin atriði: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Fært.":`Færð atriði: ${t}.`,notMoved:"Ekki fært.",port:(t,e)=>`${t} á ${e}`,linkPort:t=>`Tengja frá ${t}`,wiring:(t,e)=>e===1?`Tenging frá ${t}. 1 tengi tekur við henni. Örvatakkar velja, Enter tengir, Escape hættir við.`:`Tenging frá ${t}. Tengi sem taka við henni: ${e}. Örvatakkar velja, Enter tengir, Escape hættir við.`,target:(t,e,i)=>`${t}, ${e} af ${i}.`,noTarget:"Ekkert tengi tekur við þessari tengingu.",connected:(t,e)=>`Tengdi ${t} við ${e}.`,notConnected:"Ekki tengt."}});var mb={};f(mb,{default:()=>zM});var zM,gb=h(()=>{zM={selection:t=>t===0?"Selezione annullata.":t===1?"1 elemento selezionato.":`Elementi selezionati: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Spostato.":`Elementi spostati: ${t}.`,notMoved:"Non spostato.",port:(t,e)=>`${t} di ${e}`,linkPort:t=>`Collega da ${t}`,wiring:(t,e)=>e===1?`Filo da ${t}. 1 porta lo accetta. Le frecce scelgono, Invio collega, Esc annulla.`:`Filo da ${t}. Porte che lo accettano: ${e}. Le frecce scelgono, Invio collega, Esc annulla.`,target:(t,e,i)=>`${t}, ${e} di ${i}.`,noTarget:"Nessuna porta accetta questo filo.",connected:(t,e)=>`${t} collegato a ${e}.`,notConnected:"Non collegato."}});var bb={};f(bb,{default:()=>MM});var MM,vb=h(()=>{MM={selection:t=>t===0?"選択を解除しました。":t===1?"1 件を選択しました。":`${t} 件を選択しました。`,moving:(t,e)=>`x ${t}、y ${e}。`,moved:t=>t===1?"移動しました。":`${t} 件を移動しました。`,notMoved:"移動しませんでした。",port:(t,e)=>`${e}の${t}`,linkPort:t=>`${t}から接続を開始`,wiring:(t,e)=>e===1?`${t}からの接続です。受け付けるポートは 1 件です。矢印キーで選び、Enter キーで接続、Esc キーでキャンセルします。`:`${t}からの接続です。受け付けるポートは ${e} 件です。矢印キーで選び、Enter キーで接続、Esc キーでキャンセルします。`,target:(t,e,i)=>`${t}、${i} 件中 ${e} 番目。`,noTarget:"この接続を受け付けるポートはありません。",connected:(t,e)=>`${t}を${e}に接続しました。`,notConnected:"接続しませんでした。"}});var yb={};f(yb,{default:()=>OM});var OM,$b=h(()=>{OM={selection:t=>t===0?"Pilihan dibusak.":t===1?"1 item dipilih.":`${t} item dipilih.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Dipindhah.":`${t} item dipindhah.`,notMoved:"Ora dipindhah.",port:(t,e)=>`${t} ing ${e}`,linkPort:t=>`Sambungake saka ${t}`,wiring:(t,e)=>e===1?`Kabel saka ${t}. 1 port bisa nampa. Tombol panah milih, Enter nyambungake, Escape mbatalake.`:`Kabel saka ${t}. ${e} port bisa nampa. Tombol panah milih, Enter nyambungake, Escape mbatalake.`,target:(t,e,i)=>`${t}, ${e} saka ${i}.`,noTarget:"Ora ana port sing nampa kabel iki.",connected:(t,e)=>`${t} disambungake menyang ${e}.`,notConnected:"Ora disambungake."}});var wb={};f(wb,{default:()=>PM});var PM,kb=h(()=>{PM={selection:t=>t===0?"არჩევანი გაუქმებულია.":t===1?"არჩეულია 1 ელემენტი.":`არჩეული ელემენტების რაოდენობა: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"გადაადგილებულია.":`გადაადგილებული ელემენტების რაოდენობა: ${t}.`,notMoved:"არ გადაადგილებულა.",port:(t,e)=>`${e}: ${t}`,linkPort:t=>`კავშირის დაწყება აქედან: ${t}`,wiring:(t,e)=>e===1?`კავშირის დასაწყისი: ${t}. მას იღებს 1 პორტი. არჩევისთვის ისრების კლავიშები, დასაკავშირებლად Enter, გასაუქმებლად Escape.`:`კავშირის დასაწყისი: ${t}. მისი მიმღები პორტების რაოდენობა: ${e}. არჩევისთვის ისრების კლავიშები, დასაკავშირებლად Enter, გასაუქმებლად Escape.`,target:(t,e,i)=>`${t}, ${e} / ${i}.`,noTarget:"არც ერთი პორტი არ იღებს ამ კავშირს.",connected:(t,e)=>`დაკავშირებულია: ${t} და ${e}.`,notConnected:"არ დაკავშირებულა."}});var xb={};f(xb,{default:()=>NM});var NM,_b=h(()=>{NM={selection:t=>t===0?"Таңдау жойылды.":t===1?"1 элемент таңдалды.":`Таңдалған элементтер саны: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Жылжытылды.":`Жылжытылған элементтер саны: ${t}.`,notMoved:"Жылжытылмады.",port:(t,e)=>`${e}: ${t}`,linkPort:t=>`Байланысты мына жерден бастау: ${t}`,wiring:(t,e)=>e===1?`Байланыстың басы: ${t}. 1 порт қабылдайды. Таңдау үшін көрсеткі пернелері, байланыстыру үшін Enter, бас тарту үшін Escape.`:`Байланыстың басы: ${t}. Қабылдайтын порттар саны: ${e}. Таңдау үшін көрсеткі пернелері, байланыстыру үшін Enter, бас тарту үшін Escape.`,target:(t,e,i)=>`${t}, ${e} / ${i}.`,noTarget:"Бірде-бір порт бұл байланысты қабылдамайды.",connected:(t,e)=>`Байланыстырылды: ${t} және ${e}.`,notConnected:"Байланыстырылмады."}});var Sb={};f(Sb,{default:()=>LM});var LM,Eb=h(()=>{LM={selection:t=>t===0?"បានលុបការជ្រើសរើស។":t===1?"បានជ្រើសរើស ១ ធាតុ។":`ចំនួនធាតុដែលបានជ្រើសរើស៖ ${t}។`,moving:(t,e)=>`x ${t} y ${e}។`,moved:t=>t===1?"បានផ្លាស់ទី។":`ចំនួនធាតុដែលបានផ្លាស់ទី៖ ${t}។`,notMoved:"មិនបានផ្លាស់ទីទេ។",port:(t,e)=>`${t} នៃ ${e}`,linkPort:t=>`ចាប់ផ្ដើមភ្ជាប់ពី ${t}`,wiring:(t,e)=>e===1?`ខ្សែពី ${t}។ ច្រកដែលទទួលបាន៖ ១។ ប្រើគ្រាប់ចុចព្រួញដើម្បីជ្រើសរើស ចុច Enter ដើម្បីភ្ជាប់ ចុច Esc ដើម្បីបោះបង់។`:`ខ្សែពី ${t}។ ចំនួនច្រកដែលទទួលបាន៖ ${e}។ ប្រើគ្រាប់ចុចព្រួញដើម្បីជ្រើសរើស ចុច Enter ដើម្បីភ្ជាប់ ចុច Esc ដើម្បីបោះបង់។`,target:(t,e,i)=>`${t} ទី ${e} ក្នុងចំណោម ${i}។`,noTarget:"គ្មានច្រកណាទទួលខ្សែនេះទេ។",connected:(t,e)=>`បានភ្ជាប់ ${t} ទៅ ${e}។`,notConnected:"មិនបានភ្ជាប់ទេ។"}});var Ab={};f(Ab,{default:()=>IM});var IM,Tb=h(()=>{IM={selection:t=>t===0?"ಆಯ್ಕೆಯನ್ನು ತೆರವುಗೊಳಿಸಲಾಗಿದೆ.":t===1?"1 ಐಟಂ ಆಯ್ಕೆ ಮಾಡಲಾಗಿದೆ.":`ಆಯ್ಕೆ ಮಾಡಿದ ಐಟಂಗಳು: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"ಸರಿಸಲಾಗಿದೆ.":`ಸರಿಸಿದ ಐಟಂಗಳು: ${t}.`,notMoved:"ಸರಿಸಿಲ್ಲ.",port:(t,e)=>`${t} (${e})`,linkPort:t=>`${t} ನಿಂದ ಸಂಪರ್ಕಿಸಿ`,wiring:(t,e)=>e===1?`${t} ನಿಂದ ತಂತಿ ಜೋಡಿಸಲಾಗುತ್ತಿದೆ. 1 ಪೋರ್ಟ್ ಇದನ್ನು ಸ್ವೀಕರಿಸುತ್ತದೆ. ಆಯ್ಕೆ ಮಾಡಲು ಬಾಣದ ಕೀಲಿಗಳು, ಸಂಪರ್ಕಿಸಲು Enter, ರದ್ದುಗೊಳಿಸಲು Escape ಒತ್ತಿರಿ.`:`${t} ನಿಂದ ತಂತಿ ಜೋಡಿಸಲಾಗುತ್ತಿದೆ. ಇದನ್ನು ಸ್ವೀಕರಿಸುವ ಪೋರ್ಟ್‌ಗಳು: ${e}. ಆಯ್ಕೆ ಮಾಡಲು ಬಾಣದ ಕೀಲಿಗಳು, ಸಂಪರ್ಕಿಸಲು Enter, ರದ್ದುಗೊಳಿಸಲು Escape ಒತ್ತಿರಿ.`,target:(t,e,i)=>`${t}, ${i} ರಲ್ಲಿ ${e}.`,noTarget:"ಯಾವ ಪೋರ್ಟ್ ಕೂಡ ಈ ತಂತಿಯನ್ನು ಸ್ವೀಕರಿಸುವುದಿಲ್ಲ.",connected:(t,e)=>`${t} ಮತ್ತು ${e} ಸಂಪರ್ಕಿಸಲಾಗಿದೆ.`,notConnected:"ಸಂಪರ್ಕಿಸಿಲ್ಲ."}});var Cb={};f(Cb,{default:()=>RM});var RM,zb=h(()=>{RM={selection:t=>t===0?"선택이 해제되었습니다.":t===1?"항목 1개를 선택했습니다.":`선택한 항목 수: ${t}개.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"이동했습니다.":`이동한 항목 수: ${t}개.`,notMoved:"이동하지 않았습니다.",port:(t,e)=>`${e}의 ${t}`,linkPort:t=>`${t}에서 연결 시작`,wiring:(t,e)=>e===1?`${t}에서 시작하는 연결선입니다. 받을 수 있는 포트: 1개. 방향키로 선택하고, Enter 키로 연결하고, Esc 키로 취소하세요.`:`${t}에서 시작하는 연결선입니다. 받을 수 있는 포트: ${e}개. 방향키로 선택하고, Enter 키로 연결하고, Esc 키로 취소하세요.`,target:(t,e,i)=>`${t}, ${i}개 중 ${e}번째.`,noTarget:"이 연결선을 받을 수 있는 포트가 없습니다.",connected:(t,e)=>`${t}을(를) ${e}에 연결했습니다.`,notConnected:"연결되지 않았습니다."}});var Mb={};f(Mb,{default:()=>DM});var DM,Ob=h(()=>{DM={selection:t=>t===0?"Hilbijartin hate rakirin.":t===1?"1 tişt hate hilbijartin.":`Tiştên hilbijartî: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Hate livandin.":`Tiştên hatine livandin: ${t}.`,notMoved:"Nehate livandin.",port:(t,e)=>`${t} ya ${e}`,linkPort:t=>`Ji ${t} girêde`,wiring:(t,e)=>e===1?`Têl ji ${t}. 1 port wê qebûl dike. Tîpên tîran hildibijêrin, Enter girê dide, Escape betal dike.`:`Têl ji ${t}. Portên ku wê qebûl dikin: ${e}. Tîpên tîran hildibijêrin, Enter girê dide, Escape betal dike.`,target:(t,e,i)=>`${t}, ${e} ji ${i}.`,noTarget:"Tu port vî têlî qebûl nake.",connected:(t,e)=>`${t} bi ${e} re hate girêdan.`,notConnected:"Nehate girêdan."}});var Pb={};f(Pb,{default:()=>jM});var jM,Nb=h(()=>{jM={selection:t=>t===0?"هەلبژارتن هاتە ڕاکرن.":t===1?"1 تشت هاتە هەلبژارتن.":`تشتێن هەلبژارتی: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"هاتە ڤەگوهاستن.":`تشتێن هاتینە ڤەگوهاستن: ${t}.`,notMoved:"نەهاتە ڤەگوهاستن.",port:(t,e)=>`${t} یا ${e}`,linkPort:t=>`ژ ${t} گرێدە`,wiring:(t,e)=>e===1?`تێل ژ ${t}. 1 پۆرت دێ وی قەبوول کە. تیپێن تیران هەلدبژێرن، Enter گرێ ددە، Escape بەتال دکە.`:`تێل ژ ${t}. پۆرتێن کو دێ وی قەبوول کەن: ${e}. تیپێن تیران هەلدبژێرن، Enter گرێ ددە، Escape بەتال دکە.`,target:(t,e,i)=>`${t}, ${e} ژ ${i}.`,noTarget:"چ پۆرت ڤی تێلی قەبوول ناکە.",connected:(t,e)=>`${t} ب ${e} ڕە هاتە گرێدان.`,notConnected:"نەهاتە گرێدان."}});var Lb={};f(Lb,{default:()=>FM});var FM,Ib=h(()=>{FM={selection:t=>t===0?"Hilbijartin hate rakirin.":t===1?"1 tişt hate hilbijartin.":`Tiştên hilbijartî: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Hate livandin.":`Tiştên hatine livandin: ${t}.`,notMoved:"Nehate livandin.",port:(t,e)=>`${t} ya ${e}`,linkPort:t=>`Ji ${t} girêde`,wiring:(t,e)=>e===1?`Têl ji ${t}. 1 port wê qebûl dike. Tîpên tîran hildibijêrin, Enter girê dide, Escape betal dike.`:`Têl ji ${t}. Portên ku wê qebûl dikin: ${e}. Tîpên tîran hildibijêrin, Enter girê dide, Escape betal dike.`,target:(t,e,i)=>`${t}, ${e} ji ${i}.`,noTarget:"Tu port vî têlî qebûl nake.",connected:(t,e)=>`${t} bi ${e} re hate girêdan.`,notConnected:"Nehate girêdan."}});var Rb={};f(Rb,{default:()=>BM});var BM,Db=h(()=>{BM={selection:t=>t===0?"Тандоо жокко чыгарылды.":t===1?"1 элемент тандалды.":`Тандалган элементтердин саны: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Жылдырылды.":`Жылдырылган элементтердин саны: ${t}.`,notMoved:"Жылдырылган жок.",port:(t,e)=>`${e}: ${t}`,linkPort:t=>`Байланышты ушул жерден баштоо: ${t}`,wiring:(t,e)=>e===1?`Байланыштын башталышы: ${t}. 1 порт кабыл алат. Тандоо үчүн жебе баскычтары, байланыштыруу үчүн Enter, жокко чыгаруу үчүн Escape.`:`Байланыштын башталышы: ${t}. Кабыл алган порттордун саны: ${e}. Тандоо үчүн жебе баскычтары, байланыштыруу үчүн Enter, жокко чыгаруу үчүн Escape.`,target:(t,e,i)=>`${t}, ${e} / ${i}.`,noTarget:"Бир дагы порт бул байланышты кабыл албайт.",connected:(t,e)=>`Байланыштырылды: ${t} жана ${e}.`,notConnected:"Байланыштырылган жок."}});var jb={};f(jb,{default:()=>HM});var HM,Fb=h(()=>{HM={selection:t=>t===0?"Electio sublata est.":t===1?"Unum elementum electum est.":`Numerus electorum: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Motum est.":`Numerus motorum: ${t}.`,notMoved:"Non motum est.",port:(t,e)=>`${e}: ${t}`,linkPort:t=>`Nexum incipe a ${t}`,wiring:(t,e)=>e===1?`Nexus a ${t}. Unus portus accipit. Claves sagittarum eligunt, Enter nectit, Escape omittit.`:`Nexus a ${t}. Numerus portuum accipientium: ${e}. Claves sagittarum eligunt, Enter nectit, Escape omittit.`,target:(t,e,i)=>`${t}, ${e} ex ${i}.`,noTarget:"Nullus portus hunc nexum accipit.",connected:(t,e)=>`Nexa sunt: ${t} et ${e}.`,notConnected:"Non nexum est."}});var Bb={};f(Bb,{default:()=>WM});var WM,Hb=h(()=>{WM={selection:t=>t===0?"Auswiel opgehuewen.":t===1?"1 Element ausgewielt.":`Ausgewielt Elementer: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Verschoben.":`Verschob Elementer: ${t}.`,notMoved:"Net verschoben.",port:(t,e)=>`${t} vun ${e}`,linkPort:t=>`Verbindung ufänken bei ${t}`,wiring:(t,e)=>e===1?`Verbindung vun ${t}. 1 Ulaaf hëlt se un. D’Feiltasten wielen aus, Enter verbënnt, Esc brécht of.`:`Verbindung vun ${t}. Ulaaf, déi se unhuelen: ${e}. D’Feiltasten wielen aus, Enter verbënnt, Esc brécht of.`,target:(t,e,i)=>`${t}, ${e} vun ${i}.`,noTarget:"Keen Ulaaf hëlt dës Verbindung un.",connected:(t,e)=>`${t} mat ${e} verbonnen.`,notConnected:"Net verbonnen."}});var Wb={};f(Wb,{default:()=>qM});var qM,qb=h(()=>{qM={selection:t=>t===0?"ລ້າງການເລືອກແລ້ວ.":t===1?"ເລືອກ 1 ລາຍການແລ້ວ.":`ຈຳນວນລາຍການທີ່ເລືອກ: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"ຍ້າຍແລ້ວ.":`ຈຳນວນລາຍການທີ່ຍ້າຍ: ${t}.`,notMoved:"ບໍ່ໄດ້ຍ້າຍ.",port:(t,e)=>`${t} ຂອງ ${e}`,linkPort:t=>`ເລີ່ມເຊື່ອມຕໍ່ຈາກ ${t}`,wiring:(t,e)=>e===1?`ສາຍຈາກ ${t}. ພອດທີ່ຮັບໄດ້: 1. ໃຊ້ປຸ່ມລູກສອນເພື່ອເລືອກ, ກົດ Enter ເພື່ອເຊື່ອມຕໍ່, ກົດ Esc ເພື່ອຍົກເລີກ.`:`ສາຍຈາກ ${t}. ຈຳນວນພອດທີ່ຮັບໄດ້: ${e}. ໃຊ້ປຸ່ມລູກສອນເພື່ອເລືອກ, ກົດ Enter ເພື່ອເຊື່ອມຕໍ່, ກົດ Esc ເພື່ອຍົກເລີກ.`,target:(t,e,i)=>`${t}, ທີ ${e} ຈາກ ${i}.`,noTarget:"ບໍ່ມີພອດໃດຮັບສາຍນີ້.",connected:(t,e)=>`ເຊື່ອມຕໍ່ ${t} ກັບ ${e} ແລ້ວ.`,notConnected:"ບໍ່ໄດ້ເຊື່ອມຕໍ່."}});var Vb={};f(Vb,{default:()=>VM});var VM,Ub=h(()=>{VM={selection:t=>t===0?"Pasirinkimas panaikintas.":t===1?"Pasirinktas 1 elementas.":`Pasirinkti elementai: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Perkelta.":`Perkelti elementai: ${t}.`,notMoved:"Neperkelta.",port:(t,e)=>`${t} – ${e}`,linkPort:t=>`Jungti nuo: ${t}`,wiring:(t,e)=>e===1?`Laidas iš: ${t}. Jį priima 1 jungtis. Rodyklėmis pasirinkite, klavišu Enter sujunkite, klavišu Escape atšaukite.`:`Laidas iš: ${t}. Jungtys, kurios jį priima: ${e}. Rodyklėmis pasirinkite, klavišu Enter sujunkite, klavišu Escape atšaukite.`,target:(t,e,i)=>`${t}, ${e} iš ${i}.`,noTarget:"Jokia jungtis šio laido nepriima.",connected:(t,e)=>`Sujungta: ${t} ir ${e}.`,notConnected:"Nesujungta."}});var Kb={};f(Kb,{default:()=>UM});var UM,Gb=h(()=>{UM={selection:t=>t===0?"Atlase notīrīta.":t===1?"Atlasīts 1 vienums.":`Atlasītie vienumi: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Pārvietots.":`Pārvietotie vienumi: ${t}.`,notMoved:"Nav pārvietots.",port:(t,e)=>`${t} – ${e}`,linkPort:t=>`Savienot no: ${t}`,wiring:(t,e)=>e===1?`Vads no: ${t}. To pieņem 1 ports. Ar bultiņu taustiņiem izvēlieties, ar Enter savienojiet, ar Escape atceliet.`:`Vads no: ${t}. Porti, kas to pieņem: ${e}. Ar bultiņu taustiņiem izvēlieties, ar Enter savienojiet, ar Escape atceliet.`,target:(t,e,i)=>`${t}, ${e} no ${i}.`,noTarget:"Neviens ports šo vadu nepieņem.",connected:(t,e)=>`Savienots: ${t} un ${e}.`,notConnected:"Nav savienots."}});var Zb={};f(Zb,{default:()=>KM});var KM,Yb=h(()=>{KM={selection:t=>t===0?"Изборот е поништен.":t===1?"Избран е 1 елемент.":`Избрани елементи: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Преместено.":`Преместени елементи: ${t}.`,notMoved:"Не е преместено.",port:(t,e)=>`${t} на ${e}`,linkPort:t=>`Поврзи од ${t}`,wiring:(t,e)=>e===1?`Врска од ${t}. Ја прифаќа 1 порта. Со стрелките бирате, со Enter поврзувате, со Escape откажувате.`:`Врска од ${t}. Порти што ја прифаќаат: ${e}. Со стрелките бирате, со Enter поврзувате, со Escape откажувате.`,target:(t,e,i)=>`${t}, ${e} од ${i}.`,noTarget:"Ниту една порта не ја прифаќа оваа врска.",connected:(t,e)=>`${t} е поврзано со ${e}.`,notConnected:"Не е поврзано."}});var Jb={};f(Jb,{default:()=>GM});var GM,Xb=h(()=>{GM={selection:t=>t===0?"തിരഞ്ഞെടുപ്പ് നീക്കി.":t===1?"1 ഇനം തിരഞ്ഞെടുത്തു.":`തിരഞ്ഞെടുത്ത ഇനങ്ങൾ: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"നീക്കി.":`നീക്കിയ ഇനങ്ങൾ: ${t}.`,notMoved:"നീക്കിയില്ല.",port:(t,e)=>`${t} (${e})`,linkPort:t=>`ബന്ധിപ്പിക്കുക, ആരംഭം: ${t}`,wiring:(t,e)=>e===1?`വയർ ബന്ധിപ്പിക്കുന്നു, ആരംഭം: ${t}. 1 പോർട്ട് ഇത് സ്വീകരിക്കുന്നു. തിരഞ്ഞെടുക്കാൻ ആരോ കീകളും, ബന്ധിപ്പിക്കാൻ Enter-ഉം, റദ്ദാക്കാൻ Escape-ഉം അമർത്തുക.`:`വയർ ബന്ധിപ്പിക്കുന്നു, ആരംഭം: ${t}. ഇത് സ്വീകരിക്കുന്ന പോർട്ടുകൾ: ${e}. തിരഞ്ഞെടുക്കാൻ ആരോ കീകളും, ബന്ധിപ്പിക്കാൻ Enter-ഉം, റദ്ദാക്കാൻ Escape-ഉം അമർത്തുക.`,target:(t,e,i)=>`${t}, ${i} എണ്ണത്തിൽ ${e}.`,noTarget:"ഒരു പോർട്ടും ഈ വയർ സ്വീകരിക്കുന്നില്ല.",connected:(t,e)=>`${t}, ${e} എന്നിവ ബന്ധിപ്പിച്ചു.`,notConnected:"ബന്ധിപ്പിച്ചില്ല."}});var Qb={};f(Qb,{default:()=>ZM});var ZM,tv=h(()=>{ZM={selection:t=>t===0?"Сонголтыг цуцалсан.":t===1?"1 зүйл сонгосон.":`Сонгосон зүйлийн тоо: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Зөөсөн.":`Зөөсөн зүйлийн тоо: ${t}.`,notMoved:"Зөөгөөгүй.",port:(t,e)=>`${e}-ийн ${t}`,linkPort:t=>`${t}-оос холболт эхлүүлэх`,wiring:(t,e)=>e===1?`${t}-оос эхэлсэн утас. Хүлээн авах порт: 1. Сумтай товчоор сонгож, Enter-ээр холбож, Escape-ээр болиулна уу.`:`${t}-оос эхэлсэн утас. Хүлээн авах портын тоо: ${e}. Сумтай товчоор сонгож, Enter-ээр холбож, Escape-ээр болиулна уу.`,target:(t,e,i)=>`${t}, ${i}-ийн ${e}-р.`,noTarget:"Энэ утсыг хүлээн авах порт алга.",connected:(t,e)=>`${t}-г ${e}-тэй холбов.`,notConnected:"Холбоогүй."}});var ev={};f(ev,{default:()=>YM});var YM,iv=h(()=>{YM={selection:t=>t===0?"निवड काढली.":t===1?"1 आयटम निवडला.":`निवडलेले आयटम: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"हलवले.":`हलवलेले आयटम: ${t}.`,notMoved:"हलवले नाही.",port:(t,e)=>`${t} (${e})`,linkPort:t=>`${t} पासून जोडा`,wiring:(t,e)=>e===1?`${t} पासून वायर जोडली जात आहे. 1 पोर्ट ती स्वीकारतो. निवडण्यासाठी बाण कळा, जोडण्यासाठी Enter आणि रद्द करण्यासाठी Escape दाबा.`:`${t} पासून वायर जोडली जात आहे. ती स्वीकारणारे पोर्ट: ${e}. निवडण्यासाठी बाण कळा, जोडण्यासाठी Enter आणि रद्द करण्यासाठी Escape दाबा.`,target:(t,e,i)=>`${t}, ${i} पैकी ${e}.`,noTarget:"कोणताही पोर्ट ही वायर स्वीकारत नाही.",connected:(t,e)=>`${t} आणि ${e} जोडले गेले.`,notConnected:"जोडले गेले नाही."}});var ov={};f(ov,{default:()=>JM});var JM,sv=h(()=>{JM={selection:t=>t===0?"Pilihan dikosongkan.":t===1?"1 item dipilih.":`${t} item dipilih.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Dialihkan.":`${t} item dialihkan.`,notMoved:"Tidak dialihkan.",port:(t,e)=>`${t} pada ${e}`,linkPort:t=>`Sambung dari ${t}`,wiring:(t,e)=>e===1?`Wayar dari ${t}. 1 port boleh menerimanya. Kekunci anak panah memilih, Enter menyambung, Escape membatalkan.`:`Wayar dari ${t}. ${e} port boleh menerimanya. Kekunci anak panah memilih, Enter menyambung, Escape membatalkan.`,target:(t,e,i)=>`${t}, ${e} daripada ${i}.`,noTarget:"Tiada port yang menerima wayar ini.",connected:(t,e)=>`${t} disambungkan ke ${e}.`,notConnected:"Tidak disambungkan."}});var nv={};f(nv,{default:()=>XM});var XM,rv=h(()=>{XM={selection:t=>t===0?"L-għażla tneħħiet.":t===1?"1 element magħżul.":`Elementi magħżula: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Imċaqlaq.":`Elementi mċaqalqa: ${t}.`,notMoved:"Ma ċċaqlaqx.",port:(t,e)=>`${t} ta' ${e}`,linkPort:t=>`Qabbad minn ${t}`,wiring:(t,e)=>e===1?`Wajer minn ${t}. Port 1 jaċċettah. Il-vleġeġ jagħżlu, Enter iqabbad, Escape jikkanċella.`:`Wajer minn ${t}. Portijiet li jaċċettawh: ${e}. Il-vleġeġ jagħżlu, Enter iqabbad, Escape jikkanċella.`,target:(t,e,i)=>`${t}, ${e} minn ${i}.`,noTarget:"L-ebda port ma jaċċetta dan il-wajer.",connected:(t,e)=>`Qabbadt ${t} ma' ${e}.`,notConnected:"Ma qabbadx."}});var av={};f(av,{default:()=>QM});var QM,lv=h(()=>{QM={selection:t=>t===0?"ရွေးချယ်မှုကို ဖယ်ရှားလိုက်ပါပြီ။":t===1?"ပစ္စည်း ၁ ခု ရွေးထားပါသည်။":`ရွေးထားသော ပစ္စည်းအရေအတွက်- ${t}။`,moving:(t,e)=>`x ${t}၊ y ${e}။`,moved:t=>t===1?"ရွှေ့လိုက်ပါပြီ။":`ရွှေ့လိုက်သော ပစ္စည်းအရေအတွက်- ${t}။`,notMoved:"မရွှေ့ပါ။",port:(t,e)=>`${e} ၏ ${t}`,linkPort:t=>`${t} မှ ချိတ်ဆက်မှု စတင်ရန်`,wiring:(t,e)=>e===1?`${t} မှ ဝါယာကြိုး။ လက်ခံနိုင်သော ပို့တ်- ၁။ ရွေးရန် မြားခလုတ်များ၊ ချိတ်ရန် Enter၊ ပယ်ဖျက်ရန် Esc နှိပ်ပါ။`:`${t} မှ ဝါယာကြိုး။ လက်ခံနိုင်သော ပို့တ်အရေအတွက်- ${e}။ ရွေးရန် မြားခလုတ်များ၊ ချိတ်ရန် Enter၊ ပယ်ဖျက်ရန် Esc နှိပ်ပါ။`,target:(t,e,i)=>`${t}၊ ${i} ခုအနက် ${e}။`,noTarget:"ဤဝါယာကြိုးကို လက်ခံနိုင်သော ပို့တ် မရှိပါ။",connected:(t,e)=>`${t} ကို ${e} နှင့် ချိတ်ဆက်လိုက်ပါပြီ။`,notConnected:"မချိတ်ဆက်ရသေးပါ။"}});var cv={};f(cv,{default:()=>tO});var tO,dv=h(()=>{tO={selection:t=>t===0?"Valg opphevet.":t===1?"1 element valgt.":`${t} elementer valgt.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Flyttet.":`${t} elementer flyttet.`,notMoved:"Ikke flyttet.",port:(t,e)=>`${t} på ${e}`,linkPort:t=>`Koble fra ${t}`,wiring:(t,e)=>e===1?`Kobling fra ${t}. 1 port godtar den. Piltaster velger, Enter kobler, Escape avbryter.`:`Kobling fra ${t}. ${e} porter godtar den. Piltaster velger, Enter kobler, Escape avbryter.`,target:(t,e,i)=>`${t}, ${e} av ${i}.`,noTarget:"Ingen port godtar denne koblingen.",connected:(t,e)=>`Koblet ${t} til ${e}.`,notConnected:"Ikke koblet."}});var uv={};f(uv,{default:()=>eO});var eO,pv=h(()=>{eO={selection:t=>t===0?"चयन हटाइयो।":t===1?"1 वस्तु चयन गरियो।":`चयन गरिएका वस्तु: ${t}।`,moving:(t,e)=>`x ${t}, y ${e}।`,moved:t=>t===1?"सारियो।":`सारिएका वस्तु: ${t}।`,notMoved:"सारिएन।",port:(t,e)=>`${t} (${e})`,linkPort:t=>`${t} बाट जोड्नुहोस्`,wiring:(t,e)=>e===1?`${t} बाट तार जोडिँदै छ। 1 पोर्टले यसलाई स्वीकार गर्छ। छान्न तीर कुञ्जीहरू, जोड्न Enter र रद्द गर्न Escape थिच्नुहोस्।`:`${t} बाट तार जोडिँदै छ। यसलाई स्वीकार गर्ने पोर्ट: ${e}। छान्न तीर कुञ्जीहरू, जोड्न Enter र रद्द गर्न Escape थिच्नुहोस्।`,target:(t,e,i)=>`${t}, ${i} मध्ये ${e}।`,noTarget:"कुनै पनि पोर्टले यो तारलाई स्वीकार गर्दैन।",connected:(t,e)=>`${t} र ${e} जोडियो।`,notConnected:"जोडिएन।"}});var hv={};f(hv,{default:()=>iO});var iO,fv=h(()=>{iO={selection:t=>t===0?"Selectie opgeheven.":t===1?"1 item geselecteerd.":`${t} items geselecteerd.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Verplaatst.":`${t} items verplaatst.`,notMoved:"Niet verplaatst.",port:(t,e)=>`${t} van ${e}`,linkPort:t=>`Verbinden vanaf ${t}`,wiring:(t,e)=>e===1?`Verbinding vanaf ${t}. 1 poort accepteert deze. Pijltoetsen kiezen, Enter verbindt, Escape annuleert.`:`Verbinding vanaf ${t}. ${e} poorten accepteren deze. Pijltoetsen kiezen, Enter verbindt, Escape annuleert.`,target:(t,e,i)=>`${t}, ${e} van ${i}.`,noTarget:"Geen enkele poort accepteert deze verbinding.",connected:(t,e)=>`${t} verbonden met ${e}.`,notConnected:"Niet verbonden."}});var mv={};f(mv,{default:()=>oO});var oO,gv=h(()=>{oO={selection:t=>t===0?"Val oppheva.":t===1?"1 element valt.":`${t} element valde.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Flytta.":`${t} element flytta.`,notMoved:"Ikkje flytta.",port:(t,e)=>`${t} på ${e}`,linkPort:t=>`Kopla frå ${t}`,wiring:(t,e)=>e===1?`Kopling frå ${t}. 1 port godtek ho. Piltastar vel, Enter koplar, Escape avbryt.`:`Kopling frå ${t}. ${e} portar godtek ho. Piltastar vel, Enter koplar, Escape avbryt.`,target:(t,e,i)=>`${t}, ${e} av ${i}.`,noTarget:"Ingen port godtek denne koplinga.",connected:(t,e)=>`Kopla ${t} til ${e}.`,notConnected:"Ikkje kopla."}});var bv={};f(bv,{default:()=>sO});var sO,vv=h(()=>{sO={selection:t=>t===0?"Valg opphevet.":t===1?"1 element valgt.":`${t} elementer valgt.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Flyttet.":`${t} elementer flyttet.`,notMoved:"Ikke flyttet.",port:(t,e)=>`${t} på ${e}`,linkPort:t=>`Koble fra ${t}`,wiring:(t,e)=>e===1?`Kobling fra ${t}. 1 port godtar den. Piltaster velger, Enter kobler, Escape avbryter.`:`Kobling fra ${t}. ${e} porter godtar den. Piltaster velger, Enter kobler, Escape avbryter.`,target:(t,e,i)=>`${t}, ${e} av ${i}.`,noTarget:"Ingen port godtar denne koblingen.",connected:(t,e)=>`Koblet ${t} til ${e}.`,notConnected:"Ikke koblet."}});var yv={};f(yv,{default:()=>nO});var nO,$v=h(()=>{nO={selection:t=>t===0?"Filannoon haqameera.":t===1?"Wanti 1 filatameera.":`Wantoonni filataman: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Sochoosameera.":`Wantoonni sochoosaman: ${t}.`,notMoved:"Hin sochoosamne.",port:(t,e)=>`${t} kan ${e}`,linkPort:t=>`${t} irraa wal qabsiisi`,wiring:(t,e)=>e===1?`Wayirii ${t} irraa. Boorti 1 ni fudhata. Furtuuwwan xiyyaa ni filatu, Enter wal qabsiisa, Escape haqa.`:`Wayirii ${t} irraa. Boortiiwwan fudhatan: ${e}. Furtuuwwan xiyyaa ni filatu, Enter wal qabsiisa, Escape haqa.`,target:(t,e,i)=>`${t}, ${e} kan ${i}.`,noTarget:"Boortiin wayirii kana fudhatu hin jiru.",connected:(t,e)=>`${t} ${e} waliin wal qabsiifameera.`,notConnected:"Wal hin qabsiifamne."}});var wv={};f(wv,{default:()=>rO});var rO,kv=h(()=>{rO={selection:t=>t===0?"ଚୟନ ହଟାଯାଇଛି।":t===1?"1 ଆଇଟମ୍ ବଛାଯାଇଛି।":`ବଛାଯାଇଥିବା ଆଇଟମ୍: ${t}।`,moving:(t,e)=>`x ${t}, y ${e}।`,moved:t=>t===1?"ସରାଯାଇଛି।":`ସରାଯାଇଥିବା ଆଇଟମ୍: ${t}।`,notMoved:"ସରାଯାଇ ନାହିଁ।",port:(t,e)=>`${t} (${e})`,linkPort:t=>`${t} ରୁ ସଂଯୋଗ କରନ୍ତୁ`,wiring:(t,e)=>e===1?`${t} ରୁ ତାର ଯୋଡ଼ାଯାଉଛି। 1 ପୋର୍ଟ ଏହାକୁ ଗ୍ରହଣ କରେ। ବାଛିବାକୁ ତୀର କି, ସଂଯୋଗ କରିବାକୁ Enter ଏବଂ ବାତିଲ କରିବାକୁ Escape ଦବାନ୍ତୁ।`:`${t} ରୁ ତାର ଯୋଡ଼ାଯାଉଛି। ଏହାକୁ ଗ୍ରହଣ କରୁଥିବା ପୋର୍ଟ: ${e}। ବାଛିବାକୁ ତୀର କି, ସଂଯୋଗ କରିବାକୁ Enter ଏବଂ ବାତିଲ କରିବାକୁ Escape ଦବାନ୍ତୁ।`,target:(t,e,i)=>`${t}, ${i} ମଧ୍ୟରୁ ${e}।`,noTarget:"କୌଣସି ପୋର୍ଟ ଏହି ତାରକୁ ଗ୍ରହଣ କରେ ନାହିଁ।",connected:(t,e)=>`${t} ଏବଂ ${e} ସଂଯୁକ୍ତ ହୋଇଛି।`,notConnected:"ସଂଯୁକ୍ତ ହୋଇ ନାହିଁ।"}});var xv={};f(xv,{default:()=>aO});var aO,_v=h(()=>{aO={selection:t=>t===0?"ਚੋਣ ਹਟਾਈ ਗਈ।":t===1?"1 ਆਈਟਮ ਚੁਣੀ ਗਈ।":`ਚੁਣੀਆਂ ਆਈਟਮਾਂ: ${t}।`,moving:(t,e)=>`x ${t}, y ${e}।`,moved:t=>t===1?"ਹਿਲਾਇਆ ਗਿਆ।":`ਹਿਲਾਈਆਂ ਆਈਟਮਾਂ: ${t}।`,notMoved:"ਹਿਲਾਇਆ ਨਹੀਂ ਗਿਆ।",port:(t,e)=>`${t} (${e})`,linkPort:t=>`${t} ਤੋਂ ਜੋੜੋ`,wiring:(t,e)=>e===1?`${t} ਤੋਂ ਤਾਰ ਜੋੜੀ ਜਾ ਰਹੀ ਹੈ। 1 ਪੋਰਟ ਇਸ ਨੂੰ ਸਵੀਕਾਰ ਕਰਦਾ ਹੈ। ਚੁਣਨ ਲਈ ਤੀਰ ਕੁੰਜੀਆਂ, ਜੋੜਨ ਲਈ Enter ਅਤੇ ਰੱਦ ਕਰਨ ਲਈ Escape ਦਬਾਓ।`:`${t} ਤੋਂ ਤਾਰ ਜੋੜੀ ਜਾ ਰਹੀ ਹੈ। ਇਸ ਨੂੰ ਸਵੀਕਾਰ ਕਰਨ ਵਾਲੇ ਪੋਰਟ: ${e}। ਚੁਣਨ ਲਈ ਤੀਰ ਕੁੰਜੀਆਂ, ਜੋੜਨ ਲਈ Enter ਅਤੇ ਰੱਦ ਕਰਨ ਲਈ Escape ਦਬਾਓ।`,target:(t,e,i)=>`${t}, ${i} ਵਿੱਚੋਂ ${e}।`,noTarget:"ਕੋਈ ਵੀ ਪੋਰਟ ਇਸ ਤਾਰ ਨੂੰ ਸਵੀਕਾਰ ਨਹੀਂ ਕਰਦਾ।",connected:(t,e)=>`${t} ਅਤੇ ${e} ਜੋੜੇ ਗਏ।`,notConnected:"ਜੋੜਿਆ ਨਹੀਂ ਗਿਆ।"}});var Sv={};f(Sv,{default:()=>lO});var lO,Ev=h(()=>{lO={selection:t=>t===0?"Wyczyszczono zaznaczenie.":t===1?"Zaznaczono 1 element.":`Zaznaczone elementy: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Przeniesiono.":`Przeniesione elementy: ${t}.`,notMoved:"Nie przeniesiono.",port:(t,e)=>`${t} – ${e}`,linkPort:t=>`Rozpocznij połączenie od: ${t}`,wiring:(t,e)=>e===1?`Przewód od: ${t}. Akceptuje go 1 port. Strzałkami wybierz, klawiszem Enter połącz, klawiszem Escape anuluj.`:`Przewód od: ${t}. Porty, które go akceptują: ${e}. Strzałkami wybierz, klawiszem Enter połącz, klawiszem Escape anuluj.`,target:(t,e,i)=>`${t}, ${e} z ${i}.`,noTarget:"Żaden port nie akceptuje tego przewodu.",connected:(t,e)=>`Połączono: ${t} i ${e}.`,notConnected:"Nie połączono."}});var Av={};f(Av,{default:()=>cO});var cO,Tv=h(()=>{cO={selection:t=>t===0?"انتخاب لرې شو.":t===1?"۱ توکی وټاکل شو.":`ټاکل شوي توکي: ${t}.`,moving:(t,e)=>`x ${t}، y ${e}.`,moved:t=>t===1?"ولېږدول شو.":`لېږدول شوي توکي: ${t}.`,notMoved:"ونه لېږدول شو.",port:(t,e)=>`د ${e} ${t}`,linkPort:t=>`له ${t} نښلول`,wiring:(t,e)=>e===1?`له ${t} څخه تار. ۱ پورټ یې مني. د غشو کیلیدونه ټاکي، Enter نښلوي، Escape لغوه کوي.`:`له ${t} څخه تار. هغه پورټونه چې یې مني: ${e}. د غشو کیلیدونه ټاکي، Enter نښلوي، Escape لغوه کوي.`,target:(t,e,i)=>`${t}، ${i} څخه ${e}.`,noTarget:"هیڅ پورټ دا تار نه مني.",connected:(t,e)=>`${t} له ${e} سره ونښلول شو.`,notConnected:"ونه نښلول شو."}});var Cv={};f(Cv,{default:()=>dO});var dO,zv=h(()=>{dO={selection:t=>t===0?"Seleção limpa.":t===1?"1 item selecionado.":`Itens selecionados: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Movido.":`Itens movidos: ${t}.`,notMoved:"Não movido.",port:(t,e)=>`${t} de ${e}`,linkPort:t=>`Ligar a partir de ${t}`,wiring:(t,e)=>e===1?`Fio a partir de ${t}. 1 porta aceita-o. As setas escolhem, Enter liga, Esc cancela.`:`Fio a partir de ${t}. Portas que o aceitam: ${e}. As setas escolhem, Enter liga, Esc cancela.`,target:(t,e,i)=>`${t}, ${e} de ${i}.`,noTarget:"Nenhuma porta aceita este fio.",connected:(t,e)=>`${t} ligado a ${e}.`,notConnected:"Não ligado."}});var Mv={};f(Mv,{default:()=>uO});var uO,Ov=h(()=>{uO={selection:t=>t===0?"Seleção removida.":t===1?"1 item selecionado.":`Itens selecionados: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Movido.":`Itens movidos: ${t}.`,notMoved:"Não movido.",port:(t,e)=>`${t} de ${e}`,linkPort:t=>`Conectar a partir de ${t}`,wiring:(t,e)=>e===1?`Fio a partir de ${t}. 1 porta o aceita. As setas escolhem, Enter conecta, Esc cancela.`:`Fio a partir de ${t}. Portas que o aceitam: ${e}. As setas escolhem, Enter conecta, Esc cancela.`,target:(t,e,i)=>`${t}, ${e} de ${i}.`,noTarget:"Nenhuma porta aceita este fio.",connected:(t,e)=>`${t} conectado a ${e}.`,notConnected:"Não conectado."}});var Pv={};f(Pv,{default:()=>pO});var pO,Nv=h(()=>{pO={selection:t=>t===0?"Seleção limpa.":t===1?"1 item selecionado.":`Itens selecionados: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Movido.":`Itens movidos: ${t}.`,notMoved:"Não movido.",port:(t,e)=>`${t} de ${e}`,linkPort:t=>`Ligar a partir de ${t}`,wiring:(t,e)=>e===1?`Fio a partir de ${t}. 1 porta aceita-o. As setas escolhem, Enter liga, Esc cancela.`:`Fio a partir de ${t}. Portas que o aceitam: ${e}. As setas escolhem, Enter liga, Esc cancela.`,target:(t,e,i)=>`${t}, ${e} de ${i}.`,noTarget:"Nenhuma porta aceita este fio.",connected:(t,e)=>`${t} ligado a ${e}.`,notConnected:"Não ligado."}});var Lv={};f(Lv,{default:()=>hO});var hO,Iv=h(()=>{hO={selection:t=>t===0?"Selecția a fost anulată.":t===1?"1 element selectat.":`Elemente selectate: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Mutat.":`Elemente mutate: ${t}.`,notMoved:"Nemutat.",port:(t,e)=>`${t} – ${e}`,linkPort:t=>`Conectează de la: ${t}`,wiring:(t,e)=>e===1?`Fir de la: ${t}. Îl acceptă 1 port. Săgețile aleg, Enter conectează, Escape anulează.`:`Fir de la: ${t}. Porturi care îl acceptă: ${e}. Săgețile aleg, Enter conectează, Escape anulează.`,target:(t,e,i)=>`${t}, ${e} din ${i}.`,noTarget:"Niciun port nu acceptă acest fir.",connected:(t,e)=>`Conectat: ${t} cu ${e}.`,notConnected:"Neconectat."}});var Rv={};f(Rv,{default:()=>fO});var fO,Dv=h(()=>{fO={selection:t=>t===0?"Выбор отменён.":t===1?"Выбран 1 элемент.":`Выбрано элементов: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Перемещено.":`Перемещено элементов: ${t}.`,notMoved:"Не перемещено.",port:(t,e)=>`${t}: ${e}`,linkPort:t=>`Соединить от ${t}`,wiring:(t,e)=>e===1?`Соединение от «${t}». Его принимает 1 порт. Стрелки — выбор, Enter — соединить, Escape — отмена.`:`Соединение от «${t}». Портов, которые его принимают: ${e}. Стрелки — выбор, Enter — соединить, Escape — отмена.`,target:(t,e,i)=>`${t}, ${e} из ${i}.`,noTarget:"Ни один порт не принимает это соединение.",connected:(t,e)=>`«${t}» соединён с «${e}».`,notConnected:"Не соединено."}});var jv={};f(jv,{default:()=>mO});var mO,Fv=h(()=>{mO={selection:t=>t===0?"තේරීම ඉවත් කරන ලදී.":t===1?"අයිතම 1ක් තෝරන ලදී.":`තෝරාගත් අයිතම: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"ගෙන යන ලදී.":`ගෙන ගිය අයිතම: ${t}.`,notMoved:"ගෙන ගියේ නැත.",port:(t,e)=>`${t} (${e})`,linkPort:t=>`${t} සිට සම්බන්ධ කරන්න`,wiring:(t,e)=>e===1?`${t} සිට වයරය සම්බන්ධ කරමින්. පෝට් 1ක් එය පිළිගනී. තේරීමට ඊතල යතුරු, සම්බන්ධ කිරීමට Enter, අවලංගු කිරීමට Escape ඔබන්න.`:`${t} සිට වයරය සම්බන්ධ කරමින්. එය පිළිගන්නා පෝට්: ${e}. තේරීමට ඊතල යතුරු, සම්බන්ධ කිරීමට Enter, අවලංගු කිරීමට Escape ඔබන්න.`,target:(t,e,i)=>`${t}, ${i} න් ${e}.`,noTarget:"කිසිම පෝට් එකක් මෙම වයරය පිළිගන්නේ නැත.",connected:(t,e)=>`${t} සහ ${e} සම්බන්ධ කරන ලදී.`,notConnected:"සම්බන්ධ කළේ නැත."}});var Bv={};f(Bv,{default:()=>gO});var gO,Hv=h(()=>{gO={selection:t=>t===0?"Výber bol zrušený.":t===1?"Vybratá 1 položka.":`Vybraté položky: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Presunuté.":`Presunuté položky: ${t}.`,notMoved:"Nepresunuté.",port:(t,e)=>`${t} – ${e}`,linkPort:t=>`Prepojiť z: ${t}`,wiring:(t,e)=>e===1?`Vodič z: ${t}. Prijíma ho 1 port. Šípkami vyberte, klávesom Enter prepojte, klávesom Escape zrušte.`:`Vodič z: ${t}. Porty, ktoré ho prijímajú: ${e}. Šípkami vyberte, klávesom Enter prepojte, klávesom Escape zrušte.`,target:(t,e,i)=>`${t}, ${e} z ${i}.`,noTarget:"Žiadny port tento vodič neprijíma.",connected:(t,e)=>`Prepojené: ${t} a ${e}.`,notConnected:"Neprepojené."}});var Wv={};f(Wv,{default:()=>bO});var bO,qv=h(()=>{bO={selection:t=>t===0?"Izbor je preklican.":t===1?"Izbran 1 element.":`Izbrani elementi: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Premaknjeno.":`Premaknjeni elementi: ${t}.`,notMoved:"Ni premaknjeno.",port:(t,e)=>`${t} – ${e}`,linkPort:t=>`Poveži iz: ${t}`,wiring:(t,e)=>e===1?`Žica iz: ${t}. Sprejme jo 1 priključek. S puščičnimi tipkami izberite, s tipko Enter povežite, s tipko Escape prekličite.`:`Žica iz: ${t}. Priključki, ki jo sprejmejo: ${e}. S puščičnimi tipkami izberite, s tipko Enter povežite, s tipko Escape prekličite.`,target:(t,e,i)=>`${t}, ${e} od ${i}.`,noTarget:"Nobeden priključek te žice ne sprejme.",connected:(t,e)=>`Povezano: ${t} in ${e}.`,notConnected:"Ni povezano."}});var Vv={};f(Vv,{default:()=>vO});var vO,Uv=h(()=>{vO={selection:t=>t===0?"Doorashada waa la tirtiray.":t===1?"1 shay ayaa la doortay.":`Shayada la doortay: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Waa la dhaqaajiyay.":`Shayada la dhaqaajiyay: ${t}.`,notMoved:"Lama dhaqaajin.",port:(t,e)=>`${t} ee ${e}`,linkPort:t=>`Ka xir ${t}`,wiring:(t,e)=>e===1?`Silig ka bilaabma ${t}. 1 deked ayaa aqbalaysa. Fallaadhuhu waa la doortaa, Enter wuu xiraa, Escape wuu joojiyaa.`:`Silig ka bilaabma ${t}. Dekedaha aqbalaya: ${e}. Fallaadhuhu waa la doortaa, Enter wuu xiraa, Escape wuu joojiyaa.`,target:(t,e,i)=>`${t}, ${e} ee ${i}.`,noTarget:"Dekedna ma aqbalayso siligan.",connected:(t,e)=>`${t} waxaa lagu xiray ${e}.`,notConnected:"Lama xirin."}});var Kv={};f(Kv,{default:()=>yO});var yO,Gv=h(()=>{yO={selection:t=>t===0?"Zgjedhja u pastrua.":t===1?"1 element i zgjedhur.":`Elemente të zgjedhura: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Lëvizur.":`Elemente të lëvizura: ${t}.`,notMoved:"Pa lëvizur.",port:(t,e)=>`${t} – ${e}`,linkPort:t=>`Lidh nga: ${t}`,wiring:(t,e)=>e===1?`Tel nga: ${t}. E pranon 1 portë. Shigjetat zgjedhin, Enter lidh, Escape anulon.`:`Tel nga: ${t}. Portat që e pranojnë: ${e}. Shigjetat zgjedhin, Enter lidh, Escape anulon.`,target:(t,e,i)=>`${t}, ${e} nga ${i}.`,noTarget:"Asnjë portë nuk e pranon këtë tel.",connected:(t,e)=>`Lidhur: ${t} me ${e}.`,notConnected:"Pa lidhur."}});var Zv={};f(Zv,{default:()=>$O});var $O,Yv=h(()=>{$O={selection:t=>t===0?"Избор је поништен.":t===1?"Изабран је 1 елемент.":`Изабрани елементи: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Премештено.":`Премештени елементи: ${t}.`,notMoved:"Није премештено.",port:(t,e)=>`${t} на ${e}`,linkPort:t=>`Повежи од ${t}`,wiring:(t,e)=>e===1?`Веза од ${t}. Прихвата је 1 прикључак. Стрелицама бирате, тастером Enter повезујете, тастером Escape одустајете.`:`Веза од ${t}. Прикључци који је прихватају: ${e}. Стрелицама бирате, тастером Enter повезујете, тастером Escape одустајете.`,target:(t,e,i)=>`${t}, ${e} од ${i}.`,noTarget:"Ниједан прикључак не прихвата ову везу.",connected:(t,e)=>`${t} је повезано са ${e}.`,notConnected:"Није повезано."}});var Jv={};f(Jv,{default:()=>wO});var wO,Xv=h(()=>{wO={selection:t=>t===0?"Избор је поништен.":t===1?"Изабран је 1 елемент.":`Изабрани елементи: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Премештено.":`Премештени елементи: ${t}.`,notMoved:"Није премештено.",port:(t,e)=>`${t} на ${e}`,linkPort:t=>`Повежи од ${t}`,wiring:(t,e)=>e===1?`Веза од ${t}. Прихвата је 1 прикључак. Стрелицама бирате, тастером Enter повезујете, тастером Escape одустајете.`:`Веза од ${t}. Прикључци који је прихватају: ${e}. Стрелицама бирате, тастером Enter повезујете, тастером Escape одустајете.`,target:(t,e,i)=>`${t}, ${e} од ${i}.`,noTarget:"Ниједан прикључак не прихвата ову везу.",connected:(t,e)=>`${t} је повезано са ${e}.`,notConnected:"Није повезано."}});var Qv={};f(Qv,{default:()=>kO});var kO,t0=h(()=>{kO={selection:t=>t===0?"Izbor je poništen.":t===1?"Izabran je 1 element.":`Izabrani elementi: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Premešteno.":`Premešteni elementi: ${t}.`,notMoved:"Nije premešteno.",port:(t,e)=>`${t} na ${e}`,linkPort:t=>`Poveži od ${t}`,wiring:(t,e)=>e===1?`Veza od ${t}. Prihvata je 1 priključak. Strelicama birate, tasterom Enter povezujete, tasterom Escape odustajete.`:`Veza od ${t}. Priključci koji je prihvataju: ${e}. Strelicama birate, tasterom Enter povezujete, tasterom Escape odustajete.`,target:(t,e,i)=>`${t}, ${e} od ${i}.`,noTarget:"Nijedan priključak ne prihvata ovu vezu.",connected:(t,e)=>`${t} je povezano sa ${e}.`,notConnected:"Nije povezano."}});var e0={};f(e0,{default:()=>xO});var xO,i0=h(()=>{xO={selection:t=>t===0?"Izbor je poništen.":t===1?"Izabran je 1 element.":`Izabrani elementi: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Premješteno.":`Premješteni elementi: ${t}.`,notMoved:"Nije premješteno.",port:(t,e)=>`${t} na ${e}`,linkPort:t=>`Poveži od ${t}`,wiring:(t,e)=>e===1?`Veza od ${t}. Prihvata je 1 priključak. Strelicama birate, tasterom Enter povezujete, tasterom Escape odustajete.`:`Veza od ${t}. Priključci koji je prihvataju: ${e}. Strelicama birate, tasterom Enter povezujete, tasterom Escape odustajete.`,target:(t,e,i)=>`${t}, ${e} od ${i}.`,noTarget:"Nijedan priključak ne prihvata ovu vezu.",connected:(t,e)=>`${t} je povezano sa ${e}.`,notConnected:"Nije povezano."}});var o0={};f(o0,{default:()=>_O});var _O,s0=h(()=>{_O={selection:t=>t===0?"Избор је поништен.":t===1?"Изабран је 1 елемент.":`Изабрани елементи: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Премјештено.":`Премјештени елементи: ${t}.`,notMoved:"Није премјештено.",port:(t,e)=>`${t} на ${e}`,linkPort:t=>`Повежи од ${t}`,wiring:(t,e)=>e===1?`Веза од ${t}. Прихвата је 1 прикључак. Стрелицама бирате, тастером Enter повезујете, тастером Escape одустајете.`:`Веза од ${t}. Прикључци који је прихватају: ${e}. Стрелицама бирате, тастером Enter повезујете, тастером Escape одустајете.`,target:(t,e,i)=>`${t}, ${e} од ${i}.`,noTarget:"Ниједан прикључак не прихвата ову везу.",connected:(t,e)=>`${t} је повезано са ${e}.`,notConnected:"Није повезано."}});var n0={};f(n0,{default:()=>SO});var SO,r0=h(()=>{SO={selection:t=>t===0?"Markeringen har tagits bort.":t===1?"1 objekt valt.":`${t} objekt valda.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Flyttat.":`${t} objekt flyttade.`,notMoved:"Inte flyttat.",port:(t,e)=>`${t} på ${e}`,linkPort:t=>`Anslut från ${t}`,wiring:(t,e)=>e===1?`Ledning från ${t}. 1 port godtar den. Piltangenterna väljer, Retur ansluter, Escape avbryter.`:`Ledning från ${t}. ${e} portar godtar den. Piltangenterna väljer, Retur ansluter, Escape avbryter.`,target:(t,e,i)=>`${t}, ${e} av ${i}.`,noTarget:"Ingen port godtar den här ledningen.",connected:(t,e)=>`Anslöt ${t} till ${e}.`,notConnected:"Inte ansluten."}});var a0={};f(a0,{default:()=>EO});var EO,l0=h(()=>{EO={selection:t=>t===0?"Uteuzi umeondolewa.":t===1?"Kipengee 1 kimechaguliwa.":`Vipengee vilivyochaguliwa: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Imehamishwa.":`Vipengee vilivyohamishwa: ${t}.`,notMoved:"Haikuhamishwa.",port:(t,e)=>`${t} ya ${e}`,linkPort:t=>`Unganisha kutoka ${t}`,wiring:(t,e)=>e===1?`Waya kutoka ${t}. Mlango 1 unaikubali. Vitufe vya mshale huchagua, Enter huunganisha, Escape hughairi.`:`Waya kutoka ${t}. Milango inayoikubali: ${e}. Vitufe vya mshale huchagua, Enter huunganisha, Escape hughairi.`,target:(t,e,i)=>`${t}, ${e} kati ya ${i}.`,noTarget:"Hakuna mlango unaokubali waya huu.",connected:(t,e)=>`${t} imeunganishwa na ${e}.`,notConnected:"Haikuunganishwa."}});var c0={};f(c0,{default:()=>AO});var AO,d0=h(()=>{AO={selection:t=>t===0?"தேர்வு நீக்கப்பட்டது.":t===1?"1 உருப்படி தேர்ந்தெடுக்கப்பட்டது.":`தேர்ந்தெடுக்கப்பட்ட உருப்படிகள்: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"நகர்த்தப்பட்டது.":`நகர்த்தப்பட்ட உருப்படிகள்: ${t}.`,notMoved:"நகர்த்தப்படவில்லை.",port:(t,e)=>`${t} (${e})`,linkPort:t=>`${t} இலிருந்து இணைக்கவும்`,wiring:(t,e)=>e===1?`${t} இலிருந்து கம்பி இணைக்கப்படுகிறது. 1 போர்ட் இதை ஏற்கிறது. தேர்ந்தெடுக்க அம்புக்குறி விசைகளையும், இணைக்க Enter-ஐயும், ரத்துசெய்ய Escape-ஐயும் அழுத்தவும்.`:`${t} இலிருந்து கம்பி இணைக்கப்படுகிறது. இதை ஏற்கும் போர்ட்கள்: ${e}. தேர்ந்தெடுக்க அம்புக்குறி விசைகளையும், இணைக்க Enter-ஐயும், ரத்துசெய்ய Escape-ஐயும் அழுத்தவும்.`,target:(t,e,i)=>`${t}, ${i} இல் ${e}.`,noTarget:"எந்தப் போர்ட்டும் இந்தக் கம்பியை ஏற்காது.",connected:(t,e)=>`${t} மற்றும் ${e} இணைக்கப்பட்டன.`,notConnected:"இணைக்கப்படவில்லை."}});var u0={};f(u0,{default:()=>TO});var TO,p0=h(()=>{TO={selection:t=>t===0?"ఎంపిక తీసివేయబడింది.":t===1?"1 అంశం ఎంచుకోబడింది.":`ఎంచుకున్న అంశాలు: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"తరలించబడింది.":`తరలించిన అంశాలు: ${t}.`,notMoved:"తరలించలేదు.",port:(t,e)=>`${t} (${e})`,linkPort:t=>`${t} నుండి కలపండి`,wiring:(t,e)=>e===1?`${t} నుండి వైర్ కలుపుతున్నారు. 1 పోర్ట్ దీన్ని అంగీకరిస్తుంది. ఎంచుకోవడానికి బాణం కీలు, కలపడానికి Enter, రద్దు చేయడానికి Escape నొక్కండి.`:`${t} నుండి వైర్ కలుపుతున్నారు. దీన్ని అంగీకరించే పోర్ట్‌లు: ${e}. ఎంచుకోవడానికి బాణం కీలు, కలపడానికి Enter, రద్దు చేయడానికి Escape నొక్కండి.`,target:(t,e,i)=>`${t}, ${i} లో ${e}.`,noTarget:"ఏ పోర్ట్ ఈ వైర్‌ను అంగీకరించదు.",connected:(t,e)=>`${t}, ${e} కలపబడ్డాయి.`,notConnected:"కలపబడలేదు."}});var h0={};f(h0,{default:()=>CO});var CO,f0=h(()=>{CO={selection:t=>t===0?"Интихоб бекор карда шуд.":t===1?"1 унсур интихоб шуд.":`Шумораи унсурҳои интихобшуда: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Ҷойивазкунӣ шуд.":`Шумораи унсурҳои ҷойивазкардашуда: ${t}.`,notMoved:"Ҷойивазкунӣ нашуд.",port:(t,e)=>`${e}: ${t}`,linkPort:t=>`Оғози пайвастшавӣ аз ${t}`,wiring:(t,e)=>e===1?`Оғози пайвастшавӣ: ${t}. 1 порт қабул мекунад. Барои интихоб тугмаҳои тирча, барои пайваст кардан Enter, барои бекор кардан Escape.`:`Оғози пайвастшавӣ: ${t}. Шумораи портҳои қабулкунанда: ${e}. Барои интихоб тугмаҳои тирча, барои пайваст кардан Enter, барои бекор кардан Escape.`,target:(t,e,i)=>`${t}, ${e} аз ${i}.`,noTarget:"Ягон порт ин пайвастшавиро қабул намекунад.",connected:(t,e)=>`Пайваст шуд: ${t} ва ${e}.`,notConnected:"Пайваст нашуд."}});var m0={};f(m0,{default:()=>zO});var zO,g0=h(()=>{zO={selection:t=>t===0?"ล้างการเลือกแล้ว":t===1?"เลือก 1 รายการแล้ว":`จำนวนรายการที่เลือก: ${t}`,moving:(t,e)=>`x ${t} y ${e}`,moved:t=>t===1?"ย้ายแล้ว":`จำนวนรายการที่ย้าย: ${t}`,notMoved:"ไม่ได้ย้าย",port:(t,e)=>`${t} ของ ${e}`,linkPort:t=>`เริ่มเชื่อมต่อจาก ${t}`,wiring:(t,e)=>e===1?`สายจาก ${t} พอร์ตที่รับได้: 1 ใช้ปุ่มลูกศรเพื่อเลือก กด Enter เพื่อเชื่อมต่อ กด Esc เพื่อยกเลิก`:`สายจาก ${t} จำนวนพอร์ตที่รับได้: ${e} ใช้ปุ่มลูกศรเพื่อเลือก กด Enter เพื่อเชื่อมต่อ กด Esc เพื่อยกเลิก`,target:(t,e,i)=>`${t} ที่ ${e} จาก ${i}`,noTarget:"ไม่มีพอร์ตที่รับสายนี้",connected:(t,e)=>`เชื่อมต่อ ${t} กับ ${e} แล้ว`,notConnected:"ไม่ได้เชื่อมต่อ"}});var b0={};f(b0,{default:()=>MO});var MO,v0=h(()=>{MO={selection:t=>t===0?"ምርጫ ተሰሪዙ።":t===1?"1 ኣሃዱ ተመሪጹ።":`ዝተመርጹ ኣሃዱታት፦ ${t}።`,moving:(t,e)=>`x ${t}፣ y ${e}።`,moved:t=>t===1?"ተሰጋጊሩ።":`ዝተሰጋገሩ ኣሃዱታት፦ ${t}።`,notMoved:"ኣይተሰጋገረን።",port:(t,e)=>`${t} ናይ ${e}`,linkPort:t=>`ካብ ${t} ኣተሓሕዝ`,wiring:(t,e)=>e===1?`ካብ ${t} ዝጅምር ገመድ። 1 ወደብ ይቕበሎ። ምልክታት ቀስቲ የምርጽ፣ Enter የተሓሕዝ፣ Escape የሰርዝ።`:`ካብ ${t} ዝጅምር ገመድ። ዝቕበልዎ ወደባት፦ ${e}። ምልክታት ቀስቲ የምርጽ፣ Enter የተሓሕዝ፣ Escape የሰርዝ።`,target:(t,e,i)=>`${t}፣ ${e} ካብ ${i}።`,noTarget:"እዚ ገመድ ዝቕበል ወደብ የለን።",connected:(t,e)=>`${t} ምስ ${e} ተተሓሒዙ።`,notConnected:"ኣይተተሓሓዘን።"}});var y0={};f(y0,{default:()=>OO});var OO,$0=h(()=>{OO={selection:t=>t===0?"Saýlaw aýryldy.":t===1?"1 element saýlandy.":`Saýlanan elementleriň sany: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Süýşürildi.":`Süýşürilen elementleriň sany: ${t}.`,notMoved:"Süýşürilmedi.",port:(t,e)=>`${e}: ${t}`,linkPort:t=>`Baglanyşygy şu ýerden başla: ${t}`,wiring:(t,e)=>e===1?`Baglanyşygyň başy: ${t}. 1 port kabul edýär. Saýlamak üçin ok düwmeleri, baglamak üçin Enter, ýatyrmak üçin Escape.`:`Baglanyşygyň başy: ${t}. Kabul edýän portlaryň sany: ${e}. Saýlamak üçin ok düwmeleri, baglamak üçin Enter, ýatyrmak üçin Escape.`,target:(t,e,i)=>`${t}, ${e} / ${i}.`,noTarget:"Hiç bir port bu baglanyşygy kabul etmeýär.",connected:(t,e)=>`Baglandy: ${t} we ${e}.`,notConnected:"Baglanmady."}});var w0={};f(w0,{default:()=>PO});var PO,k0=h(()=>{PO={selection:t=>t===0?"Ol makim i rausim.":t===1?"1 samting i makim.":`Namba bilong ol samting i makim: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"I muv pinis.":`Namba bilong ol samting i muv: ${t}.`,notMoved:"I no muv.",port:(t,e)=>`${t} bilong ${e}`,linkPort:t=>`Pas stat long ${t}`,wiring:(t,e)=>e===1?`Waia stat long ${t}. 1 port i kisim. Arrow key i makim, Enter i pasim, Escape i rausim.`:`Waia stat long ${t}. Namba bilong ol port i kisim: ${e}. Arrow key i makim, Enter i pasim, Escape i rausim.`,target:(t,e,i)=>`${t}, ${e} long ${i}.`,noTarget:"I no gat port i kisim dispela waia.",connected:(t,e)=>`Yu pasim ${t} long ${e}.`,notConnected:"I no pas."}});var x0={};f(x0,{default:()=>NO});var NO,_0=h(()=>{NO={selection:t=>t===0?"Seçim kaldırıldı.":t===1?"1 öğe seçildi.":`Seçilen öğe sayısı: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Taşındı.":`Taşınan öğe sayısı: ${t}.`,notMoved:"Taşınmadı.",port:(t,e)=>`${e}: ${t}`,linkPort:t=>`Bağlantıyı şuradan başlat: ${t}`,wiring:(t,e)=>e===1?`Bağlantı başlangıcı: ${t}. 1 bağlantı noktası kabul ediyor. Seçmek için ok tuşları, bağlamak için Enter, iptal etmek için Escape.`:`Bağlantı başlangıcı: ${t}. Kabul eden bağlantı noktası sayısı: ${e}. Seçmek için ok tuşları, bağlamak için Enter, iptal etmek için Escape.`,target:(t,e,i)=>`${t}, ${e} / ${i}.`,noTarget:"Hiçbir bağlantı noktası bu bağlantıyı kabul etmiyor.",connected:(t,e)=>`Bağlandı: ${t} ve ${e}.`,notConnected:"Bağlanmadı."}});var S0={};f(S0,{default:()=>LO});var LO,E0=h(()=>{LO={selection:t=>t===0?"Вибір скасовано.":t===1?"Вибрано 1 елемент.":`Вибрано елементів: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Переміщено.":`Переміщено елементів: ${t}.`,notMoved:"Не переміщено.",port:(t,e)=>`${t}: ${e}`,linkPort:t=>`З’єднати від ${t}`,wiring:(t,e)=>e===1?`З’єднання від «${t}». Його приймає 1 порт. Стрілки — вибір, Enter — з’єднати, Escape — скасувати.`:`З’єднання від «${t}». Портів, які його приймають: ${e}. Стрілки — вибір, Enter — з’єднати, Escape — скасувати.`,target:(t,e,i)=>`${t}, ${e} з ${i}.`,noTarget:"Жоден порт не приймає це з’єднання.",connected:(t,e)=>`«${t}» з’єднано з «${e}».`,notConnected:"Не з’єднано."}});var A0={};f(A0,{default:()=>IO});var IO,T0=h(()=>{IO={selection:t=>t===0?"انتخاب ختم کر دیا گیا۔":t===1?"1 آئٹم منتخب۔":`منتخب آئٹمز: ${t}۔`,moving:(t,e)=>`x ${t}، y ${e}۔`,moved:t=>t===1?"منتقل کر دیا گیا۔":`منتقل کیے گئے آئٹمز: ${t}۔`,notMoved:"منتقل نہیں کیا گیا۔",port:(t,e)=>`${e} کا ${t}`,linkPort:t=>`${t} سے جوڑیں`,wiring:(t,e)=>e===1?`${t} سے تار۔ 1 پورٹ اسے قبول کرتا ہے۔ منتخب کرنے کے لیے تیر والے بٹن، جوڑنے کے لیے Enter، منسوخ کرنے کے لیے Escape۔`:`${t} سے تار۔ اسے قبول کرنے والے پورٹس: ${e}۔ منتخب کرنے کے لیے تیر والے بٹن، جوڑنے کے لیے Enter، منسوخ کرنے کے لیے Escape۔`,target:(t,e,i)=>`${t}، ${e} از ${i}۔`,noTarget:"کوئی پورٹ اس تار کو قبول نہیں کرتا۔",connected:(t,e)=>`${t} کو ${e} سے جوڑ دیا گیا۔`,notConnected:"جوڑا نہیں گیا۔"}});var C0={};f(C0,{default:()=>RO});var RO,z0=h(()=>{RO={selection:t=>t===0?"Tanlov bekor qilindi.":t===1?"1 ta element tanlandi.":`Tanlangan elementlar soni: ${t}.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Ko‘chirildi.":`Ko‘chirilgan elementlar soni: ${t}.`,notMoved:"Ko‘chirilmadi.",port:(t,e)=>`${e}: ${t}`,linkPort:t=>`Ulanishni shu yerdan boshlash: ${t}`,wiring:(t,e)=>e===1?`Ulanish boshi: ${t}. 1 ta port qabul qiladi. Tanlash uchun strelka tugmalari, ulash uchun Enter, bekor qilish uchun Escape.`:`Ulanish boshi: ${t}. Qabul qiladigan portlar soni: ${e}. Tanlash uchun strelka tugmalari, ulash uchun Enter, bekor qilish uchun Escape.`,target:(t,e,i)=>`${t}, ${e} / ${i}.`,noTarget:"Hech bir port bu ulanishni qabul qilmaydi.",connected:(t,e)=>`Ulandi: ${t} va ${e}.`,notConnected:"Ulanmadi."}});var M0={};f(M0,{default:()=>DO});var DO,O0=h(()=>{DO={selection:t=>t===0?"Đã bỏ chọn.":t===1?"Đã chọn 1 mục.":`Đã chọn ${t} mục.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Đã di chuyển.":`Đã di chuyển ${t} mục.`,notMoved:"Không di chuyển.",port:(t,e)=>`${t} của ${e}`,linkPort:t=>`Nối từ ${t}`,wiring:(t,e)=>e===1?`Dây nối từ ${t}. 1 cổng có thể nhận dây này. Phím mũi tên để chọn, Enter để nối, Escape để hủy.`:`Dây nối từ ${t}. ${e} cổng có thể nhận dây này. Phím mũi tên để chọn, Enter để nối, Escape để hủy.`,target:(t,e,i)=>`${t}, ${e} trên ${i}.`,noTarget:"Không có cổng nào nhận dây này.",connected:(t,e)=>`Đã nối ${t} với ${e}.`,notConnected:"Chưa nối."}});var P0={};f(P0,{default:()=>jO});var jO,N0=h(()=>{jO={selection:t=>t===0?"已经取消选取。":t===1?"已经拣咗 1 项。":`已经拣咗嘅项目数量：${t}。`,moving:(t,e)=>`x ${t}，y ${e}。`,moved:t=>t===1?"已经移动。":`已经移动嘅项目数量：${t}。`,notMoved:"冇移动。",port:(t,e)=>`${e}嘅${t}`,linkPort:t=>`由${t}开始连线`,wiring:(t,e)=>e===1?`由${t}开始连线。可以接受呢条线嘅接口数量：1。用方向键拣，㩒 Enter 连接，㩒 Esc 取消。`:`由${t}开始连线。可以接受呢条线嘅接口数量：${e}。用方向键拣，㩒 Enter 连接，㩒 Esc 取消。`,target:(t,e,i)=>`${t}，第 ${e} 个，共 ${i} 个。`,noTarget:"冇接口可以接受呢条线。",connected:(t,e)=>`已经将${t}连接咗去${e}。`,notConnected:"未连接。"}});var L0={};f(L0,{default:()=>FO});var FO,I0=h(()=>{FO={selection:t=>t===0?"已經取消選取。":t===1?"已經揀咗 1 項。":`已經揀咗嘅項目數量：${t}。`,moving:(t,e)=>`x ${t}，y ${e}。`,moved:t=>t===1?"已經移動。":`已經移動嘅項目數量：${t}。`,notMoved:"冇移動。",port:(t,e)=>`${e}嘅${t}`,linkPort:t=>`由${t}開始連線`,wiring:(t,e)=>e===1?`由${t}開始連線。可以接受呢條線嘅接口數量：1。用方向鍵揀，㩒 Enter 連接，㩒 Esc 取消。`:`由${t}開始連線。可以接受呢條線嘅接口數量：${e}。用方向鍵揀，㩒 Enter 連接，㩒 Esc 取消。`,target:(t,e,i)=>`${t}，第 ${e} 個，共 ${i} 個。`,noTarget:"冇接口可以接受呢條線。",connected:(t,e)=>`已經將${t}連接咗去${e}。`,notConnected:"未連接。"}});var R0={};f(R0,{default:()=>BO});var BO,D0=h(()=>{BO={selection:t=>t===0?"已取消选择。":t===1?"已选中 1 项。":`已选中项目数：${t}。`,moving:(t,e)=>`x ${t}，y ${e}。`,moved:t=>t===1?"已移动。":`已移动项目数：${t}。`,notMoved:"未移动。",port:(t,e)=>`${e}的${t}`,linkPort:t=>`从${t}开始连线`,wiring:(t,e)=>e===1?`从${t}开始连线。可接受此连线的端口数：1。使用方向键选择，按 Enter 连接，按 Esc 取消。`:`从${t}开始连线。可接受此连线的端口数：${e}。使用方向键选择，按 Enter 连接，按 Esc 取消。`,target:(t,e,i)=>`${t}，第 ${e} 个，共 ${i} 个。`,noTarget:"没有端口可接受此连线。",connected:(t,e)=>`已将${t}连接到${e}。`,notConnected:"未连接。"}});var j0={};f(j0,{default:()=>HO});var HO,F0=h(()=>{HO={selection:t=>t===0?"已取消选择。":t===1?"已选中 1 项。":`已选中项目数：${t}。`,moving:(t,e)=>`x ${t}，y ${e}。`,moved:t=>t===1?"已移动。":`已移动项目数：${t}。`,notMoved:"未移动。",port:(t,e)=>`${e}的${t}`,linkPort:t=>`从${t}开始连线`,wiring:(t,e)=>e===1?`从${t}开始连线。可接受此连线的端口数：1。使用方向键选择，按 Enter 连接，按 Esc 取消。`:`从${t}开始连线。可接受此连线的端口数：${e}。使用方向键选择，按 Enter 连接，按 Esc 取消。`,target:(t,e,i)=>`${t}，第 ${e} 个，共 ${i} 个。`,noTarget:"没有端口可接受此连线。",connected:(t,e)=>`已将${t}连接到${e}。`,notConnected:"未连接。"}});var B0={};f(B0,{default:()=>WO});var WO,H0=h(()=>{WO={selection:t=>t===0?"已取消選取。":t===1?"已選取 1 個項目。":`已選取項目數：${t}。`,moving:(t,e)=>`x ${t}，y ${e}。`,moved:t=>t===1?"已移動。":`已移動項目數：${t}。`,notMoved:"未移動。",port:(t,e)=>`${e}的${t}`,linkPort:t=>`從${t}開始連線`,wiring:(t,e)=>e===1?`從${t}開始連線。可接受此連線的連接埠數：1。使用方向鍵選擇，按 Enter 連線，按 Esc 取消。`:`從${t}開始連線。可接受此連線的連接埠數：${e}。使用方向鍵選擇，按 Enter 連線，按 Esc 取消。`,target:(t,e,i)=>`${t}，第 ${e} 個，共 ${i} 個。`,noTarget:"沒有連接埠可接受此連線。",connected:(t,e)=>`已將${t}連線到${e}。`,notConnected:"未連線。"}});var fy={};f(fy,{default:()=>vP});var vP,my=h(()=>{vP={viewport:"Aansig",zoomOut:"Zoem uit",zoomIn:"Zoem in",percent:t=>`${t}%`,reset:t=>`Zoem ${t}%. Stel terug na 100%`,fit:"Pas by aansig"}});var gy={};f(gy,{default:()=>yP});var yP,by=h(()=>{yP={viewport:"Aansig",zoomOut:"Zoem uit",zoomIn:"Zoem in",percent:t=>`${t}%`,reset:t=>`Zoem ${t}%. Stel terug na 100%`,fit:"Pas by aansig"}});var vy={};f(vy,{default:()=>$P});var $P,yy=h(()=>{$P={viewport:"እይታ",zoomOut:"አሳንስ",zoomIn:"አጉላ",percent:t=>`${t}%`,reset:t=>`ማጉላት ${t}%። ወደ 100% መልስ`,fit:"ከእይታ ጋር አስማማ"}});var $y={};f($y,{default:()=>wP});var wP,wy=h(()=>{wP={viewport:"منطقة العرض",zoomOut:"تصغير",zoomIn:"تكبير",percent:t=>`${t}%`,reset:t=>`التكبير ${t}%. إعادة الضبط إلى 100%`,fit:"ملاءمة العرض"}});var ky={};f(ky,{default:()=>kP});var kP,xy=h(()=>{kP={viewport:"Görünüş",zoomOut:"Uzaqlaşdır",zoomIn:"Yaxınlaşdır",percent:t=>`${t} %`,reset:t=>`Miqyas ${t} %. 100 %-ə sıfırla`,fit:"Görünüşə sığışdır"}});var _y={};f(_y,{default:()=>xP});var xP,Sy=h(()=>{xP={viewport:"Вобласць прагляду",zoomOut:"Паменшыць",zoomIn:"Павялічыць",percent:t=>`${t} %`,reset:t=>`Маштаб ${t} %. Скінуць да 100 %`,fit:"Умясціць у вобласці"}});var Ey={};f(Ey,{default:()=>_P});var _P,Ay=h(()=>{_P={viewport:"Изглед",zoomOut:"Намаляване",zoomIn:"Увеличаване",percent:t=>`${t}%`,reset:t=>`Мащаб ${t}%. Връщане на 100%`,fit:"Побиране в изгледа"}});var Ty={};f(Ty,{default:()=>SP});var SP,Cy=h(()=>{SP={viewport:"ভিউ",zoomOut:"জুম কমান",zoomIn:"জুম বাড়ান",percent:t=>`${t}%`,reset:t=>`জুম ${t}%। 100%-এ রিসেট করুন`,fit:"পুরোটা দেখান"}});var zy={};f(zy,{default:()=>EP});var EP,My=h(()=>{EP={viewport:"Prikaz",zoomOut:"Smanji",zoomIn:"Povećaj",percent:t=>`${t}%`,reset:t=>`Zumiranje ${t}%. Vrati na 100%`,fit:"Prilagodi prikazu"}});var Oy={};f(Oy,{default:()=>AP});var AP,Py=h(()=>{AP={viewport:"Vista",zoomOut:"Redueix",zoomIn:"Amplia",percent:t=>`${t} %`,reset:t=>`Zoom ${t} %. Restableix al 100 %`,fit:"Ajusta a la vista"}});var Ny={};f(Ny,{default:()=>TP});var TP,Ly=h(()=>{TP={viewport:"Vista",zoomOut:"Redueix",zoomIn:"Amplia",percent:t=>`${t} %`,reset:t=>`Zoom ${t} %. Restableix al 100 %`,fit:"Ajusta a la vista"}});var Iy={};f(Iy,{default:()=>CP});var CP,Ry=h(()=>{CP={viewport:"دیمەن",zoomOut:"بچووککردنەوە",zoomIn:"گەورەکردن",percent:t=>`${t}%`,reset:t=>`زووم ${t}%. گەڕانەوە بۆ 100%`,fit:"گونجاندن لەگەڵ دیمەن"}});var Dy={};f(Dy,{default:()=>zP});var zP,jy=h(()=>{zP={viewport:"دیمەن",zoomOut:"بچووککردنەوە",zoomIn:"گەورەکردن",percent:t=>`${t}%`,reset:t=>`زووم ${t}%. گەڕانەوە بۆ 100%`,fit:"گونجاندن لەگەڵ دیمەن"}});var Fy={};f(Fy,{default:()=>MP});var MP,By=h(()=>{MP={viewport:"Zobrazení",zoomOut:"Oddálit",zoomIn:"Přiblížit",percent:t=>`${t} %`,reset:t=>`Přiblížení ${t} %. Obnovit na 100 %`,fit:"Přizpůsobit zobrazení"}});var Hy={};f(Hy,{default:()=>OP});var OP,Wy=h(()=>{OP={viewport:"Golwg",zoomOut:"Chwyddo allan",zoomIn:"Chwyddo i mewn",percent:t=>`${t}%`,reset:t=>`Chwyddo ${t}%. Ailosod i 100%`,fit:"Ffitio i'r golwg"}});var qy={};f(qy,{default:()=>PP});var PP,Vy=h(()=>{PP={viewport:"Visning",zoomOut:"Zoom ud",zoomIn:"Zoom ind",percent:t=>`${t} %`,reset:t=>`Zoom ${t} %. Nulstil til 100 %`,fit:"Tilpas til visning"}});var Uy={};f(Uy,{default:()=>NP});var NP,Ky=h(()=>{NP={viewport:"Ansicht",zoomOut:"Verkleinern",zoomIn:"Vergrößern",percent:t=>`${t} %`,reset:t=>`Zoom ${t} %. Auf 100 % zurücksetzen`,fit:"Ganz anzeigen"}});var Gy={};f(Gy,{default:()=>LP});var LP,Zy=h(()=>{LP={viewport:"ވިއު",zoomOut:"ކުޑަކުރޭ",zoomIn:"ބޮޑުކުރޭ",percent:t=>`${t}%`,reset:t=>`ޒޫމް ${t}%. 100% އަށް ރީސެޓް ކުރޭ`,fit:"ވިއުއަށް ފިޓްކުރޭ"}});var Yy={};f(Yy,{default:()=>IP});var IP,Jy=h(()=>{IP={viewport:"Προβολή",zoomOut:"Σμίκρυνση",zoomIn:"Μεγέθυνση",percent:t=>`${t}%`,reset:t=>`Μεγέθυνση ${t}%. Επαναφορά στο 100%`,fit:"Προσαρμογή στην προβολή"}});var Xy={};f(Xy,{default:()=>RP});var RP,Qy=h(()=>{RP={viewport:"Vista",zoomOut:"Reducir",zoomIn:"Ampliar",percent:t=>`${t} %`,reset:t=>`Zoom ${t} %. Restablecer al 100 %`,fit:"Ajustar a la vista"}});var t$={};f(t$,{default:()=>DP});var DP,e$=h(()=>{DP={viewport:"Vaade",zoomOut:"Vähenda",zoomIn:"Suurenda",percent:t=>`${t}%`,reset:t=>`Suum ${t}%. Lähtesta 100%-le`,fit:"Sobita vaatega"}});var i$={};f(i$,{default:()=>jP});var jP,o$=h(()=>{jP={viewport:"Ikuspegia",zoomOut:"Txikitu",zoomIn:"Handitu",percent:t=>`${t}%`,reset:t=>`Zooma ${t}%. Berrezarri 100%era`,fit:"Doitu ikuspegira"}});var s$={};f(s$,{default:()=>FP});var FP,n$=h(()=>{FP={viewport:"نمای نمایش",zoomOut:"کوچک‌نمایی",zoomIn:"بزرگ‌نمایی",percent:t=>`${t}%`,reset:t=>`بزرگ‌نمایی ${t}%. بازگشت به 100%`,fit:"جاگیری در نما"}});var r$={};f(r$,{default:()=>BP});var BP,a$=h(()=>{BP={viewport:"Näkymä",zoomOut:"Loitonna",zoomIn:"Lähennä",percent:t=>`${t} %`,reset:t=>`Zoomaus ${t} %. Palauta 100 %`,fit:"Sovita näkymään"}});var l$={};f(l$,{default:()=>HP});var HP,c$=h(()=>{HP={viewport:"View",zoomOut:"I-zoom out",zoomIn:"I-zoom in",percent:t=>`${t}%`,reset:t=>`Zoom ${t}%. I-reset sa 100%`,fit:"Ihanay sa view"}});var d$={};f(d$,{default:()=>WP});var WP,u$=h(()=>{WP={viewport:"Vue",zoomOut:"Zoom arrière",zoomIn:"Zoom avant",percent:t=>`${t} %`,reset:t=>`Zoom ${t} %. Rétablir à 100 %`,fit:"Ajuster à la vue"}});var p$={};f(p$,{default:()=>qP});var qP,h$=h(()=>{qP={viewport:"Amharc",zoomOut:"Súmáil amach",zoomIn:"Súmáil isteach",percent:t=>`${t}%`,reset:t=>`Súmáil ${t}%. Athshocraigh go 100%`,fit:"Oiriúnaigh don amharc"}});var f$={};f(f$,{default:()=>VP});var VP,m$=h(()=>{VP={viewport:"Vista",zoomOut:"Reducir",zoomIn:"Ampliar",percent:t=>`${t} %`,reset:t=>`Zoom ${t} %. Restablecer ao 100 %`,fit:"Axustar á vista"}});var g$={};f(g$,{default:()=>UP});var UP,b$=h(()=>{UP={viewport:"દૃશ્ય",zoomOut:"ઝૂમ ઘટાડો",zoomIn:"ઝૂમ વધારો",percent:t=>`${t}%`,reset:t=>`ઝૂમ ${t}%. 100% પર રીસેટ કરો`,fit:"આખું બતાવો"}});var v$={};f(v$,{default:()=>KP});var KP,y$=h(()=>{KP={viewport:"Dubawa",zoomOut:"Ƙarami",zoomIn:"Ƙara girma",percent:t=>`${t}%`,reset:t=>`Girmamawa ${t}%. Mayar da 100%`,fit:"Daidaita da dubawa"}});var $$={};f($$,{default:()=>GP});var GP,w$=h(()=>{GP={viewport:"תצוגה",zoomOut:"התרחקות",zoomIn:"התקרבות",percent:t=>`${t}%`,reset:t=>`זום ${t}%. איפוס ל-100%`,fit:"התאמה לתצוגה"}});var k$={};f(k$,{default:()=>ZP});var ZP,x$=h(()=>{ZP={viewport:"दृश्य",zoomOut:"ज़ूम घटाएँ",zoomIn:"ज़ूम बढ़ाएँ",percent:t=>`${t}%`,reset:t=>`ज़ूम ${t}%। 100% पर रीसेट करें`,fit:"पूरा दिखाएँ"}});var _$={};f(_$,{default:()=>YP});var YP,S$=h(()=>{YP={viewport:"Prikaz",zoomOut:"Smanji",zoomIn:"Povećaj",percent:t=>`${t} %`,reset:t=>`Zumiranje ${t} %. Vrati na 100 %`,fit:"Prilagodi prikazu"}});var E$={};f(E$,{default:()=>JP});var JP,A$=h(()=>{JP={viewport:"Nézet",zoomOut:"Kicsinyítés",zoomIn:"Nagyítás",percent:t=>`${t}%`,reset:t=>`Nagyítás: ${t}%. Visszaállítás 100%-ra`,fit:"Igazítás a nézethez"}});var T$={};f(T$,{default:()=>XP});var XP,C$=h(()=>{XP={viewport:"Դիտման տարածք",zoomOut:"Փոքրացնել",zoomIn:"Խոշորացնել",percent:t=>`${t}%`,reset:t=>`Մասշտաբ՝ ${t}%։ Վերադարձնել 100%-ի`,fit:"Տեղավորել դիտման տարածքում"}});var z$={};f(z$,{default:()=>QP});var QP,M$=h(()=>{QP={viewport:"Tampilan",zoomOut:"Perkecil",zoomIn:"Perbesar",percent:t=>`${t}%`,reset:t=>`Zoom ${t}%. Atur ulang ke 100%`,fit:"Sesuaikan dengan tampilan"}});var O$={};f(O$,{default:()=>tN});var tN,P$=h(()=>{tN={viewport:"Sýn",zoomOut:"Þysja út",zoomIn:"Þysja inn",percent:t=>`${t} %`,reset:t=>`Aðdráttur ${t} %. Endurstilla á 100 %`,fit:"Passa við sýn"}});var N$={};f(N$,{default:()=>eN});var eN,L$=h(()=>{eN={viewport:"Vista",zoomOut:"Riduci",zoomIn:"Ingrandisci",percent:t=>`${t}%`,reset:t=>`Zoom ${t}%. Ripristina al 100%`,fit:"Adatta alla vista"}});var I$={};f(I$,{default:()=>iN});var iN,R$=h(()=>{iN={viewport:"ビュー",zoomOut:"縮小",zoomIn:"拡大",percent:t=>`${t}%`,reset:t=>`ズーム ${t}%。100% に戻す`,fit:"表示に合わせる"}});var D$={};f(D$,{default:()=>oN});var oN,j$=h(()=>{oN={viewport:"Tampilan",zoomOut:"Cilikake",zoomIn:"Gedhekake",percent:t=>`${t}%`,reset:t=>`Zoom ${t}%. Setel ulang menyang 100%`,fit:"Pas karo tampilan"}});var F$={};f(F$,{default:()=>sN});var sN,B$=h(()=>{sN={viewport:"ხედი",zoomOut:"შემცირება",zoomIn:"გადიდება",percent:t=>`${t}%`,reset:t=>`მასშტაბი ${t}%. დაბრუნება 100%-ზე`,fit:"ხედში ჩატევა"}});var H$={};f(H$,{default:()=>nN});var nN,W$=h(()=>{nN={viewport:"Көрініс",zoomOut:"Кішірейту",zoomIn:"Үлкейту",percent:t=>`${t} %`,reset:t=>`Масштаб ${t} %. 100 % мәніне қайтару`,fit:"Көрініске сыйғызу"}});var q$={};f(q$,{default:()=>rN});var rN,V$=h(()=>{rN={viewport:"ទិដ្ឋភាព",zoomOut:"ពង្រួម",zoomIn:"ពង្រីក",percent:t=>`${t}%`,reset:t=>`ពង្រីក ${t}%។ កំណត់ឡើងវិញទៅ 100%`,fit:"ឱ្យសមនឹងទិដ្ឋភាព"}});var U$={};f(U$,{default:()=>aN});var aN,K$=h(()=>{aN={viewport:"ನೋಟ",zoomOut:"ಜೂಮ್ ಕಡಿಮೆ ಮಾಡಿ",zoomIn:"ಜೂಮ್ ಹೆಚ್ಚಿಸಿ",percent:t=>`${t}%`,reset:t=>`ಜೂಮ್ ${t}%. 100% ಗೆ ಮರುಹೊಂದಿಸಿ`,fit:"ಪೂರ್ಣ ತೋರಿಸಿ"}});var G$={};f(G$,{default:()=>lN});var lN,Z$=h(()=>{lN={viewport:"보기 영역",zoomOut:"축소",zoomIn:"확대",percent:t=>`${t}%`,reset:t=>`확대/축소 ${t}%. 100%로 되돌리기`,fit:"화면에 맞추기"}});var Y$={};f(Y$,{default:()=>cN});var cN,J$=h(()=>{cN={viewport:"Dîmen",zoomOut:"Biçûk bike",zoomIn:"Mezin bike",percent:t=>`${t}%`,reset:t=>`Mezinkirin ${t}%. Vegerîne 100%`,fit:"Li dîmenê bicivîne"}});var X$={};f(X$,{default:()=>dN});var dN,Q$=h(()=>{dN={viewport:"دیمەن",zoomOut:"بچووک بکە",zoomIn:"مەزن بکە",percent:t=>`${t}%`,reset:t=>`مەزنکرن ${t}%. ڤەگێڕە 100%`,fit:"ل دیمەنی بگونجینە"}});var tw={};f(tw,{default:()=>uN});var uN,ew=h(()=>{uN={viewport:"Dîmen",zoomOut:"Biçûk bike",zoomIn:"Mezin bike",percent:t=>`${t}%`,reset:t=>`Mezinkirin ${t}%. Vegerîne 100%`,fit:"Li dîmenê bicivîne"}});var iw={};f(iw,{default:()=>pN});var pN,ow=h(()=>{pN={viewport:"Көрүнүш",zoomOut:"Кичирейтүү",zoomIn:"Чоңойтуу",percent:t=>`${t} %`,reset:t=>`Масштаб ${t} %. 100 % кайтаруу`,fit:"Көрүнүшкө батыруу"}});var sw={};f(sw,{default:()=>hN});var hN,nw=h(()=>{hN={viewport:"Prospectus",zoomOut:"Minuere",zoomIn:"Augere",percent:t=>`${t}%`,reset:t=>`Magnitudo ${t}%. Ad 100% restituere`,fit:"Aptare ad prospectum"}});var rw={};f(rw,{default:()=>fN});var fN,aw=h(()=>{fN={viewport:"Usiicht",zoomOut:"Verklengeren",zoomIn:"Vergréisseren",percent:t=>`${t} %`,reset:t=>`Zoom ${t} %. Op 100 % zrécksetzen`,fit:"Ganz uweisen"}});var lw={};f(lw,{default:()=>mN});var mN,cw=h(()=>{mN={viewport:"ມຸມມອງ",zoomOut:"ຍ່ອ",zoomIn:"ຂະຫຍາຍ",percent:t=>`${t}%`,reset:t=>`ຊູມ ${t}%. ຣີເຊັດເປັນ 100%`,fit:"ພໍດີກັບມຸມມອງ"}});var dw={};f(dw,{default:()=>gN});var gN,uw=h(()=>{gN={viewport:"Rodinys",zoomOut:"Sumažinti",zoomIn:"Padidinti",percent:t=>`${t} %`,reset:t=>`Mastelis ${t} %. Atstatyti į 100 %`,fit:"Pritaikyti rodiniui"}});var pw={};f(pw,{default:()=>bN});var bN,hw=h(()=>{bN={viewport:"Skats",zoomOut:"Attālināt",zoomIn:"Pietuvināt",percent:t=>`${t} %`,reset:t=>`Mērogs ${t} %. Atiestatīt uz 100 %`,fit:"Pielāgot skatam"}});var fw={};f(fw,{default:()=>vN});var vN,mw=h(()=>{vN={viewport:"Преглед",zoomOut:"Намали",zoomIn:"Зголеми",percent:t=>`${t}%`,reset:t=>`Зумирање ${t}%. Врати на 100%`,fit:"Прилагоди на прегледот"}});var gw={};f(gw,{default:()=>yN});var yN,bw=h(()=>{yN={viewport:"കാഴ്ച",zoomOut:"സൂം കുറയ്ക്കുക",zoomIn:"സൂം കൂട്ടുക",percent:t=>`${t}%`,reset:t=>`സൂം ${t}%. 100% ആയി പുനഃസജ്ജമാക്കുക`,fit:"മുഴുവൻ കാണിക്കുക"}});var vw={};f(vw,{default:()=>$N});var $N,yw=h(()=>{$N={viewport:"Харагдац",zoomOut:"Жижигрүүлэх",zoomIn:"Томруулах",percent:t=>`${t}%`,reset:t=>`Масштаб ${t}%. 100% болгож сэргээх`,fit:"Харагдацад багтаах"}});var $w={};f($w,{default:()=>wN});var wN,ww=h(()=>{wN={viewport:"दृश्य",zoomOut:"झूम कमी करा",zoomIn:"झूम वाढवा",percent:t=>`${t}%`,reset:t=>`झूम ${t}%. 100% वर रीसेट करा`,fit:"पूर्ण दाखवा"}});var kw={};f(kw,{default:()=>kN});var kN,xw=h(()=>{kN={viewport:"Paparan",zoomOut:"Zum keluar",zoomIn:"Zum masuk",percent:t=>`${t}%`,reset:t=>`Zum ${t}%. Set semula kepada 100%`,fit:"Muat dalam paparan"}});var _w={};f(_w,{default:()=>xN});var xN,Sw=h(()=>{xN={viewport:"Veduta",zoomOut:"Ċekken",zoomIn:"Kabbar",percent:t=>`${t}%`,reset:t=>`Zoom ${t}%. Erġa' għal 100%`,fit:"Adatta għall-veduta"}});var Ew={};f(Ew,{default:()=>_N});var _N,Aw=h(()=>{_N={viewport:"မြင်ကွင်း",zoomOut:"ချုံ့ရန်",zoomIn:"ချဲ့ရန်",percent:t=>`${t}%`,reset:t=>`ဇူးမ် ${t}%။ 100% သို့ ပြန်လည်သတ်မှတ်ရန်`,fit:"မြင်ကွင်းနှင့် ကိုက်ညီစေရန်"}});var Tw={};f(Tw,{default:()=>SN});var SN,Cw=h(()=>{SN={viewport:"Visning",zoomOut:"Zoom ut",zoomIn:"Zoom inn",percent:t=>`${t} %`,reset:t=>`Zoom ${t} %. Tilbakestill til 100 %`,fit:"Tilpass til visning"}});var zw={};f(zw,{default:()=>EN});var EN,Mw=h(()=>{EN={viewport:"दृश्य",zoomOut:"जुम घटाउनुहोस्",zoomIn:"जुम बढाउनुहोस्",percent:t=>`${t}%`,reset:t=>`जुम ${t}%। 100% मा रिसेट गर्नुहोस्`,fit:"पूरै देखाउनुहोस्"}});var Ow={};f(Ow,{default:()=>AN});var AN,Pw=h(()=>{AN={viewport:"Weergave",zoomOut:"Uitzoomen",zoomIn:"Inzoomen",percent:t=>`${t}%`,reset:t=>`Zoom ${t}%. Terugzetten naar 100%`,fit:"Aanpassen aan weergave"}});var Nw={};f(Nw,{default:()=>TN});var TN,Lw=h(()=>{TN={viewport:"Visning",zoomOut:"Zoom ut",zoomIn:"Zoom inn",percent:t=>`${t} %`,reset:t=>`Zoom ${t} %. Tilbakestill til 100 %`,fit:"Tilpass til visning"}});var Iw={};f(Iw,{default:()=>CN});var CN,Rw=h(()=>{CN={viewport:"Visning",zoomOut:"Zoom ut",zoomIn:"Zoom inn",percent:t=>`${t} %`,reset:t=>`Zoom ${t} %. Tilbakestill til 100 %`,fit:"Tilpass til visning"}});var Dw={};f(Dw,{default:()=>zN});var zN,jw=h(()=>{zN={viewport:"Mulʼanni",zoomOut:"Xiqqeessi",zoomIn:"Guddisi",percent:t=>`${t}%`,reset:t=>`Guddisuu ${t}%. Gara 100% deebisi`,fit:"Mulʼannaa waliin walgitsiisi"}});var Fw={};f(Fw,{default:()=>MN});var MN,Bw=h(()=>{MN={viewport:"ଦୃଶ୍ୟ",zoomOut:"ଜୁମ୍ କମାନ୍ତୁ",zoomIn:"ଜୁମ୍ ବଢ଼ାନ୍ତୁ",percent:t=>`${t}%`,reset:t=>`ଜୁମ୍ ${t}%। 100% କୁ ରିସେଟ୍ କରନ୍ତୁ`,fit:"ସବୁ ଦେଖାନ୍ତୁ"}});var Hw={};f(Hw,{default:()=>ON});var ON,Ww=h(()=>{ON={viewport:"ਝਲਕ",zoomOut:"ਜ਼ੂਮ ਘਟਾਓ",zoomIn:"ਜ਼ੂਮ ਵਧਾਓ",percent:t=>`${t}%`,reset:t=>`ਜ਼ੂਮ ${t}%। 100% 'ਤੇ ਰੀਸੈੱਟ ਕਰੋ`,fit:"ਪੂਰਾ ਵਿਖਾਓ"}});var qw={};f(qw,{default:()=>PN});var PN,Vw=h(()=>{PN={viewport:"Widok",zoomOut:"Pomniejsz",zoomIn:"Powiększ",percent:t=>`${t}%`,reset:t=>`Powiększenie ${t}%. Przywróć 100%`,fit:"Dopasuj do widoku"}});var Uw={};f(Uw,{default:()=>NN});var NN,Kw=h(()=>{NN={viewport:"لید",zoomOut:"کوچنی کول",zoomIn:"لوی کول",percent:t=>`${t}%`,reset:t=>`زوم ${t}%. بیا 100% ته ټاکل`,fit:"په لید کې برابرول"}});var Gw={};f(Gw,{default:()=>LN});var LN,Zw=h(()=>{LN={viewport:"Vista",zoomOut:"Reduzir",zoomIn:"Ampliar",percent:t=>`${t} %`,reset:t=>`Zoom ${t} %. Repor para 100 %`,fit:"Ajustar à vista"}});var Yw={};f(Yw,{default:()=>IN});var IN,Jw=h(()=>{IN={viewport:"Visualização",zoomOut:"Diminuir o zoom",zoomIn:"Aumentar o zoom",percent:t=>`${t}%`,reset:t=>`Zoom de ${t}%. Redefinir para 100%`,fit:"Ajustar à visualização"}});var Xw={};f(Xw,{default:()=>RN});var RN,Qw=h(()=>{RN={viewport:"Vista",zoomOut:"Reduzir",zoomIn:"Ampliar",percent:t=>`${t} %`,reset:t=>`Zoom ${t} %. Repor para 100 %`,fit:"Ajustar à vista"}});var tk={};f(tk,{default:()=>DN});var DN,ek=h(()=>{DN={viewport:"Vizualizare",zoomOut:"Micșorează",zoomIn:"Mărește",percent:t=>`${t}%`,reset:t=>`Zoom ${t}%. Resetează la 100%`,fit:"Potrivește în vizualizare"}});var ik={};f(ik,{default:()=>jN});var jN,ok=h(()=>{jN={viewport:"Область просмотра",zoomOut:"Уменьшить",zoomIn:"Увеличить",percent:t=>`${t} %`,reset:t=>`Масштаб ${t} %. Сбросить до 100 %`,fit:"Вписать в область"}});var sk={};f(sk,{default:()=>FN});var FN,nk=h(()=>{FN={viewport:"දසුන",zoomOut:"විශාලනය අඩු කරන්න",zoomIn:"විශාලනය වැඩි කරන්න",percent:t=>`${t}%`,reset:t=>`විශාලනය ${t}%. 100% වෙත යළි සකසන්න`,fit:"සියල්ල පෙන්වන්න"}});var rk={};f(rk,{default:()=>BN});var BN,ak=h(()=>{BN={viewport:"Zobrazenie",zoomOut:"Oddialiť",zoomIn:"Priblížiť",percent:t=>`${t} %`,reset:t=>`Priblíženie ${t} %. Obnoviť na 100 %`,fit:"Prispôsobiť zobrazeniu"}});var lk={};f(lk,{default:()=>HN});var HN,ck=h(()=>{HN={viewport:"Pogled",zoomOut:"Pomanjšaj",zoomIn:"Povečaj",percent:t=>`${t} %`,reset:t=>`Povečava ${t} %. Ponastavi na 100 %`,fit:"Prilagodi pogledu"}});var dk={};f(dk,{default:()=>WN});var WN,uk=h(()=>{WN={viewport:"Muuqaal",zoomOut:"Yaree",zoomIn:"Weyneey",percent:t=>`${t}%`,reset:t=>`Weyneyn ${t}%. Ku celi 100%`,fit:"U habee muuqaalka"}});var pk={};f(pk,{default:()=>qN});var qN,hk=h(()=>{qN={viewport:"Pamja",zoomOut:"Zvogëlo",zoomIn:"Zmadho",percent:t=>`${t}%`,reset:t=>`Zmadhimi ${t}%. Rivendos në 100%`,fit:"Përshtat me pamjen"}});var fk={};f(fk,{default:()=>VN});var VN,mk=h(()=>{VN={viewport:"Приказ",zoomOut:"Умањи",zoomIn:"Увећај",percent:t=>`${t}%`,reset:t=>`Зум ${t}%. Врати на 100%`,fit:"Прилагоди приказу"}});var gk={};f(gk,{default:()=>UN});var UN,bk=h(()=>{UN={viewport:"Приказ",zoomOut:"Умањи",zoomIn:"Увећај",percent:t=>`${t}%`,reset:t=>`Зум ${t}%. Врати на 100%`,fit:"Прилагоди приказу"}});var vk={};f(vk,{default:()=>KN});var KN,yk=h(()=>{KN={viewport:"Prikaz",zoomOut:"Umanji",zoomIn:"Uvećaj",percent:t=>`${t}%`,reset:t=>`Zum ${t}%. Vrati na 100%`,fit:"Prilagodi prikazu"}});var $k={};f($k,{default:()=>GN});var GN,wk=h(()=>{GN={viewport:"Prikaz",zoomOut:"Umanji",zoomIn:"Uvećaj",percent:t=>`${t}%`,reset:t=>`Zum ${t}%. Vrati na 100%`,fit:"Prilagodi prikazu"}});var kk={};f(kk,{default:()=>ZN});var ZN,xk=h(()=>{ZN={viewport:"Приказ",zoomOut:"Умањи",zoomIn:"Увећај",percent:t=>`${t}%`,reset:t=>`Зум ${t}%. Врати на 100%`,fit:"Прилагоди приказу"}});var _k={};f(_k,{default:()=>YN});var YN,Sk=h(()=>{YN={viewport:"Vy",zoomOut:"Zooma ut",zoomIn:"Zooma in",percent:t=>`${t} %`,reset:t=>`Zoom ${t} %. Återställ till 100 %`,fit:"Anpassa till vyn"}});var Ek={};f(Ek,{default:()=>JN});var JN,Ak=h(()=>{JN={viewport:"Mwonekano",zoomOut:"Punguza",zoomIn:"Kuza",percent:t=>`${t}%`,reset:t=>`Kuza ${t}%. Rudisha hadi 100%`,fit:"Tosha mwonekano"}});var Tk={};f(Tk,{default:()=>XN});var XN,Ck=h(()=>{XN={viewport:"காட்சி",zoomOut:"சிறிதாக்கவும்",zoomIn:"பெரிதாக்கவும்",percent:t=>`${t}%`,reset:t=>`பெரிதாக்கம் ${t}%. 100% ஆக மீட்டமைக்கவும்`,fit:"முழுவதையும் காட்டவும்"}});var zk={};f(zk,{default:()=>QN});var QN,Mk=h(()=>{QN={viewport:"వీక్షణం",zoomOut:"జూమ్ తగ్గించండి",zoomIn:"జూమ్ పెంచండి",percent:t=>`${t}%`,reset:t=>`జూమ్ ${t}%. 100% కు రీసెట్ చేయండి`,fit:"మొత్తం చూపండి"}});var Ok={};f(Ok,{default:()=>tL});var tL,Pk=h(()=>{tL={viewport:"Намоиш",zoomOut:"Хурд кардан",zoomIn:"Калон кардан",percent:t=>`${t}%`,reset:t=>`Миқёс ${t}%. Бозгашт ба 100%`,fit:"Мувофиқ кардан ба намоиш"}});var Nk={};f(Nk,{default:()=>eL});var eL,Lk=h(()=>{eL={viewport:"มุมมอง",zoomOut:"ย่อ",zoomIn:"ขยาย",percent:t=>`${t}%`,reset:t=>`ซูม ${t}% รีเซ็ตเป็น 100%`,fit:"พอดีกับมุมมอง"}});var Ik={};f(Ik,{default:()=>iL});var iL,Rk=h(()=>{iL={viewport:"ትርኢት",zoomOut:"ኣንእስ",zoomIn:"ኣግፍሕ",percent:t=>`${t}%`,reset:t=>`ምግፋሕ ${t}%። ናብ 100% መልስ`,fit:"ምስ ትርኢት ኣመሓይሽ"}});var Dk={};f(Dk,{default:()=>oL});var oL,jk=h(()=>{oL={viewport:"Görnüş",zoomOut:"Kiçeltmek",zoomIn:"Ulaltmak",percent:t=>`${t} %`,reset:t=>`Masştab ${t} %. 100 % -e gaýtar`,fit:"Görnüşe sygdyr"}});var Fk={};f(Fk,{default:()=>sL});var sL,Bk=h(()=>{sL={viewport:"Window",zoomOut:"Mekim liklik",zoomIn:"Mekim bikpela",percent:t=>`${t}%`,reset:t=>`Zum ${t}%. Statim gen long 100%`,fit:"Fitim long window"}});var Hk={};f(Hk,{default:()=>nL});var nL,Wk=h(()=>{nL={viewport:"Görünüm",zoomOut:"Uzaklaştır",zoomIn:"Yakınlaştır",percent:t=>`%${t}`,reset:t=>`Yakınlaştırma %${t}. %100'e sıfırla`,fit:"Görünüme sığdır"}});var qk={};f(qk,{default:()=>rL});var rL,Vk=h(()=>{rL={viewport:"Область перегляду",zoomOut:"Зменшити",zoomIn:"Збільшити",percent:t=>`${t} %`,reset:t=>`Масштаб ${t} %. Скинути до 100 %`,fit:"Умістити в області"}});var Uk={};f(Uk,{default:()=>aL});var aL,Kk=h(()=>{aL={viewport:"منظر",zoomOut:"چھوٹا کریں",zoomIn:"بڑا کریں",percent:t=>`${t}%`,reset:t=>`زوم ${t}%۔ 100% پر ری سیٹ کریں`,fit:"منظر میں سمائیں"}});var Gk={};f(Gk,{default:()=>lL});var lL,Zk=h(()=>{lL={viewport:"Ko‘rinish",zoomOut:"Kichraytirish",zoomIn:"Kattalashtirish",percent:t=>`${t}%`,reset:t=>`Masshtab ${t}%. 100%ga qaytarish`,fit:"Ko‘rinishga sig‘dirish"}});var Yk={};f(Yk,{default:()=>cL});var cL,Jk=h(()=>{cL={viewport:"Khung nhìn",zoomOut:"Thu nhỏ",zoomIn:"Phóng to",percent:t=>`${t}%`,reset:t=>`Thu phóng ${t}%. Đặt lại về 100%`,fit:"Vừa khung nhìn"}});var Xk={};f(Xk,{default:()=>dL});var dL,Qk=h(()=>{dL={viewport:"视图",zoomOut:"缩细",zoomIn:"放大",percent:t=>`${t}%`,reset:t=>`缩放 ${t}%。重设为 100%`,fit:"配合视图大小"}});var tx={};f(tx,{default:()=>uL});var uL,ex=h(()=>{uL={viewport:"檢視",zoomOut:"縮細",zoomIn:"放大",percent:t=>`${t}%`,reset:t=>`縮放 ${t}%。重設為 100%`,fit:"配合檢視大小"}});var ix={};f(ix,{default:()=>pL});var pL,ox=h(()=>{pL={viewport:"视图",zoomOut:"缩小",zoomIn:"放大",percent:t=>`${t}%`,reset:t=>`缩放 ${t}%。重置为 100%`,fit:"适应视图"}});var sx={};f(sx,{default:()=>hL});var hL,nx=h(()=>{hL={viewport:"视图",zoomOut:"缩小",zoomIn:"放大",percent:t=>`${t}%`,reset:t=>`缩放 ${t}%。重置为 100%`,fit:"适应视图"}});var rx={};f(rx,{default:()=>fL});var fL,ax=h(()=>{fL={viewport:"檢視",zoomOut:"縮小",zoomIn:"放大",percent:t=>`${t}%`,reset:t=>`縮放 ${t}%。重設為 100%`,fit:"符合檢視大小"}});var uR,$t,e2,cr,dr=h(()=>{uR=(t,...e)=>({strTag:!0,strings:t,values:e}),$t=uR,e2=t=>typeof t!="string"&&"strTag"in t,cr=(t,e,i)=>{let o=t[0];for(let s=1;s<t.length;s++)o+=e[i?i[s-1]:s-1],o+=t[s];return o}});var ur,pr=h(()=>{dr();ur=(t=>e2(t)?cr(t.strings,t.values):t)});function i2(t){let e=0,i=8997,o=0,s=33826,n=0,r=40164,a=0,l=52210;for(let c=0;c<t.length;c++)i^=t.charCodeAt(c),e=i*435,o=s*435,n=r*435,a=l*435,n+=i<<8,a+=s<<8,o+=e>>>16,i=e&65535,n+=o>>>16,s=o&65535,l=a+(n>>>16)&65535,r=n&65535;return ai[l>>8]+ai[l&255]+ai[r>>8]+ai[r&255]+ai[s>>8]+ai[s&255]+ai[i>>8]+ai[i&255]}var ai,o2=h(()=>{ai=[];for(let t=0;t<256;t++)ai[t]=(t>>4&15).toString(16)+(t&15).toString(16)});function s2(t,e){return(e?hR:fR)+i2(typeof t=="string"?t:t.join(pR))}var pR,hR,fR,n2=h(()=>{o2();pR="",hR="h",fR="s"});function Ls(t,e,i){if(t){let o=i?.id??mR(e),s=t[o];if(s){if(typeof s=="string")return s;if("strTag"in s)return cr(s.strings,e.values,s.values);{let n=r2.get(s);return n===void 0&&(n=s.values,r2.set(s,n)),{...s,values:n.map(r=>e.values[r])}}}}return ur(e)}function mR(t){let e=typeof t=="string"?t:t.strings,i=a2.get(e);return i===void 0&&(i=s2(e,typeof t!="string"&&!("strTag"in t)),a2.set(e,i)),i}var r2,a2,hr=h(()=>{pr();dr();n2();r2=new WeakMap,a2=new Map});var d2=ie(c2=>{"use strict";Object.defineProperty(c2,"__esModule",{value:!0})});var p2=ie(mr=>{"use strict";Object.defineProperty(mr,"__esModule",{value:!0});mr.types=void 0;var u2;(function(t){t[t.ROOT=0]="ROOT",t[t.GROUP=1]="GROUP",t[t.POSITION=2]="POSITION",t[t.SET=3]="SET",t[t.RANGE=4]="RANGE",t[t.REPETITION=5]="REPETITION",t[t.REFERENCE=6]="REFERENCE",t[t.CHAR=7]="CHAR"})(u2||(mr.types=u2={}))});var f2=ie(h2=>{"use strict";Object.defineProperty(h2,"__esModule",{value:!0})});var di=ie(ci=>{"use strict";var bR=ci&&ci.__createBinding||(Object.create?(function(t,e,i,o){o===void 0&&(o=i);var s=Object.getOwnPropertyDescriptor(e,i);(!s||("get"in s?!e.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return e[i]}}),Object.defineProperty(t,o,s)}):(function(t,e,i,o){o===void 0&&(o=i),t[o]=e[i]})),Pl=ci&&ci.__exportStar||function(t,e){for(var i in t)i!=="default"&&!Object.prototype.hasOwnProperty.call(e,i)&&bR(e,t,i)};Object.defineProperty(ci,"__esModule",{value:!0});Pl(d2(),ci);Pl(p2(),ci);Pl(f2(),ci)});var gr=ie(Ht=>{"use strict";Object.defineProperty(Ht,"__esModule",{value:!0});Ht.anyChar=Ht.notWhitespace=Ht.whitespace=Ht.notInts=Ht.ints=Ht.notWords=Ht.words=void 0;var lt=di(),m2=()=>[{type:lt.types.RANGE,from:48,to:57}],g2=()=>[{type:lt.types.CHAR,value:95},{type:lt.types.RANGE,from:97,to:122},{type:lt.types.RANGE,from:65,to:90},{type:lt.types.RANGE,from:48,to:57}],b2=()=>[{type:lt.types.CHAR,value:9},{type:lt.types.CHAR,value:10},{type:lt.types.CHAR,value:11},{type:lt.types.CHAR,value:12},{type:lt.types.CHAR,value:13},{type:lt.types.CHAR,value:32},{type:lt.types.CHAR,value:160},{type:lt.types.CHAR,value:5760},{type:lt.types.RANGE,from:8192,to:8202},{type:lt.types.CHAR,value:8232},{type:lt.types.CHAR,value:8233},{type:lt.types.CHAR,value:8239},{type:lt.types.CHAR,value:8287},{type:lt.types.CHAR,value:12288},{type:lt.types.CHAR,value:65279}],vR=()=>[{type:lt.types.CHAR,value:10},{type:lt.types.CHAR,value:13},{type:lt.types.CHAR,value:8232},{type:lt.types.CHAR,value:8233}],yR=()=>({type:lt.types.SET,set:g2(),not:!1});Ht.words=yR;var $R=()=>({type:lt.types.SET,set:g2(),not:!0});Ht.notWords=$R;var wR=()=>({type:lt.types.SET,set:m2(),not:!1});Ht.ints=wR;var kR=()=>({type:lt.types.SET,set:m2(),not:!0});Ht.notInts=kR;var xR=()=>({type:lt.types.SET,set:b2(),not:!1});Ht.whitespace=xR;var _R=()=>({type:lt.types.SET,set:b2(),not:!0});Ht.notWhitespace=_R;var SR=()=>({type:lt.types.SET,set:vR(),not:!0});Ht.anyChar=SR});var y2=ie(ve=>{"use strict";var ER=ve&&ve.__createBinding||(Object.create?(function(t,e,i,o){o===void 0&&(o=i);var s=Object.getOwnPropertyDescriptor(e,i);(!s||("get"in s?!e.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return e[i]}}),Object.defineProperty(t,o,s)}):(function(t,e,i,o){o===void 0&&(o=i),t[o]=e[i]})),AR=ve&&ve.__setModuleDefault||(Object.create?(function(t,e){Object.defineProperty(t,"default",{enumerable:!0,value:e})}):function(t,e){t.default=e}),TR=ve&&ve.__importStar||(function(){var t=function(e){return t=Object.getOwnPropertyNames||function(i){var o=[];for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(o[o.length]=s);return o},t(e)};return function(e){if(e&&e.__esModule)return e;var i={};if(e!=null)for(var o=t(e),s=0;s<o.length;s++)o[s]!=="default"&&ER(i,e,o[s]);return AR(i,e),i}})();Object.defineProperty(ve,"__esModule",{value:!0});ve.tokenizeClass=ve.strToChars=void 0;var v2=di(),Eo=TR(gr()),CR="@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^ ?",zR=t=>{let e=/(\[\\b\])|(\\)?\\(?:u([A-F0-9]{4})|x([A-F0-9]{2})|c([@A-Z[\\\]^?])|([0tnvfr]))/g;return t.replace(e,(i,o,s,n,r,a,l)=>{if(s)return i;let c=o?8:n?parseInt(n,16):r?parseInt(r,16):a?CR.indexOf(a):{0:0,t:9,n:10,v:11,f:12,r:13}[l],u=String.fromCharCode(c);return/[[\]{}^$.|?*+()]/.test(u)?`\\${u}`:u})};ve.strToChars=zR;var MR=(t,e="")=>{var i,o,s,n,r,a,l;let c=[],u,d,p=/\\(?:(w)|(d)|(s)|(W)|(D)|(S))|((?:(?:\\)(.)|([^\]\\]))-(((?:\\)])|(((?:\\)?([^\]])))))|(\])|(?:\\)?([^])/g;for(;(u=p.exec(t))!==null;){let m=(l=(a=(r=(n=(s=(o=(i=u[1]&&Eo.words())!==null&&i!==void 0?i:u[2]&&Eo.ints())!==null&&o!==void 0?o:u[3]&&Eo.whitespace())!==null&&s!==void 0?s:u[4]&&Eo.notWords())!==null&&n!==void 0?n:u[5]&&Eo.notInts())!==null&&r!==void 0?r:u[6]&&Eo.notWhitespace())!==null&&a!==void 0?a:u[7]&&{type:v2.types.RANGE,from:(u[8]||u[9]).charCodeAt(0),to:(d=u[10]).charCodeAt(d.length-1)})!==null&&l!==void 0?l:(d=u[16])&&{type:v2.types.CHAR,value:d.charCodeAt(0)};if(m)c.push(m);else return[c,p.lastIndex]}throw new SyntaxError(`Invalid regular expression: /${e}/: Unterminated character class`)};ve.tokenizeClass=MR});var Nl=ie(De=>{"use strict";var OR=De&&De.__createBinding||(Object.create?(function(t,e,i,o){o===void 0&&(o=i);var s=Object.getOwnPropertyDescriptor(e,i);(!s||("get"in s?!e.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return e[i]}}),Object.defineProperty(t,o,s)}):(function(t,e,i,o){o===void 0&&(o=i),t[o]=e[i]})),PR=De&&De.__setModuleDefault||(Object.create?(function(t,e){Object.defineProperty(t,"default",{enumerable:!0,value:e})}):function(t,e){t.default=e}),k2=De&&De.__importStar||(function(){var t=function(e){return t=Object.getOwnPropertyNames||function(i){var o=[];for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(o[o.length]=s);return o},t(e)};return function(e){if(e&&e.__esModule)return e;var i={};if(e!=null)for(var o=t(e),s=0;s<o.length;s++)o[s]!=="default"&&OR(i,e,o[s]);return PR(i,e),i}})();Object.defineProperty(De,"__esModule",{value:!0});De.tokenizer=void 0;var $2=k2(y2()),jt=di(),Ui=k2(gr()),NR=/^[a-zA-Z_$]$/i,LR=/^[a-zA-Z0-9_$]$/i,w2=/\d/,IR=t=>{let e=0,i,o={type:jt.types.ROOT,stack:[]},s=o,n=o.stack,r=[],a=[],l=0,c=d=>{throw new SyntaxError(`Invalid regular expression: /${t}/: Nothing to repeat at column ${d-1}`)},u=$2.strToChars(t);for(;e<u.length;)switch(i=u[e++]){case"\\":if(e===u.length)throw new SyntaxError(`Invalid regular expression: /${t}/: \\ at end of pattern`);switch(i=u[e++]){case"b":n.push({type:jt.types.POSITION,value:"b"});break;case"B":n.push({type:jt.types.POSITION,value:"B"});break;case"w":n.push(Ui.words());break;case"W":n.push(Ui.notWords());break;case"d":n.push(Ui.ints());break;case"D":n.push(Ui.notInts());break;case"s":n.push(Ui.whitespace());break;case"S":n.push(Ui.notWhitespace());break;default:if(w2.test(i)){let d=i;for(;e<u.length&&w2.test(u[e]);)d+=u[e++];let p=parseInt(d,10),m={type:jt.types.REFERENCE,value:p};n.push(m),a.push({reference:m,stack:n,index:n.length-1})}else n.push({type:jt.types.CHAR,value:i.charCodeAt(0)})}break;case"^":n.push({type:jt.types.POSITION,value:"^"});break;case"$":n.push({type:jt.types.POSITION,value:"$"});break;case"[":{let d;u[e]==="^"?(d=!0,e++):d=!1;let p=$2.tokenizeClass(u.slice(e),t);e+=p[1],n.push({type:jt.types.SET,set:p[0],not:d});break}case".":n.push(Ui.anyChar());break;case"(":{let d={type:jt.types.GROUP,stack:[],remember:!0};if(u[e]==="?")if(i=u[e+1],e+=2,i==="=")d.followedBy=!0,d.remember=!1;else if(i==="!")d.notFollowedBy=!0,d.remember=!1;else if(i==="<"){let p="";if(NR.test(u[e]))p+=u[e],e++;else throw new SyntaxError(`Invalid regular expression: /${t}/: Invalid capture group name, character '${u[e]}' after '<' at column ${e+1}`);for(;e<u.length&&LR.test(u[e]);)p+=u[e],e++;if(u[e]!==">")throw new SyntaxError(`Invalid regular expression: /${t}/: Unclosed capture group name, expected '>', found '${u[e]}' at column ${e+1}`);d.name=p,e++}else if(i===":")d.remember=!1;else throw new SyntaxError(`Invalid regular expression: /${t}/: Invalid group, character '${i}' after '?' at column ${e-1}`);else l+=1;n.push(d),r.push(s),s=d,n=d.stack;break}case")":if(r.length===0)throw new SyntaxError(`Invalid regular expression: /${t}/: Unmatched ) at column ${e-1}`);s=r.pop(),n=s.options?s.options[s.options.length-1]:s.stack;break;case"|":{s.options||(s.options=[s.stack],delete s.stack);let d=[];s.options.push(d),n=d;break}case"{":{let d=/^(\d+)(,(\d+)?)?\}/.exec(u.slice(e)),p,m;d!==null?(n.length===0&&c(e),p=parseInt(d[1],10),m=d[2]?d[3]?parseInt(d[3],10):1/0:p,e+=d[0].length,n.push({type:jt.types.REPETITION,min:p,max:m,value:n.pop()})):n.push({type:jt.types.CHAR,value:123});break}case"?":n.length===0&&c(e),n.push({type:jt.types.REPETITION,min:0,max:1,value:n.pop()});break;case"+":n.length===0&&c(e),n.push({type:jt.types.REPETITION,min:1,max:1/0,value:n.pop()});break;case"*":n.length===0&&c(e),n.push({type:jt.types.REPETITION,min:0,max:1/0,value:n.pop()});break;default:n.push({type:jt.types.CHAR,value:i.charCodeAt(0)})}if(r.length!==0)throw new SyntaxError(`Invalid regular expression: /${t}/: Unterminated group`);return RR(a,l),o};De.tokenizer=IR;function RR(t,e){for(let i of t.reverse())if(e<i.reference.value){i.reference.type=jt.types.CHAR;let o=i.reference.value.toString();if(i.reference.value=parseInt(o,8),!/^[0-7]+$/.test(o)){let s=0;for(;o[s]!=="8"&&o[s]!=="9";)s+=1;if(s===0?(i.reference.value=o.charCodeAt(0),s+=1):i.reference.value=parseInt(o.slice(0,s),8),o.length>s){let n=i.stack.splice(i.index+1);for(let r of o.slice(s))i.stack.push({type:jt.types.CHAR,value:r.charCodeAt(0)});i.stack.push(...n)}}}}});var _2=ie(Wt=>{"use strict";var DR=Wt&&Wt.__createBinding||(Object.create?(function(t,e,i,o){o===void 0&&(o=i);var s=Object.getOwnPropertyDescriptor(e,i);(!s||("get"in s?!e.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return e[i]}}),Object.defineProperty(t,o,s)}):(function(t,e,i,o){o===void 0&&(o=i),t[o]=e[i]})),jR=Wt&&Wt.__setModuleDefault||(Object.create?(function(t,e){Object.defineProperty(t,"default",{enumerable:!0,value:e})}):function(t,e){t.default=e}),FR=Wt&&Wt.__importStar||(function(){var t=function(e){return t=Object.getOwnPropertyNames||function(i){var o=[];for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(o[o.length]=s);return o},t(e)};return function(e){if(e&&e.__esModule)return e;var i={};if(e!=null)for(var o=t(e),s=0;s<o.length;s++)o[s]!=="default"&&DR(i,e,o[s]);return jR(i,e),i}})();Object.defineProperty(Wt,"__esModule",{value:!0});Wt.NOTANYCHAR=Wt.WHITESPACE=Wt.WORDS=Wt.INTS=void 0;var br=FR(gr()),x2=di();function vr(t){let e={},i=0;for(let o of t)o.type===x2.types.CHAR&&(e[o.value]=!0),o.type===x2.types.RANGE&&(e[`${o.from}-${o.to}`]=!0),i+=1;return{lookup:()=>Object.assign({},e),len:i}}Wt.INTS=vr(br.ints().set);Wt.WORDS=vr(br.words().set);Wt.WHITESPACE=vr(br.whitespace().set);Wt.NOTANYCHAR=vr(br.anyChar().set)});var E2=ie(je=>{"use strict";var BR=je&&je.__createBinding||(Object.create?(function(t,e,i,o){o===void 0&&(o=i);var s=Object.getOwnPropertyDescriptor(e,i);(!s||("get"in s?!e.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return e[i]}}),Object.defineProperty(t,o,s)}):(function(t,e,i,o){o===void 0&&(o=i),t[o]=e[i]})),HR=je&&je.__setModuleDefault||(Object.create?(function(t,e){Object.defineProperty(t,"default",{enumerable:!0,value:e})}):function(t,e){t.default=e}),WR=je&&je.__importStar||(function(){var t=function(e){return t=Object.getOwnPropertyNames||function(i){var o=[];for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(o[o.length]=s);return o},t(e)};return function(e){if(e&&e.__esModule)return e;var i={};if(e!=null)for(var o=t(e),s=0;s<o.length;s++)o[s]!=="default"&&BR(i,e,o[s]);return HR(i,e),i}})();Object.defineProperty(je,"__esModule",{value:!0});je.setChar=wr;je.writeSetTokens=S2;var kr=di(),yr=WR(_2());function wr(t){return t===94?"\\^":t===92?"\\\\":t===93?"\\]":t===45?"\\-":String.fromCharCode(t)}function $r(t,{lookup:e,len:i}){if(i!==t.length)return!1;let o=e();for(let s of t){if(s.type===kr.types.SET)return!1;let n=s.type===kr.types.CHAR?s.value:`${s.from}-${s.to}`;if(o[n])o[n]=!1;else return!1}return!0}function S2(t,e=!1){if($r(t.set,yr.INTS))return t.not?"\\D":"\\d";if($r(t.set,yr.WORDS))return t.not?"\\W":"\\w";if(t.not&&$r(t.set,yr.NOTANYCHAR))return".";if($r(t.set,yr.WHITESPACE))return t.not?"\\S":"\\s";let i="";for(let s=0;s<t.set.length;s++){let n=t.set[s];i+=qR(n)}let o=`${t.not?"^":""}${i}`;return e?o:`[${o}]`}function qR(t){return t.type===kr.types.CHAR?wr(t.value):t.type===kr.types.RANGE?`${wr(t.from)}-${wr(t.to)}`:S2(t,!0)}});var Il=ie(Ao=>{"use strict";Object.defineProperty(Ao,"__esModule",{value:!0});Ao.reconstruct=void 0;var xi=di(),Ll=E2(),A2=t=>t.map(Ao.reconstruct).join(""),T2=t=>{if("options"in t)return t.options.map(A2).join("|");if("stack"in t)return A2(t.stack);throw new Error("options or stack must be Root or Group token")},VR=t=>{switch(t.type){case xi.types.ROOT:return T2(t);case xi.types.CHAR:{let e=String.fromCharCode(t.value);return(/[[\\{}$^.|?*+()]/.test(e)?"\\":"")+e}case xi.types.POSITION:return t.value==="^"||t.value==="$"?t.value:`\\${t.value}`;case xi.types.REFERENCE:return`\\${t.value}`;case xi.types.SET:return(0,Ll.writeSetTokens)(t);case xi.types.GROUP:return`(${t.name?`?<${t.name}>`:t.remember?"":t.followedBy?"?=":t.notFollowedBy?"?!":"?:"}${T2(t)})`;case xi.types.REPETITION:{let{min:e,max:i}=t,o;return e===0&&i===1?o="?":e===1&&i===1/0?o="+":e===0&&i===1/0?o="*":i===1/0?o=`{${e},}`:e===i?o=`{${e}}`:o=`{${e},${i}}`,`${(0,Ao.reconstruct)(t.value)}${o}`}case xi.types.RANGE:return`${(0,Ll.setChar)(t.from)}-${(0,Ll.setChar)(t.to)}`;default:throw new Error(`Invalid token type ${t}`)}};Ao.reconstruct=VR});var M2=ie((ye,xr)=>{"use strict";var UR=ye&&ye.__createBinding||(Object.create?(function(t,e,i,o){o===void 0&&(o=i);var s=Object.getOwnPropertyDescriptor(e,i);(!s||("get"in s?!e.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return e[i]}}),Object.defineProperty(t,o,s)}):(function(t,e,i,o){o===void 0&&(o=i),t[o]=e[i]})),Rl=ye&&ye.__exportStar||function(t,e){for(var i in t)i!=="default"&&!Object.prototype.hasOwnProperty.call(e,i)&&UR(e,t,i)};Object.defineProperty(ye,"__esModule",{value:!0});ye.types=void 0;var C2=di();Object.defineProperty(ye,"types",{enumerable:!0,get:function(){return C2.types}});Rl(Nl(),ye);Rl(Il(),ye);var z2=Nl(),KR=Il();Rl(di(),ye);ye.default=z2.tokenizer;xr.exports=z2.tokenizer;xr.exports.types=C2.types;xr.exports.reconstruct=KR.reconstruct});var O2=ie((xlt,Is)=>{"use strict";var GR=(t,e)=>1+e-t,Me=class{constructor(e,i){this.low=e,this.high=i,this.length=GR(e,i)}toString(){return this.low===this.high?this.low.toString():`${this.low}-${this.high}`}},Dl=(t,e)=>new Me(t,e===void 0?t:e),jl=(t,e)=>{let i=0,o=t.length;for(;i<o;){let s=i+o>>>1;t[s].high<e?i=s+1:o=s}return i},To=class t{static{this.DRange=t}static{this.default=t}constructor(e,i){if(e instanceof t){this.ranges=e.ranges.slice(),this.length=e.length;return}this.ranges=[],this.length=0,e!=null&&this.add(e,i)}_addSubRange(e){let i=this.ranges,o=i.length;if(o===0||i[o-1].high+1<e.low){i.push(e),this.length+=e.length;return}let s=jl(i,e.low-1),n=e.low,r=e.high,a=s,l=0;for(;a<o&&i[a].low<=r+1;)i[a].low<n&&(n=i[a].low),i[a].high>r&&(r=i[a].high),l+=i[a].length,a++;let c=n===e.low&&r===e.high?e:new Me(n,r);i.splice(s,a-s,c),this.length+=c.length-l}add(e,i){if(!(e instanceof t))return this._addSubRange(Dl(e,i)),this;let o=this.ranges,s=e.ranges,n=[],r=0,a=0,l=0,c=u=>{let d=n[n.length-1];if(!d||d.high+1<u.low)n.push(u),r+=u.length;else if(u.high>d.high){let p=new Me(d.low,u.high);r+=p.length-d.length,n[n.length-1]=p}};for(;a<o.length&&l<s.length;)o[a].low<=s[l].low?c(o[a++]):c(s[l++]);for(;a<o.length;)c(o[a++]);for(;l<s.length;)c(s[l++]);return this.ranges=n,this.length=r,this}_subtractSubRange(e){let i=this.ranges,o=i.length,s=jl(i,e.low),n=s,r=[],a=0,l=0;for(;n<o&&i[n].low<=e.high;){let c=i[n];if(a+=c.length,c.low<e.low){let u=new Me(c.low,e.low-1);r.push(u),l+=u.length}if(c.high>e.high){let u=new Me(e.high+1,c.high);r.push(u),l+=u.length}n++}n>s&&(i.splice(s,n-s,...r),this.length+=l-a)}subtract(e,i){if(e instanceof t){let o=this.ranges,s=e.ranges,n=[],r=0,a=0;for(let l=0;l<o.length;l++){let c=o[l].low,u=o[l].high;for(;a<s.length&&s[a].high<c;)a++;for(;a<s.length&&s[a].low<=u;){if(s[a].low>c){let d=new Me(c,s[a].low-1);n.push(d),r+=d.length}if(s[a].high>=u){c=u+1;break}c=s[a].high+1,a++}if(c<=u){let d=c===o[l].low?o[l]:new Me(c,u);n.push(d),r+=d.length}}this.ranges=n,this.length=r}else e!=null&&this._subtractSubRange(Dl(e,i));return this}intersect(e,i){let o=[],s=0;if(e instanceof t){let n=this.ranges,r=e.ranges,a=0,l=0;for(;a<n.length&&l<r.length;){let c=Math.max(n[a].low,r[l].low),u=Math.min(n[a].high,r[l].high);if(c<=u){let d=new Me(c,u);o.push(d),s+=d.length}n[a].high<r[l].high?a++:l++}}else if(e!=null){let n=Dl(e,i),r=this.ranges,a=jl(r,n.low);for(;a<r.length&&r[a].low<=n.high;){let l=Math.max(r[a].low,n.low),c=Math.min(r[a].high,n.high),u=new Me(l,c);o.push(u),s+=u.length,a++}}return this.ranges=o,this.length=s,this}index(e){let i=0;for(;i<this.ranges.length&&this.ranges[i].length<=e;)e-=this.ranges[i].length,i++;return this.ranges[i].low+e}toString(){return`[ ${this.ranges.join(", ")} ]`}clone(){return new t(this)}numbers(){let e=new Array(this.length),i=0;for(let o=0;o<this.ranges.length;o++){let{low:s,high:n}=this.ranges[o];for(let r=s;r<=n;r++)e[i++]=r}return e}subranges(){return this.ranges.map(e=>({low:e.low,high:e.high,length:e.length}))}};Is.exports=To;Is.exports.default=To;Is.exports.DRange=To;Is.exports=To});var N2=ie((ui,P2)=>{"use strict";var ZR=ui&&ui.__createBinding||(Object.create?(function(t,e,i,o){o===void 0&&(o=i);var s=Object.getOwnPropertyDescriptor(e,i);(!s||("get"in s?!e.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return e[i]}}),Object.defineProperty(t,o,s)}):(function(t,e,i,o){o===void 0&&(o=i),t[o]=e[i]})),YR=ui&&ui.__setModuleDefault||(Object.create?(function(t,e){Object.defineProperty(t,"default",{enumerable:!0,value:e})}):function(t,e){t.default=e}),JR=ui&&ui.__importStar||function(t){if(t&&t.__esModule)return t;var e={};if(t!=null)for(var i in t)i!=="default"&&Object.prototype.hasOwnProperty.call(t,i)&&ZR(e,t,i);return YR(e,t),e};Object.defineProperty(ui,"__esModule",{value:!0});var $e=JR(M2()),_r=O2(),Sr=class t{constructor(e,i){if(this._setDefaults(e),e instanceof RegExp)this.ignoreCase=e.ignoreCase,this.multiline=e.multiline,e=e.source;else if(typeof e=="string")this.ignoreCase=!!(i&&i.indexOf("i")!==-1),this.multiline=!!(i&&i.indexOf("m")!==-1);else throw Error("Expected a regexp or string");this.tokens=(0,$e.default)(e)}_setDefaults(e){this.max=typeof e!="string"&&e.max!=null?e.max:t.prototype.max!=null?t.prototype.max:100,this.defaultRange=typeof e!="string"&&e.defaultRange?e.defaultRange:this.defaultRange.clone(),typeof e!="string"&&e.randInt&&(this.randInt=e.randInt)}gen(){return this._gen(this.tokens,[])}_gen(e,i){switch(e.type){case $e.types.ROOT:case $e.types.GROUP:if(e.type===$e.types.GROUP){if(e.followedBy||e.notFollowedBy)return"";e.remember&&e.groupNumber===void 0&&(e.groupNumber=i.push(null)-1)}let o=e.options?this._randSelect(e.options):e.stack,s="";for(let a=0,l=o.length;a<l;a++)s+=this._gen(o[a],i);return e.type===$e.types.GROUP&&e.remember&&(i[e.groupNumber]=s),s;case $e.types.POSITION:return"";case $e.types.SET:let n=this._expand(e);return n.length?String.fromCodePoint(n.index(this.randInt(0,n.length-1))):"";case $e.types.REPETITION:{let a=this.randInt(e.min,e.max===1/0?e.min+this.max:e.max),l="";for(let c=0;c<a;c++)l+=this._gen(e.value,i);return l}case $e.types.REFERENCE:return i[e.value-1]||"";case $e.types.CHAR:let r=this.ignoreCase&&this._randBool()?this._toOtherCase(e.value):e.value;return String.fromCodePoint(r)}}_toOtherCase(e){return e+(97<=e&&e<=122?-32:65<=e&&e<=90?32:0)}_randBool(){return!this.randInt(0,1)}_randSelect(e){return e[this.randInt(0,e.length-1)]}_expand(e){if(e.type===$e.types.CHAR)return new _r(e.value);if(e.type===$e.types.RANGE)return new _r(e.from,e.to);{let i=new _r;for(let o=0;o<e.set.length;o++){let s=this._expand(e.set[o]);if(i.add(s),this.ignoreCase)for(let n=0;n<s.length;n++){let r=s.index(n),a=this._toOtherCase(r);r!==a&&i.add(a)}}return e.not?this.defaultRange.clone().subtract(i):this.defaultRange.clone().intersect(i)}}randInt(e,i){return e+Math.floor(Math.random()*(1+i-e))}get defaultRange(){return this._range=this._range||new _r(32,126)}set defaultRange(e){this._range=e}static randexp(e,i){let o;return typeof e=="string"&&(e=new RegExp(e,i)),e._randexp===void 0?(o=new t(e,i),e._randexp=o):(o=e._randexp,o._setDefaults(e)),o.gen()}static sugar(){RegExp.prototype.gen=function(){return t.randexp(this)}}};ui.default=Sr;P2.exports=Sr});var Er=h(()=>{});var L2=h(()=>{});var Ar=h(()=>{pr()});var Fl=h(()=>{Er();});var I2=h(()=>{Fl();});var Tr,R2=h(()=>{Tr=class{constructor(){this.settled=!1,this.promise=new Promise((e,i)=>{this._resolve=e,this._reject=i})}resolve(e){this.settled=!0,this._resolve(e)}reject(e){this.settled=!0,this._reject(e)}}});var tD,D2=h(()=>{R2();Er();hr();Ar();tD=new Tr;tD.resolve()});var j2=h(()=>{pr();Ar();});var Ki=h(()=>{Er();dr();L2();Ar();Fl();I2();D2();j2();});var DS={};f(DS,{default:()=>lD});var lD,jS=h(()=>{lD={picked:t=>`${t} is opgetel. Gebruik die pyltjiesleutels om 'n plek te kies, Enter om te los, Escape om te kanselleer.`,pickedLink:t=>`${t} word gekoppel. Gebruik die pyltjiesleutels om te kies waaraan dit gekoppel moet word, Enter om te koppel, Escape om te kanselleer.`,selected:t=>`${t} is gekies. Klik waar dit heen moet, of klik weer daarop om te kanselleer.`,nextTarget:"Tab skuif na die volgende teiken.",over:(t,e)=>e?`${t?`${t}, `:""}posisie ${e.index} van ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} van links, ${i} van bo`,dropped:(t,e)=>e?`${t} is op ${e} gelos.`:`${t} is gelos.`,copied:(t,e)=>e?`${t} is by ${e} gevoeg.`:`${t} is bygevoeg.`,linked:(t,e)=>`${t} is aan ${e} gekoppel.`,cancelled:()=>"Gekanselleer.",notAllowed:"Gekanselleer. Dit word nie meer hier toegelaat nie."}});var FS={};f(FS,{default:()=>cD});var cD,BS=h(()=>{cD={picked:t=>`${t} is opgetel. Gebruik die pyltjiesleutels om 'n plek te kies, Enter om te los, Escape om te kanselleer.`,pickedLink:t=>`${t} word gekoppel. Gebruik die pyltjiesleutels om te kies waaraan dit gekoppel moet word, Enter om te koppel, Escape om te kanselleer.`,selected:t=>`${t} is gekies. Klik waar dit heen moet, of klik weer daarop om te kanselleer.`,nextTarget:"Tab skuif na die volgende teiken.",over:(t,e)=>e?`${t?`${t}, `:""}posisie ${e.index} van ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} van links, ${i} van bo`,dropped:(t,e)=>e?`${t} is op ${e} gelos.`:`${t} is gelos.`,copied:(t,e)=>e?`${t} is by ${e} gevoeg.`:`${t} is bygevoeg.`,linked:(t,e)=>`${t} is aan ${e} gekoppel.`,cancelled:()=>"Gekanselleer.",notAllowed:"Gekanselleer. Dit word nie meer hier toegelaat nie."}});var HS={};f(HS,{default:()=>dD});var dD,WS=h(()=>{dD={picked:t=>`${t} ተነስቷል። ቦታ ለመምረጥ የቀስት ቁልፎችን ይጠቀሙ፣ ለመጣል Enter፣ ለመሰረዝ Escape ይጫኑ።`,pickedLink:t=>`${t} በማገናኘት ላይ ነው። የሚገናኝበትን ለመምረጥ የቀስት ቁልፎችን ይጠቀሙ፣ ለማገናኘት Enter፣ ለመሰረዝ Escape ይጫኑ።`,selected:t=>`${t} ተመርጧል። መሄድ ያለበት ቦታ ላይ ጠቅ ያድርጉ፣ ወይም ለመሰረዝ እንደገና ጠቅ ያድርጉት።`,nextTarget:"Tab ወደሚቀጥለው መድረሻ ይወስዳል።",over:(t,e)=>e?`${t?`${t}, `:""}ቦታ ${e.index} ከ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}ከግራ ${e}፣ ከላይ ${i}`,dropped:(t,e)=>e?`${t} በ${e} ላይ ተጥሏል።`:`${t} ተጥሏል።`,copied:(t,e)=>e?`${t} ወደ ${e} ተጨምሯል።`:`${t} ተጨምሯል።`,linked:(t,e)=>`${t} ከ${e} ጋር ተገናኝቷል።`,cancelled:()=>"ተሰርዟል።",notAllowed:"ተሰርዟል። ይህ እዚህ ከአሁን በኋላ አይፈቀድም።"}});var qS={};f(qS,{default:()=>uD});var uD,VS=h(()=>{uD={picked:t=>`تم التقاط ${t}. استخدم مفاتيح الأسهم لاختيار مكان، ثم Enter للإفلات أو Escape للإلغاء.`,pickedLink:t=>`جارٍ ربط ${t}. استخدم مفاتيح الأسهم لاختيار ما سيُربط به، ثم Enter للربط أو Escape للإلغاء.`,selected:t=>`تم تحديد ${t}. انقر على المكان المطلوب، أو انقر عليه مرة أخرى للإلغاء.`,nextTarget:"ينقلك مفتاح Tab إلى الهدف التالي.",over:(t,e)=>e?`${t?`${t}, `:""}الموضع ${e.index} من ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} من اليسار، ${i} من الأعلى`,dropped:(t,e)=>e?`تم إفلات ${t} في ${e}.`:`تم إفلات ${t}.`,copied:(t,e)=>e?`تمت إضافة ${t} إلى ${e}.`:`تمت إضافة ${t}.`,linked:(t,e)=>`تم ربط ${t} بـ ${e}.`,cancelled:()=>"تم الإلغاء.",notAllowed:"تم الإلغاء. لم يعد هذا مسموحًا هنا."}});var US={};f(US,{default:()=>pD});var pD,KS=h(()=>{pD={picked:t=>`${t} götürüldü. Yer seçmək üçün ox düymələrindən, yerə qoymaq üçün Enter düyməsindən, ləğv etmək üçün Escape düyməsindən istifadə edin.`,pickedLink:t=>`${t} birləşdirilir. Birləşdiriləcək hədəfi seçmək üçün ox düymələrindən, birləşdirmək üçün Enter düyməsindən, ləğv etmək üçün Escape düyməsindən istifadə edin.`,selected:t=>`${t} seçildi. Gedəcəyi yerə klikləyin və ya ləğv etmək üçün ona yenidən klikləyin.`,nextTarget:"Tab düyməsi növbəti hədəfə keçir.",over:(t,e)=>e?`${t?`${t}, `:""}mövqe ${e.index} / ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}soldan ${e}, yuxarıdan ${i}`,dropped:(t,e)=>e?`${t} yerə qoyuldu. Hədəf: ${e}.`:`${t} yerə qoyuldu.`,copied:(t,e)=>e?`${t} əlavə olundu. Hədəf: ${e}.`:`${t} əlavə olundu.`,linked:(t,e)=>`${t} birləşdirildi. Hədəf: ${e}.`,cancelled:()=>"Ləğv edildi.",notAllowed:"Ləğv edildi. Buna artıq burada icazə verilmir."}});var GS={};f(GS,{default:()=>hD});var hD,ZS=h(()=>{hD={picked:t=>`Узяты элемент «${t}». Стрэлкамі абярыце месца, Enter — пакласці, Escape — скасаваць.`,pickedLink:t=>`Звязванне: «${t}». Стрэлкамі абярыце, з чым звязаць, Enter — звязаць, Escape — скасаваць.`,selected:t=>`Абраны элемент «${t}». Пстрыкніце там, куды яго трэба змясціць, або пстрыкніце па ім яшчэ раз, каб скасаваць.`,nextTarget:"Tab пераходзіць да наступнай мэты.",over:(t,e)=>e?`${t?`${t}, `:""}пазіцыя ${e.index} з ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} злева, ${i} зверху`,dropped:(t,e)=>e?`«${t}» змешчаны ў «${e}».`:`«${t}» змешчаны.`,copied:(t,e)=>e?`«${t}» дададзены ў «${e}».`:`«${t}» дададзены.`,linked:(t,e)=>`«${t}» звязаны з «${e}».`,cancelled:()=>"Скасавана.",notAllowed:"Скасавана. Тут гэта больш не дазволена."}});var YS={};f(YS,{default:()=>fD});var fD,JS=h(()=>{fD={picked:t=>`Вдигнахте ${t}. С клавишите със стрелки изберете място, с Enter пуснете, с Escape откажете.`,pickedLink:t=>`Свързване на ${t}. С клавишите със стрелки изберете с какво да се свърже, с Enter свържете, с Escape откажете.`,selected:t=>`Избрахте ${t}. Щракнете там, където трябва да отиде, или щракнете отново върху него, за да откажете.`,nextTarget:"Tab премества към следващата цел.",over:(t,e)=>e?`${t?`${t}, `:""}позиция ${e.index} от ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} отляво, ${i} отгоре`,dropped:(t,e)=>e?`${t} е пуснат върху ${e}.`:`${t} е пуснат.`,copied:(t,e)=>e?`${t} е добавен към ${e}.`:`${t} е добавен.`,linked:(t,e)=>`${t} е свързан с ${e}.`,cancelled:()=>"Отказано.",notAllowed:"Отказано. Това вече не е позволено тук."}});var XS={};f(XS,{default:()=>mD});var mD,QS=h(()=>{mD={picked:t=>`${t} তোলা হয়েছে। জায়গা বেছে নিতে তীর কী, ছাড়তে Enter এবং বাতিল করতে Escape চাপুন।`,pickedLink:t=>`${t} সংযুক্ত করা হচ্ছে। কীসের সঙ্গে সংযুক্ত করবেন তা বেছে নিতে তীর কী, সংযুক্ত করতে Enter এবং বাতিল করতে Escape চাপুন।`,selected:t=>`${t} নির্বাচিত। যেখানে রাখতে চান সেখানে ক্লিক করুন, অথবা বাতিল করতে এটিতে আবার ক্লিক করুন।`,nextTarget:"Tab চাপলে পরবর্তী লক্ষ্যে যাওয়া যায়।",over:(t,e)=>e?`${t?`${t}, `:""}${e.count}টির মধ্যে অবস্থান ${e.index}`:t,at:(t,e,i)=>`${t?`${t}, `:""}বাঁ দিক থেকে ${e}, উপর থেকে ${i}`,dropped:(t,e)=>e?`${t} ছাড়া হয়েছে: ${e}।`:`${t} ছাড়া হয়েছে।`,copied:(t,e)=>e?`${t} যোগ করা হয়েছে: ${e}।`:`${t} যোগ করা হয়েছে।`,linked:(t,e)=>`${t} ও ${e} সংযুক্ত হয়েছে।`,cancelled:()=>"বাতিল করা হয়েছে।",notAllowed:"বাতিল করা হয়েছে। এখানে এটি আর অনুমোদিত নয়।"}});var tE={};f(tE,{default:()=>gD});var gD,eE=h(()=>{gD={picked:t=>`Podignuto: ${t}. Strelicama odaberite mjesto, tipkom Enter ispustite, tipkom Escape odustanite.`,pickedLink:t=>`Povezivanje: ${t}. Strelicama odaberite s čim ga povezati, tipkom Enter povežite, tipkom Escape odustanite.`,selected:t=>`Odabrano: ${t}. Kliknite gdje treba ići ili ponovo kliknite na njega da biste odustali.`,nextTarget:"Tab prelazi na sljedeći cilj.",over:(t,e)=>e?`${t?`${t}, `:""}pozicija ${e.index} od ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} slijeva, ${i} odozgo`,dropped:(t,e)=>e?`${t} je ispušteno na ${e}.`:`${t} je ispušteno.`,copied:(t,e)=>e?`${t} je dodano u ${e}.`:`${t} je dodano.`,linked:(t,e)=>`${t} je povezano s ${e}.`,cancelled:()=>"Otkazano.",notAllowed:"Otkazano. Ovo ovdje više nije dozvoljeno."}});var iE={};f(iE,{default:()=>bD});var bD,oE=h(()=>{bD={picked:t=>`${t} recollit. Feu servir les fletxes per triar un lloc, Retorn per deixar anar, Esc per cancel·lar.`,pickedLink:t=>`Enllaçant ${t}. Feu servir les fletxes per triar amb què enllaçar-lo, Retorn per enllaçar, Esc per cancel·lar.`,selected:t=>`${t} seleccionat. Feu clic on ha d’anar, o feu clic de nou sobre l’element per cancel·lar.`,nextTarget:"La tecla Tab passa a la destinació següent.",over:(t,e)=>e?`${t?`${t}, `:""}posició ${e.index} de ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} des de l’esquerra, ${i} des de dalt`,dropped:(t,e)=>e?`${t} deixat anar a ${e}.`:`${t} deixat anar.`,copied:(t,e)=>e?`${t} afegit a ${e}.`:`${t} afegit.`,linked:(t,e)=>`${t} enllaçat amb ${e}.`,cancelled:()=>"Cancel·lat.",notAllowed:"Cancel·lat. Ja no es permet aquí."}});var sE={};f(sE,{default:()=>vD});var vD,nE=h(()=>{vD={picked:t=>`${t} arreplegat. Feu servir les fletxes per triar un lloc, Retorn per deixar anar, Esc per cancel·lar.`,pickedLink:t=>`Enllaçant ${t}. Feu servir les fletxes per triar amb què enllaçar-lo, Retorn per enllaçar, Esc per cancel·lar.`,selected:t=>`${t} seleccionat. Feu clic on ha d’anar, o feu clic de nou sobre l’element per cancel·lar.`,nextTarget:"La tecla Tab passa a la destinació següent.",over:(t,e)=>e?`${t?`${t}, `:""}posició ${e.index} de ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} des de l’esquerra, ${i} des de dalt`,dropped:(t,e)=>e?`${t} deixat anar a ${e}.`:`${t} deixat anar.`,copied:(t,e)=>e?`${t} afegit a ${e}.`:`${t} afegit.`,linked:(t,e)=>`${t} enllaçat amb ${e}.`,cancelled:()=>"Cancel·lat.",notAllowed:"Cancel·lat. Ja no es permet ací."}});var rE={};f(rE,{default:()=>yD});var yD,aE=h(()=>{yD={picked:t=>`${t} هەڵگیرا. بۆ هەڵبژاردنی شوێنێک کلیلەکانی تیر بەکاربهێنن، بۆ دانان Enter و بۆ هەڵوەشاندنەوە Escape بکەن.`,pickedLink:t=>`${t} بەستراوەتەوە. بۆ هەڵبژاردنی ئەوەی پێی دەبەستریتەوە کلیلەکانی تیر بەکاربهێنن، بۆ بەستنەوە Enter و بۆ هەڵوەشاندنەوە Escape بکەن.`,selected:t=>`${t} هەڵبژێردرا. کرتە لەو شوێنە بکەن کە دەبێت بچێتە ئەوێ، یان بۆ هەڵوەشاندنەوە جارێکی تر کرتەی لێ بکەن.`,nextTarget:"Tab دەچێتە ئامانجی دواتر.",over:(t,e)=>e?`${t?`${t}, `:""}شوێنی ${e.index} لە ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} لە لای چەپەوە، ${i} لە سەرەوە`,dropped:(t,e)=>e?`${t} لە ${e} دانرا.`:`${t} دانرا.`,copied:(t,e)=>e?`${t} زیاد کرا بۆ ${e}.`:`${t} زیاد کرا.`,linked:(t,e)=>`${t} بە ${e} بەسترایەوە.`,cancelled:()=>"هەڵوەشێنرایەوە.",notAllowed:"هەڵوەشێنرایەوە. ئەمە چیتر لێرە ڕێگەپێدراو نییە."}});var lE={};f(lE,{default:()=>$D});var $D,cE=h(()=>{$D={picked:t=>`${t} هەڵگیرا. بۆ هەڵبژاردنی شوێنێک کلیلەکانی تیر بەکاربهێنن، بۆ دانان Enter و بۆ هەڵوەشاندنەوە Escape بکەن.`,pickedLink:t=>`${t} بەستراوەتەوە. بۆ هەڵبژاردنی ئەوەی پێی دەبەستریتەوە کلیلەکانی تیر بەکاربهێنن، بۆ بەستنەوە Enter و بۆ هەڵوەشاندنەوە Escape بکەن.`,selected:t=>`${t} هەڵبژێردرا. کرتە لەو شوێنە بکەن کە دەبێت بچێتە ئەوێ، یان بۆ هەڵوەشاندنەوە جارێکی تر کرتەی لێ بکەن.`,nextTarget:"Tab دەچێتە ئامانجی دواتر.",over:(t,e)=>e?`${t?`${t}, `:""}شوێنی ${e.index} لە ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} لە لای چەپەوە، ${i} لە سەرەوە`,dropped:(t,e)=>e?`${t} لە ${e} دانرا.`:`${t} دانرا.`,copied:(t,e)=>e?`${t} زیاد کرا بۆ ${e}.`:`${t} زیاد کرا.`,linked:(t,e)=>`${t} بە ${e} بەسترایەوە.`,cancelled:()=>"هەڵوەشێنرایەوە.",notAllowed:"هەڵوەشێنرایەوە. ئەمە چیتر لێرە ڕێگەپێدراو نییە."}});var dE={};f(dE,{default:()=>wD});var wD,uE=h(()=>{wD={picked:t=>`Zvednuto: ${t}. Šipkami vyberte místo, klávesou Enter položte, klávesou Escape zrušte.`,pickedLink:t=>`Propojování: ${t}. Šipkami vyberte cíl propojení, klávesou Enter propojte, klávesou Escape zrušte.`,selected:t=>`Vybráno: ${t}. Klikněte na místo, kam to patří, nebo kliknutím znovu zrušte.`,nextTarget:"Klávesa Tab přejde na další cíl.",over:(t,e)=>e?`${t?`${t}, `:""}pozice ${e.index} z ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} zleva, ${i} shora`,dropped:(t,e)=>e?`Položeno: ${t}, cíl: ${e}.`:`Položeno: ${t}.`,copied:(t,e)=>e?`Přidáno: ${t}, cíl: ${e}.`:`Přidáno: ${t}.`,linked:(t,e)=>`Propojeno: ${t} a ${e}.`,cancelled:()=>"Zrušeno.",notAllowed:"Zrušeno. Zde to už není povoleno."}});var pE={};f(pE,{default:()=>kD});var kD,hE=h(()=>{kD={picked:t=>`Codwyd: ${t}. Defnyddiwch yr allweddi saeth i ddewis lle, Enter i ollwng, Escape i ganslo.`,pickedLink:t=>`Cysylltu: ${t}. Defnyddiwch yr allweddi saeth i ddewis beth i'w gysylltu ag ef, Enter i gysylltu, Escape i ganslo.`,selected:t=>`Dewiswyd: ${t}. Cliciwch lle dylai fynd, neu cliciwch arno eto i ganslo.`,nextTarget:"Mae Tab yn symud i'r targed nesaf.",over:(t,e)=>e?`${t?`${t}, `:""}safle ${e.index} o ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} o'r chwith, ${i} o'r brig`,dropped:(t,e)=>e?`Gollyngwyd: ${t}, cyrchfan: ${e}.`:`Gollyngwyd: ${t}.`,copied:(t,e)=>e?`Ychwanegwyd: ${t}, cyrchfan: ${e}.`:`Ychwanegwyd: ${t}.`,linked:(t,e)=>`Cysylltwyd: ${t}, cyrchfan: ${e}.`,cancelled:()=>"Wedi'i ganslo.",notAllowed:"Wedi'i ganslo. Nid yw hyn yn cael ei ganiatáu yma mwyach."}});var fE={};f(fE,{default:()=>xD});var xD,mE=h(()=>{xD={picked:t=>`${t} er samlet op. Brug piletasterne til at vælge en plads, Enter til at slippe, Escape til at annullere.`,pickedLink:t=>`Forbinder ${t}. Brug piletasterne til at vælge, hvad det skal forbindes med, Enter for at forbinde, Escape for at annullere.`,selected:t=>`${t} er valgt. Klik der, hvor det skal hen, eller klik på det igen for at annullere.`,nextTarget:"Tab går til næste mål.",over:(t,e)=>e?`${t?`${t}, `:""}plads ${e.index} af ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} fra venstre, ${i} fra toppen`,dropped:(t,e)=>e?`${t} er sluppet på ${e}.`:`${t} er sluppet.`,copied:(t,e)=>e?`${t} er føjet til ${e}.`:`${t} er tilføjet.`,linked:(t,e)=>`${t} er forbundet med ${e}.`,cancelled:()=>"Annulleret.",notAllowed:"Annulleret. Det er ikke længere tilladt her."}});var gE={};f(gE,{default:()=>_D});var _D,bE=h(()=>{_D={picked:t=>`${t} aufgenommen. Mit den Pfeiltasten einen Platz wählen, mit Enter ablegen, mit Escape abbrechen.`,pickedLink:t=>`Verbindung von ${t}. Mit den Pfeiltasten ein Ziel wählen, mit Enter verbinden, mit Escape abbrechen.`,selected:t=>`${t} ausgewählt. Auf das Ziel klicken, oder zum Abbrechen noch einmal auf das Element.`,nextTarget:"Tab wechselt zum nächsten Ziel.",over:(t,e)=>e?`${t?`${t}, `:""}Platz ${e.index} von ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} von links, ${i} von oben`,dropped:(t,e)=>e?`${t} abgelegt: ${e}.`:`${t} abgelegt.`,copied:(t,e)=>e?`${t} hinzugefügt: ${e}.`:`${t} hinzugefügt.`,linked:(t,e)=>`${t} mit ${e} verbunden.`,cancelled:()=>"Abgebrochen.",notAllowed:"Abgebrochen. Das ist hier nicht mehr erlaubt."}});var vE={};f(vE,{default:()=>SD});var SD,yE=h(()=>{SD={picked:t=>`${t} ނެގުނު. ތަނެއް ހޮވުމަށް އެރޯ ކީތައް ބޭނުންކުރައްވާ، ދޫކުރުމަށް Enter، ކެންސަލް ކުރުމަށް Escape.`,pickedLink:t=>`${t} ލިންކު ކުރަނީ. ލިންކު ކުރަންޖެހޭ ތަނެއް ހޮވުމަށް އެރޯ ކީތައް ބޭނުންކުރައްވާ، ލިންކު ކުރުމަށް Enter، ކެންސަލް ކުރުމަށް Escape.`,selected:t=>`${t} ހޮވިއްޖެ. ބަހައްޓަންޖެހޭ ތަނުގައި ކްލިކް ކުރައްވާ، ނުވަތަ ކެންސަލް ކުރުމަށް އަނެއްކާ ކްލިކް ކުރައްވާ.`,nextTarget:"Tab އިން ދެން އޮތް ހަދަފަށް ގެންދެއެވެ.",over:(t,e)=>e?`${t?`${t}, `:""}${e.count} ގެ ތެރެއިން ${e.index} ވަނަ ތަން`:t,at:(t,e,i)=>`${t?`${t}, `:""}ވާތުން ${e}، މަތިން ${i}`,dropped:(t,e)=>e?`${e} ގައި ${t} ދޫކުރެވުނު.`:`${t} ދޫކުރެވުނު.`,copied:(t,e)=>e?`${e} އަށް ${t} އިތުރުކުރެވުނު.`:`${t} އިތުރުކުރެވުނު.`,linked:(t,e)=>`${t} އަދި ${e} ލިންކު ކުރެވުނު.`,cancelled:()=>"ކެންސަލް ކުރެވުނު.",notAllowed:"ކެންސަލް ކުރެވުނު. މިތަނުގައި މިކަން އިތުރަށް ހުއްދަ ނުވެއެވެ."}});var $E={};f($E,{default:()=>ED});var ED,wE=h(()=>{ED={picked:t=>`Το στοιχείο «${t}» πάρθηκε. Χρησιμοποιήστε τα πλήκτρα βελών για να επιλέξετε θέση, το Enter για να το αφήσετε και το Escape για ακύρωση.`,pickedLink:t=>`Σύνδεση του στοιχείου «${t}». Χρησιμοποιήστε τα πλήκτρα βελών για να επιλέξετε προορισμό, το Enter για σύνδεση και το Escape για ακύρωση.`,selected:t=>`Το στοιχείο «${t}» επιλέχθηκε. Κάντε κλικ στο σημείο όπου πρέπει να πάει ή κάντε ξανά κλικ σε αυτό για ακύρωση.`,nextTarget:"Το Tab μεταβαίνει στον επόμενο προορισμό.",over:(t,e)=>e?`${t?`${t}, `:""}θέση ${e.index} από ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} από αριστερά, ${i} από πάνω`,dropped:(t,e)=>e?`Το στοιχείο «${t}» αφέθηκε στον προορισμό «${e}».`:`Το στοιχείο «${t}» αφέθηκε.`,copied:(t,e)=>e?`Το στοιχείο «${t}» προστέθηκε στον προορισμό «${e}».`:`Το στοιχείο «${t}» προστέθηκε.`,linked:(t,e)=>`Το στοιχείο «${t}» συνδέθηκε με τον προορισμό «${e}».`,cancelled:()=>"Ακυρώθηκε.",notAllowed:"Ακυρώθηκε. Αυτό δεν επιτρέπεται πλέον εδώ."}});var kE={};f(kE,{default:()=>AD});var AD,xE=h(()=>{AD={picked:t=>`${t} recogido. Usa las flechas para elegir un lugar, Intro para soltar, Esc para cancelar.`,pickedLink:t=>`Vinculando ${t}. Usa las flechas para elegir con qué vincularlo, Intro para vincular, Esc para cancelar.`,selected:t=>`${t} seleccionado. Haz clic donde debe ir, o haz clic de nuevo en él para cancelar.`,nextTarget:"Tab pasa al siguiente destino.",over:(t,e)=>e?`${t?`${t}, `:""}posición ${e.index} de ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} desde la izquierda, ${i} desde arriba`,dropped:(t,e)=>e?`${t} soltado en ${e}.`:`${t} soltado.`,copied:(t,e)=>e?`${t} añadido a ${e}.`:`${t} añadido.`,linked:(t,e)=>`${t} vinculado con ${e}.`,cancelled:()=>"Cancelado.",notAllowed:"Cancelado. Ya no se permite aquí."}});var _E={};f(_E,{default:()=>TD});var TD,SE=h(()=>{TD={picked:t=>`Võetud: ${t}. Vali koht nooleklahvidega, pane maha klahviga Enter, tühista klahviga Escape.`,pickedLink:t=>`Ühendamine: ${t}. Vali nooleklahvidega, millega ühendada, ühenda klahviga Enter, tühista klahviga Escape.`,selected:t=>`Valitud: ${t}. Klõpsa kohta, kuhu see peab minema, või klõpsa uuesti, et tühistada.`,nextTarget:"Klahv Tab liigub järgmise sihtkoha juurde.",over:(t,e)=>e?`${t?`${t}, `:""}koht ${e.index}, kokku ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} vasakult, ${i} ülevalt`,dropped:(t,e)=>e?`Maha pandud: ${t}, sihtkoht: ${e}.`:`Maha pandud: ${t}.`,copied:(t,e)=>e?`Lisatud: ${t}, sihtkoht: ${e}.`:`Lisatud: ${t}.`,linked:(t,e)=>`Ühendatud: ${t} ja ${e}.`,cancelled:()=>"Tühistatud.",notAllowed:"Tühistatud. Siin pole see enam lubatud."}});var EE={};f(EE,{default:()=>CD});var CD,AE=h(()=>{CD={picked:t=>`${t} hartu da. Erabili geziak lekua aukeratzeko, Sartu askatzeko eta Esc ezeztatzeko.`,pickedLink:t=>`${t} lotzen. Erabili geziak zertara lotu aukeratzeko, Sartu lotzeko eta Esc ezeztatzeko.`,selected:t=>`${t} hautatu da. Egin klik joan behar duen lekuan, edo egin klik berriro elementuan ezeztatzeko.`,nextTarget:"Tabuladoreak hurrengo helburura pasatzen da.",over:(t,e)=>e?`${t?`${t}, `:""}${e.count} posiziotik ${e.index}garrena`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} ezkerretik, ${i} goitik`,dropped:(t,e)=>e?`${t} ${e} helburuan askatu da.`:`${t} askatu da.`,copied:(t,e)=>e?`${t} ${e} helburuari gehitu zaio.`:`${t} gehitu da.`,linked:(t,e)=>`${t} eta ${e} lotu dira.`,cancelled:()=>"Ezeztatu da.",notAllowed:"Ezeztatu da. Hemen ez dago onartuta jada."}});var TE={};f(TE,{default:()=>zD});var zD,CE=h(()=>{zD={picked:t=>`${t} برداشته شد. با کلیدهای جهت‌دار جایی را انتخاب کنید، با Enter رها کنید یا با Escape لغو کنید.`,pickedLink:t=>`در حال پیوند دادن ${t}. با کلیدهای جهت‌دار مقصد پیوند را انتخاب کنید، با Enter پیوند دهید یا با Escape لغو کنید.`,selected:t=>`${t} انتخاب شد. روی جای موردنظر کلیک کنید یا برای لغو دوباره روی آن کلیک کنید.`,nextTarget:"کلید Tab به هدف بعدی می‌رود.",over:(t,e)=>e?`${t?`${t}, `:""}جایگاه ${e.index} از ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} از چپ، ${i} از بالا`,dropped:(t,e)=>e?`${t} در ${e} رها شد.`:`${t} رها شد.`,copied:(t,e)=>e?`${t} به ${e} افزوده شد.`:`${t} افزوده شد.`,linked:(t,e)=>`${t} به ${e} پیوند داده شد.`,cancelled:()=>"لغو شد.",notAllowed:"لغو شد. این کار دیگر در اینجا مجاز نیست."}});var zE={};f(zE,{default:()=>MD});var MD,ME=h(()=>{MD={picked:t=>`Poimittu: ${t}. Valitse paikka nuolinäppäimillä, pudota Enter-näppäimellä, peruuta Escape-näppäimellä.`,pickedLink:t=>`Yhdistetään: ${t}. Valitse nuolinäppäimillä, mihin yhdistetään, yhdistä Enter-näppäimellä, peruuta Escape-näppäimellä.`,selected:t=>`Valittu: ${t}. Napsauta kohtaa, johon se kuuluu, tai peruuta napsauttamalla uudelleen.`,nextTarget:"Sarkain-näppäin siirtää seuraavaan kohteeseen.",over:(t,e)=>e?`${t?`${t}, `:""}paikka ${e.index}, yhteensä ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} vasemmalta, ${i} ylhäältä`,dropped:(t,e)=>e?`Pudotettu: ${t}, kohde: ${e}.`:`Pudotettu: ${t}.`,copied:(t,e)=>e?`Lisätty: ${t}, kohde: ${e}.`:`Lisätty: ${t}.`,linked:(t,e)=>`Yhdistetty: ${t} ja ${e}.`,cancelled:()=>"Peruttu.",notAllowed:"Peruttu. Tämä ei ole enää sallittua täällä."}});var OE={};f(OE,{default:()=>OD});var OD,PE=h(()=>{OD={picked:t=>`Napulot ang ${t}. Gamitin ang mga arrow key para pumili ng lugar, Enter para ihulog, Escape para kanselahin.`,pickedLink:t=>`Iniuugnay ang ${t}. Gamitin ang mga arrow key para pumili ng iuugnay rito, Enter para iugnay, Escape para kanselahin.`,selected:t=>`Napili ang ${t}. I-click kung saan ito dapat ilagay, o i-click itong muli para kanselahin.`,nextTarget:"Inililipat ng Tab sa susunod na target.",over:(t,e)=>e?`${t?`${t}, `:""}posisyon ${e.index} sa ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} mula sa kaliwa, ${i} mula sa itaas`,dropped:(t,e)=>e?`Inihulog ang ${t} sa ${e}.`:`Inihulog ang ${t}.`,copied:(t,e)=>e?`Idinagdag ang ${t} sa ${e}.`:`Idinagdag ang ${t}.`,linked:(t,e)=>`Iniugnay ang ${t} sa ${e}.`,cancelled:()=>"Kinansela.",notAllowed:"Kinansela. Hindi na ito pinapayagan dito."}});var NE={};f(NE,{default:()=>PD});var PD,LE=h(()=>{PD={picked:t=>`${t} saisi. Utilisez les flèches pour choisir un emplacement, Entrée pour déposer, Échap pour annuler.`,pickedLink:t=>`Liaison de ${t}. Utilisez les flèches pour choisir la cible de la liaison, Entrée pour relier, Échap pour annuler.`,selected:t=>`${t} sélectionné. Cliquez à l’endroit voulu, ou cliquez de nouveau sur l’élément pour annuler.`,nextTarget:"La touche Tab passe à la cible suivante.",over:(t,e)=>e?`${t?`${t}, `:""}position ${e.index} sur ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} depuis la gauche, ${i} depuis le haut`,dropped:(t,e)=>e?`${t} déposé sur ${e}.`:`${t} déposé.`,copied:(t,e)=>e?`${t} ajouté à ${e}.`:`${t} ajouté.`,linked:(t,e)=>`${t} relié à ${e}.`,cancelled:()=>"Annulé.",notAllowed:"Annulé. Ce n’est plus autorisé ici."}});var IE={};f(IE,{default:()=>ND});var ND,RE=h(()=>{ND={picked:t=>`Tógadh: ${t}. Úsáid na heochracha saigheada chun áit a roghnú, Enter chun scaoileadh, Escape chun cealú.`,pickedLink:t=>`Ag nascadh: ${t}. Úsáid na heochracha saigheada chun an sprioc a roghnú, Enter chun nascadh, Escape chun cealú.`,selected:t=>`Roghnaíodh: ${t}. Cliceáil san áit ar chóir dó dul, nó cliceáil air arís chun cealú.`,nextTarget:"Téann Tab chuig an gcéad sprioc eile.",over:(t,e)=>e?`${t?`${t}, `:""}suíomh ${e.index} as ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} ón taobh clé, ${i} ón mbarr`,dropped:(t,e)=>e?`Scaoileadh: ${t}, sprioc: ${e}.`:`Scaoileadh: ${t}.`,copied:(t,e)=>e?`Cuireadh leis: ${t}, sprioc: ${e}.`:`Cuireadh leis: ${t}.`,linked:(t,e)=>`Nasctha: ${t} agus ${e}.`,cancelled:()=>"Cealaithe.",notAllowed:"Cealaithe. Níl sé seo ceadaithe anseo a thuilleadh."}});var DE={};f(DE,{default:()=>LD});var LD,jE=h(()=>{LD={picked:t=>`${t} recollido. Usa as frechas para escoller un lugar, Intro para soltar, Esc para cancelar.`,pickedLink:t=>`Ligando ${t}. Usa as frechas para escoller con que ligalo, Intro para ligar, Esc para cancelar.`,selected:t=>`${t} seleccionado. Fai clic onde debe ir ou fai clic de novo nel para cancelar.`,nextTarget:"A tecla Tab pasa ao seguinte destino.",over:(t,e)=>e?`${t?`${t}, `:""}posición ${e.index} de ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} desde a esquerda, ${i} desde arriba`,dropped:(t,e)=>e?`${t} solto en ${e}.`:`${t} solto.`,copied:(t,e)=>e?`${t} engadido a ${e}.`:`${t} engadido.`,linked:(t,e)=>`${t} ligado con ${e}.`,cancelled:()=>"Cancelado.",notAllowed:"Cancelado. Isto xa non está permitido aquí."}});var FE={};f(FE,{default:()=>ID});var ID,BE=h(()=>{ID={picked:t=>`${t} ઉપાડ્યું. જગ્યા પસંદ કરવા માટે એરો કી, મૂકવા માટે Enter અને રદ કરવા માટે Escape દબાવો.`,pickedLink:t=>`${t} જોડવામાં આવી રહ્યું છે. શેની સાથે જોડવું તે પસંદ કરવા માટે એરો કી, જોડવા માટે Enter અને રદ કરવા માટે Escape દબાવો.`,selected:t=>`${t} પસંદ કર્યું. જ્યાં મૂકવું હોય ત્યાં ક્લિક કરો, અથવા રદ કરવા માટે તેના પર ફરી ક્લિક કરો.`,nextTarget:"Tab દબાવવાથી આગલા લક્ષ્ય પર જવાય છે.",over:(t,e)=>e?`${t?`${t}, `:""}${e.count} માંથી સ્થાન ${e.index}`:t,at:(t,e,i)=>`${t?`${t}, `:""}ડાબેથી ${e}, ઉપરથી ${i}`,dropped:(t,e)=>e?`${t} મૂક્યું: ${e}.`:`${t} મૂક્યું.`,copied:(t,e)=>e?`${t} ઉમેર્યું: ${e}.`:`${t} ઉમેર્યું.`,linked:(t,e)=>`${t} અને ${e} જોડાયા.`,cancelled:()=>"રદ કર્યું.",notAllowed:"રદ કર્યું. અહીં હવે આની મંજૂરી નથી."}});var HE={};f(HE,{default:()=>RD});var RD,WE=h(()=>{RD={picked:t=>`An ɗauki ${t}. Yi amfani da maɓallan kibiya don zaɓar wuri, Enter don sauke shi, Escape don soke.`,pickedLink:t=>`Ana haɗa ${t}. Yi amfani da maɓallan kibiya don zaɓar abin da za a haɗa shi da shi, Enter don haɗawa, Escape don soke.`,selected:t=>`An zaɓi ${t}. Danna wurin da ya kamata ya tafi, ko ka sake danna shi don soke.`,nextTarget:"Tab yana komawa zuwa manufa ta gaba.",over:(t,e)=>e?`${t?`${t}, `:""}matsayi na ${e.index} cikin ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} daga hagu, ${i} daga sama`,dropped:(t,e)=>e?`An sauke ${t} a kan ${e}.`:`An sauke ${t}.`,copied:(t,e)=>e?`An ƙara ${t} a ${e}.`:`An ƙara ${t}.`,linked:(t,e)=>`An haɗa ${t} da ${e}.`,cancelled:()=>"An soke.",notAllowed:"An soke. Ba a ƙara yarda da wannan a nan ba."}});var qE={};f(qE,{default:()=>DD});var DD,VE=h(()=>{DD={picked:t=>`${t} נבחר להעברה. יש להשתמש במקשי החיצים כדי לבחור מקום, ב-Enter כדי להניח וב-Escape כדי לבטל.`,pickedLink:t=>`מקשרים את ${t}. יש להשתמש במקשי החיצים כדי לבחור למה לקשר, ב-Enter כדי לקשר וב-Escape כדי לבטל.`,selected:t=>`${t} נבחר. יש ללחוץ על המקום שאליו הוא צריך ללכת, או ללחוץ עליו שוב כדי לבטל.`,nextTarget:"מקש Tab עובר ליעד הבא.",over:(t,e)=>e?`${t?`${t}, `:""}מיקום ${e.index} מתוך ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} משמאל, ${i} מלמעלה`,dropped:(t,e)=>e?`${t} הונח אל ${e}.`:`${t} הונח.`,copied:(t,e)=>e?`${t} נוסף אל ${e}.`:`${t} נוסף.`,linked:(t,e)=>`${t} קושר אל ${e}.`,cancelled:()=>"בוטל.",notAllowed:"בוטל. פעולה זו אינה מותרת עוד כאן."}});var UE={};f(UE,{default:()=>jD});var jD,KE=h(()=>{jD={picked:t=>`${t} उठाया गया। स्थान चुनने के लिए तीर कुंजियाँ, छोड़ने के लिए Enter और रद्द करने के लिए Escape दबाएँ।`,pickedLink:t=>`${t} को जोड़ा जा रहा है। किससे जोड़ना है, यह चुनने के लिए तीर कुंजियाँ, जोड़ने के लिए Enter और रद्द करने के लिए Escape दबाएँ।`,selected:t=>`${t} चुना गया। जहाँ रखना है वहाँ क्लिक करें, या रद्द करने के लिए उस पर दोबारा क्लिक करें।`,nextTarget:"Tab दबाने पर अगले लक्ष्य पर जाते हैं।",over:(t,e)=>e?`${t?`${t}, `:""}${e.count} में से स्थान ${e.index}`:t,at:(t,e,i)=>`${t?`${t}, `:""}बाएँ से ${e}, ऊपर से ${i}`,dropped:(t,e)=>e?`${t} को ${e} पर छोड़ा गया।`:`${t} को छोड़ा गया।`,copied:(t,e)=>e?`${t} को ${e} में जोड़ा गया।`:`${t} को जोड़ा गया।`,linked:(t,e)=>`${t} को ${e} से जोड़ा गया।`,cancelled:()=>"रद्द किया गया।",notAllowed:"रद्द किया गया। यहाँ अब इसकी अनुमति नहीं है।"}});var GE={};f(GE,{default:()=>FD});var FD,ZE=h(()=>{FD={picked:t=>`Podignuto: ${t}. Strelicama odaberite mjesto, tipkom Enter ispustite, tipkom Escape odustanite.`,pickedLink:t=>`Povezivanje: ${t}. Strelicama odaberite s čime ga povezati, tipkom Enter povežite, tipkom Escape odustanite.`,selected:t=>`Odabrano: ${t}. Kliknite gdje treba ići ili ponovno kliknite na njega da biste odustali.`,nextTarget:"Tab prelazi na sljedeći cilj.",over:(t,e)=>e?`${t?`${t}, `:""}položaj ${e.index} od ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} slijeva, ${i} odozgo`,dropped:(t,e)=>e?`${t} je ispušteno na ${e}.`:`${t} je ispušteno.`,copied:(t,e)=>e?`${t} je dodano u ${e}.`:`${t} je dodano.`,linked:(t,e)=>`${t} je povezano s ${e}.`,cancelled:()=>"Otkazano.",notAllowed:"Otkazano. Ovo ovdje više nije dopušteno."}});var YE={};f(YE,{default:()=>BD});var BD,JE=h(()=>{BD={picked:t=>`Felvéve: ${t}. A nyílbillentyűkkel válasszon helyet, az Enter billentyűvel tegye le, az Esc billentyűvel vonja vissza.`,pickedLink:t=>`Összekapcsolás: ${t}. A nyílbillentyűkkel válassza ki, mivel kapcsolja össze, az Enter billentyűvel kapcsolja össze, az Esc billentyűvel vonja vissza.`,selected:t=>`Kijelölve: ${t}. Kattintson arra a helyre, ahová kerüljön, vagy kattintson újra a visszavonáshoz.`,nextTarget:"A Tab billentyű a következő célra lép.",over:(t,e)=>e?`${t?`${t}, `:""}${e.index}. hely, összesen ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} balról, ${i} fentről`,dropped:(t,e)=>e?`Letéve: ${t}, cél: ${e}.`:`Letéve: ${t}.`,copied:(t,e)=>e?`Hozzáadva: ${t}, cél: ${e}.`:`Hozzáadva: ${t}.`,linked:(t,e)=>`Összekapcsolva: ${t} és ${e}.`,cancelled:()=>"Megszakítva.",notAllowed:"Megszakítva. Ez itt már nem engedélyezett."}});var XE={};f(XE,{default:()=>HD});var HD,QE=h(()=>{HD={picked:t=>`${t}՝ վերցված է։ Տեղ ընտրելու համար օգտագործեք սլաքների ստեղները, տեղադրելու համար՝ Enter, չեղարկելու համար՝ Escape։`,pickedLink:t=>`${t}՝ կապվում է։ Թիրախն ընտրելու համար օգտագործեք սլաքների ստեղները, կապելու համար՝ Enter, չեղարկելու համար՝ Escape։`,selected:t=>`${t}՝ ընտրված է։ Սեղմեք այնտեղ, որտեղ պետք է հայտնվի, կամ չեղարկելու համար նորից սեղմեք դրա վրա։`,nextTarget:"Tab ստեղնը անցնում է հաջորդ թիրախին։",over:(t,e)=>e?`${t?`${t}, `:""}դիրք ${e.index}՝ ${e.count}-ից`:t,at:(t,e,i)=>`${t?`${t}, `:""}ձախից ${e}, վերևից ${i}`,dropped:(t,e)=>e?`${t}՝ տեղադրվել է։ Թիրախ՝ ${e}։`:`${t}՝ տեղադրվել է։`,copied:(t,e)=>e?`${t}՝ ավելացվել է։ Թիրախ՝ ${e}։`:`${t}՝ ավելացվել է։`,linked:(t,e)=>`${t}՝ կապվել է։ Թիրախ՝ ${e}։`,cancelled:()=>"Չեղարկվեց։",notAllowed:"Չեղարկվեց։ Սա այստեղ այլևս թույլատրված չէ։"}});var tA={};f(tA,{default:()=>WD});var WD,eA=h(()=>{WD={picked:t=>`${t} diambil. Gunakan tombol panah untuk memilih tempat, Enter untuk menjatuhkan, Escape untuk membatalkan.`,pickedLink:t=>`Menautkan ${t}. Gunakan tombol panah untuk memilih tujuan tautan, Enter untuk menautkan, Escape untuk membatalkan.`,selected:t=>`${t} dipilih. Klik tempat tujuannya, atau klik lagi untuk membatalkan.`,nextTarget:"Tab berpindah ke target berikutnya.",over:(t,e)=>e?`${t?`${t}, `:""}posisi ${e.index} dari ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} dari kiri, ${i} dari atas`,dropped:(t,e)=>e?`${t} dijatuhkan di ${e}.`:`${t} dijatuhkan.`,copied:(t,e)=>e?`${t} ditambahkan ke ${e}.`:`${t} ditambahkan.`,linked:(t,e)=>`${t} ditautkan ke ${e}.`,cancelled:()=>"Dibatalkan.",notAllowed:"Dibatalkan. Hal ini tidak diizinkan lagi di sini."}});var iA={};f(iA,{default:()=>qD});var qD,oA=h(()=>{qD={picked:t=>`Tók upp ${t}. Notaðu örvatakkana til að velja stað, Enter til að sleppa og Escape til að hætta við.`,pickedLink:t=>`Tengi ${t}. Notaðu örvatakkana til að velja hvað á að tengja við, Enter til að tengja og Escape til að hætta við.`,selected:t=>`Valdi ${t}. Smelltu þar sem það á að vera eða smelltu aftur á það til að hætta við.`,nextTarget:"Tab fer á næsta mark.",over:(t,e)=>e?`${t?`${t}, `:""}staða ${e.index} af ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} frá vinstri, ${i} að ofan`,dropped:(t,e)=>e?`Sleppti ${t} á ${e}.`:`Sleppti ${t}.`,copied:(t,e)=>e?`Bætti ${t} við ${e}.`:`Bætti ${t} við.`,linked:(t,e)=>`Tengdi ${t} við ${e}.`,cancelled:()=>"Hætt við.",notAllowed:"Hætt við. Þetta er ekki lengur leyfilegt hér."}});var sA={};f(sA,{default:()=>VD});var VD,nA=h(()=>{VD={picked:t=>`${t} preso. Usa le frecce per scegliere una posizione, Invio per rilasciare, Esc per annullare.`,pickedLink:t=>`Collegamento di ${t}. Usa le frecce per scegliere a cosa collegarlo, Invio per collegare, Esc per annullare.`,selected:t=>`${t} selezionato. Fai clic dove deve andare, oppure fai di nuovo clic sull’elemento per annullare.`,nextTarget:"Tab passa alla destinazione successiva.",over:(t,e)=>e?`${t?`${t}, `:""}posizione ${e.index} di ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} da sinistra, ${i} dall’alto`,dropped:(t,e)=>e?`${t} rilasciato su ${e}.`:`${t} rilasciato.`,copied:(t,e)=>e?`${t} aggiunto a ${e}.`:`${t} aggiunto.`,linked:(t,e)=>`${t} collegato a ${e}.`,cancelled:()=>"Annullato.",notAllowed:"Annullato. Qui non è più consentito."}});var rA={};f(rA,{default:()=>UD});var UD,aA=h(()=>{UD={picked:t=>`${t}を持ち上げました。矢印キーで場所を選び、Enter キーで置き、Esc キーでキャンセルします。`,pickedLink:t=>`${t}を接続しています。矢印キーで接続先を選び、Enter キーで接続、Esc キーでキャンセルします。`,selected:t=>`${t}を選択しました。置きたい場所をクリックするか、もう一度クリックしてキャンセルします。`,nextTarget:"Tab キーで次のターゲットに移動します。",over:(t,e)=>e?`${t?`${t}, `:""}${e.count} 件中 ${e.index} 番目の位置`:t,at:(t,e,i)=>`${t?`${t}, `:""}左から ${e}、上から ${i}`,dropped:(t,e)=>e?`${t}を${e}に置きました。`:`${t}を置きました。`,copied:(t,e)=>e?`${t}を${e}に追加しました。`:`${t}を追加しました。`,linked:(t,e)=>`${t}を${e}に接続しました。`,cancelled:()=>"キャンセルしました。",notAllowed:"キャンセルしました。ここでは、この操作はできなくなりました。"}});var lA={};f(lA,{default:()=>KD});var KD,cA=h(()=>{KD={picked:t=>`${t} dijupuk. Gunakake tombol panah kanggo milih panggonan, Enter kanggo ngeculake, Escape kanggo mbatalake.`,pickedLink:t=>`Nyambungake ${t}. Gunakake tombol panah kanggo milih sambungane, Enter kanggo nyambungake, Escape kanggo mbatalake.`,selected:t=>`${t} dipilih. Klik panggonan tujuane, utawa klik maneh kanggo mbatalake.`,nextTarget:"Tab pindhah menyang target sabanjure.",over:(t,e)=>e?`${t?`${t}, `:""}urutan ${e.index} saka ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} saka kiwa, ${i} saka ndhuwur`,dropped:(t,e)=>e?`${t} diselehake ing ${e}.`:`${t} diselehake.`,copied:(t,e)=>e?`${t} ditambahake menyang ${e}.`:`${t} ditambahake.`,linked:(t,e)=>`${t} disambungake menyang ${e}.`,cancelled:()=>"Dibatalake.",notAllowed:"Dibatalake. Iki ora diidini maneh ing kene."}});var dA={};f(dA,{default:()=>GD});var GD,uA=h(()=>{GD={picked:t=>`${t} აღებულია. ადგილის ასარჩევად გამოიყენეთ ისრების კლავიშები, ჩასადებად — Enter, გასაუქმებლად — Escape.`,pickedLink:t=>`${t} უკავშირდება. სამიზნის ასარჩევად გამოიყენეთ ისრების კლავიშები, დასაკავშირებლად — Enter, გასაუქმებლად — Escape.`,selected:t=>`${t} არჩეულია. დააწკაპუნეთ იქ, სადაც უნდა მოხვდეს, ან გასაუქმებლად ისევ დააწკაპუნეთ მასზე.`,nextTarget:"Tab გადადის შემდეგ სამიზნეზე.",over:(t,e)=>e?`${t?`${t}, `:""}პოზიცია ${e.index} / ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}მარცხნიდან ${e}, ზემოდან ${i}`,dropped:(t,e)=>e?`${t} ჩადებულია. სამიზნე: ${e}.`:`${t} ჩადებულია.`,copied:(t,e)=>e?`${t} დამატებულია. სამიზნე: ${e}.`:`${t} დამატებულია.`,linked:(t,e)=>`${t} დაკავშირებულია. სამიზნე: ${e}.`,cancelled:()=>"გაუქმებულია.",notAllowed:"გაუქმებულია. ეს მოქმედება აქ აღარ არის დაშვებული."}});var pA={};f(pA,{default:()=>ZD});var ZD,hA=h(()=>{ZD={picked:t=>`${t} алынды. Орынды таңдау үшін көрсеткі пернелерін, қою үшін Enter пернесін, бас тарту үшін Escape пернесін пайдаланыңыз.`,pickedLink:t=>`${t} байланыстырылуда. Байланыстыратын нысанды таңдау үшін көрсеткі пернелерін, байланыстыру үшін Enter пернесін, бас тарту үшін Escape пернесін пайдаланыңыз.`,selected:t=>`${t} таңдалды. Қойылатын жерді басыңыз немесе бас тарту үшін оны қайта басыңыз.`,nextTarget:"Tab пернесі келесі нысанға ауыстырады.",over:(t,e)=>e?`${t?`${t}, `:""}орын ${e.index} / ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}солдан ${e}, жоғарыдан ${i}`,dropped:(t,e)=>e?`${t} қойылды. Нысан: ${e}.`:`${t} қойылды.`,copied:(t,e)=>e?`${t} қосылды. Нысан: ${e}.`:`${t} қосылды.`,linked:(t,e)=>`${t} байланыстырылды. Нысан: ${e}.`,cancelled:()=>"Бас тартылды.",notAllowed:"Бас тартылды. Бұған енді мұнда рұқсат жоқ."}});var fA={};f(fA,{default:()=>YD});var YD,mA=h(()=>{YD={picked:t=>`បានលើក ${t}។ ប្រើគ្រាប់ចុចព្រួញដើម្បីជ្រើសរើសទីតាំង ចុច Enter ដើម្បីទម្លាក់ ចុច Esc ដើម្បីបោះបង់។`,pickedLink:t=>`កំពុងភ្ជាប់ ${t}។ ប្រើគ្រាប់ចុចព្រួញដើម្បីជ្រើសរើសគោលដៅដែលត្រូវភ្ជាប់ ចុច Enter ដើម្បីភ្ជាប់ ចុច Esc ដើម្បីបោះបង់។`,selected:t=>`បានជ្រើសរើស ${t}។ ចុចកន្លែងដែលចង់ដាក់ ឬចុចម្ដងទៀតដើម្បីបោះបង់។`,nextTarget:"ចុច Tab ដើម្បីទៅគោលដៅបន្ទាប់។",over:(t,e)=>e?`${t?`${t}, `:""}ទីតាំងទី ${e.index} ក្នុងចំណោម ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}ពីឆ្វេង ${e} ពីលើ ${i}`,dropped:(t,e)=>e?`បានទម្លាក់ ${t} លើ ${e}។`:`បានទម្លាក់ ${t}។`,copied:(t,e)=>e?`បានបន្ថែម ${t} ទៅ ${e}។`:`បានបន្ថែម ${t}។`,linked:(t,e)=>`បានភ្ជាប់ ${t} ទៅ ${e}។`,cancelled:()=>"បានបោះបង់។",notAllowed:"បានបោះបង់។ មិនអនុញ្ញាតឱ្យធ្វើបែបនេះនៅទីនេះទៀតទេ។"}});var gA={};f(gA,{default:()=>JD});var JD,bA=h(()=>{JD={picked:t=>`ಎತ್ತಿಕೊಂಡದ್ದು: ${t}. ಸ್ಥಳವನ್ನು ಆಯ್ಕೆ ಮಾಡಲು ಬಾಣದ ಕೀಲಿಗಳು, ಬಿಡಲು Enter, ರದ್ದುಗೊಳಿಸಲು Escape ಒತ್ತಿರಿ.`,pickedLink:t=>`ಜೋಡಿಸಲಾಗುತ್ತಿದೆ: ${t}. ಯಾವುದಕ್ಕೆ ಜೋಡಿಸಬೇಕೆಂದು ಆಯ್ಕೆ ಮಾಡಲು ಬಾಣದ ಕೀಲಿಗಳು, ಜೋಡಿಸಲು Enter, ರದ್ದುಗೊಳಿಸಲು Escape ಒತ್ತಿರಿ.`,selected:t=>`ಆಯ್ಕೆ ಮಾಡಿದ್ದು: ${t}. ಎಲ್ಲಿ ಇಡಬೇಕೋ ಅಲ್ಲಿ ಕ್ಲಿಕ್ ಮಾಡಿ, ಅಥವಾ ರದ್ದುಗೊಳಿಸಲು ಅದನ್ನು ಮತ್ತೆ ಕ್ಲಿಕ್ ಮಾಡಿ.`,nextTarget:"Tab ಒತ್ತಿದರೆ ಮುಂದಿನ ಗುರಿಗೆ ಹೋಗುತ್ತದೆ.",over:(t,e)=>e?`${t?`${t}, `:""}${e.count} ರಲ್ಲಿ ಸ್ಥಾನ ${e.index}`:t,at:(t,e,i)=>`${t?`${t}, `:""}ಎಡದಿಂದ ${e}, ಮೇಲಿನಿಂದ ${i}`,dropped:(t,e)=>e?`${t} ಬಿಡಲಾಗಿದೆ: ${e}.`:`${t} ಬಿಡಲಾಗಿದೆ.`,copied:(t,e)=>e?`${t} ಸೇರಿಸಲಾಗಿದೆ: ${e}.`:`${t} ಸೇರಿಸಲಾಗಿದೆ.`,linked:(t,e)=>`${t} ಮತ್ತು ${e} ಜೋಡಿಸಲಾಗಿದೆ.`,cancelled:()=>"ರದ್ದುಗೊಳಿಸಲಾಗಿದೆ.",notAllowed:"ರದ್ದುಗೊಳಿಸಲಾಗಿದೆ. ಇಲ್ಲಿ ಇದಕ್ಕೆ ಇನ್ನು ಅನುಮತಿ ಇಲ್ಲ."}});var vA={};f(vA,{default:()=>XD});var XD,yA=h(()=>{XD={picked:t=>`${t}을(를) 집었습니다. 방향키로 위치를 선택하고, Enter 키로 놓고, Esc 키로 취소하세요.`,pickedLink:t=>`${t} 연결 중입니다. 방향키로 연결할 대상을 선택하고, Enter 키로 연결하고, Esc 키로 취소하세요.`,selected:t=>`${t} 선택됨. 놓을 위치를 클릭하거나, 다시 클릭하여 취소하세요.`,nextTarget:"Tab 키를 누르면 다음 대상으로 이동합니다.",over:(t,e)=>e?`${t?`${t}, `:""}${e.count}개 중 ${e.index}번째 위치`:t,at:(t,e,i)=>`${t?`${t}, `:""}왼쪽에서 ${e}, 위쪽에서 ${i}`,dropped:(t,e)=>e?`${t} 놓음: ${e}.`:`${t}을(를) 놓았습니다.`,copied:(t,e)=>e?`${t} 추가됨: ${e}.`:`${t}을(를) 추가했습니다.`,linked:(t,e)=>`${t} 연결됨: ${e}.`,cancelled:()=>"취소되었습니다.",notAllowed:"취소되었습니다. 여기서는 더 이상 허용되지 않습니다."}});var $A={};f($A,{default:()=>QD});var QD,wA=h(()=>{QD={picked:t=>`${t} hate hilbijartin. Bi tîpên tîran cihekî hilbijêrin, bi Enter bavêjin, bi Escape betal bikin.`,pickedLink:t=>`${t} tê girêdan. Bi tîpên tîran hilbijêrin ku bi çi re bê girêdan, bi Enter girêdin, bi Escape betal bikin.`,selected:t=>`${t} hate hilbijartin. Li cihê ku divê biçe bitikînin, an ji bo betalkirinê dîsa lê bitikînin.`,nextTarget:"Tab diçe armanca din.",over:(t,e)=>e?`${t?`${t}, `:""}cih ${e.index} ji ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} ji çepê, ${i} ji jorê`,dropped:(t,e)=>e?`${t} li ${e} hate danîn.`:`${t} hate danîn.`,copied:(t,e)=>e?`${t} li ${e} hate zêdekirin.`:`${t} hate zêdekirin.`,linked:(t,e)=>`${t} bi ${e} re hate girêdan.`,cancelled:()=>"Hate betalkirin.",notAllowed:"Hate betalkirin. Êdî li vir destûr tune ye."}});var kA={};f(kA,{default:()=>tj});var tj,xA=h(()=>{tj={picked:t=>`${t} هاتە هەلبژارتن. ب تیپێن تیران جهەکی هەلبژێرن، ب Enter بهاڤێژن، ب Escape بەتال بکەن.`,pickedLink:t=>`${t} تێ گرێدان. ب تیپێن تیران هەلبژێرن کو ب چی ڕە بێ گرێدان، ب Enter گرێدەن، ب Escape بەتال بکەن.`,selected:t=>`${t} هاتە هەلبژارتن. ل جهێ کو دڤێ بچە بتکێنن، یان بۆ بەتالکرنێ دیسا ل وی بتکێنن.`,nextTarget:"Tab دچە ئارمانجا دی.",over:(t,e)=>e?`${t?`${t}, `:""}جه ${e.index} ژ ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} ژ چەپێ، ${i} ژ سەرێ`,dropped:(t,e)=>e?`${t} ل ${e} هاتە دانان.`:`${t} هاتە دانان.`,copied:(t,e)=>e?`${t} ل ${e} هاتە زێدەکرن.`:`${t} هاتە زێدەکرن.`,linked:(t,e)=>`${t} ب ${e} ڕە هاتە گرێدان.`,cancelled:()=>"هاتە بەتالکرن.",notAllowed:"هاتە بەتالکرن. ئێدی ل ڤێرێ مفا نینە."}});var _A={};f(_A,{default:()=>ej});var ej,SA=h(()=>{ej={picked:t=>`${t} hate hilbijartin. Bi tîpên tîran cihekî hilbijêrin, bi Enter bavêjin, bi Escape betal bikin.`,pickedLink:t=>`${t} tê girêdan. Bi tîpên tîran hilbijêrin ku bi çi re bê girêdan, bi Enter girêdin, bi Escape betal bikin.`,selected:t=>`${t} hate hilbijartin. Li cihê ku divê biçe bitikînin, an ji bo betalkirinê dîsa lê bitikînin.`,nextTarget:"Tab diçe armanca din.",over:(t,e)=>e?`${t?`${t}, `:""}cih ${e.index} ji ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} ji çepê, ${i} ji jorê`,dropped:(t,e)=>e?`${t} li ${e} hate danîn.`:`${t} hate danîn.`,copied:(t,e)=>e?`${t} li ${e} hate zêdekirin.`:`${t} hate zêdekirin.`,linked:(t,e)=>`${t} bi ${e} re hate girêdan.`,cancelled:()=>"Hate betalkirin.",notAllowed:"Hate betalkirin. Êdî li vir destûr tune ye."}});var EA={};f(EA,{default:()=>ij});var ij,AA=h(()=>{ij={picked:t=>`${t} алынды. Ордун тандоо үчүн жебе баскычтарын, коюу үчүн Enter баскычын, жокко чыгаруу үчүн Escape баскычын колдонуңуз.`,pickedLink:t=>`${t} байланыштырылууда. Байланыштыруучу бутаны тандоо үчүн жебе баскычтарын, байланыштыруу үчүн Enter баскычын, жокко чыгаруу үчүн Escape баскычын колдонуңуз.`,selected:t=>`${t} тандалды. Коюла турган жерди басыңыз же жокко чыгаруу үчүн аны кайра басыңыз.`,nextTarget:"Tab баскычы кийинки бутага өтөт.",over:(t,e)=>e?`${t?`${t}, `:""}орун ${e.index} / ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}солдон ${e}, жогорудан ${i}`,dropped:(t,e)=>e?`${t} коюлду. Бута: ${e}.`:`${t} коюлду.`,copied:(t,e)=>e?`${t} кошулду. Бута: ${e}.`:`${t} кошулду.`,linked:(t,e)=>`${t} байланыштырылды. Бута: ${e}.`,cancelled:()=>"Жокко чыгарылды.",notAllowed:"Жокко чыгарылды. Буга эми бул жерде уруксат жок."}});var TA={};f(TA,{default:()=>oj});var oj,CA=h(()=>{oj={picked:t=>`${t} sublatum est. Claves sagittarum adhibe ad locum eligendum, Enter ad ponendum, Escape ad omittendum.`,pickedLink:t=>`${t} nectitur. Claves sagittarum adhibe ad metam eligendam, Enter ad nectendum, Escape ad omittendum.`,selected:t=>`${t} electum est. Preme ubi poni debet, vel iterum preme ad omittendum.`,nextTarget:"Tab ad proximam metam transit.",over:(t,e)=>e?`${t?`${t}, `:""}locus ${e.index} ex ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} a sinistra, ${i} a summo`,dropped:(t,e)=>e?`${t} positum est. Meta: ${e}.`:`${t} positum est.`,copied:(t,e)=>e?`${t} additum est. Meta: ${e}.`:`${t} additum est.`,linked:(t,e)=>`${t} nexum est. Meta: ${e}.`,cancelled:()=>"Omissum est.",notAllowed:"Omissum est. Hoc hic iam non licet."}});var zA={};f(zA,{default:()=>sj});var sj,MA=h(()=>{sj={picked:t=>`${t} opgeholl. Benotz d’Feiltasten, fir eng Plaz ze wielen, Enter fir ofzeleeën, Esc fir ofzebriechen.`,pickedLink:t=>`${t} gëtt verbonnen. Benotz d’Feiltasten, fir ze wielen, mat wat et verbonne gëtt, Enter fir ze verbannen, Esc fir ofzebriechen.`,selected:t=>`${t} ausgewielt. Klick dohin, wou et higoe soll, oder klick nach eng Kéier drop, fir ofzebriechen.`,nextTarget:"Tab wiesselt zum nächste Ziel.",over:(t,e)=>e?`${t?`${t}, `:""}Plaz ${e.index} vun ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} vu lénks, ${i} vun uewen`,dropped:(t,e)=>e?`${t} op ${e} ofgeluecht.`:`${t} ofgeluecht.`,copied:(t,e)=>e?`${t} bei ${e} derbäigesat.`:`${t} derbäigesat.`,linked:(t,e)=>`${t} mat ${e} verbonnen.`,cancelled:()=>"Ofgebrach.",notAllowed:"Ofgebrach. Dat ass hei net méi erlaabt."}});var OA={};f(OA,{default:()=>nj});var nj,PA=h(()=>{nj={picked:t=>`ຫຍິບ ${t} ແລ້ວ. ໃຊ້ປຸ່ມລູກສອນເພື່ອເລືອກຕຳແໜ່ງ, ກົດ Enter ເພື່ອວາງ, ກົດ Esc ເພື່ອຍົກເລີກ.`,pickedLink:t=>`ກຳລັງເຊື່ອມ ${t}. ໃຊ້ປຸ່ມລູກສອນເພື່ອເລືອກປາຍທາງທີ່ຈະເຊື່ອມ, ກົດ Enter ເພື່ອເຊື່ອມ, ກົດ Esc ເພື່ອຍົກເລີກ.`,selected:t=>`ເລືອກ ${t} ແລ້ວ. ຄລິກບ່ອນທີ່ຕ້ອງການວາງ ຫຼື ຄລິກອີກຄັ້ງເພື່ອຍົກເລີກ.`,nextTarget:"ກົດ Tab ເພື່ອໄປຫາເປົ້າໝາຍຖັດໄປ.",over:(t,e)=>e?`${t?`${t}, `:""}ຕຳແໜ່ງທີ ${e.index} ຈາກ ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}ຫ່າງຈາກຊ້າຍ ${e}, ຫ່າງຈາກເທິງ ${i}`,dropped:(t,e)=>e?`ວາງ ${t} ໃສ່ ${e} ແລ້ວ.`:`ວາງ ${t} ແລ້ວ.`,copied:(t,e)=>e?`ເພີ່ມ ${t} ໃສ່ ${e} ແລ້ວ.`:`ເພີ່ມ ${t} ແລ້ວ.`,linked:(t,e)=>`ເຊື່ອມ ${t} ກັບ ${e} ແລ້ວ.`,cancelled:()=>"ຍົກເລີກແລ້ວ.",notAllowed:"ຍົກເລີກແລ້ວ. ບໍ່ອະນຸຍາດໃຫ້ເຮັດສິ່ງນີ້ຢູ່ບ່ອນນີ້ອີກຕໍ່ໄປ."}});var NA={};f(NA,{default:()=>rj});var rj,LA=h(()=>{rj={picked:t=>`Paimta: ${t}. Rodyklėmis pasirinkite vietą, klavišu Enter padėkite, klavišu Escape atšaukite.`,pickedLink:t=>`Jungiama: ${t}. Rodyklėmis pasirinkite, su kuo sujungti, klavišu Enter sujunkite, klavišu Escape atšaukite.`,selected:t=>`Pasirinkta: ${t}. Spustelėkite, kur tai turi atsidurti, arba spustelėkite dar kartą, kad atšauktumėte.`,nextTarget:"Klavišas Tab perkelia į kitą paskirtį.",over:(t,e)=>e?`${t?`${t}, `:""}vieta ${e.index} iš ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} nuo kairės, ${i} nuo viršaus`,dropped:(t,e)=>e?`Padėta: ${t}, paskirtis: ${e}.`:`Padėta: ${t}.`,copied:(t,e)=>e?`Pridėta: ${t}, paskirtis: ${e}.`:`Pridėta: ${t}.`,linked:(t,e)=>`Sujungta: ${t} ir ${e}.`,cancelled:()=>"Atšaukta.",notAllowed:"Atšaukta. Čia to daugiau daryti negalima."}});var IA={};f(IA,{default:()=>aj});var aj,RA=h(()=>{aj={picked:t=>`Paņemts: ${t}. Ar bultiņu taustiņiem izvēlieties vietu, ar Enter nolieciet, ar Escape atceliet.`,pickedLink:t=>`Savienošana: ${t}. Ar bultiņu taustiņiem izvēlieties, ar ko savienot, ar Enter savienojiet, ar Escape atceliet.`,selected:t=>`Atlasīts: ${t}. Noklikšķiniet uz vietas, kur tam jānonāk, vai noklikšķiniet vēlreiz, lai atceltu.`,nextTarget:"Taustiņš Tab pārslēdz uz nākamo mērķi.",over:(t,e)=>e?`${t?`${t}, `:""}${e.index}. vieta no ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} no kreisās puses, ${i} no augšas`,dropped:(t,e)=>e?`Nolikts: ${t}, mērķis: ${e}.`:`Nolikts: ${t}.`,copied:(t,e)=>e?`Pievienots: ${t}, mērķis: ${e}.`:`Pievienots: ${t}.`,linked:(t,e)=>`Savienots: ${t} un ${e}.`,cancelled:()=>"Atcelts.",notAllowed:"Atcelts. Šeit tas vairs nav atļauts."}});var DA={};f(DA,{default:()=>lj});var lj,jA=h(()=>{lj={picked:t=>`Подигнато: ${t}. Со стрелките изберете место, со Enter спуштете, со Escape откажете.`,pickedLink:t=>`Поврзување на ${t}. Со стрелките изберете со што да се поврзе, со Enter поврзете, со Escape откажете.`,selected:t=>`Избрано: ${t}. Кликнете каде треба да се постави или кликнете повторно врз него за да откажете.`,nextTarget:"Tab префрла на следната цел.",over:(t,e)=>e?`${t?`${t}, `:""}позиција ${e.index} од ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} од лево, ${i} од горе`,dropped:(t,e)=>e?`${t} е спуштено врз ${e}.`:`${t} е спуштено.`,copied:(t,e)=>e?`${t} е додадено во ${e}.`:`${t} е додадено.`,linked:(t,e)=>`${t} е поврзано со ${e}.`,cancelled:()=>"Откажано.",notAllowed:"Откажано. Ова повеќе не е дозволено тука."}});var FA={};f(FA,{default:()=>cj});var cj,BA=h(()=>{cj={picked:t=>`എടുത്തത്: ${t}. സ്ഥലം തിരഞ്ഞെടുക്കാൻ ആരോ കീകളും, ഇടാൻ Enter-ഉം, റദ്ദാക്കാൻ Escape-ഉം അമർത്തുക.`,pickedLink:t=>`ബന്ധിപ്പിക്കുന്നു: ${t}. എന്തിനോടാണ് ബന്ധിപ്പിക്കേണ്ടതെന്ന് തിരഞ്ഞെടുക്കാൻ ആരോ കീകളും, ബന്ധിപ്പിക്കാൻ Enter-ഉം, റദ്ദാക്കാൻ Escape-ഉം അമർത്തുക.`,selected:t=>`തിരഞ്ഞെടുത്തത്: ${t}. എവിടെ വയ്ക്കണമോ അവിടെ ക്ലിക്ക് ചെയ്യുക, അല്ലെങ്കിൽ റദ്ദാക്കാൻ ഇതിൽ വീണ്ടും ക്ലിക്ക് ചെയ്യുക.`,nextTarget:"Tab അമർത്തിയാൽ അടുത്ത ലക്ഷ്യത്തിലേക്ക് പോകും.",over:(t,e)=>e?`${t?`${t}, `:""}${e.count} എണ്ണത്തിൽ സ്ഥാനം ${e.index}`:t,at:(t,e,i)=>`${t?`${t}, `:""}ഇടത്തുനിന്ന് ${e}, മുകളിൽനിന്ന് ${i}`,dropped:(t,e)=>e?`ഇട്ടത്: ${t}, സ്ഥലം: ${e}.`:`ഇട്ടത്: ${t}.`,copied:(t,e)=>e?`ചേർത്തത്: ${t}, സ്ഥലം: ${e}.`:`ചേർത്തത്: ${t}.`,linked:(t,e)=>`${t}, ${e} എന്നിവ ബന്ധിപ്പിച്ചു.`,cancelled:()=>"റദ്ദാക്കി.",notAllowed:"റദ്ദാക്കി. ഇവിടെ ഇത് ഇനി അനുവദനീയമല്ല."}});var HA={};f(HA,{default:()=>dj});var dj,WA=h(()=>{dj={picked:t=>`${t}-г авлаа. Байрлал сонгохдоо сумтай товчийг, тавихдаа Enter, болиулахдаа Escape дарна уу.`,pickedLink:t=>`${t}-г холбож байна. Холбох зорилтыг сумтай товчоор сонгож, холбохдоо Enter, болиулахдаа Escape дарна уу.`,selected:t=>`${t}-г сонгосон. Тавих газраа дарна уу, эсвэл болиулахын тулд дахин дарна уу.`,nextTarget:"Tab товч дараагийн зорилт руу шилжүүлнэ.",over:(t,e)=>e?`${t?`${t}, `:""}${e.count}-ийн ${e.index}-р байрлал`:t,at:(t,e,i)=>`${t?`${t}, `:""}зүүнээс ${e}, дээрээс ${i}`,dropped:(t,e)=>e?`${t}-г ${e} дээр тавилаа.`:`${t}-г тавилаа.`,copied:(t,e)=>e?`${t}-г ${e}-д нэмлээ.`:`${t}-г нэмлээ.`,linked:(t,e)=>`${t}-г ${e}-тэй холбов.`,cancelled:()=>"Болиулсан.",notAllowed:"Болиулсан. Энд үүнийг хийхийг больж зөвшөөрөхгүй."}});var qA={};f(qA,{default:()=>uj});var uj,VA=h(()=>{uj={picked:t=>`${t} उचलले. जागा निवडण्यासाठी बाण कळा, ठेवण्यासाठी Enter आणि रद्द करण्यासाठी Escape दाबा.`,pickedLink:t=>`${t} जोडले जात आहे. कशाशी जोडायचे ते निवडण्यासाठी बाण कळा, जोडण्यासाठी Enter आणि रद्द करण्यासाठी Escape दाबा.`,selected:t=>`${t} निवडले. जिथे ठेवायचे तिथे क्लिक करा, किंवा रद्द करण्यासाठी त्यावर पुन्हा क्लिक करा.`,nextTarget:"Tab दाबल्याने पुढच्या लक्ष्याकडे जाता येते.",over:(t,e)=>e?`${t?`${t}, `:""}${e.count} पैकी स्थान ${e.index}`:t,at:(t,e,i)=>`${t?`${t}, `:""}डावीकडून ${e}, वरून ${i}`,dropped:(t,e)=>e?`${t} ठेवले: ${e}.`:`${t} ठेवले.`,copied:(t,e)=>e?`${t} जोडले: ${e}.`:`${t} जोडले.`,linked:(t,e)=>`${t} आणि ${e} जोडले गेले.`,cancelled:()=>"रद्द केले.",notAllowed:"रद्द केले. येथे आता हे करण्यास परवानगी नाही."}});var UA={};f(UA,{default:()=>pj});var pj,KA=h(()=>{pj={picked:t=>`${t} diambil. Gunakan kekunci anak panah untuk memilih tempat, Enter untuk menjatuhkan, Escape untuk membatalkan.`,pickedLink:t=>`Memautkan ${t}. Gunakan kekunci anak panah untuk memilih sasaran pautan, Enter untuk memaut, Escape untuk membatalkan.`,selected:t=>`${t} dipilih. Klik tempat yang dituju, atau klik sekali lagi untuk membatalkan.`,nextTarget:"Tab beralih ke sasaran seterusnya.",over:(t,e)=>e?`${t?`${t}, `:""}kedudukan ${e.index} daripada ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} dari kiri, ${i} dari atas`,dropped:(t,e)=>e?`${t} dijatuhkan pada ${e}.`:`${t} dijatuhkan.`,copied:(t,e)=>e?`${t} ditambah ke ${e}.`:`${t} ditambah.`,linked:(t,e)=>`${t} dipautkan kepada ${e}.`,cancelled:()=>"Dibatalkan.",notAllowed:"Dibatalkan. Perkara ini tidak lagi dibenarkan di sini."}});var GA={};f(GA,{default:()=>hj});var hj,ZA=h(()=>{hj={picked:t=>`Meħud: ${t}. Uża ż-żraratin tal-vleġeġ biex tagħżel post, Enter biex tħalli, Escape biex tikkanċella.`,pickedLink:t=>`Qed twaħħal: ${t}. Uża ż-żraratin tal-vleġeġ biex tagħżel x'se twaħħlu miegħu, Enter biex twaħħal, Escape biex tikkanċella.`,selected:t=>`Magħżul: ${t}. Ikklikkja fejn għandu jmur, jew ikklikkja fuqu mill-ġdid biex tikkanċella.`,nextTarget:"Tab imur fil-mira li jmiss.",over:(t,e)=>e?`${t?`${t}, `:""}pożizzjoni ${e.index} minn ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} mix-xellug, ${i} minn fuq`,dropped:(t,e)=>e?`Poġġejt ${t} fuq ${e}.`:`Poġġejt ${t}.`,copied:(t,e)=>e?`Żidt ${t} ma' ${e}.`:`Żidt ${t}.`,linked:(t,e)=>`Qabbadt ${t} ma' ${e}.`,cancelled:()=>"Ikkanċellat.",notAllowed:"Ikkanċellat. Dan m'għadux permess hawn."}});var YA={};f(YA,{default:()=>fj});var fj,JA=h(()=>{fj={picked:t=>`${t} ကို ကောက်ယူလိုက်ပါပြီ။ နေရာရွေးရန် မြားခလုတ်များကို သုံးပါ၊ ချရန် Enter နှိပ်ပါ၊ ပယ်ဖျက်ရန် Esc နှိပ်ပါ။`,pickedLink:t=>`${t} ကို ချိတ်ဆက်နေပါသည်။ ချိတ်ဆက်မည့်ပစ်မှတ်ကို မြားခလုတ်များဖြင့် ရွေးပါ၊ ချိတ်ဆက်ရန် Enter နှိပ်ပါ၊ ပယ်ဖျက်ရန် Esc နှိပ်ပါ။`,selected:t=>`${t} ကို ရွေးထားပါသည်။ ထားလိုသောနေရာကို နှိပ်ပါ၊ သို့မဟုတ် ပယ်ဖျက်ရန် ထပ်နှိပ်ပါ။`,nextTarget:"နောက်ပစ်မှတ်သို့ သွားရန် Tab နှိပ်ပါ။",over:(t,e)=>e?`${t?`${t}, `:""}${e.count} ခုအနက် ရာထူး ${e.index}`:t,at:(t,e,i)=>`${t?`${t}, `:""}ဘယ်ဘက်မှ ${e}၊ အပေါ်မှ ${i}`,dropped:(t,e)=>e?`${t} ကို ${e} ပေါ်တွင် ချလိုက်ပါပြီ။`:`${t} ကို ချလိုက်ပါပြီ။`,copied:(t,e)=>e?`${t} ကို ${e} သို့ ထည့်လိုက်ပါပြီ။`:`${t} ကို ထည့်လိုက်ပါပြီ။`,linked:(t,e)=>`${t} ကို ${e} နှင့် ချိတ်ဆက်လိုက်ပါပြီ။`,cancelled:()=>"ပယ်ဖျက်လိုက်ပါပြီ။",notAllowed:"ပယ်ဖျက်လိုက်ပါပြီ။ ဤနေရာတွင် ၎င်းကို ဆက်၍ ခွင့်မပြုတော့ပါ။"}});var XA={};f(XA,{default:()=>mj});var mj,QA=h(()=>{mj={picked:t=>`Plukket opp ${t}. Bruk piltastene for å velge et sted, Enter for å slippe, Escape for å avbryte.`,pickedLink:t=>`Kobler ${t}. Bruk piltastene for å velge hva det skal kobles til, Enter for å koble, Escape for å avbryte.`,selected:t=>`Valgte ${t}. Klikk der det skal plasseres, eller klikk på det igjen for å avbryte.`,nextTarget:"Tab går til neste mål.",over:(t,e)=>e?`${t?`${t}, `:""}plass ${e.index} av ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} fra venstre, ${i} fra toppen`,dropped:(t,e)=>e?`Slapp ${t} på ${e}.`:`Slapp ${t}.`,copied:(t,e)=>e?`La ${t} til i ${e}.`:`La til ${t}.`,linked:(t,e)=>`Koblet ${t} til ${e}.`,cancelled:()=>"Avbrutt.",notAllowed:"Avbrutt. Dette er ikke lenger tillatt her."}});var t5={};f(t5,{default:()=>gj});var gj,e5=h(()=>{gj={picked:t=>`${t} उठाइयो। ठाउँ छान्न तीर कुञ्जीहरू, छोड्न Enter र रद्द गर्न Escape थिच्नुहोस्।`,pickedLink:t=>`${t} जोड्दै। केसँग जोड्ने छान्न तीर कुञ्जीहरू, जोड्न Enter र रद्द गर्न Escape थिच्नुहोस्।`,selected:t=>`${t} चयन गरियो। जहाँ राख्ने हो त्यहाँ क्लिक गर्नुहोस्, वा रद्द गर्न यसमा फेरि क्लिक गर्नुहोस्।`,nextTarget:"Tab थिचेपछि अर्को लक्ष्यमा जान्छ।",over:(t,e)=>e?`${t?`${t}, `:""}${e.count} मध्ये स्थान ${e.index}`:t,at:(t,e,i)=>`${t?`${t}, `:""}बायाँबाट ${e}, माथिबाट ${i}`,dropped:(t,e)=>e?`${t} छोडियो: ${e}।`:`${t} छोडियो।`,copied:(t,e)=>e?`${t} थपियो: ${e}।`:`${t} थपियो।`,linked:(t,e)=>`${t} र ${e} जोडियो।`,cancelled:()=>"रद्द गरियो।",notAllowed:"रद्द गरियो। यहाँ अब यसको अनुमति छैन।"}});var i5={};f(i5,{default:()=>bj});var bj,o5=h(()=>{bj={picked:t=>`${t} opgepakt. Gebruik de pijltoetsen om een plek te kiezen, Enter om neer te zetten, Escape om te annuleren.`,pickedLink:t=>`${t} koppelen. Gebruik de pijltoetsen om te kiezen waaraan het gekoppeld wordt, Enter om te koppelen, Escape om te annuleren.`,selected:t=>`${t} geselecteerd. Klik waar het naartoe moet, of klik er nogmaals op om te annuleren.`,nextTarget:"Tab gaat naar het volgende doel.",over:(t,e)=>e?`${t?`${t}, `:""}positie ${e.index} van ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} vanaf links, ${i} vanaf boven`,dropped:(t,e)=>e?`${t} neergezet op ${e}.`:`${t} neergezet.`,copied:(t,e)=>e?`${t} toegevoegd aan ${e}.`:`${t} toegevoegd.`,linked:(t,e)=>`${t} gekoppeld aan ${e}.`,cancelled:()=>"Geannuleerd.",notAllowed:"Geannuleerd. Dit is hier niet meer toegestaan."}});var s5={};f(s5,{default:()=>vj});var vj,n5=h(()=>{vj={picked:t=>`Plukka opp ${t}. Bruk piltastane for å velja ein plass, Enter for å sleppa, Escape for å avbryta.`,pickedLink:t=>`Koplar ${t}. Bruk piltastane for å velja kva det skal koplast til, Enter for å kopla, Escape for å avbryta.`,selected:t=>`Valde ${t}. Klikk der det skal plasserast, eller klikk på det igjen for å avbryta.`,nextTarget:"Tab går til neste mål.",over:(t,e)=>e?`${t?`${t}, `:""}plass ${e.index} av ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} frå venstre, ${i} frå toppen`,dropped:(t,e)=>e?`Slapp ${t} på ${e}.`:`Slapp ${t}.`,copied:(t,e)=>e?`La ${t} til i ${e}.`:`La til ${t}.`,linked:(t,e)=>`Kopla ${t} til ${e}.`,cancelled:()=>"Avbrote.",notAllowed:"Avbrote. Dette er ikkje lenger tillate her."}});var r5={};f(r5,{default:()=>yj});var yj,a5=h(()=>{yj={picked:t=>`Plukket opp ${t}. Bruk piltastene for å velge et sted, Enter for å slippe, Escape for å avbryte.`,pickedLink:t=>`Kobler ${t}. Bruk piltastene for å velge hva det skal kobles til, Enter for å koble, Escape for å avbryte.`,selected:t=>`Valgte ${t}. Klikk der det skal plasseres, eller klikk på det igjen for å avbryte.`,nextTarget:"Tab går til neste mål.",over:(t,e)=>e?`${t?`${t}, `:""}plass ${e.index} av ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} fra venstre, ${i} fra toppen`,dropped:(t,e)=>e?`Slapp ${t} på ${e}.`:`Slapp ${t}.`,copied:(t,e)=>e?`La ${t} til i ${e}.`:`La til ${t}.`,linked:(t,e)=>`Koblet ${t} til ${e}.`,cancelled:()=>"Avbrutt.",notAllowed:"Avbrutt. Dette er ikke lenger tillatt her."}});var l5={};f(l5,{default:()=>$j});var $j,c5=h(()=>{$j={picked:t=>`${t} ol fudhatameera. Iddoo filachuuf furtuuwwan xiyyaa fayyadami, gadi dhiisuuf Enter, haquuf Escape tuqi.`,pickedLink:t=>`${t} wal qabsiisaa jira. Waan wal qabsiisuuf filachuuf furtuuwwan xiyyaa fayyadami, wal qabsiisuuf Enter, haquuf Escape tuqi.`,selected:t=>`${t} filatameera. Iddoo itti deemuu qabu cuqaasi, yookaan haquuf irra deebi'ii cuqaasi.`,nextTarget:"Tab kaayyoo itti aanutti ceesisa.",over:(t,e)=>e?`${t?`${t}, `:""}iddoo ${e.index} kan ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}bitaa irraa ${e}, gubbaa irraa ${i}`,dropped:(t,e)=>e?`${t} ${e} irratti gadi dhiifameera.`:`${t} gadi dhiifameera.`,copied:(t,e)=>e?`${t} gara ${e} dabalameera.`:`${t} dabalameera.`,linked:(t,e)=>`${t} ${e} waliin wal qabsiifameera.`,cancelled:()=>"Haqameera.",notAllowed:"Haqameera. Kun asitti ammas hin hayyamamu."}});var d5={};f(d5,{default:()=>wj});var wj,u5=h(()=>{wj={picked:t=>`${t} ଉଠାଯାଇଛି। ସ୍ଥାନ ବାଛିବାକୁ ତୀର କି, ଛାଡ଼ିବାକୁ Enter ଏବଂ ବାତିଲ କରିବାକୁ Escape ଦବାନ୍ତୁ।`,pickedLink:t=>`${t} ଯୋଡ଼ାଯାଉଛି। କାହା ସହ ଯୋଡ଼ିବେ ତାହା ବାଛିବାକୁ ତୀର କି, ଯୋଡ଼ିବାକୁ Enter ଏବଂ ବାତିଲ କରିବାକୁ Escape ଦବାନ୍ତୁ।`,selected:t=>`${t} ବଛାଯାଇଛି। ଯେଉଁଠି ରଖିବେ ସେଠାରେ କ୍ଲିକ୍ କରନ୍ତୁ, କିମ୍ବା ବାତିଲ କରିବାକୁ ଏହା ଉପରେ ପୁଣି କ୍ଲିକ୍ କରନ୍ତୁ।`,nextTarget:"Tab ଦବାଇଲେ ପରବର୍ତ୍ତୀ ଲକ୍ଷ୍ୟକୁ ଯାଏ।",over:(t,e)=>e?`${t?`${t}, `:""}${e.count} ମଧ୍ୟରୁ ସ୍ଥାନ ${e.index}`:t,at:(t,e,i)=>`${t?`${t}, `:""}ବାମରୁ ${e}, ଉପରୁ ${i}`,dropped:(t,e)=>e?`${t} ଛଡ଼ାଯାଇଛି: ${e}।`:`${t} ଛଡ଼ାଯାଇଛି।`,copied:(t,e)=>e?`${t} ଯୋଡ଼ାଯାଇଛି: ${e}।`:`${t} ଯୋଡ଼ାଯାଇଛି।`,linked:(t,e)=>`${t} ଏବଂ ${e} ଯୋଡ଼ାଯାଇଛି।`,cancelled:()=>"ବାତିଲ କରାଯାଇଛି।",notAllowed:"ବାତିଲ କରାଯାଇଛି। ଏଠାରେ ଏହା ଆଉ ଅନୁମୋଦିତ ନୁହେଁ।"}});var p5={};f(p5,{default:()=>kj});var kj,h5=h(()=>{kj={picked:t=>`${t} ਚੁੱਕਿਆ ਗਿਆ। ਥਾਂ ਚੁਣਨ ਲਈ ਤੀਰ ਕੁੰਜੀਆਂ, ਛੱਡਣ ਲਈ Enter ਅਤੇ ਰੱਦ ਕਰਨ ਲਈ Escape ਦਬਾਓ।`,pickedLink:t=>`${t} ਨੂੰ ਜੋੜਿਆ ਜਾ ਰਿਹਾ ਹੈ। ਕਿਸ ਨਾਲ ਜੋੜਨਾ ਹੈ ਇਹ ਚੁਣਨ ਲਈ ਤੀਰ ਕੁੰਜੀਆਂ, ਜੋੜਨ ਲਈ Enter ਅਤੇ ਰੱਦ ਕਰਨ ਲਈ Escape ਦਬਾਓ।`,selected:t=>`${t} ਚੁਣਿਆ ਗਿਆ। ਜਿੱਥੇ ਰੱਖਣਾ ਹੈ ਉੱਥੇ ਕਲਿੱਕ ਕਰੋ, ਜਾਂ ਰੱਦ ਕਰਨ ਲਈ ਇਸ 'ਤੇ ਦੁਬਾਰਾ ਕਲਿੱਕ ਕਰੋ।`,nextTarget:"Tab ਨਾਲ ਅਗਲੇ ਟੀਚੇ 'ਤੇ ਜਾਇਆ ਜਾਂਦਾ ਹੈ।",over:(t,e)=>e?`${t?`${t}, `:""}${e.count} ਵਿੱਚੋਂ ਸਥਿਤੀ ${e.index}`:t,at:(t,e,i)=>`${t?`${t}, `:""}ਖੱਬੇ ਤੋਂ ${e}, ਉੱਪਰੋਂ ${i}`,dropped:(t,e)=>e?`${t} ਛੱਡਿਆ ਗਿਆ: ${e}।`:`${t} ਛੱਡਿਆ ਗਿਆ।`,copied:(t,e)=>e?`${t} ਜੋੜਿਆ ਗਿਆ: ${e}।`:`${t} ਜੋੜਿਆ ਗਿਆ।`,linked:(t,e)=>`${t} ਅਤੇ ${e} ਜੋੜੇ ਗਏ।`,cancelled:()=>"ਰੱਦ ਕੀਤਾ ਗਿਆ।",notAllowed:"ਰੱਦ ਕੀਤਾ ਗਿਆ। ਇੱਥੇ ਹੁਣ ਇਸ ਦੀ ਇਜਾਜ਼ਤ ਨਹੀਂ ਹੈ।"}});var f5={};f(f5,{default:()=>xj});var xj,m5=h(()=>{xj={picked:t=>`Podniesiono: ${t}. Strzałkami wybierz miejsce, klawiszem Enter upuść, klawiszem Escape anuluj.`,pickedLink:t=>`Łączenie: ${t}. Strzałkami wybierz, z czym połączyć, klawiszem Enter połącz, klawiszem Escape anuluj.`,selected:t=>`Zaznaczono: ${t}. Kliknij miejsce docelowe lub kliknij ponownie, aby anulować.`,nextTarget:"Klawisz Tab przechodzi do następnego celu.",over:(t,e)=>e?`${t?`${t}, `:""}pozycja ${e.index} z ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} od lewej, ${i} od góry`,dropped:(t,e)=>e?`Upuszczono: ${t}, cel: ${e}.`:`Upuszczono: ${t}.`,copied:(t,e)=>e?`Dodano: ${t}, cel: ${e}.`:`Dodano: ${t}.`,linked:(t,e)=>`Połączono: ${t} i ${e}.`,cancelled:()=>"Anulowano.",notAllowed:"Anulowano. To nie jest już tutaj dozwolone."}});var g5={};f(g5,{default:()=>_j});var _j,b5=h(()=>{_j={picked:t=>`${t} پورته شو. د ځای د ټاکلو لپاره د غشو کیلیدونه وکاروئ، د پرېښودلو لپاره Enter او د لغوه کولو لپاره Escape ووهئ.`,pickedLink:t=>`${t} نښلول کېږي. د هغه څه د ټاکلو لپاره چې باید ورسره ونښلول شي د غشو کیلیدونه وکاروئ، د نښلولو لپاره Enter او د لغوه کولو لپاره Escape ووهئ.`,selected:t=>`${t} وټاکل شو. هلته کلیک وکړئ چېرته چې باید ځای پر ځای شي، یا د لغوه کولو لپاره بیا پرې کلیک وکړئ.`,nextTarget:"Tab راتلونکي هدف ته ځي.",over:(t,e)=>e?`${t?`${t}, `:""}${e.count} څخه ${e.index} موقعیت`:t,at:(t,e,i)=>`${t?`${t}, `:""}له کیڼ لوري ${e}، له پورتنۍ برخې ${i}`,dropped:(t,e)=>e?`${t} په ${e} کې پرېښودل شو.`:`${t} پرېښودل شو.`,copied:(t,e)=>e?`${t} ${e} ته اضافه شو.`:`${t} اضافه شو.`,linked:(t,e)=>`${t} له ${e} سره ونښلول شو.`,cancelled:()=>"لغوه شو.",notAllowed:"لغوه شو. دا دلته نور اجازه نلري."}});var v5={};f(v5,{default:()=>Sj});var Sj,y5=h(()=>{Sj={picked:t=>`${t} selecionado. Use as setas para escolher um local, Enter para largar, Esc para cancelar.`,pickedLink:t=>`A ligar ${t}. Use as setas para escolher a que ligar, Enter para ligar, Esc para cancelar.`,selected:t=>`${t} selecionado. Clique no local de destino ou clique novamente no item para cancelar.`,nextTarget:"A tecla Tab passa ao destino seguinte.",over:(t,e)=>e?`${t?`${t}, `:""}posição ${e.index} de ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} a partir da esquerda, ${i} a partir do topo`,dropped:(t,e)=>e?`${t} largado em ${e}.`:`${t} largado.`,copied:(t,e)=>e?`${t} adicionado a ${e}.`:`${t} adicionado.`,linked:(t,e)=>`${t} ligado a ${e}.`,cancelled:()=>"Cancelado.",notAllowed:"Cancelado. Já não é permitido aqui."}});var $5={};f($5,{default:()=>Ej});var Ej,w5=h(()=>{Ej={picked:t=>`${t} selecionado. Use as setas para escolher um local, Enter para soltar, Esc para cancelar.`,pickedLink:t=>`Vinculando ${t}. Use as setas para escolher a que vincular, Enter para vincular, Esc para cancelar.`,selected:t=>`${t} selecionado. Clique no local de destino ou clique novamente no item para cancelar.`,nextTarget:"A tecla Tab vai para o próximo destino.",over:(t,e)=>e?`${t?`${t}, `:""}posição ${e.index} de ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} a partir da esquerda, ${i} a partir do topo`,dropped:(t,e)=>e?`${t} solto em ${e}.`:`${t} solto.`,copied:(t,e)=>e?`${t} adicionado a ${e}.`:`${t} adicionado.`,linked:(t,e)=>`${t} vinculado a ${e}.`,cancelled:()=>"Cancelado.",notAllowed:"Cancelado. Isso não é mais permitido aqui."}});var k5={};f(k5,{default:()=>Aj});var Aj,x5=h(()=>{Aj={picked:t=>`${t} selecionado. Use as setas para escolher um local, Enter para largar, Esc para cancelar.`,pickedLink:t=>`A ligar ${t}. Use as setas para escolher a que ligar, Enter para ligar, Esc para cancelar.`,selected:t=>`${t} selecionado. Clique no local de destino ou clique novamente no item para cancelar.`,nextTarget:"A tecla Tab passa ao destino seguinte.",over:(t,e)=>e?`${t?`${t}, `:""}posição ${e.index} de ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} a partir da esquerda, ${i} a partir do topo`,dropped:(t,e)=>e?`${t} largado em ${e}.`:`${t} largado.`,copied:(t,e)=>e?`${t} adicionado a ${e}.`:`${t} adicionado.`,linked:(t,e)=>`${t} ligado a ${e}.`,cancelled:()=>"Cancelado.",notAllowed:"Cancelado. Já não é permitido aqui."}});var _5={};f(_5,{default:()=>Tj});var Tj,S5=h(()=>{Tj={picked:t=>`Ridicat: ${t}. Folosiți tastele săgeți pentru a alege un loc, Enter pentru a plasa, Escape pentru a anula.`,pickedLink:t=>`Conectare: ${t}. Folosiți tastele săgeți pentru a alege destinația, Enter pentru a conecta, Escape pentru a anula.`,selected:t=>`Selectat: ${t}. Faceți clic unde trebuie plasat sau faceți clic din nou pentru a anula.`,nextTarget:"Tab trece la următoarea țintă.",over:(t,e)=>e?`${t?`${t}, `:""}poziția ${e.index} din ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} de la stânga, ${i} de sus`,dropped:(t,e)=>e?`Plasat: ${t}, țintă: ${e}.`:`Plasat: ${t}.`,copied:(t,e)=>e?`Adăugat: ${t}, țintă: ${e}.`:`Adăugat: ${t}.`,linked:(t,e)=>`Conectat: ${t} cu ${e}.`,cancelled:()=>"Anulat.",notAllowed:"Anulat. Acest lucru nu mai este permis aici."}});var E5={};f(E5,{default:()=>Cj});var Cj,A5=h(()=>{Cj={picked:t=>`Взят элемент «${t}». Стрелками выберите место, Enter — положить, Escape — отменить.`,pickedLink:t=>`Связывание: «${t}». Стрелками выберите, с чем связать, Enter — связать, Escape — отменить.`,selected:t=>`Выбран элемент «${t}». Щёлкните там, куда его нужно поместить, или щёлкните по нему ещё раз, чтобы отменить.`,nextTarget:"Tab переходит к следующей цели.",over:(t,e)=>e?`${t?`${t}, `:""}позиция ${e.index} из ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} слева, ${i} сверху`,dropped:(t,e)=>e?`«${t}» помещён в «${e}».`:`«${t}» помещён.`,copied:(t,e)=>e?`«${t}» добавлен в «${e}».`:`«${t}» добавлен.`,linked:(t,e)=>`«${t}» связан с «${e}».`,cancelled:()=>"Отменено.",notAllowed:"Отменено. Здесь это больше не разрешено."}});var T5={};f(T5,{default:()=>zj});var zj,C5=h(()=>{zj={picked:t=>`${t} ඔසවන ලදී. ස්ථානයක් තේරීමට ඊතල යතුරු, දැමීමට Enter, අවලංගු කිරීමට Escape ඔබන්න.`,pickedLink:t=>`${t} සම්බන්ධ කරමින්. කුමකට සම්බන්ධ කළ යුතු දැයි තේරීමට ඊතල යතුරු, සම්බන්ධ කිරීමට Enter, අවලංගු කිරීමට Escape ඔබන්න.`,selected:t=>`${t} තෝරන ලදී. තැබිය යුතු තැන ක්ලික් කරන්න, නැතහොත් අවලංගු කිරීමට එය නැවත ක්ලික් කරන්න.`,nextTarget:"Tab ඔබන විට ඊළඟ ඉලක්කයට යයි.",over:(t,e)=>e?`${t?`${t}, `:""}${e.count} න් ස්ථානය ${e.index}`:t,at:(t,e,i)=>`${t?`${t}, `:""}වමේ සිට ${e}, ඉහළ සිට ${i}`,dropped:(t,e)=>e?`${t} දමන ලදී: ${e}.`:`${t} දමන ලදී.`,copied:(t,e)=>e?`${t} එක් කරන ලදී: ${e}.`:`${t} එක් කරන ලදී.`,linked:(t,e)=>`${t} සහ ${e} සම්බන්ධ කරන ලදී.`,cancelled:()=>"අවලංගු කරන ලදී.",notAllowed:"අවලංගු කරන ලදී. මෙහි මෙය තවදුරටත් අවසර නැත."}});var z5={};f(z5,{default:()=>Mj});var Mj,M5=h(()=>{Mj={picked:t=>`Zdvihnuté: ${t}. Šípkami vyberte miesto, klávesom Enter položte, klávesom Escape zrušte.`,pickedLink:t=>`Prepájanie: ${t}. Šípkami vyberte cieľ prepojenia, klávesom Enter prepojte, klávesom Escape zrušte.`,selected:t=>`Vybraté: ${t}. Kliknite na miesto, kam to patrí, alebo kliknutím znova zrušte.`,nextTarget:"Klávesom Tab prejdete na ďalší cieľ.",over:(t,e)=>e?`${t?`${t}, `:""}pozícia ${e.index} z ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} zľava, ${i} zhora`,dropped:(t,e)=>e?`Položené: ${t}, cieľ: ${e}.`:`Položené: ${t}.`,copied:(t,e)=>e?`Pridané: ${t}, cieľ: ${e}.`:`Pridané: ${t}.`,linked:(t,e)=>`Prepojené: ${t} a ${e}.`,cancelled:()=>"Zrušené.",notAllowed:"Zrušené. Tu to už nie je povolené."}});var O5={};f(O5,{default:()=>Oj});var Oj,P5=h(()=>{Oj={picked:t=>`Pobrano: ${t}. S puščičnimi tipkami izberite mesto, s tipko Enter spustite, s tipko Escape prekličite.`,pickedLink:t=>`Povezovanje: ${t}. S puščičnimi tipkami izberite cilj povezave, s tipko Enter povežite, s tipko Escape prekličite.`,selected:t=>`Izbrano: ${t}. Kliknite mesto, kamor naj gre, ali kliknite znova za preklic.`,nextTarget:"S tipko Tab preidete na naslednji cilj.",over:(t,e)=>e?`${t?`${t}, `:""}mesto ${e.index} od ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} z leve, ${i} z vrha`,dropped:(t,e)=>e?`Spuščeno: ${t}, cilj: ${e}.`:`Spuščeno: ${t}.`,copied:(t,e)=>e?`Dodano: ${t}, cilj: ${e}.`:`Dodano: ${t}.`,linked:(t,e)=>`Povezano: ${t} in ${e}.`,cancelled:()=>"Preklicano.",notAllowed:"Preklicano. Tu to ni več dovoljeno."}});var N5={};f(N5,{default:()=>Pj});var Pj,L5=h(()=>{Pj={picked:t=>`${t} waa la qaaday. Isticmaal furayaasha fallaadhaha si aad meel u doorato, Enter si aad u dhigto, Escape si aad uga noqoto.`,pickedLink:t=>`${t} waa la xirayaa. Isticmaal furayaasha fallaadhaha si aad u doorato waxa lagu xirayo, Enter si aad u xirto, Escape si aad uga noqoto.`,selected:t=>`${t} waa la doortay. Guji meesha uu aadayo, ama mar kale guji si aad uga noqoto.`,nextTarget:"Tab wuxuu u wareejiyaa bartilmaameedka xiga.",over:(t,e)=>e?`${t?`${t}, `:""}booska ${e.index} ee ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} bidix ahaan, ${i} kor ahaan`,dropped:(t,e)=>e?`${t} waxaa lagu dhigay ${e}.`:`${t} waa la dhigay.`,copied:(t,e)=>e?`${t} waxaa lagu daray ${e}.`:`${t} waa la daray.`,linked:(t,e)=>`${t} waxaa lagu xiray ${e}.`,cancelled:()=>"Waa la joojiyay.",notAllowed:"Waa la joojiyay. Tan halkan mar dambe lama oggola."}});var I5={};f(I5,{default:()=>Nj});var Nj,R5=h(()=>{Nj={picked:t=>`Marrë: ${t}. Përdorni shigjetat për të zgjedhur vendin, Enter për ta lëshuar, Escape për ta anuluar.`,pickedLink:t=>`Po lidhet: ${t}. Përdorni shigjetat për të zgjedhur me çfarë të lidhet, Enter për të lidhur, Escape për të anuluar.`,selected:t=>`Zgjedhur: ${t}. Klikoni ku duhet të shkojë ose klikoni sërish për ta anuluar.`,nextTarget:"Tab kalon te caku tjetër.",over:(t,e)=>e?`${t?`${t}, `:""}pozicioni ${e.index} nga ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} nga e majta, ${i} nga lart`,dropped:(t,e)=>e?`Lëshuar: ${t}, cak: ${e}.`:`Lëshuar: ${t}.`,copied:(t,e)=>e?`Shtuar: ${t}, cak: ${e}.`:`Shtuar: ${t}.`,linked:(t,e)=>`Lidhur: ${t} me ${e}.`,cancelled:()=>"Anuluar.",notAllowed:"Anuluar. Kjo nuk lejohet më këtu."}});var D5={};f(D5,{default:()=>Lj});var Lj,j5=h(()=>{Lj={picked:t=>`Подигнуто: ${t}. Стрелицама изаберите место, тастером Enter отпустите, тастером Escape откажите.`,pickedLink:t=>`Повезивање: ${t}. Стрелицама изаберите са чим да се повеже, тастером Enter повежите, тастером Escape откажите.`,selected:t=>`Изабрано: ${t}. Кликните где треба да оде или кликните поново на њега да бисте одустали.`,nextTarget:"Tab води на следећи циљ.",over:(t,e)=>e?`${t?`${t}, `:""}позиција ${e.index} од ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} слева, ${i} одозго`,dropped:(t,e)=>e?`${t} је спуштено на ${e}.`:`${t} је спуштено.`,copied:(t,e)=>e?`${t} је додато у ${e}.`:`${t} је додато.`,linked:(t,e)=>`${t} је повезано са ${e}.`,cancelled:()=>"Отказано.",notAllowed:"Отказано. Ово овде више није дозвољено."}});var F5={};f(F5,{default:()=>Ij});var Ij,B5=h(()=>{Ij={picked:t=>`Подигнуто: ${t}. Стрелицама изаберите место, тастером Enter отпустите, тастером Escape откажите.`,pickedLink:t=>`Повезивање: ${t}. Стрелицама изаберите са чим да се повеже, тастером Enter повежите, тастером Escape откажите.`,selected:t=>`Изабрано: ${t}. Кликните где треба да оде или кликните поново на њега да бисте одустали.`,nextTarget:"Tab води на следећи циљ.",over:(t,e)=>e?`${t?`${t}, `:""}позиција ${e.index} од ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} слева, ${i} одозго`,dropped:(t,e)=>e?`${t} је спуштено на ${e}.`:`${t} је спуштено.`,copied:(t,e)=>e?`${t} је додато у ${e}.`:`${t} је додато.`,linked:(t,e)=>`${t} је повезано са ${e}.`,cancelled:()=>"Отказано.",notAllowed:"Отказано. Ово овде више није дозвољено."}});var H5={};f(H5,{default:()=>Rj});var Rj,W5=h(()=>{Rj={picked:t=>`Podignuto: ${t}. Strelicama izaberite mesto, tasterom Enter otpustite, tasterom Escape otkažite.`,pickedLink:t=>`Povezivanje: ${t}. Strelicama izaberite sa čim da se poveže, tasterom Enter povežite, tasterom Escape otkažite.`,selected:t=>`Izabrano: ${t}. Kliknite gde treba da ode ili kliknite ponovo na njega da biste odustali.`,nextTarget:"Tab vodi na sledeći cilj.",over:(t,e)=>e?`${t?`${t}, `:""}pozicija ${e.index} od ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} sleva, ${i} odozgo`,dropped:(t,e)=>e?`${t} je spušteno na ${e}.`:`${t} je spušteno.`,copied:(t,e)=>e?`${t} je dodato u ${e}.`:`${t} je dodato.`,linked:(t,e)=>`${t} je povezano sa ${e}.`,cancelled:()=>"Otkazano.",notAllowed:"Otkazano. Ovo ovde više nije dozvoljeno."}});var q5={};f(q5,{default:()=>Dj});var Dj,V5=h(()=>{Dj={picked:t=>`Podignuto: ${t}. Strelicama izaberite mjesto, tasterom Enter otpustite, tasterom Escape otkažite.`,pickedLink:t=>`Povezivanje: ${t}. Strelicama izaberite sa čim da se poveže, tasterom Enter povežite, tasterom Escape otkažite.`,selected:t=>`Izabrano: ${t}. Kliknite gdje treba da ode ili kliknite ponovo na njega da biste odustali.`,nextTarget:"Tab vodi na sljedeći cilj.",over:(t,e)=>e?`${t?`${t}, `:""}pozicija ${e.index} od ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} slijeva, ${i} odozgo`,dropped:(t,e)=>e?`${t} je spušteno na ${e}.`:`${t} je spušteno.`,copied:(t,e)=>e?`${t} je dodato u ${e}.`:`${t} je dodato.`,linked:(t,e)=>`${t} je povezano sa ${e}.`,cancelled:()=>"Otkazano.",notAllowed:"Otkazano. Ovo ovdje više nije dozvoljeno."}});var U5={};f(U5,{default:()=>jj});var jj,K5=h(()=>{jj={picked:t=>`Подигнуто: ${t}. Стрелицама изаберите мјесто, тастером Enter отпустите, тастером Escape откажите.`,pickedLink:t=>`Повезивање: ${t}. Стрелицама изаберите са чим да се повеже, тастером Enter повежите, тастером Escape откажите.`,selected:t=>`Изабрано: ${t}. Кликните гдје треба да оде или кликните поново на њега да бисте одустали.`,nextTarget:"Tab води на сљедећи циљ.",over:(t,e)=>e?`${t?`${t}, `:""}позиција ${e.index} од ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} слијева, ${i} одозго`,dropped:(t,e)=>e?`${t} је спуштено на ${e}.`:`${t} је спуштено.`,copied:(t,e)=>e?`${t} је додато у ${e}.`:`${t} је додато.`,linked:(t,e)=>`${t} је повезано са ${e}.`,cancelled:()=>"Отказано.",notAllowed:"Отказано. Ово овдје више није дозвољено."}});var G5={};f(G5,{default:()=>Fj});var Fj,Z5=h(()=>{Fj={picked:t=>`Plockade upp ${t}. Använd piltangenterna för att välja en plats, Retur för att släppa, Escape för att avbryta.`,pickedLink:t=>`Länkar ${t}. Använd piltangenterna för att välja vad det ska länkas till, Retur för att länka, Escape för att avbryta.`,selected:t=>`Valde ${t}. Klicka där det ska placeras, eller klicka på det igen för att avbryta.`,nextTarget:"Tabb går till nästa mål.",over:(t,e)=>e?`${t?`${t}, `:""}plats ${e.index} av ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} från vänster, ${i} uppifrån`,dropped:(t,e)=>e?`Släppte ${t} på ${e}.`:`Släppte ${t}.`,copied:(t,e)=>e?`Lade till ${t} i ${e}.`:`Lade till ${t}.`,linked:(t,e)=>`Länkade ${t} till ${e}.`,cancelled:()=>"Avbrutet.",notAllowed:"Avbrutet. Det här är inte längre tillåtet här."}});var Y5={};f(Y5,{default:()=>Bj});var Bj,J5=h(()=>{Bj={picked:t=>`${t} imechukuliwa. Tumia vitufe vya mshale kuchagua mahali, Enter kudondosha, Escape kughairi.`,pickedLink:t=>`Inaunganisha ${t}. Tumia vitufe vya mshale kuchagua cha kuunganisha nacho, Enter kuunganisha, Escape kughairi.`,selected:t=>`${t} imechaguliwa. Bofya mahali inapopaswa kwenda, au ibofye tena kughairi.`,nextTarget:"Tab huhamia lengo linalofuata.",over:(t,e)=>e?`${t?`${t}, `:""}nafasi ya ${e.index} kati ya ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} kutoka kushoto, ${i} kutoka juu`,dropped:(t,e)=>e?`${t} imedondoshwa kwenye ${e}.`:`${t} imedondoshwa.`,copied:(t,e)=>e?`${t} imeongezwa kwenye ${e}.`:`${t} imeongezwa.`,linked:(t,e)=>`${t} imeunganishwa na ${e}.`,cancelled:()=>"Imeghairiwa.",notAllowed:"Imeghairiwa. Hii hairuhusiwi tena hapa."}});var X5={};f(X5,{default:()=>Hj});var Hj,Q5=h(()=>{Hj={picked:t=>`எடுக்கப்பட்டது: ${t}. இடத்தைத் தேர்ந்தெடுக்க அம்புக்குறி விசைகளையும், விட Enter-ஐயும், ரத்துசெய்ய Escape-ஐயும் அழுத்தவும்.`,pickedLink:t=>`இணைக்கப்படுகிறது: ${t}. எதனுடன் இணைப்பது என்பதைத் தேர்ந்தெடுக்க அம்புக்குறி விசைகளையும், இணைக்க Enter-ஐயும், ரத்துசெய்ய Escape-ஐயும் அழுத்தவும்.`,selected:t=>`தேர்ந்தெடுக்கப்பட்டது: ${t}. எங்கே வைக்க வேண்டுமோ அங்கே கிளிக் செய்யவும், அல்லது ரத்துசெய்ய அதை மீண்டும் கிளிக் செய்யவும்.`,nextTarget:"Tab அழுத்தினால் அடுத்த இலக்குக்குச் செல்லும்.",over:(t,e)=>e?`${t?`${t}, `:""}${e.count} இல் நிலை ${e.index}`:t,at:(t,e,i)=>`${t?`${t}, `:""}இடமிருந்து ${e}, மேலிருந்து ${i}`,dropped:(t,e)=>e?`விடப்பட்டது: ${t}, இடம்: ${e}.`:`விடப்பட்டது: ${t}.`,copied:(t,e)=>e?`சேர்க்கப்பட்டது: ${t}, இடம்: ${e}.`:`சேர்க்கப்பட்டது: ${t}.`,linked:(t,e)=>`${t} மற்றும் ${e} இணைக்கப்பட்டன.`,cancelled:()=>"ரத்துசெய்யப்பட்டது.",notAllowed:"ரத்துசெய்யப்பட்டது. இங்கே இது இனி அனுமதிக்கப்படாது."}});var t3={};f(t3,{default:()=>Wj});var Wj,e3=h(()=>{Wj={picked:t=>`తీసుకున్నది: ${t}. స్థలాన్ని ఎంచుకోవడానికి బాణం కీలు, వదలడానికి Enter, రద్దు చేయడానికి Escape నొక్కండి.`,pickedLink:t=>`కలుపుతున్నారు: ${t}. దేనితో కలపాలో ఎంచుకోవడానికి బాణం కీలు, కలపడానికి Enter, రద్దు చేయడానికి Escape నొక్కండి.`,selected:t=>`ఎంచుకున్నది: ${t}. ఎక్కడ ఉంచాలో అక్కడ క్లిక్ చేయండి, లేదా రద్దు చేయడానికి దాన్ని మళ్లీ క్లిక్ చేయండి.`,nextTarget:"Tab నొక్కితే తదుపరి లక్ష్యానికి వెళ్తుంది.",over:(t,e)=>e?`${t?`${t}, `:""}${e.count} లో స్థానం ${e.index}`:t,at:(t,e,i)=>`${t?`${t}, `:""}ఎడమ నుండి ${e}, పై నుండి ${i}`,dropped:(t,e)=>e?`${t} వదిలారు: ${e}.`:`${t} వదిలారు.`,copied:(t,e)=>e?`${t} జోడించారు: ${e}.`:`${t} జోడించారు.`,linked:(t,e)=>`${t}, ${e} కలపబడ్డాయి.`,cancelled:()=>"రద్దు చేయబడింది.",notAllowed:"రద్దు చేయబడింది. ఇక్కడ ఇది ఇకపై అనుమతించబడదు."}});var i3={};f(i3,{default:()=>qj});var qj,o3=h(()=>{qj={picked:t=>`${t} гирифта шуд. Барои интихоби ҷой тугмаҳои тирчаро, барои гузоштан тугмаи Enter-ро, барои бекор кардан тугмаи Escape-ро истифода баред.`,pickedLink:t=>`${t} пайваст карда мешавад. Барои интихоби ҳадаф тугмаҳои тирчаро, барои пайваст кардан тугмаи Enter-ро, барои бекор кардан тугмаи Escape-ро истифода баред.`,selected:t=>`${t} интихоб шуд. Ҷойи гузоштанро клик кунед ё барои бекор кардан онро дубора клик кунед.`,nextTarget:"Тугмаи Tab ба ҳадафи навбатӣ мегузарад.",over:(t,e)=>e?`${t?`${t}, `:""}ҷой ${e.index} аз ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}аз чап ${e}, аз боло ${i}`,dropped:(t,e)=>e?`${t} гузошта шуд. Ҳадаф: ${e}.`:`${t} гузошта шуд.`,copied:(t,e)=>e?`${t} илова шуд. Ҳадаф: ${e}.`:`${t} илова шуд.`,linked:(t,e)=>`${t} пайваст карда шуд. Ҳадаф: ${e}.`,cancelled:()=>"Бекор карда шуд.",notAllowed:"Бекор карда шуд. Ин амал дигар дар ин ҷо иҷозат дода намешавад."}});var s3={};f(s3,{default:()=>Vj});var Vj,n3=h(()=>{Vj={picked:t=>`หยิบ ${t} แล้ว ใช้ปุ่มลูกศรเพื่อเลือกตำแหน่ง กด Enter เพื่อวาง กด Esc เพื่อยกเลิก`,pickedLink:t=>`กำลังเชื่อมโยง ${t} ใช้ปุ่มลูกศรเพื่อเลือกปลายทางที่จะเชื่อมโยง กด Enter เพื่อเชื่อมโยง กด Esc เพื่อยกเลิก`,selected:t=>`เลือก ${t} แล้ว คลิกที่ตำแหน่งที่ต้องการวาง หรือคลิกอีกครั้งเพื่อยกเลิก`,nextTarget:"กด Tab เพื่อไปยังเป้าหมายถัดไป",over:(t,e)=>e?`${t?`${t}, `:""}ตำแหน่งที่ ${e.index} จาก ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}ห่างจากซ้าย ${e} ห่างจากบน ${i}`,dropped:(t,e)=>e?`วาง ${t} ลงใน ${e} แล้ว`:`วาง ${t} แล้ว`,copied:(t,e)=>e?`เพิ่ม ${t} ลงใน ${e} แล้ว`:`เพิ่ม ${t} แล้ว`,linked:(t,e)=>`เชื่อมโยง ${t} กับ ${e} แล้ว`,cancelled:()=>"ยกเลิกแล้ว",notAllowed:"ยกเลิกแล้ว ไม่อนุญาตให้ทำสิ่งนี้ที่นี่อีกต่อไป"}});var r3={};f(r3,{default:()=>Uj});var Uj,a3=h(()=>{Uj={picked:t=>`${t} ተሓዚዙ። ቦታ ንምምራጽ ምልክታት ቀስቲ ተጠቐሙ፣ ንምጥላዕ Enter፣ ንምስራዝ Escape ጠውቑ።`,pickedLink:t=>`${t} ይተሓሓዝ ኣሎ። ዝተሓሓዘሉ ንምምራጽ ምልክታት ቀስቲ ተጠቐሙ፣ ንምትሕሓዝ Enter፣ ንምስራዝ Escape ጠውቑ።`,selected:t=>`${t} ተመሪጹ። ክኸይድ ዝግባእ ቦታ ጠውቑ፣ ወይ ንምስራዝ ደጊምኩም ጠውቑዎ።`,nextTarget:"Tab ናብ ዝቕጽል ዕላማ የሰጋግር።",over:(t,e)=>e?`${t?`${t}, `:""}ቦታ ${e.index} ካብ ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}ካብ ጸጋም ${e}፣ ካብ ላዕሊ ${i}`,dropped:(t,e)=>e?`${t} ኣብ ${e} ተጠሊዑ።`:`${t} ተጠሊዑ።`,copied:(t,e)=>e?`${t} ናብ ${e} ተወሲኹ።`:`${t} ተወሲኹ።`,linked:(t,e)=>`${t} ምስ ${e} ተተሓሒዙ።`,cancelled:()=>"ተሰሪዙ።",notAllowed:"ተሰሪዙ። እዚ ኣብዚ ደሓር ኣይፍቀድን።"}});var l3={};f(l3,{default:()=>Kj});var Kj,c3=h(()=>{Kj={picked:t=>`${t} alyndy. Ýer saýlamak üçin ok düwmelerini, goýmak üçin Enter düwmesini, ýatyrmak üçin Escape düwmesini ulanyň.`,pickedLink:t=>`${t} baglanýar. Baglanjak nyşany saýlamak üçin ok düwmelerini, baglamak üçin Enter düwmesini, ýatyrmak üçin Escape düwmesini ulanyň.`,selected:t=>`${t} saýlandy. Goýmaly ýerine basyň ýa-da ýatyrmak üçin oňa ýene bir gezek basyň.`,nextTarget:"Tab düwmesi indiki nyşana geçýär.",over:(t,e)=>e?`${t?`${t}, `:""}orun ${e.index} / ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}çepden ${e}, ýokardan ${i}`,dropped:(t,e)=>e?`${t} goýuldy. Nyşan: ${e}.`:`${t} goýuldy.`,copied:(t,e)=>e?`${t} goşuldy. Nyşan: ${e}.`:`${t} goşuldy.`,linked:(t,e)=>`${t} baglandy. Nyşan: ${e}.`,cancelled:()=>"Ýatyryldy.",notAllowed:"Ýatyryldy. Munuň üçin bu ýerde indi rugsat ýok."}});var d3={};f(d3,{default:()=>Gj});var Gj,u3=h(()=>{Gj={picked:t=>`Yu kisim ${t}. Yusim ol arrow key long makim wanpela ples, Enter long dropim, Escape long rausim.`,pickedLink:t=>`Yu pasim ${t}. Yusim ol arrow key long makim wanem samting bai yu pasim long en, Enter long pasim, Escape long rausim.`,selected:t=>`Yu makim ${t}. Klikim ples we yu laik putim, o klikim gen long rausim.`,nextTarget:"Tab i go long narapela target.",over:(t,e)=>e?`${t?`${t}, `:""}namba ${e.index} long ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} long han kais, ${i} long antap`,dropped:(t,e)=>e?`Yu dropim ${t} long ${e}.`:`Yu dropim ${t}.`,copied:(t,e)=>e?`Yu putim ${t} long ${e}.`:`Yu putim ${t}.`,linked:(t,e)=>`Yu pasim ${t} long ${e}.`,cancelled:()=>"Yu rausim.",notAllowed:"Yu rausim. Em i no inap mekim long hia nau."}});var p3={};f(p3,{default:()=>Zj});var Zj,h3=h(()=>{Zj={picked:t=>`${t} alındı. Yer seçmek için ok tuşlarını, bırakmak için Enter tuşunu, iptal etmek için Escape tuşunu kullanın.`,pickedLink:t=>`${t} bağlanıyor. Bağlanacak hedefi seçmek için ok tuşlarını, bağlamak için Enter tuşunu, iptal etmek için Escape tuşunu kullanın.`,selected:t=>`${t} seçildi. Gideceği yere tıklayın veya iptal etmek için ona yeniden tıklayın.`,nextTarget:"Tab tuşu sonraki hedefe geçer.",over:(t,e)=>e?`${t?`${t}, `:""}konum ${e.index} / ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}soldan ${e}, yukarıdan ${i}`,dropped:(t,e)=>e?`${t} bırakıldı. Hedef: ${e}.`:`${t} bırakıldı.`,copied:(t,e)=>e?`${t} eklendi. Hedef: ${e}.`:`${t} eklendi.`,linked:(t,e)=>`${t} bağlandı. Hedef: ${e}.`,cancelled:()=>"İptal edildi.",notAllowed:"İptal edildi. Buna artık burada izin verilmiyor."}});var f3={};f(f3,{default:()=>Yj});var Yj,m3=h(()=>{Yj={picked:t=>`Взято елемент «${t}». Стрілками виберіть місце, Enter — покласти, Escape — скасувати.`,pickedLink:t=>`Зв’язування: «${t}». Стрілками виберіть, з чим зв’язати, Enter — зв’язати, Escape — скасувати.`,selected:t=>`Вибрано елемент «${t}». Клацніть там, куди його треба помістити, або клацніть по ньому ще раз, щоб скасувати.`,nextTarget:"Tab переходить до наступної цілі.",over:(t,e)=>e?`${t?`${t}, `:""}позиція ${e.index} з ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} зліва, ${i} зверху`,dropped:(t,e)=>e?`«${t}» поміщено в «${e}».`:`«${t}» поміщено.`,copied:(t,e)=>e?`«${t}» додано до «${e}».`:`«${t}» додано.`,linked:(t,e)=>`«${t}» зв’язано з «${e}».`,cancelled:()=>"Скасовано.",notAllowed:"Скасовано. Тут це більше не дозволено."}});var g3={};f(g3,{default:()=>Jj});var Jj,b3=h(()=>{Jj={picked:t=>`${t} اٹھایا گیا۔ جگہ منتخب کرنے کے لیے تیر والے بٹن استعمال کریں، چھوڑنے کے لیے Enter دبائیں، منسوخ کرنے کے لیے Escape دبائیں۔`,pickedLink:t=>`${t} کو جوڑا جا رہا ہے۔ جس سے جوڑنا ہے اسے منتخب کرنے کے لیے تیر والے بٹن استعمال کریں، جوڑنے کے لیے Enter دبائیں، منسوخ کرنے کے لیے Escape دبائیں۔`,selected:t=>`${t} منتخب کیا گیا۔ جہاں رکھنا ہو وہاں کلک کریں، یا منسوخ کرنے کے لیے اس پر دوبارہ کلک کریں۔`,nextTarget:"Tab اگلے ہدف پر لے جاتا ہے۔",over:(t,e)=>e?`${t?`${t}, `:""}مقام ${e.index} از ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}بائیں سے ${e}، اوپر سے ${i}`,dropped:(t,e)=>e?`${t} کو ${e} میں چھوڑا گیا۔`:`${t} کو چھوڑا گیا۔`,copied:(t,e)=>e?`${t} کو ${e} میں شامل کیا گیا۔`:`${t} شامل کیا گیا۔`,linked:(t,e)=>`${t} کو ${e} سے جوڑا گیا۔`,cancelled:()=>"منسوخ کر دیا گیا۔",notAllowed:"منسوخ کر دیا گیا۔ اب یہاں اس کی اجازت نہیں ہے۔"}});var v3={};f(v3,{default:()=>Xj});var Xj,y3=h(()=>{Xj={picked:t=>`${t} olindi. Joy tanlash uchun strelka tugmalaridan, qo‘yish uchun Enter tugmasidan, bekor qilish uchun Escape tugmasidan foydalaning.`,pickedLink:t=>`${t} ulanmoqda. Ulanadigan nishonni tanlash uchun strelka tugmalaridan, ulash uchun Enter tugmasidan, bekor qilish uchun Escape tugmasidan foydalaning.`,selected:t=>`${t} tanlandi. Qo‘yiladigan joyni bosing yoki bekor qilish uchun uni yana bir marta bosing.`,nextTarget:"Tab tugmasi keyingi nishonga o‘tadi.",over:(t,e)=>e?`${t?`${t}, `:""}o‘rin ${e.index} / ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}chapdan ${e}, yuqoridan ${i}`,dropped:(t,e)=>e?`${t} qo‘yildi. Nishon: ${e}.`:`${t} qo‘yildi.`,copied:(t,e)=>e?`${t} qo‘shildi. Nishon: ${e}.`:`${t} qo‘shildi.`,linked:(t,e)=>`${t} ulandi. Nishon: ${e}.`,cancelled:()=>"Bekor qilindi.",notAllowed:"Bekor qilindi. Bunga endi bu yerda ruxsat yo‘q."}});var $3={};f($3,{default:()=>Qj});var Qj,w3=h(()=>{Qj={picked:t=>`Đã nhấc ${t}. Dùng các phím mũi tên để chọn vị trí, Enter để thả, Escape để hủy.`,pickedLink:t=>`Đang liên kết ${t}. Dùng các phím mũi tên để chọn đối tượng cần liên kết, Enter để liên kết, Escape để hủy.`,selected:t=>`Đã chọn ${t}. Nhấp vào nơi cần đặt, hoặc nhấp lại để hủy.`,nextTarget:"Phím Tab chuyển sang đích tiếp theo.",over:(t,e)=>e?`${t?`${t}, `:""}vị trí ${e.index} trên ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} từ bên trái, ${i} từ phía trên`,dropped:(t,e)=>e?`Đã thả ${t} vào ${e}.`:`Đã thả ${t}.`,copied:(t,e)=>e?`Đã thêm ${t} vào ${e}.`:`Đã thêm ${t}.`,linked:(t,e)=>`Đã liên kết ${t} với ${e}.`,cancelled:()=>"Đã hủy.",notAllowed:"Đã hủy. Thao tác này không còn được phép ở đây."}});var k3={};f(k3,{default:()=>tF});var tF,x3=h(()=>{tF={picked:t=>`已经拎起${t}。用方向键拣位置，㩒 Enter 放低，㩒 Esc 取消。`,pickedLink:t=>`而家连紧${t}。用方向键拣要连去边度，㩒 Enter 连接，㩒 Esc 取消。`,selected:t=>`已经拣咗${t}。请㩒要放嘅位置，或者再㩒一次呢项嚟取消。`,nextTarget:"㩒 Tab 键转去下一个目标。",over:(t,e)=>e?`${t?`${t}, `:""}第 ${e.index} 个位置，共 ${e.count} 个`:t,at:(t,e,i)=>`${t?`${t}, `:""}距离左边 ${e}，距离顶部 ${i}`,dropped:(t,e)=>e?`已经将${t}放咗落${e}。`:`已经放低${t}。`,copied:(t,e)=>e?`已经将${t}加咗落${e}。`:`已经加咗${t}。`,linked:(t,e)=>`已经将${t}连接咗去${e}。`,cancelled:()=>"已经取消。",notAllowed:"已经取消。呢度而家唔准咁做。"}});var _3={};f(_3,{default:()=>eF});var eF,S3=h(()=>{eF={picked:t=>`已經拎起${t}。用方向鍵揀位置，㩒 Enter 放低，㩒 Esc 取消。`,pickedLink:t=>`而家連緊${t}。用方向鍵揀要連去邊度，㩒 Enter 連接，㩒 Esc 取消。`,selected:t=>`已經揀咗${t}。請㩒要放嘅位置，或者再㩒一次呢項嚟取消。`,nextTarget:"㩒 Tab 鍵轉去下一個目標。",over:(t,e)=>e?`${t?`${t}, `:""}第 ${e.index} 個位置，共 ${e.count} 個`:t,at:(t,e,i)=>`${t?`${t}, `:""}距離左邊 ${e}，距離頂部 ${i}`,dropped:(t,e)=>e?`已經將${t}放咗落${e}。`:`已經放低${t}。`,copied:(t,e)=>e?`已經將${t}加咗落${e}。`:`已經加咗${t}。`,linked:(t,e)=>`已經將${t}連接咗去${e}。`,cancelled:()=>"已經取消。",notAllowed:"已經取消。呢度而家唔准咁做。"}});var E3={};f(E3,{default:()=>iF});var iF,A3=h(()=>{iF={picked:t=>`已拿起${t}。使用方向键选择位置，按 Enter 放下，按 Esc 取消。`,pickedLink:t=>`正在连接${t}。使用方向键选择连接目标，按 Enter 连接，按 Esc 取消。`,selected:t=>`已选中${t}。请点击要放置的位置，或再次点击该项以取消。`,nextTarget:"按 Tab 键切换到下一个目标。",over:(t,e)=>e?`${t?`${t}, `:""}第 ${e.index} 个位置，共 ${e.count} 个`:t,at:(t,e,i)=>`${t?`${t}, `:""}距左侧 ${e}，距顶部 ${i}`,dropped:(t,e)=>e?`已将${t}放到${e}。`:`已放下${t}。`,copied:(t,e)=>e?`已将${t}添加到${e}。`:`已添加${t}。`,linked:(t,e)=>`已将${t}连接到${e}。`,cancelled:()=>"已取消。",notAllowed:"已取消。此处不再允许该操作。"}});var T3={};f(T3,{default:()=>oF});var oF,C3=h(()=>{oF={picked:t=>`已拿起${t}。使用方向键选择位置，按 Enter 放下，按 Esc 取消。`,pickedLink:t=>`正在连接${t}。使用方向键选择连接目标，按 Enter 连接，按 Esc 取消。`,selected:t=>`已选中${t}。请点击要放置的位置，或再次点击该项以取消。`,nextTarget:"按 Tab 键切换到下一个目标。",over:(t,e)=>e?`${t?`${t}, `:""}第 ${e.index} 个位置，共 ${e.count} 个`:t,at:(t,e,i)=>`${t?`${t}, `:""}距左侧 ${e}，距顶部 ${i}`,dropped:(t,e)=>e?`已将${t}放到${e}。`:`已放下${t}。`,copied:(t,e)=>e?`已将${t}添加到${e}。`:`已添加${t}。`,linked:(t,e)=>`已将${t}连接到${e}。`,cancelled:()=>"已取消。",notAllowed:"已取消。此处不再允许该操作。"}});var z3={};f(z3,{default:()=>sF});var sF,M3=h(()=>{sF={picked:t=>`已拿起${t}。使用方向鍵選擇位置，按 Enter 放下，按 Esc 取消。`,pickedLink:t=>`正在連結${t}。使用方向鍵選擇連結目標，按 Enter 連結，按 Esc 取消。`,selected:t=>`已選取${t}。請點擊要放置的位置，或再次點擊該項目以取消。`,nextTarget:"按 Tab 鍵切換到下一個目標。",over:(t,e)=>e?`${t?`${t}, `:""}第 ${e.index} 個位置，共 ${e.count} 個`:t,at:(t,e,i)=>`${t?`${t}, `:""}距左側 ${e}，距頂端 ${i}`,dropped:(t,e)=>e?`已將${t}放到${e}。`:`已放下${t}。`,copied:(t,e)=>e?`已將${t}加入${e}。`:`已加入${t}。`,linked:(t,e)=>`已將${t}連結到${e}。`,cancelled:()=>"已取消。",notAllowed:"已取消。此處不再允許該操作。"}});var aT={};f(aT,{templates:()=>pF});var pF,lT=h(()=>{pF={}});var cT={};f(cT,{templates:()=>hF});var hF,dT=h(()=>{hF={}});var uT={};f(uT,{templates:()=>fF});var fF,pT=h(()=>{fF={}});var hT={};f(hT,{templates:()=>mF});var mF,fT=h(()=>{mF={}});var mT={};f(mT,{templates:()=>gF});var gF,gT=h(()=>{gF={}});var bT={};f(bT,{templates:()=>bF});var bF,vT=h(()=>{bF={}});var yT={};f(yT,{templates:()=>vF});var vF,$T=h(()=>{vF={}});var wT={};f(wT,{templates:()=>yF});var yF,kT=h(()=>{yF={}});var xT={};f(xT,{templates:()=>$F});var $F,_T=h(()=>{$F={}});var ST={};f(ST,{templates:()=>wF});var wF,ET=h(()=>{wF={}});var AT={};f(AT,{templates:()=>kF});var kF,TT=h(()=>{kF={}});var CT={};f(CT,{templates:()=>xF});var xF,zT=h(()=>{xF={}});var MT={};f(MT,{templates:()=>_F});var _F,OT=h(()=>{_F={}});var PT={};f(PT,{templates:()=>SF});var SF,NT=h(()=>{SF={}});var LT={};f(LT,{templates:()=>EF});var EF,IT=h(()=>{EF={}});var RT={};f(RT,{templates:()=>AF});var AF,DT=h(()=>{AF={}});var jT={};f(jT,{templates:()=>TF});var TF,FT=h(()=>{O();Ki();TF={h25e62c96f8182fcc:v`
          <span>Der Automat
          <sl-badge variant="success">akzeptiert
          </sl-badge> das Wort
          <b>${0}</b>.
          </span>
        `,h28031e78bb7297a9:v`
          <span>Der Automat
          <sl-badge variant="danger">lehnt
          </sl-badge> das Wort
          <b>${0}</b> ab.
          </span>
        `,h2e7f32ac617924d0:v`Fehlender Übergang für
          <b>${0}</b>
        `,h5130af20b6d54f05:v`Mehrere Übergänge für
          <b>${0}</b>
        `,h56d667fd1fb9d47d:v`Bitte behebe die folgenden
          <sl-badge variant="danger">Fehler,
          </sl-badge> um die Simulation durchzuführen:
        `,h6c2fe3d409d7ba36:v`Kein gültiger Pfad gefunden. Der Automat
          <sl-badge variant="danger">lehnt
          </sl-badge> das Wort
          <b>${0}</b> ab.
        `,s02232ef4da5e61a7:"Doppelklicken oder lange tippen, um einen Zustand hinzuzufügen",s05c44a5db696fcaf:"Bearbeitung",s061cc20e3432dead:"Pause",s0818a49b5c45420d:"Zu NEA wechseln",s09243007b5b91006:"Wenn",s09353907b5c79284:"Nach",s099877714a72ad3a:"Unten verbinden",s0fbf6dc6a1966408:"Weiter",s11d9bfbb22894ce3:"Beim Wechsel vom Kellerautomaten zu einem anderen Typ gehen seine Stapeloperationen verloren. Fortfahren?",s1b00cf75d5f4f616:"Wähle einen Zug:",s1f8d4c03eed89a7b:$t`${0} auf den Stapel legen`,s21a771798c563b26:"Das Vervollständigen mit einem Fangzustand ist nur bei DEA möglich.",s24db1bf1e8c00803:"Wechsle zum Bearbeiten, um den DEA zu vervollständigen.",s255857544a9d5ec0:"Zurücksetzen",s261af1b4598fef3f:"Erlaubte Modi",s27689c7297057a5a:"Alphabet",s2ea31ea953b32ee5:"Übergang mit leerem Symbol",s2f64461723d3df5d:"Ändern",s3050764b15c8baf0:"Übergangstabelle anzeigen",s335050fdf97d8f6e:"Kein Startzustand definiert",s337a1e9022a8d19f:"Tabelle",s352719d86112de9a:"Hilfe",s35f1dd3fd023476a:"Automatisierung",s36494e700fe1e5c6:"Schritt für Schritt",s36dfd719c2d7c63c:"NEA",s3a2084e9089a7fca:"Noch keine Zustände",s3c0d17bad169557b:"nichts",s3de7bee91528e5cc:"Stapel-Aktionen",s3e141c08e0ace321:"Testsprache",s42b6431842b835b3:"Sprache:",s42cbd8dca939a9c7:"Prüfen",s4b10acae683d2978:"Vollbildschirm",s4f6476c3d1856c19:"Keine weiteren Schritte möglich. Versuche einen anderen Pfad.",s521208df9ea3e694:"+ anklicken oder ziehen, um einen Zustand hinzuzufügen",s52a408dd8b7508c0:"Links verbinden",s5590dbf7e425789d:"Beschriftung",s5787e20cab57b383:"Unbekannter Fehler",s5798e7f4322a6963:"Übergänge",s59329d2125467032:"Definition des Automaten",s5e8250fb85d64c23:"Schliessen",s5ec50a9b8d60c15f:"Zu DEA wechseln",s61f0ff0bab2b8310:"Animieren",s638f1298728a57d5:"Rechts verbinden",s64ef2a6c2dd1d3d1:"Bearbeiten",s6503256c2de2745c:"Übergang",s666ab5f59c125645:"Übergang löschen",s66bd1cc6d2f6b68d:"Zustand",s66da3efd9a45b25a:"Prüfe Leerheit",s66fd00b9507b3fee:"Leeren Stapel voraussetzen",s699faf39e76b0a5c:"Fangzustand aktivieren",s6bcb0cb70a6c9552:"Das Vervollständigen mit einem Fangzustand ist deaktiviert.",s6c80030e2762459d:"push",s6d8c02aee480af7a:"Menü",s712930d1235f18b5:"Die JFLAP-Datei ist unvollständig oder nutzt eine Funktion, die der Automat nicht darstellen kann.",s71813a5a8d63ac81:"Eingabewort",s740d542bbe696de5:"Lesen",s74a96f52fd23c3e8:"Mehrere Startzustände definiert",s779b5819564f2f50:"pop",s7815e752b14f6f96:"Fangzustand hinzufügen",s7b72a2e6d7ff3291:"Verschieben der Elemente durch Ziehen und Ablegen",s7df224ba56fb8e1e:"Modus-Schalter",s7f59f507e02a2f38:"Ansicht",s860b83fc8a41ca5c:"Automaten-Typen",s8a0ee3d87938f19a:"Zustände",s8a7f6fa052132a14:"Warnungen",s8d5ca919f3cad950:"KA",s8da37819f40688b0:"Pop",s8e3f9c3e183abbda:"Vorgegebenes Alphabet",s8f1034e1a9d93097:"Endzustand",s9027f3efff46b1d1:"Stapel unverändert lassen",s904fefb3d01cb2ae:"leer",s9274cd474969c49c:"Modus wechseln (Strg+M)",s93ef8405b9b83023:"Zustandsdiagramm",s94ede397ea7482ef:"Endzustände",s95188a7aedfcf343:"Übergänge dürfen nicht geändert werden.",s956c5a9fb7ee0b23:"Manuell",s970d041a28d1067d:"Push",s9743ae66a33c61aa:"Der Lauf wurde nach zu vielen Konfigurationen ohne Ergebnis abgebrochen. Prüfe, ob ein ε-Zyklus ständig Zeichen auf den Keller legt.",s9952d0dbf104795a:"Startzustand",s9f4a96e81b296478:"Übergänge durch Ziehen und Ablegen hinzufügen",sa0a141a796a5b36a:"Biegung",sa4088b649da557a5:"Automat prüfen",sa509e89708954725:"Füge einen Zustand hinzu, bevor du den DEA vervollständigst.",sa6ab5184d6315895:"Von",sa82cf626cfa888ac:"Simulationssteuerung",saad05eab0e59411c:"Eingabewort, z. B. aaabbb oder step;step;stop",sad743c81472a217f:"Zustände",sae239213b7c70376:"Zustand",sae4f7c13b7ec18ff:"Stapel",sb158679e0851297f:"Symbol entfernen",sb3fa6348186c2022:"Stapelalphabet",sb508f35111b54817:"Hilfe anzeigen",sb80ac0a010cbc647:"Automatentyp",sb96a5d63b20eb653:"Nur endliche Automaten und Kellerautomaten aus JFLAP lassen sich importieren.",sba6693303903d6b8:"Symbol hinzufügen",sc0bffa27613488fe:"Einen Zustand oder Übergang zum Bearbeiten auswählen",sc1611c0558728a2a:"Position",sc16e00a7a8b2fde2:"Zurück",sc5a051b7aba488de:"Stapelelemente mit × entfernen",sc6fa8596f1438baa:$t`${0} vom Stapel nehmen`,sc725a41694d85bb0:"Testfälle",sc855ea9bc9a1cc6d:"Zu KA wechseln",scbb4cdb4d52edc80:"Testwörter",scd105819b5a10243:"Weiter",scfcffcf35292bc6f:"Simulieren",sd07c6d5726032834:"Noch keine Übergänge",sd083d3aa96af5af1:"Symbol",sd2223afb7d6b100d:"Typ",sd60a7dde73859828:"Beibehalten",sd9ad53251f2330a5:"Stopp",sd9bdfc0f95188eea:"Zustand löschen",sdb05063db77404d8:"Der Datenblock des Automaten ist ungültig oder verwendet ein nicht unterstütztes Format.",sdc673e73b5c13aea:"Löschen",sdf60145f119b14de:$t`Oben liegt ${0}`,se033711991bc46ea:"DEA",se06ad3e4a4e4639d:"Dieser Automatentyp ist in diesem Widget nicht zulässig.",se432909b8e9691c8:"DEA mit Fangzustand vervollständigen",se4c06056144c9044:"Dies ist keine JFLAP-Datei.",se5113f4874d8494d:"Anfangsstapel",se63c78875f5b2178:"Zustand hinzufügen",se8dca0132c66ae03:"Berechtigungen",sea4f20ea1ece70a0:"Definition",sebb13b4e50b16dcc:"Oben verbinden",sed72ab193dd16a0a:"Die Simulation wurde pausiert.",see1583c51558a666:"Zustände und Übergänge dürfen nicht hinzugefügt werden.",sf01fbe6cf8d14047:"Lege ein Alphabet fest, bevor du den DEA vervollständigst.",sf62fea3229bf87c8:"Formale Definition anzeigen",sf74f8907aaf4051a:"Übergangstabelle",sf9aee319a006c9b4:"Hinzufügen",sfac37d2aebc30dcd:"Wechsle zum Bearbeiten, um den Automatentyp zu ändern.",sfb68cae41d749423:"Startzustand",sfc513553a0d4ed1c:"Stapelelement entfernen",sfe31787cc1b7e04e:"Der DEA hat in jedem Zustand bereits einen Übergang für jedes Symbol."}});var BT={};f(BT,{templates:()=>CF});var CF,HT=h(()=>{O();Ki();CF={h25e62c96f8182fcc:v`
          <span>Der Automat
          <sl-badge variant="success">akzeptiert
          </sl-badge> das Wort
          <b>${0}</b>.
          </span>
        `,h28031e78bb7297a9:v`
          <span>Der Automat
          <sl-badge variant="danger">lehnt
          </sl-badge> das Wort
          <b>${0}</b> ab.
          </span>
        `,h2e7f32ac617924d0:v`Fehlender Übergang für
          <b>${0}</b>
        `,h5130af20b6d54f05:v`Mehrere Übergänge für
          <b>${0}</b>
        `,h56d667fd1fb9d47d:v`Bitte beheben Sie die folgenden
          <sl-badge variant="danger">Fehler,
          </sl-badge> um die Simulation durchzuführen:
        `,h6c2fe3d409d7ba36:v`Kein gültiger Pfad gefunden. Der Automat
          <sl-badge variant="danger">lehnt
          </sl-badge> das Wort
          <b>${0}</b> ab.
        `,s02232ef4da5e61a7:"Doppelklicken oder lange tippen, um einen Zustand hinzuzufügen",s05c44a5db696fcaf:"Bearbeitung",s061cc20e3432dead:"Pause",s0818a49b5c45420d:"Zu NEA wechseln",s09243007b5b91006:"Wenn",s09353907b5c79284:"Nach",s099877714a72ad3a:"Unten verbinden",s0fbf6dc6a1966408:"Weiter",s11d9bfbb22894ce3:"Beim Wechsel vom Kellerautomaten zu einem anderen Typ gehen seine Stapeloperationen verloren. Fortfahren?",s1b00cf75d5f4f616:"Wählen Sie einen Zug:",s1f8d4c03eed89a7b:$t`${0} auf den Stapel legen`,s21a771798c563b26:"Das Vervollständigen mit einem Fangzustand ist nur bei DEA möglich.",s24db1bf1e8c00803:"Wechsle zum Bearbeiten, um den DEA zu vervollständigen.",s255857544a9d5ec0:"Zurücksetzen",s261af1b4598fef3f:"Erlaubte Modi",s27689c7297057a5a:"Alphabet",s2ea31ea953b32ee5:"Übergang mit leerem Symbol",s2f64461723d3df5d:"Ändern",s3050764b15c8baf0:"Übergangstabelle anzeigen",s335050fdf97d8f6e:"Kein Startzustand definiert",s337a1e9022a8d19f:"Tabelle",s352719d86112de9a:"Hilfe",s35f1dd3fd023476a:"Automatisierung",s36494e700fe1e5c6:"Schritt für Schritt",s36dfd719c2d7c63c:"NEA",s3a2084e9089a7fca:"Noch keine Zustände",s3c0d17bad169557b:"nichts",s3de7bee91528e5cc:"Stapel-Aktionen",s3e141c08e0ace321:"Testsprache",s42b6431842b835b3:"Sprache:",s42cbd8dca939a9c7:"Prüfen",s4b10acae683d2978:"Vollbildschirm",s4f6476c3d1856c19:"Keine weiteren Schritte möglich. Versuchen Sie einen anderen Pfad.",s521208df9ea3e694:"+ anklicken oder ziehen, um einen Zustand hinzuzufügen",s52a408dd8b7508c0:"Links verbinden",s5590dbf7e425789d:"Beschriftung",s5787e20cab57b383:"Unbekannter Fehler",s5798e7f4322a6963:"Übergänge",s59329d2125467032:"Definition des Automaten",s5e8250fb85d64c23:"Schließen",s5ec50a9b8d60c15f:"Zu DEA wechseln",s61f0ff0bab2b8310:"Animieren",s638f1298728a57d5:"Rechts verbinden",s64ef2a6c2dd1d3d1:"Bearbeiten",s6503256c2de2745c:"Übergang",s666ab5f59c125645:"Übergang löschen",s66bd1cc6d2f6b68d:"Zustand",s66da3efd9a45b25a:"Prüfe Leerheit",s66fd00b9507b3fee:"Leeren Stapel voraussetzen",s699faf39e76b0a5c:"Fangzustand aktivieren",s6bcb0cb70a6c9552:"Das Vervollständigen mit einem Fangzustand ist deaktiviert.",s6c80030e2762459d:"push",s6d8c02aee480af7a:"Menü",s712930d1235f18b5:"Die JFLAP-Datei ist unvollständig oder nutzt eine Funktion, die der Automat nicht darstellen kann.",s71813a5a8d63ac81:"Eingabewort",s740d542bbe696de5:"Lesen",s74a96f52fd23c3e8:"Mehrere Startzustände definiert",s779b5819564f2f50:"pop",s7815e752b14f6f96:"Fangzustand hinzufügen",s7b72a2e6d7ff3291:"Verschieben der Elemente durch Ziehen und Ablegen",s7df224ba56fb8e1e:"Modus-Schalter",s7f59f507e02a2f38:"Ansicht",s860b83fc8a41ca5c:"Automaten-Typen",s8a0ee3d87938f19a:"Zustände",s8a7f6fa052132a14:"Warnungen",s8d5ca919f3cad950:"KA",s8da37819f40688b0:"Pop",s8e3f9c3e183abbda:"Vorgegebenes Alphabet",s8f1034e1a9d93097:"Endzustand",s9027f3efff46b1d1:"Stapel unverändert lassen",s904fefb3d01cb2ae:"leer",s9274cd474969c49c:"Modus wechseln (Strg+M)",s93ef8405b9b83023:"Zustandsdiagramm",s94ede397ea7482ef:"Endzustände",s95188a7aedfcf343:"Übergänge dürfen nicht geändert werden.",s956c5a9fb7ee0b23:"Manuell",s970d041a28d1067d:"Push",s9743ae66a33c61aa:"Der Lauf wurde nach zu vielen Konfigurationen ohne Ergebnis abgebrochen. Prüfe, ob ein ε-Zyklus ständig Zeichen auf den Keller legt.",s9952d0dbf104795a:"Startzustand",s9f4a96e81b296478:"Übergänge durch Ziehen und Ablegen hinzufügen",sa0a141a796a5b36a:"Biegung",sa4088b649da557a5:"Automat prüfen",sa509e89708954725:"Füge einen Zustand hinzu, bevor du den DEA vervollständigst.",sa6ab5184d6315895:"Von",sa82cf626cfa888ac:"Simulationssteuerung",saad05eab0e59411c:"Eingabewort, z. B. aaabbb oder step;step;stop",sad743c81472a217f:"Zustände",sae239213b7c70376:"Zustand",sae4f7c13b7ec18ff:"Stapel",sb158679e0851297f:"Symbol entfernen",sb3fa6348186c2022:"Stapelalphabet",sb508f35111b54817:"Hilfe anzeigen",sb80ac0a010cbc647:"Automatentyp",sb96a5d63b20eb653:"Nur endliche Automaten und Kellerautomaten aus JFLAP lassen sich importieren.",sba6693303903d6b8:"Symbol hinzufügen",sc0bffa27613488fe:"Einen Zustand oder Übergang zum Bearbeiten auswählen",sc1611c0558728a2a:"Position",sc16e00a7a8b2fde2:"Zurück",sc5a051b7aba488de:"Stapelelemente mit × entfernen",sc6fa8596f1438baa:$t`${0} vom Stapel nehmen`,sc725a41694d85bb0:"Testfälle",sc855ea9bc9a1cc6d:"Zu KA wechseln",scbb4cdb4d52edc80:"Testwörter",scd105819b5a10243:"Weiter",scfcffcf35292bc6f:"Simulieren",sd07c6d5726032834:"Noch keine Übergänge",sd083d3aa96af5af1:"Symbol",sd2223afb7d6b100d:"Typ",sd60a7dde73859828:"Beibehalten",sd9ad53251f2330a5:"Stopp",sd9bdfc0f95188eea:"Zustand löschen",sdb05063db77404d8:"Der Datenblock des Automaten ist ungültig oder verwendet ein nicht unterstütztes Format.",sdc673e73b5c13aea:"Löschen",sdf60145f119b14de:$t`Oben liegt ${0}`,se033711991bc46ea:"DEA",se06ad3e4a4e4639d:"Dieser Automatentyp ist in diesem Widget nicht zulässig.",se432909b8e9691c8:"DEA mit Fangzustand vervollständigen",se4c06056144c9044:"Dies ist keine JFLAP-Datei.",se5113f4874d8494d:"Anfangsstapel",se63c78875f5b2178:"Zustand hinzufügen",se8dca0132c66ae03:"Berechtigungen",sea4f20ea1ece70a0:"Definition",sebb13b4e50b16dcc:"Oben verbinden",sed72ab193dd16a0a:"Die Simulation wurde pausiert.",see1583c51558a666:"Zustände und Übergänge dürfen nicht hinzugefügt werden.",sf01fbe6cf8d14047:"Lege ein Alphabet fest, bevor du den DEA vervollständigst.",sf62fea3229bf87c8:"Formale Definition anzeigen",sf74f8907aaf4051a:"Übergangstabelle",sf9aee319a006c9b4:"Hinzufügen",sfac37d2aebc30dcd:"Wechsle zum Bearbeiten, um den Automatentyp zu ändern.",sfb68cae41d749423:"Startzustand",sfc513553a0d4ed1c:"Stapelelement entfernen",sfe31787cc1b7e04e:"Der DEA hat in jedem Zustand bereits einen Übergang für jedes Symbol."}});var WT={};f(WT,{templates:()=>zF});var zF,qT=h(()=>{zF={}});var VT={};f(VT,{templates:()=>MF});var MF,UT=h(()=>{MF={}});var KT={};f(KT,{templates:()=>OF});var OF,GT=h(()=>{OF={}});var ZT={};f(ZT,{templates:()=>PF});var PF,YT=h(()=>{PF={}});var JT={};f(JT,{templates:()=>NF});var NF,XT=h(()=>{NF={}});var QT={};f(QT,{templates:()=>LF});var LF,t4=h(()=>{O();Ki();LF={s95188a7aedfcf343:"Changing transitions is not permitted.",s9743ae66a33c61aa:"The run stopped after too many configurations without a result. Check for an ε-cycle that keeps pushing onto the stack.",see1583c51558a666:"Adding states and transitions is not permitted.",s970d041a28d1067d:"Push",s8da37819f40688b0:"Pop",s66da3efd9a45b25a:"Empty Check",sd60a7dde73859828:"Keep",s66bd1cc6d2f6b68d:"Node",s6503256c2de2745c:"Edge",sd9bdfc0f95188eea:"Delete node",s666ab5f59c125645:"Delete transition",s5590dbf7e425789d:"Label",sfb68cae41d749423:"Initial",s8f1034e1a9d93097:"Final",sd083d3aa96af5af1:"Symbol",sb158679e0851297f:"Remove symbol",sae4f7c13b7ec18ff:"Stack",s09243007b5b91006:"If",s3de7bee91528e5cc:"Stack Actions",sba6693303903d6b8:"Add symbol",sc1611c0558728a2a:"Position",sa0a141a796a5b36a:"Bend",h2e7f32ac617924d0:v`Missing transition for <b>${0}</b>`,h5130af20b6d54f05:v`Multiple transitions for <b>${0}</b>`,s2ea31ea953b32ee5:"Transition with empty symbol",s335050fdf97d8f6e:"No initial state defined",s74a96f52fd23c3e8:"Multiple initial states defined",s5787e20cab57b383:"Unknown error",sebb13b4e50b16dcc:"Connect from top",s52a408dd8b7508c0:"Connect from left",s099877714a72ad3a:"Connect from bottom",s638f1298728a57d5:"Connect from right",sc5a051b7aba488de:"Remove stack items with ×",sfc513553a0d4ed1c:"Remove stack item",s7b72a2e6d7ff3291:"Move the elements by drag and drop",s904fefb3d01cb2ae:"empty",s1b00cf75d5f4f616:"Choose a move:",s6c80030e2762459d:"push",s779b5819564f2f50:"pop",s3c0d17bad169557b:"none",s6d8c02aee480af7a:"Menu",s4b10acae683d2978:"Fullscreen",s352719d86112de9a:"Help",sc725a41694d85bb0:"Test Cases",s42b6431842b835b3:"Language:",sa4088b649da557a5:"Check Automaton",sea4f20ea1ece70a0:"Definition",sb80ac0a010cbc647:"Automaton Type",se033711991bc46ea:"DFA",s36dfd719c2d7c63c:"NFA",s8d5ca919f3cad950:"PDA",s59329d2125467032:"Automaton definition",s5e8250fb85d64c23:"Close",s337a1e9022a8d19f:"Table",sad743c81472a217f:"States",s27689c7297057a5a:"Alphabet",s9952d0dbf104795a:"Initial state",s94ede397ea7482ef:"Final states",sb3fa6348186c2022:"Stack alphabet",se5113f4874d8494d:"Starting stack",s5798e7f4322a6963:"Transitions",sd07c6d5726032834:"No transitions yet",s1f8d4c03eed89a7b:$t`Push ${0}`,sc6fa8596f1438baa:$t`Pop ${0}`,s66fd00b9507b3fee:"Require an empty stack",s9027f3efff46b1d1:"Leave stack unchanged",sdf60145f119b14de:$t`Top is ${0}`,sf74f8907aaf4051a:"Transition table",sae239213b7c70376:"State",se63c78875f5b2178:"Add node",s7815e752b14f6f96:"Add sink state",h56d667fd1fb9d47d:v`Please fix the following <sl-badge variant="danger">errors</sl-badge> to run the simulation:`,h6c2fe3d409d7ba36:v`No valid path found. The automaton <sl-badge variant="danger">rejects</sl-badge> the word <b>${0}</b>.`,h25e62c96f8182fcc:v`<span>The automaton <sl-badge variant="success">accepts</sl-badge> the word <b>${0}</b>.</span>`,h28031e78bb7297a9:v`<span>The automaton <sl-badge variant="danger">rejects</sl-badge> the word <b>${0}</b>.</span>`,s4f6476c3d1856c19:"No further moves possible. Try a different path.",sed72ab193dd16a0a:"Simulation paused.",saad05eab0e59411c:"Input Word e.g. aaabbb, step;step;stop",s956c5a9fb7ee0b23:"Manual",s61f0ff0bab2b8310:"Animate",s36494e700fe1e5c6:"Step by Step",s42cbd8dca939a9c7:"Check",sc16e00a7a8b2fde2:"Back",s0fbf6dc6a1966408:"Next",s255857544a9d5ec0:"Reset",s061cc20e3432dead:"Pause",scd105819b5a10243:"Play",sd9ad53251f2330a5:"Stop",sdb05063db77404d8:"The automaton data block is invalid or uses an unsupported format.",s93ef8405b9b83023:"State diagram",s3a2084e9089a7fca:"No states yet",s7df224ba56fb8e1e:"Mode Switch",sd2223afb7d6b100d:"Type",s521208df9ea3e694:"Click or drag + to add a node",s9f4a96e81b296478:"Add Transition by drag and drop",sc0bffa27613488fe:"Select a node or transition to edit it",s71813a5a8d63ac81:"Input word",sa82cf626cfa888ac:"Simulation Controls",s9274cd474969c49c:"Switch mode (Ctrl+M)",s64ef2a6c2dd1d3d1:"Edit",scfcffcf35292bc6f:"Simulate",s8a7f6fa052132a14:"Warnings",se4c06056144c9044:"This is not a JFLAP file.",sb96a5d63b20eb653:"Only JFLAP finite automata and pushdown automata can be imported.",s712930d1235f18b5:"The JFLAP file is incomplete or uses a feature the automaton cannot represent.",se06ad3e4a4e4639d:"This automaton type is not allowed in this widget.",sa6ab5184d6315895:"From",s740d542bbe696de5:"Read",s09353907b5c79284:"To",s02232ef4da5e61a7:"Double click / long tap to add a node",s21a771798c563b26:"Sink completion is only available for DFAs.",s6bcb0cb70a6c9552:"Sink state completion is turned off.",s24db1bf1e8c00803:"Switch to Edit mode to complete the DFA.",sa509e89708954725:"Add a state before completing the DFA.",sf01fbe6cf8d14047:"Define an alphabet before completing the DFA.",sfe31787cc1b7e04e:"The DFA already has a transition for every symbol at each state.",sfac37d2aebc30dcd:"Switch to Edit mode to change the automaton type.",s11d9bfbb22894ce3:"Switching away from PDA removes its stack operations. Continue?",se432909b8e9691c8:"Complete DFA with sink",s5ec50a9b8d60c15f:"Switch to DFA",s0818a49b5c45420d:"Switch to NFA",sc855ea9bc9a1cc6d:"Switch to PDA",s8a0ee3d87938f19a:"Nodes",sf9aee319a006c9b4:"Add",sdc673e73b5c13aea:"Delete",s2f64461723d3df5d:"Change",s05c44a5db696fcaf:"Editing",se8dca0132c66ae03:"Permissions",s860b83fc8a41ca5c:"Automaton Types",s699faf39e76b0a5c:"Enable sink state",s7f59f507e02a2f38:"View",s261af1b4598fef3f:"Allowed modes",sb508f35111b54817:"Show Help",sf62fea3229bf87c8:"Show Formal Definition",s3050764b15c8baf0:"Show Transitions Table",s35f1dd3fd023476a:"Automation",s3e141c08e0ace321:"Test Language",scbb4cdb4d52edc80:"Test Words",s8e3f9c3e183abbda:"Predefined Alphabet"}});var e4={};f(e4,{templates:()=>IF});var IF,i4=h(()=>{IF={}});var o4={};f(o4,{templates:()=>RF});var RF,s4=h(()=>{RF={}});var n4={};f(n4,{templates:()=>DF});var DF,r4=h(()=>{DF={}});var a4={};f(a4,{templates:()=>jF});var jF,l4=h(()=>{jF={}});var c4={};f(c4,{templates:()=>FF});var FF,d4=h(()=>{FF={}});var u4={};f(u4,{templates:()=>BF});var BF,p4=h(()=>{O();Ki();BF={h25e62c96f8182fcc:v`
          <span>L'automate
          <sl-badge variant="success">accepte
          </sl-badge> le mot
          <b>${0}</b>.
          </span>
        `,h28031e78bb7297a9:v`
          <span>L'automate
          <sl-badge variant="danger">rejette
          </sl-badge> le mot
          <b>${0}</b>.
          </span>
        `,h2e7f32ac617924d0:v`Transition manquante pour
          <b>${0}</b>
        `,h5130af20b6d54f05:v`Transitions multiples pour
          <b>${0}</b>
        `,h56d667fd1fb9d47d:v`Corrige les erreurs suivantes
          <sl-badge variant="danger">erreurs suivantes
          </sl-badge> pour exécuter la simulation :
        `,h6c2fe3d409d7ba36:v`Aucun chemin valide n'a été trouvé. L'automate
          <sl-badge variant="danger">rejette
          </sl-badge> le mot
          <b>${0}</b>.
        `,s02232ef4da5e61a7:"Double-clique ou fais un appui long pour ajouter un état",s05c44a5db696fcaf:"Édition",s061cc20e3432dead:"Pause",s0818a49b5c45420d:"Passer à un AFN",s09243007b5b91006:"Si",s09353907b5c79284:"Vers",s099877714a72ad3a:"Relier depuis le bas",s0fbf6dc6a1966408:"Suivant",s11d9bfbb22894ce3:"Changer de type supprimera les opérations de pile du AP. Continuer ?",s1b00cf75d5f4f616:"Choisis un mouvement :",s1f8d4c03eed89a7b:$t`Empiler ${0}`,s21a771798c563b26:"Seuls les AFD peuvent être complétés par un état puits.",s24db1bf1e8c00803:"Passe en mode Édition pour compléter le AFD.",s255857544a9d5ec0:"Réinitialiser",s261af1b4598fef3f:"Modes autorisés",s27689c7297057a5a:"Alphabet",s2ea31ea953b32ee5:"Transition avec un symbole vide",s2f64461723d3df5d:"Changer",s3050764b15c8baf0:"Afficher le tableau des transitions",s335050fdf97d8f6e:"Pas d'état initial défini",s337a1e9022a8d19f:"Tableau",s352719d86112de9a:"Aide",s35f1dd3fd023476a:"Automatisation",s36494e700fe1e5c6:"Pas à pas",s36dfd719c2d7c63c:"AFN",s3a2084e9089a7fca:"Aucun état pour l’instant",s3c0d17bad169557b:"aucun",s3de7bee91528e5cc:"Actions de la pile",s3e141c08e0ace321:"Langue du test",s42b6431842b835b3:"Langue :",s42cbd8dca939a9c7:"Vérifier",s4b10acae683d2978:"Plein écran",s4f6476c3d1856c19:"Aucun autre mouvement n'est possible. Essaie un autre chemin.",s521208df9ea3e694:"Clique sur + ou fais-le glisser pour ajouter un état",s52a408dd8b7508c0:"Relier depuis la gauche",s5590dbf7e425789d:"Étiquette",s5787e20cab57b383:"Erreur inconnue",s5798e7f4322a6963:"Transitions",s59329d2125467032:"Définition de l’automate",s5e8250fb85d64c23:"Fermer",s5ec50a9b8d60c15f:"Passer à un AFD",s61f0ff0bab2b8310:"Animer",s638f1298728a57d5:"Relier depuis la droite",s64ef2a6c2dd1d3d1:"Modifier",s6503256c2de2745c:"Bord",s666ab5f59c125645:"Supprimer la transition",s66bd1cc6d2f6b68d:"État",s66da3efd9a45b25a:"Contrôle du vide",s66fd00b9507b3fee:"Exiger une pile vide",s699faf39e76b0a5c:"Activer l’état puits",s6bcb0cb70a6c9552:"La complétion par un état puits est désactivée.",s6c80030e2762459d:"empiler",s6d8c02aee480af7a:"Menu",s712930d1235f18b5:"Le fichier JFLAP est incomplet ou utilise une fonction que l’automate ne peut pas représenter.",s71813a5a8d63ac81:"Mot d'entrée",s740d542bbe696de5:"Lire",s74a96f52fd23c3e8:"Plusieurs états initiaux définis",s779b5819564f2f50:"dépiler",s7815e752b14f6f96:"Ajouter un état puits",s7b72a2e6d7ff3291:"Déplacer les éléments par glisser-déposer",s7df224ba56fb8e1e:"Changement de mode",s7f59f507e02a2f38:"Affichage",s860b83fc8a41ca5c:"Types d'automates",s8a0ee3d87938f19a:"États",s8a7f6fa052132a14:"Avertissements",s8d5ca919f3cad950:"AP",s8da37819f40688b0:"Dépiler",s8e3f9c3e183abbda:"Alphabet prédéfini",s8f1034e1a9d93097:"Finale",s9027f3efff46b1d1:"Laisser la pile inchangée",s904fefb3d01cb2ae:"vide",s9274cd474969c49c:"Changer de mode (Ctrl+M)",s93ef8405b9b83023:"Diagramme d’états",s94ede397ea7482ef:"États finaux",s95188a7aedfcf343:"La modification des transitions est interdite.",s956c5a9fb7ee0b23:"Manuel",s970d041a28d1067d:"Empiler",s9743ae66a33c61aa:"L’exécution s’est arrêtée après un trop grand nombre de configurations sans résultat. Vérifie si un cycle ε ajoute sans cesse des symboles à la pile.",s9952d0dbf104795a:"État initial",s9f4a96e81b296478:"Ajouter une transition par glisser-déposer",sa0a141a796a5b36a:"Courbe",sa4088b649da557a5:"Vérifier l’automate",sa509e89708954725:"Ajoute un état avant de compléter le AFD.",sa6ab5184d6315895:"De",sa82cf626cfa888ac:"Contrôles de simulation",saad05eab0e59411c:"Mot d'entrée, par exemple aaabbb, step;step;stop",sad743c81472a217f:"États",sae239213b7c70376:"État",sae4f7c13b7ec18ff:"Pile",sb158679e0851297f:"Retirer le symbole",sb3fa6348186c2022:"Alphabet de pile",sb508f35111b54817:"Afficher l'aide",sb80ac0a010cbc647:"Type d'automate",sb96a5d63b20eb653:"Seuls les automates finis et les automates à pile de JFLAP peuvent être importés.",sba6693303903d6b8:"Ajouter un symbole",sc0bffa27613488fe:"Sélectionne un état ou une transition à modifier",sc1611c0558728a2a:"Position",sc16e00a7a8b2fde2:"Retour",sc5a051b7aba488de:"Retirer des éléments de la pile avec ×",sc6fa8596f1438baa:$t`Dépiler ${0}`,sc725a41694d85bb0:"Cas de test",sc855ea9bc9a1cc6d:"Passer à un AP",scbb4cdb4d52edc80:"Mots tests",scd105819b5a10243:"Jouer",scfcffcf35292bc6f:"Simuler",sd07c6d5726032834:"Aucune transition pour l’instant",sd083d3aa96af5af1:"Symbole",sd2223afb7d6b100d:"Type",sd60a7dde73859828:"Garder",sd9ad53251f2330a5:"Arrêter",sd9bdfc0f95188eea:"Supprimer l’état",sdb05063db77404d8:"Le bloc de données de l’automate est invalide ou utilise un format non pris en charge.",sdc673e73b5c13aea:"Supprimer",sdf60145f119b14de:$t`Sommet de pile : ${0}`,se033711991bc46ea:"AFD",se06ad3e4a4e4639d:"Ce type d’automate n’est pas autorisé dans ce widget.",se432909b8e9691c8:"Compléter le AFD par un état puits",se4c06056144c9044:"Ce fichier n’est pas un fichier JFLAP.",se5113f4874d8494d:"Pile initiale",se63c78875f5b2178:"Ajouter un état",se8dca0132c66ae03:"Autorisations",sea4f20ea1ece70a0:"Définition",sebb13b4e50b16dcc:"Relier depuis le haut",sed72ab193dd16a0a:"La simulation fait une pause.",see1583c51558a666:"L’ajout d’états et de transitions est interdit.",sf01fbe6cf8d14047:"Définis un alphabet avant de compléter le AFD.",sf62fea3229bf87c8:"Afficher la définition formelle",sf74f8907aaf4051a:"Table de transitions",sf9aee319a006c9b4:"Ajouter",sfac37d2aebc30dcd:"Passe en mode Édition pour changer le type d’automate.",sfb68cae41d749423:"Initiale",sfc513553a0d4ed1c:"Retirer l’élément de la pile",sfe31787cc1b7e04e:"Le AFD possède déjà une transition pour chaque symbole dans chaque état."}});var h4={};f(h4,{templates:()=>HF});var HF,f4=h(()=>{HF={}});var m4={};f(m4,{templates:()=>WF});var WF,g4=h(()=>{WF={}});var b4={};f(b4,{templates:()=>qF});var qF,v4=h(()=>{qF={}});var y4={};f(y4,{templates:()=>VF});var VF,$4=h(()=>{VF={}});var w4={};f(w4,{templates:()=>UF});var UF,k4=h(()=>{UF={}});var x4={};f(x4,{templates:()=>KF});var KF,_4=h(()=>{KF={}});var S4={};f(S4,{templates:()=>GF});var GF,E4=h(()=>{GF={}});var A4={};f(A4,{templates:()=>ZF});var ZF,T4=h(()=>{ZF={}});var C4={};f(C4,{templates:()=>YF});var YF,z4=h(()=>{YF={}});var M4={};f(M4,{templates:()=>JF});var JF,O4=h(()=>{JF={}});var P4={};f(P4,{templates:()=>XF});var XF,N4=h(()=>{XF={}});var L4={};f(L4,{templates:()=>QF});var QF,I4=h(()=>{O();Ki();QF={h25e62c96f8182fcc:v`
          <span>L'automa
          <sl-badge variant="success">accetta
          </sl-badge> la parola
          <b>${0}</b>.
          </span>
        `,h28031e78bb7297a9:v`
          <span>L'automa
          <sl-badge variant="danger">rifiuta
          </sl-badge> la parola
          <b>${0}</b>.
          </span>
        `,h2e7f32ac617924d0:v`Transizione mancante per
          <b>${0}</b>
        `,h5130af20b6d54f05:v`Transizioni multiple per
          <b>${0}</b>
        `,h56d667fd1fb9d47d:v`Correggere i seguenti errori
          <sl-badge variant="danger">errori
          </sl-badge> per eseguire la simulazione:
        `,h6c2fe3d409d7ba36:v`Non è stato trovato un percorso valido. L'automa
          <sl-badge variant="danger">rifiuta
          </sl-badge> la parola
          <b>${0}</b>.
        `,s02232ef4da5e61a7:"Fai doppio clic o tieni premuto per aggiungere uno stato",s05c44a5db696fcaf:"Editing",s061cc20e3432dead:"Pausa",s0818a49b5c45420d:"Passa a NFA",s09243007b5b91006:"Se",s09353907b5c79284:"A",s099877714a72ad3a:"Collega dal basso",s0fbf6dc6a1966408:"Avanti",s11d9bfbb22894ce3:"Il cambio di tipo rimuoverà le operazioni sulla pila del PDA. Continuare?",s1b00cf75d5f4f616:"Scegliere una mossa:",s1f8d4c03eed89a7b:$t`Inserisci ${0} in cima alla pila`,s21a771798c563b26:"Solo i DFA possono essere completati con uno stato pozzo.",s24db1bf1e8c00803:"Passa alla modalità di modifica per completare il DFA.",s255857544a9d5ec0:"Reset",s261af1b4598fef3f:"Modalità consentite",s27689c7297057a5a:"Alfabeto",s2ea31ea953b32ee5:"Transizione con simbolo vuoto",s2f64461723d3df5d:"Cambiamento",s3050764b15c8baf0:"Mostra tabella transizioni",s335050fdf97d8f6e:"Nessuno stato iniziale definito",s337a1e9022a8d19f:"Tabella",s352719d86112de9a:"Aiuto",s35f1dd3fd023476a:"Automazione",s36494e700fe1e5c6:"Passo dopo passo",s36dfd719c2d7c63c:"NFA",s3a2084e9089a7fca:"Non ci sono ancora stati",s3c0d17bad169557b:"nessuno",s3de7bee91528e5cc:"Azioni di impilamento",s3e141c08e0ace321:"Lingua del test",s42b6431842b835b3:"Lingua:",s42cbd8dca939a9c7:"Controllo",s4b10acae683d2978:"Schermo intero",s4f6476c3d1856c19:"Non è possibile effettuare altre mosse. Provate un altro percorso.",s521208df9ea3e694:"Fai clic su + o trascinalo per aggiungere uno stato",s52a408dd8b7508c0:"Collega da sinistra",s5590dbf7e425789d:"Etichetta",s5787e20cab57b383:"Errore sconosciuto",s5798e7f4322a6963:"Transizioni",s59329d2125467032:"Definizione dell’automa",s5e8250fb85d64c23:"Chiudi",s5ec50a9b8d60c15f:"Passa a DFA",s61f0ff0bab2b8310:"Animare",s638f1298728a57d5:"Collega da destra",s64ef2a6c2dd1d3d1:"Modifica",s6503256c2de2745c:"Bordo",s666ab5f59c125645:"Elimina transizione",s66bd1cc6d2f6b68d:"Stato",s66da3efd9a45b25a:"Controllo vuoto",s66fd00b9507b3fee:"Richiedi una pila vuota",s699faf39e76b0a5c:"Abilita lo stato pozzo",s6bcb0cb70a6c9552:"Il completamento con uno stato pozzo è disattivato.",s6c80030e2762459d:"spingere",s6d8c02aee480af7a:"Menu",s712930d1235f18b5:"Il file JFLAP è incompleto o usa una funzione che l’automa non può rappresentare.",s71813a5a8d63ac81:"Parola d'ingresso",s740d542bbe696de5:"Leggi",s74a96f52fd23c3e8:"Definizione di più stati iniziali",s779b5819564f2f50:"pop",s7815e752b14f6f96:"Aggiungi stato pozzo",s7b72a2e6d7ff3291:"Spostare gli elementi mediante trascinamento",s7df224ba56fb8e1e:"Interruttore di modalità",s7f59f507e02a2f38:"Vista",s860b83fc8a41ca5c:"Tipi di automi",s8a0ee3d87938f19a:"Stati",s8a7f6fa052132a14:"Avvisi",s8d5ca919f3cad950:"PDA",s8da37819f40688b0:"Pop",s8e3f9c3e183abbda:"Alfabeto predefinito",s8f1034e1a9d93097:"Finale",s9027f3efff46b1d1:"Lascia invariata la pila",s904fefb3d01cb2ae:"vuoto",s9274cd474969c49c:"Cambia modalità (Ctrl+M)",s93ef8405b9b83023:"Diagramma degli stati",s94ede397ea7482ef:"Stati finali",s95188a7aedfcf343:"Non è consentito modificare le transizioni.",s956c5a9fb7ee0b23:"Manuale",s970d041a28d1067d:"Spingere",s9743ae66a33c61aa:"Esecuzione interrotta dopo troppe configurazioni senza risultato. Controlla se un ciclo ε continua ad aggiungere simboli alla pila.",s9952d0dbf104795a:"Stato iniziale",s9f4a96e81b296478:"Aggiunta di una transizione mediante trascinamento",sa0a141a796a5b36a:"Curva",sa4088b649da557a5:"Controllare l'automa",sa509e89708954725:"Aggiungi uno stato prima di completare il DFA.",sa6ab5184d6315895:"Da",sa82cf626cfa888ac:"Controlli di simulazione",saad05eab0e59411c:"Parola d'ingresso ad es. aaabbb, passo;passo;stop",sad743c81472a217f:"Stati",sae239213b7c70376:"Stato",sae4f7c13b7ec18ff:"Pila",sb158679e0851297f:"Rimuovi simbolo",sb3fa6348186c2022:"Alfabeto della pila",sb508f35111b54817:"Mostra aiuto",sb80ac0a010cbc647:"Tipo di automa",sb96a5d63b20eb653:"Si possono importare solo automi finiti e automi a pila di JFLAP.",sba6693303903d6b8:"Aggiungi simbolo",sc0bffa27613488fe:"Seleziona uno stato o una transizione da modificare",sc1611c0558728a2a:"Posizione",sc16e00a7a8b2fde2:"Indietro",sc5a051b7aba488de:"Rimuovi elementi dalla pila con ×",sc6fa8596f1438baa:$t`Estrai ${0} dalla pila`,sc725a41694d85bb0:"Casi di test",sc855ea9bc9a1cc6d:"Passa a PDA",scbb4cdb4d52edc80:"Parole di prova",scd105819b5a10243:"Gioco",scfcffcf35292bc6f:"Simulare",sd07c6d5726032834:"Non ci sono ancora transizioni",sd083d3aa96af5af1:"Simbolo",sd2223afb7d6b100d:"Tipo",sd60a7dde73859828:"Mantenere",sd9ad53251f2330a5:"Stop",sd9bdfc0f95188eea:"Elimina stato",sdb05063db77404d8:"Il blocco dati dell’automa non è valido o usa un formato non supportato.",sdc673e73b5c13aea:"Cancellare",sdf60145f119b14de:$t`In cima c’è ${0}`,se033711991bc46ea:"DFA",se06ad3e4a4e4639d:"Questo tipo di automa non è consentito in questo widget.",se432909b8e9691c8:"Completa il DFA con uno stato pozzo",se4c06056144c9044:"Questo non è un file JFLAP.",se5113f4874d8494d:"Pila iniziale",se63c78875f5b2178:"Aggiungi stato",se8dca0132c66ae03:"Permessi",sea4f20ea1ece70a0:"Definizione",sebb13b4e50b16dcc:"Collega dall’alto",sed72ab193dd16a0a:"La simulazione ha fatto una pausa.",see1583c51558a666:"Non è consentito aggiungere stati e transizioni.",sf01fbe6cf8d14047:"Definisci un alfabeto prima di completare il DFA.",sf62fea3229bf87c8:"Mostra definizione formale",sf74f8907aaf4051a:"Tabella delle transizioni",sf9aee319a006c9b4:"Aggiungi",sfac37d2aebc30dcd:"Passa alla modalità di modifica per cambiare il tipo di automa.",sfb68cae41d749423:"Iniziale",sfc513553a0d4ed1c:"Rimuovi l’elemento dalla pila",sfe31787cc1b7e04e:"Il DFA ha già una transizione per ogni simbolo in ogni stato."}});var R4={};f(R4,{templates:()=>tB});var tB,D4=h(()=>{tB={}});var j4={};f(j4,{templates:()=>eB});var eB,F4=h(()=>{eB={}});var B4={};f(B4,{templates:()=>iB});var iB,H4=h(()=>{iB={}});var W4={};f(W4,{templates:()=>oB});var oB,q4=h(()=>{oB={}});var V4={};f(V4,{templates:()=>sB});var sB,U4=h(()=>{sB={}});var K4={};f(K4,{templates:()=>nB});var nB,G4=h(()=>{nB={}});var Z4={};f(Z4,{templates:()=>rB});var rB,Y4=h(()=>{rB={}});var J4={};f(J4,{templates:()=>aB});var aB,X4=h(()=>{aB={}});var Q4={};f(Q4,{templates:()=>lB});var lB,t6=h(()=>{lB={}});var e6={};f(e6,{templates:()=>cB});var cB,i6=h(()=>{cB={}});var o6={};f(o6,{templates:()=>dB});var dB,s6=h(()=>{dB={}});var n6={};f(n6,{templates:()=>uB});var uB,r6=h(()=>{uB={}});var a6={};f(a6,{templates:()=>pB});var pB,l6=h(()=>{pB={}});var c6={};f(c6,{templates:()=>hB});var hB,d6=h(()=>{hB={}});var u6={};f(u6,{templates:()=>fB});var fB,p6=h(()=>{fB={}});var h6={};f(h6,{templates:()=>mB});var mB,f6=h(()=>{mB={}});var m6={};f(m6,{templates:()=>gB});var gB,g6=h(()=>{gB={}});var b6={};f(b6,{templates:()=>bB});var bB,v6=h(()=>{bB={}});var y6={};f(y6,{templates:()=>vB});var vB,$6=h(()=>{vB={}});var w6={};f(w6,{templates:()=>yB});var yB,k6=h(()=>{yB={}});var x6={};f(x6,{templates:()=>$B});var $B,_6=h(()=>{$B={}});var S6={};f(S6,{templates:()=>wB});var wB,E6=h(()=>{wB={}});var A6={};f(A6,{templates:()=>kB});var kB,T6=h(()=>{kB={}});var C6={};f(C6,{templates:()=>xB});var xB,z6=h(()=>{xB={}});var M6={};f(M6,{templates:()=>_B});var _B,O6=h(()=>{_B={}});var P6={};f(P6,{templates:()=>SB});var SB,N6=h(()=>{SB={}});var L6={};f(L6,{templates:()=>EB});var EB,I6=h(()=>{EB={}});var R6={};f(R6,{templates:()=>AB});var AB,D6=h(()=>{AB={}});var j6={};f(j6,{templates:()=>TB});var TB,F6=h(()=>{TB={}});var B6={};f(B6,{templates:()=>CB});var CB,H6=h(()=>{CB={}});var W6={};f(W6,{templates:()=>zB});var zB,q6=h(()=>{zB={}});var V6={};f(V6,{templates:()=>MB});var MB,U6=h(()=>{MB={}});var K6={};f(K6,{templates:()=>OB});var OB,G6=h(()=>{OB={}});var Z6={};f(Z6,{templates:()=>PB});var PB,Y6=h(()=>{PB={}});var J6={};f(J6,{templates:()=>NB});var NB,X6=h(()=>{NB={}});var Q6={};f(Q6,{templates:()=>LB});var LB,tC=h(()=>{LB={}});var eC={};f(eC,{templates:()=>IB});var IB,iC=h(()=>{IB={}});var oC={};f(oC,{templates:()=>RB});var RB,sC=h(()=>{RB={}});var nC={};f(nC,{templates:()=>DB});var DB,rC=h(()=>{DB={}});var aC={};f(aC,{templates:()=>jB});var jB,lC=h(()=>{jB={}});var cC={};f(cC,{templates:()=>FB});var FB,dC=h(()=>{FB={}});var uC={};f(uC,{templates:()=>BB});var BB,pC=h(()=>{BB={}});var hC={};f(hC,{templates:()=>HB});var HB,fC=h(()=>{HB={}});var mC={};f(mC,{templates:()=>WB});var WB,gC=h(()=>{WB={}});var bC={};f(bC,{templates:()=>qB});var qB,vC=h(()=>{qB={}});var yC={};f(yC,{templates:()=>VB});var VB,$C=h(()=>{VB={}});var wC={};f(wC,{templates:()=>UB});var UB,kC=h(()=>{UB={}});var xC={};f(xC,{templates:()=>KB});var KB,_C=h(()=>{KB={}});var SC={};f(SC,{templates:()=>GB});var GB,EC=h(()=>{GB={}});var AC={};f(AC,{templates:()=>ZB});var ZB,TC=h(()=>{ZB={}});var CC={};f(CC,{templates:()=>YB});var YB,zC=h(()=>{YB={}});var MC={};f(MC,{templates:()=>JB});var JB,OC=h(()=>{JB={}});var PC={};f(PC,{templates:()=>XB});var XB,NC=h(()=>{XB={}});var x8=new Set(["application/ecmascript","application/javascript","application/x-ecmascript","application/x-javascript","text/ecmascript","text/javascript","text/javascript1.0","text/javascript1.1","text/javascript1.2","text/javascript1.3","text/javascript1.4","text/javascript1.5","text/jscript","text/livescript","text/x-ecmascript","text/x-javascript"]);function Ws(t){let e=t.split(";")[0].trim().toLowerCase();return/^[^\s/]+\/[^\s/]+$/.test(e)&&!x8.has(e)}function ld(t){return t.namespaceURI==="http://www.w3.org/1999/xhtml"&&t.localName==="script"&&!t.hasAttribute("src")&&Ws(t.getAttribute("type")??"")}function cd(t){return t==="individual"||t==="group"||t==="all"}function _8(t,e,i){let o=e?.getAttribute("data-scope")??i??t.getAttribute("data-scope")??"individual";return cd(o)?o:null}function S8(t){return t==="application/json"}function Hs(t){return!!t&&ld(t)&&t.getAttribute("slot")==="data"&&S8(t.getAttribute("type"))}function Fo(t){let e=new Map;for(let i of t.children){if(!Hs(i))continue;let o=i.getAttribute("data-scope");e.has(o)||e.set(o,i)}return e}function E8(t){let e=Fo(t);return e.get(null)??e.values().next().value}function A8(t){return E8(t)??Array.from(t.children).find(e=>ld(e)&&e.getAttribute("slot")!=="solution"&&e.getAttribute("slot")!=="data")??null}function qs(t,e){return new Promise(i=>{let o=!1,s=r=>{o||(o=!0,i(r))},n=new CustomEvent("ww-request-media",{bubbles:!0,composed:!0,cancelable:!0,detail:{media:e?.media,accept:e?.accept,resolve:s}});t.dispatchEvent(n),n.defaultPrevented||s(null)})}var Ho=t=>typeof t=="number"&&Number.isFinite(t),Bo=t=>typeof t=="string",Ur=t=>typeof t=="boolean",Kr=t=>Array.isArray(t)&&t.every(Ho),Gr=t=>{if(!t||typeof t!="object")return!1;let{columns:e,rows:i}=t;return Array.isArray(e)&&e.every(Bo)&&Array.isArray(i)&&i.every(o=>Array.isArray(o)&&o.every(s=>s===null||Bo(s)||Ho(s)))},nd={number:Ho,string:Bo,boolean:Ur,series:Kr,table:Gr};function dd(t,e){return Object.hasOwn(nd,t)&&nd[t](e)}function ud(t,e){let{accepts:i}=t;return!Array.isArray(i)||!i.length?!0:typeof e=="string"&&i.includes(e)}var rd=new WeakMap;function pd(t,e){let i=rd.get(t);if(i){if(e&&e!==i)throw new TypeError("The widget already has different internals");return i}let o=e??t.attachInternals();return rd.set(t,o),o}var Bs=new WeakMap,ad=["datapending","datachange","dataerror","datarelease"],Zr=["contenteditable","lang","data-scope","id"];function Wo(t){for(let e=t;e;){let i=e.closest("[lang]");if(i)return i.getAttribute("lang")??"";let o=e.getRootNode();e=o instanceof ShadowRoot?o.host:null}return""}var hd=class{constructor(t,e={}){this.host=t,this.callbacks=e;let i=t.constructor.observedAttributes??[];this.#t=[...new Set(i)].filter(o=>!Zr.includes(o)&&!e.frameworkAttributes?.includes(o))}#t;#o;#e;#i;#s=new Set;#n=new Map;get lang(){return this.callbacks.language?.()??Wo(this.host)}get editable(){return this.callbacks.editable?.()??this.host.isContentEditable}getSnapshot=t=>{let e=t?Fo(this.host).get(t)??null:this.dataBlock,i=this.#p(e),o=this.#n.get(t),s=Object.fromEntries(this.#t.map(a=>[a,this.host.getAttribute(a)])),n=o&&Object.keys(s).length===Object.keys(o.attributes).length&&Object.entries(s).every(([a,l])=>o.attributes[a]===l),r={editable:this.editable,lang:this.lang,attributes:n?o.attributes:Object.freeze(s),data:e?.textContent??null,dataBlock:e,dataMode:i?.mode??"local",dataReady:(!t||!!e)&&this.#S(e,i),dataError:i?.error??null,scopeId:i?.identity.scopeId,participantId:i?.identity.participantId,members:i?.identity.members};return o&&Object.entries(r).every(([a,l])=>o[a]===l)?o:(this.#n.set(t,Object.freeze(r)),r)};subscribe=t=>(this.#s.add(t),()=>{this.#s.delete(t)});#a(t,e){this.callbacks.update?.(t,e),this.#s.forEach(i=>i())}attributeChanged(t,e,i){e!==i&&(t==="lang"||t==="contenteditable"?this.contextChanged():t==="data-scope"||t==="id"?this.host.isConnected&&this.#l():this.#t.includes(t)&&this.#a(t,e))}contextChanged(){let t=this.lang,e=this.editable;if(t!==this.#e){let i=this.#e;this.#e=t,this.#a("lang",i)}if(e!==this.#i){let i=this.#i;this.#i=e,this.#a("editable",i)}}get dataBlock(){return A8(this.host)}#c(t){let e=t?.getAttribute("data-scope");return JSON.stringify([this.host.ownerDocument.documentElement.id,this.host.id,t?.type,t?.getAttribute("slot"),e,e??this.host.getAttribute("data-scope"),...Array.from(this.host.childNodes).filter(i=>i.nodeType===7&&i.nodeName==="ww-grouping").map(i=>i.nodeValue)])}get data(){return this.dataBlock?.textContent??null}set data(t){this.setData(this.dataType??"text/plain",t??"")}get dataType(){return this.dataBlock?.type??this.host.constructor.dataType}#r=new Map;#u=!1;#_;#$;get dataReady(){return this.#S(this.dataBlock)}#p(t){let e=this.#r.get(t);return e&&e.scope===this.#c(t)?e:void 0}#S(t,e=this.#p(t)){return this.host.isConnected&&(!Hs(t)||!!e?.ready)}#v(t){let e=this.#c(t),i=this.#r.get(t);if(i?.scope===e)return i;let o={scope:e,mode:"local",managed:!1,ready:!1,error:null,identity:{}};return this.#r.set(t,o),o}#l(){if(!(!this.host.isConnected||this.#u)){this.#u=!0;try{let t=new Set(Fo(this.host).values());t.size||t.add(this.dataBlock);let e=t.values().next().value,i=t.size!==this.#r.size||this.#_!==e;this.#_=e;for(let o of this.#r.keys())t.has(o)||this.#r.delete(o);for(let o of t){let s=this.#r.get(o),n=this.#v(o);if(n!==s&&(i=!0),n!==s&&Hs(o)){let r=this.host.ownerDocument.defaultView?.CustomEvent??CustomEvent,a=new r("datarequest",{bubbles:!0,cancelable:!0});o.dispatchEvent(a)||(n.managed=!0)}!n.managed&&n.lastText!==(o?.textContent??null)&&(this.#h(o,n),i=!0)}i&&this.#a("data")}finally{this.#u=!1}}}#h(t,e){e.ready=!0,e.lastText=t?.textContent??null,e.error=null}#k=t=>{let e=t.target;if(!this.host.isConnected||e?.parentElement!==this.host||!Hs(e)||Fo(this.host).get(e.getAttribute("data-scope"))!==e)return;if(t.type==="datarelease"){this.#r.delete(e),this.#l();return}let i=t.detail,o=this.#v(e);if(o.managed=!0,i?.mode?o.mode=i.mode:o.mode==="local"&&(o.mode=_8(this.host,e)??"local"),t.type==="datachange"){let{scopeId:s,participantId:n,members:r}=i??{},a=o.identity.members,l=a&&r&&a.length===r.length&&a.every((c,u)=>c===r[u]);o.identity={scopeId:s,participantId:n,members:l?a:r&&Object.freeze([...r])},this.#h(e,o)}else t.type==="datapending"?(o.ready=!1,o.identity={},o.error=null):o.error=new Error(i?.message??"Widget data is unavailable");this.#u||this.#a("data")};setData(t,e,i={}){if(!Ws(t))throw new TypeError(`'${t}' is not a data block type`);if(Object.keys(i).some(c=>c.toLowerCase()==="src"))throw new TypeError("Data blocks cannot have src");this.#l();let o=Object.entries(i).find(([c])=>c.toLowerCase()==="data-scope")?.[1];if(o!==void 0&&!cd(o))throw new TypeError("Unknown widget data-scope");let s=o?Fo(this.host).get(o):this.dataBlock;if((Object.entries(i).find(([c])=>c.toLowerCase()==="slot")?.[1]??s?.getAttribute("slot"))==="data"&&t!=="application/json")throw new TypeError("Widget data requires application/json");if(o&&!s)throw new DOMException("Missing widget data-scope block","InvalidStateError");if(s&&this.#r.get(s)?.managed&&!this.#S(s))throw new DOMException("Wait for the current data scope to become ready","InvalidStateError");let r=t==="application/json"?e.replace(/</g,"\\u003c"):e;if(/<\/script[\s/>]/i.test(r))throw new TypeError("Data blocks cannot contain a closing script tag");let a=s??this.host.ownerDocument.createElement("script");for(let[c,u]of Object.entries(i))a.setAttribute(c,u);a.type=t,a.textContent=r,s||this.host.append(a);let l=this.#p(a);l&&!l.managed&&this.#h(a,l),this.#a("data")}connect(){let{host:t}=this;if(this.#o)return;let e=this.#o=t.ownerDocument,i=e.defaultView?.MutationObserver??MutationObserver,o=Bs.get(e);if(!o){let n=new Set,r=new i(()=>n.forEach(a=>a.contextChanged()));r.observe(e.documentElement,{attributes:!0,attributeFilter:["lang","contenteditable"],subtree:!0}),o={runtimes:n,observer:r},Bs.set(e,o)}o.runtimes.add(this),this.#r.clear(),this.#e=void 0,this.contextChanged();let s=e.defaultView?.EventTarget.prototype??EventTarget.prototype;for(let n of ad)s.addEventListener.call(t,n,this.#k);this.#$=new i(()=>this.#l()),this.#$.observe(t,{childList:!0,characterData:!0,subtree:!0,attributes:!0,attributeFilter:["type","src","slot","data-scope"]}),this.#l()}disconnect(){let t=this.#o;if(!t)return;this.#o=void 0,this.#$?.disconnect(),this.#$=void 0;let e=t.defaultView?.EventTarget.prototype??EventTarget.prototype;for(let o of ad)e.removeEventListener.call(this.host,o,this.#k);for(let o of this.#r.values())o.ready=!1,o.identity={};this.#n.clear();let i=Bs.get(t);i?.runtimes.delete(this),i&&!i.runtimes.size&&(i.observer.disconnect(),Bs.delete(t))}};function fd(t){return class extends t{connectedMoveCallback(){this.widgetRuntime.contextChanged(),super.connectedMoveCallback?.()}}}var T8={no:"nb",nb:"no"},C8={cnr:"sr-ME"};function Xr(t,e){if(typeof t=="string")return t;if(!t)return;let i=e.toLowerCase(),o=i.split("-")[0],s;for(let[n,r]of Object.entries(t)){if(typeof r!="string"||!r)continue;let a=n.toLowerCase();if(a===i)return r;a===o&&(s??=r)}return s??(typeof t._=="string"&&t._||void 0)}var Yr=t=>t.trim().replace(/_/g,"-").toLowerCase();function Jr(t,e,i){if(!t)return;let o=[];for(let r=t;r;r=r.includes("-")?r.slice(0,r.lastIndexOf("-")):"")o.push(r);let s=o[o.length-1];for(let r of o)if(r!==s||r===t){let a=e.get(r);if(a)return a}for(let r of o){let a=i?.get(r),l=a&&Jr(Yr(a),e,null);if(l)return l}let n=[s];try{let r=new Intl.Locale(t).maximize(),a=r.script==="Aran"?"Arab":r.script,l=e.get(`${r.language}-${a}`.toLowerCase())??e.get(`${r.language}-${r.region}`.toLowerCase());if(l)return l;r.language!==s&&n.push(r.language)}catch{}for(let r of n){let a=e.get(r);if(a)return a}for(let r of n)for(let[a,l]of e)if(a.startsWith(`${r}-`))return l}function Vs(t,e,i,o={}){let s=new Map([e,...i].map(d=>[d.toLowerCase(),d])),n=new Map(Object.entries({...C8,...o}).map(([d,p])=>[Yr(d),p])),r=Yr(t),a=Jr(r,s,n);if(a)return a;let[l,...c]=r.split("-"),u=T8[l];return u&&Jr([u,...c].join("-"),s,n)||e}var Qr="en";function hi(t,e={}){let i={},o=new Map,s=new Map;for(let[n,r]of Object.entries(e))typeof r=="function"?o.set(n,r):i[n]=r;return{defaults:t,locales:Object.keys(e),catalogs:i,load(n){if(Object.hasOwn(i,n))return Promise.resolve(i[n]);let r=o.get(n);if(!r)return Promise.resolve(void 0);let a=s.get(n);return a||(a=new Promise(c=>c(r())).then(c=>i[n]=c.default).finally(()=>s.delete(n)),s.set(n,a)),a}}}function ta(t){for(let e=t;e;){let i=e.widgetRuntime,o=i?i.lang:Wo(e);if(o||e.closest("[lang]"))return o;let s=e.getRootNode();e=s instanceof ShadowRoot?s.host:null}return""}function md(t,e){return Vs(e,Qr,t.locales)}function gd(t,e,i){return{...t.defaults,...t.catalogs[e],...typeof i=="function"?i():i}}async function bd(t,e,i){let o=md(t,e);return await t.load(o),gd(t,o,i)}var Us=new WeakMap;function z8(t,e){let i=Us.get(t);if(!i){let n=new Set,r=new MutationObserver(()=>{for(let a of[...n])a()});r.observe(t,{attributes:!0,attributeFilter:["lang"],subtree:!0}),Us.set(t,i={observer:r,listeners:n})}let{observer:o,listeners:s}=i;return s.add(e),()=>{s.delete(e),!(s.size>0||Us.get(t)!==i)&&(o.disconnect(),Us.delete(t))}}function M8(t,e){let i=[];for(let o=t;o;){let s=o.widgetRuntime,n=o.getRootNode();s&&i.push(s.subscribe(e)),(!s||n instanceof ShadowRoot)&&i.push(z8(n,e)),o=n instanceof ShadowRoot?n.host:null}return()=>i.forEach(o=>o())}var Ve=class{#t;#o;#e;#i=null;#s=null;#n=new Set;#a;constructor(e,i,o){this.#t=e,this.#o=i,this.#e=o}get language(){return ta(this.#t)}get locale(){let e=this.language;return this.#i?.language!==e&&(this.#i={language:e,locale:md(this.#o,e)}),this.#i.locale}get loaded(){let e=this.locale;return e===Qr||Object.hasOwn(this.#o.catalogs,e)}get current(){let e=this.locale,i=this.#o.catalogs[e];if(i||this.#c(e),this.#s?.locale===e&&this.#s.catalog===i)return this.#s.table;let o=gd(this.#o,e,this.#e);return typeof this.#e!="function"&&(this.#s={locale:e,catalog:i,table:o}),o}follow(e){let i=()=>`${this.locale} ${this.loaded}`,o=i(),s=()=>{this.#c(this.locale);let l=i();l!==o&&(o=l,e())},n=M8(this.#t,s),r=()=>{this.#a=void 0,s()},a=this.#t.ownerDocument.defaultView;return a?.addEventListener("online",r),this.#n.add(s),this.#a=void 0,this.#c(this.locale),()=>{this.#n.delete(s),a?.removeEventListener("online",r),n()}}#c(e){e===this.#a||e===Qr||Object.hasOwn(this.#o.catalogs,e)||(this.#a=e,this.#o.load(e).then(()=>[...this.#n].forEach(i=>i()),i=>{let o={locale:e,error:i};this.#t.dispatchEvent(new CustomEvent("localizationerror",{detail:o,bubbles:!0,composed:!0}))}))}};var hf={"af-NA":()=>Promise.resolve().then(()=>(yd(),vd)),"af-ZA":()=>Promise.resolve().then(()=>(wd(),$d)),am:()=>Promise.resolve().then(()=>(xd(),kd)),ar:()=>Promise.resolve().then(()=>(Sd(),_d)),az:()=>Promise.resolve().then(()=>(Ad(),Ed)),be:()=>Promise.resolve().then(()=>(Cd(),Td)),bg:()=>Promise.resolve().then(()=>(Md(),zd)),bn:()=>Promise.resolve().then(()=>(Pd(),Od)),bs:()=>Promise.resolve().then(()=>(Ld(),Nd)),ca:()=>Promise.resolve().then(()=>(Rd(),Id)),"ca-ES-valencia":()=>Promise.resolve().then(()=>(jd(),Dd)),ckb:()=>Promise.resolve().then(()=>(Bd(),Fd)),"ckb-Arab":()=>Promise.resolve().then(()=>(Wd(),Hd)),cs:()=>Promise.resolve().then(()=>(Vd(),qd)),cy:()=>Promise.resolve().then(()=>(Kd(),Ud)),da:()=>Promise.resolve().then(()=>(Zd(),Gd)),de:()=>Promise.resolve().then(()=>(Jd(),Yd)),dv:()=>Promise.resolve().then(()=>(Qd(),Xd)),el:()=>Promise.resolve().then(()=>(eu(),tu)),es:()=>Promise.resolve().then(()=>(ou(),iu)),et:()=>Promise.resolve().then(()=>(nu(),su)),eu:()=>Promise.resolve().then(()=>(au(),ru)),fa:()=>Promise.resolve().then(()=>(cu(),lu)),fi:()=>Promise.resolve().then(()=>(uu(),du)),fil:()=>Promise.resolve().then(()=>(hu(),pu)),fr:()=>Promise.resolve().then(()=>(mu(),fu)),ga:()=>Promise.resolve().then(()=>(bu(),gu)),gl:()=>Promise.resolve().then(()=>(yu(),vu)),gu:()=>Promise.resolve().then(()=>(wu(),$u)),ha:()=>Promise.resolve().then(()=>(xu(),ku)),he:()=>Promise.resolve().then(()=>(Su(),_u)),hi:()=>Promise.resolve().then(()=>(Au(),Eu)),hr:()=>Promise.resolve().then(()=>(Cu(),Tu)),hu:()=>Promise.resolve().then(()=>(Mu(),zu)),hy:()=>Promise.resolve().then(()=>(Pu(),Ou)),id:()=>Promise.resolve().then(()=>(Lu(),Nu)),is:()=>Promise.resolve().then(()=>(Ru(),Iu)),it:()=>Promise.resolve().then(()=>(ju(),Du)),ja:()=>Promise.resolve().then(()=>(Bu(),Fu)),jv:()=>Promise.resolve().then(()=>(Wu(),Hu)),ka:()=>Promise.resolve().then(()=>(Vu(),qu)),kk:()=>Promise.resolve().then(()=>(Ku(),Uu)),km:()=>Promise.resolve().then(()=>(Zu(),Gu)),kn:()=>Promise.resolve().then(()=>(Ju(),Yu)),ko:()=>Promise.resolve().then(()=>(Qu(),Xu)),ku:()=>Promise.resolve().then(()=>(ep(),tp)),"ku-Arab":()=>Promise.resolve().then(()=>(op(),ip)),"ku-Latn":()=>Promise.resolve().then(()=>(np(),sp)),ky:()=>Promise.resolve().then(()=>(ap(),rp)),la:()=>Promise.resolve().then(()=>(cp(),lp)),lb:()=>Promise.resolve().then(()=>(up(),dp)),lo:()=>Promise.resolve().then(()=>(hp(),pp)),lt:()=>Promise.resolve().then(()=>(mp(),fp)),lv:()=>Promise.resolve().then(()=>(bp(),gp)),mk:()=>Promise.resolve().then(()=>(yp(),vp)),ml:()=>Promise.resolve().then(()=>(wp(),$p)),mn:()=>Promise.resolve().then(()=>(xp(),kp)),mr:()=>Promise.resolve().then(()=>(Sp(),_p)),ms:()=>Promise.resolve().then(()=>(Ap(),Ep)),mt:()=>Promise.resolve().then(()=>(Cp(),Tp)),my:()=>Promise.resolve().then(()=>(Mp(),zp)),nb:()=>Promise.resolve().then(()=>(Pp(),Op)),ne:()=>Promise.resolve().then(()=>(Lp(),Np)),nl:()=>Promise.resolve().then(()=>(Rp(),Ip)),nn:()=>Promise.resolve().then(()=>(jp(),Dp)),no:()=>Promise.resolve().then(()=>(Bp(),Fp)),om:()=>Promise.resolve().then(()=>(Wp(),Hp)),or:()=>Promise.resolve().then(()=>(Vp(),qp)),pa:()=>Promise.resolve().then(()=>(Kp(),Up)),pl:()=>Promise.resolve().then(()=>(Zp(),Gp)),ps:()=>Promise.resolve().then(()=>(Jp(),Yp)),pt:()=>Promise.resolve().then(()=>(Qp(),Xp)),"pt-BR":()=>Promise.resolve().then(()=>(eh(),th)),"pt-PT":()=>Promise.resolve().then(()=>(oh(),ih)),ro:()=>Promise.resolve().then(()=>(nh(),sh)),ru:()=>Promise.resolve().then(()=>(ah(),rh)),si:()=>Promise.resolve().then(()=>(ch(),lh)),sk:()=>Promise.resolve().then(()=>(uh(),dh)),sl:()=>Promise.resolve().then(()=>(hh(),ph)),so:()=>Promise.resolve().then(()=>(mh(),fh)),sq:()=>Promise.resolve().then(()=>(bh(),gh)),sr:()=>Promise.resolve().then(()=>(yh(),vh)),"sr-Cyrl":()=>Promise.resolve().then(()=>(wh(),$h)),"sr-Latn":()=>Promise.resolve().then(()=>(xh(),kh)),"sr-ME":()=>Promise.resolve().then(()=>(Sh(),_h)),"sr-ijekavsk":()=>Promise.resolve().then(()=>(Ah(),Eh)),sv:()=>Promise.resolve().then(()=>(Ch(),Th)),sw:()=>Promise.resolve().then(()=>(Mh(),zh)),ta:()=>Promise.resolve().then(()=>(Ph(),Oh)),te:()=>Promise.resolve().then(()=>(Lh(),Nh)),tg:()=>Promise.resolve().then(()=>(Rh(),Ih)),th:()=>Promise.resolve().then(()=>(jh(),Dh)),ti:()=>Promise.resolve().then(()=>(Bh(),Fh)),tk:()=>Promise.resolve().then(()=>(Wh(),Hh)),tpi:()=>Promise.resolve().then(()=>(Vh(),qh)),tr:()=>Promise.resolve().then(()=>(Kh(),Uh)),uk:()=>Promise.resolve().then(()=>(Zh(),Gh)),ur:()=>Promise.resolve().then(()=>(Jh(),Yh)),uz:()=>Promise.resolve().then(()=>(Qh(),Xh)),vi:()=>Promise.resolve().then(()=>(ef(),tf)),"yue-Hans":()=>Promise.resolve().then(()=>(sf(),of)),"yue-Hant":()=>Promise.resolve().then(()=>(rf(),nf)),zh:()=>Promise.resolve().then(()=>(lf(),af)),"zh-Hans":()=>Promise.resolve().then(()=>(df(),cf)),"zh-Hant":()=>Promise.resolve().then(()=>(pf(),uf))};var Ks=hi({fileTooLarge:t=>`The file is too large. The maximum size is ${t}.`,cancelled:"Cancelled.",notAllowed:"Cancelled. This is no longer allowed here."},hf);async function ff(t,e,i=1){if(!Number.isFinite(i)||i<=0)throw new RangeError("Invalid file size limit");if(e.size<=i*1024*1024)return;let o=await bd(Ks,ta(t)).catch(()=>Ks.defaults);throw new Error(o.fileTooLarge(`${i} MiB`))}O();var Lf=t=>(e,i)=>{i!==void 0?i.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)};Uo();var F7={attribute:!0,type:String,converter:fi,reflect:!1,hasChanged:Xs},B7=(t=F7,e,i)=>{let{kind:o,metadata:s}=i,n=globalThis.litPropertyMetadata.get(s);if(n===void 0&&globalThis.litPropertyMetadata.set(s,n=new Map),o==="setter"&&((t=Object.create(t)).wrapped=!0),n.set(i.name,t),o==="accessor"){let{name:r}=i;return{set(a){let l=e.get.call(this);e.set.call(this,a),this.requestUpdate(r,l,t,!0,a)},init(a){return a!==void 0&&this.C(r,void 0,t,a),a}}}if(o==="setter"){let{name:r}=i;return function(a){let l=this[r];e.call(this,a),this.requestUpdate(r,l,t,!0,a)}}throw Error("Unsupported decorator location: "+o)};function $(t){return(e,i)=>typeof i=="object"?B7(t,e,i):((o,s,n)=>{let r=s.hasOwnProperty(n);return s.constructor.createProperty(n,o),r?Object.getOwnPropertyDescriptor(s,n):void 0})(t,e,i)}function B(t){return $({...t,state:!0,attribute:!1})}function rn(t){return(e,i)=>{let o=typeof e=="function"?e:e[i];Object.assign(o,t)}}var Ci=(t,e,i)=>(i.configurable=!0,i.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(t,e,i),i);function W(t,e){return(i,o,s)=>{let n=r=>r.renderRoot?.querySelector(t)??null;if(e){let{get:r,set:a}=typeof o=="object"?i:s??(()=>{let l=Symbol();return{get(){return this[l]},set(c){this[l]=c}}})();return Ci(i,o,{get(){let l=r.call(this);return l===void 0&&(l=n(this),(l!==null||this.hasUpdated)&&a.call(this,l)),l}})}return Ci(i,o,{get(){return n(this)}})}}O();function If(t,e){return Object.is(t,e)}var At=null,Jo=!1,an=1,ln=Symbol("SIGNAL");function eo(t){let e=At;return At=t,e}function H7(){return At}function W7(){return Jo}var ma={version:0,lastCleanEpoch:0,dirty:!1,producerNode:void 0,producerLastReadVersion:void 0,producerIndexOfThis:void 0,nextProducerIndex:0,liveConsumerNode:void 0,liveConsumerIndexOfThis:void 0,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function cn(t){if(Jo)throw new Error(typeof ngDevMode<"u"&&ngDevMode?"Assertion error: signal read during notification phase":"");if(At===null)return;At.consumerOnSignalRead(t);let e=At.nextProducerIndex++;if(io(At),e<At.producerNode.length&&At.producerNode[e]!==t&&ha(At)){let i=At.producerNode[e];dn(i,At.producerIndexOfThis[e])}At.producerNode[e]!==t&&(At.producerNode[e]=t,At.producerIndexOfThis[e]=ha(At)?jf(t,At,e):0),At.producerLastReadVersion[e]=t.version}function q7(){an++}function Rf(t){if(!(!t.dirty&&t.lastCleanEpoch===an)){if(!t.producerMustRecompute(t)&&!Z7(t)){t.dirty=!1,t.lastCleanEpoch=an;return}t.producerRecomputeValue(t),t.dirty=!1,t.lastCleanEpoch=an}}function Df(t){if(t.liveConsumerNode===void 0)return;let e=Jo;Jo=!0;try{for(let i of t.liveConsumerNode)i.dirty||U7(i)}finally{Jo=e}}function V7(){return At?.consumerAllowSignalWrites!==!1}function U7(t){t.dirty=!0,Df(t),t.consumerMarkedDirty?.call(t.wrapper??t)}function K7(t){return t&&(t.nextProducerIndex=0),eo(t)}function G7(t,e){if(eo(e),!(!t||t.producerNode===void 0||t.producerIndexOfThis===void 0||t.producerLastReadVersion===void 0)){if(ha(t))for(let i=t.nextProducerIndex;i<t.producerNode.length;i++)dn(t.producerNode[i],t.producerIndexOfThis[i]);for(;t.producerNode.length>t.nextProducerIndex;)t.producerNode.pop(),t.producerLastReadVersion.pop(),t.producerIndexOfThis.pop()}}function Z7(t){io(t);for(let e=0;e<t.producerNode.length;e++){let i=t.producerNode[e],o=t.producerLastReadVersion[e];if(o!==i.version||(Rf(i),o!==i.version))return!0}return!1}function jf(t,e,i){if(ga(t),io(t),t.liveConsumerNode.length===0){t.watched?.call(t.wrapper);for(let o=0;o<t.producerNode.length;o++)t.producerIndexOfThis[o]=jf(t.producerNode[o],t,o)}return t.liveConsumerIndexOfThis.push(i),t.liveConsumerNode.push(e)-1}function dn(t,e){if(ga(t),io(t),typeof ngDevMode<"u"&&ngDevMode&&e>=t.liveConsumerNode.length)throw new Error(`Assertion error: active consumer index ${e} is out of bounds of ${t.liveConsumerNode.length} consumers)`);if(t.liveConsumerNode.length===1){t.unwatched?.call(t.wrapper);for(let o=0;o<t.producerNode.length;o++)dn(t.producerNode[o],t.producerIndexOfThis[o])}let i=t.liveConsumerNode.length-1;if(t.liveConsumerNode[e]=t.liveConsumerNode[i],t.liveConsumerIndexOfThis[e]=t.liveConsumerIndexOfThis[i],t.liveConsumerNode.length--,t.liveConsumerIndexOfThis.length--,e<t.liveConsumerNode.length){let o=t.liveConsumerIndexOfThis[e],s=t.liveConsumerNode[e];io(s),s.producerIndexOfThis[o]=e}}function ha(t){return t.consumerIsAlwaysLive||(t?.liveConsumerNode?.length??0)>0}function io(t){t.producerNode??=[],t.producerIndexOfThis??=[],t.producerLastReadVersion??=[]}function ga(t){t.liveConsumerNode??=[],t.liveConsumerIndexOfThis??=[]}function Ff(t){if(Rf(t),cn(t),t.value===fa)throw t.error;return t.value}function Y7(t){let e=Object.create(J7);e.computation=t;let i=()=>Ff(e);return i[ln]=e,i}var ua=Symbol("UNSET"),pa=Symbol("COMPUTING"),fa=Symbol("ERRORED"),J7={...ma,value:ua,dirty:!0,error:null,equal:If,producerMustRecompute(t){return t.value===ua||t.value===pa},producerRecomputeValue(t){if(t.value===pa)throw new Error("Detected cycle in computations.");let e=t.value;t.value=pa;let i=K7(t),o,s=!1;try{o=t.computation.call(t.wrapper),s=e!==ua&&e!==fa&&t.equal.call(t.wrapper,e,o)}catch(n){o=fa,t.error=n}finally{G7(t,i)}if(s){t.value=e;return}t.value=o,t.version++}};function X7(){throw new Error}var Q7=X7;function t9(){Q7()}function e9(t){let e=Object.create(s9);e.value=t;let i=()=>(cn(e),e.value);return i[ln]=e,i}function i9(){return cn(this),this.value}function o9(t,e){V7()||t9(),t.equal.call(t.wrapper,t.value,e)||(t.value=e,n9(t))}var s9={...ma,equal:If,value:void 0};function n9(t){t.version++,q7(),Df(t)}var Lt=Symbol("node"),ht;(t=>{class e{[Lt];#t(){}static{t.isState=s=>typeof s=="object"&&#t in s}constructor(s,n={}){let a=e9(s)[ln];if(this[Lt]=a,a.wrapper=this,n){let l=n.equals;l&&(a.equal=l),a.watched=n[t.subtle.watched],a.unwatched=n[t.subtle.unwatched]}}get(){if(!(0,t.isState)(this))throw new TypeError("Wrong receiver type for Signal.State.prototype.get");return i9.call(this[Lt])}set(s){if(!(0,t.isState)(this))throw new TypeError("Wrong receiver type for Signal.State.prototype.set");if(W7())throw new Error("Writes to signals not permitted during Watcher callback");let n=this[Lt];o9(n,s)}}t.State=e;class i{[Lt];#t(){}static{t.isComputed=s=>typeof s=="object"&&#t in s}constructor(s,n){let a=Y7(s)[ln];if(a.consumerAllowSignalWrites=!0,this[Lt]=a,a.wrapper=this,n){let l=n.equals;l&&(a.equal=l),a.watched=n[t.subtle.watched],a.unwatched=n[t.subtle.unwatched]}}get(){if(!(0,t.isComputed)(this))throw new TypeError("Wrong receiver type for Signal.Computed.prototype.get");return Ff(this[Lt])}}t.Computed=i,(o=>{function s(d){let p,m=null;try{m=eo(null),p=d()}finally{eo(m)}return p}o.untrack=s;function n(d){if(!(0,t.isComputed)(d)&&!(0,t.isWatcher)(d))throw new TypeError("Called introspectSources without a Computed or Watcher argument");return d[Lt].producerNode?.map(p=>p.wrapper)??[]}o.introspectSources=n;function r(d){if(!(0,t.isComputed)(d)&&!(0,t.isState)(d))throw new TypeError("Called introspectSinks without a Signal argument");return d[Lt].liveConsumerNode?.map(p=>p.wrapper)??[]}o.introspectSinks=r;function a(d){if(!(0,t.isComputed)(d)&&!(0,t.isState)(d))throw new TypeError("Called hasSinks without a Signal argument");let p=d[Lt].liveConsumerNode;return p?p.length>0:!1}o.hasSinks=a;function l(d){if(!(0,t.isComputed)(d)&&!(0,t.isWatcher)(d))throw new TypeError("Called hasSources without a Computed or Watcher argument");let p=d[Lt].producerNode;return p?p.length>0:!1}o.hasSources=l;class c{[Lt];#t(){}static{t.isWatcher=p=>#t in p}constructor(p){let m=Object.create(ma);m.wrapper=this,m.consumerMarkedDirty=p,m.consumerIsAlwaysLive=!0,m.consumerAllowSignalWrites=!1,m.producerNode=[],this[Lt]=m}#o(p){for(let m of p)if(!(0,t.isComputed)(m)&&!(0,t.isState)(m))throw new TypeError("Called watch/unwatch without a Computed or State argument")}watch(...p){if(!(0,t.isWatcher)(this))throw new TypeError("Called unwatch without Watcher receiver");this.#o(p);let m=this[Lt];m.dirty=!1;let b=eo(m);for(let y of p)cn(y[Lt]);eo(b)}unwatch(...p){if(!(0,t.isWatcher)(this))throw new TypeError("Called unwatch without Watcher receiver");this.#o(p);let m=this[Lt];io(m);for(let b=m.producerNode.length-1;b>=0;b--)if(p.includes(m.producerNode[b].wrapper)){dn(m.producerNode[b],m.producerIndexOfThis[b]);let y=m.producerNode.length-1;if(m.producerNode[b]=m.producerNode[y],m.producerIndexOfThis[b]=m.producerIndexOfThis[y],m.producerNode.length--,m.producerIndexOfThis.length--,m.nextProducerIndex--,b<m.producerNode.length){let x=m.producerIndexOfThis[b],w=m.producerNode[b];ga(w),w.liveConsumerIndexOfThis[x]=b}}}getPending(){if(!(0,t.isWatcher)(this))throw new TypeError("Called getPending without Watcher receiver");return this[Lt].producerNode.filter(m=>m.dirty).map(m=>m.wrapper)}}o.Watcher=c;function u(){return H7()?.wrapper}o.currentComputed=u,o.watched=Symbol("watched"),o.unwatched=Symbol("unwatched")})(t.subtle||(t.subtle={}))})(ht||(ht={}));var ba=!1,Bf=new ht.subtle.Watcher(()=>{ba||(ba=!0,queueMicrotask(()=>{ba=!1;for(let t of Bf.getPending())t.get();Bf.watch()}))}),r9=Symbol("SignalWatcherBrand"),a9=new FinalizationRegistry(t=>{t.unwatch(...ht.subtle.introspectSources(t))}),Hf=new WeakMap;function va(t){return t[r9]===!0?(console.warn("SignalWatcher should not be applied to the same class more than once."),t):class extends t{constructor(){super(...arguments),this._$St=new Map,this._$So=new ht.State(0),this._$Si=!1}_$Sl(){var e,i;let o=[],s=[];this._$St.forEach((r,a)=>{(r?.beforeUpdate?o:s).push(a)});let n=(e=this.h)===null||e===void 0?void 0:e.getPending().filter(r=>r!==this._$Su&&!this._$St.has(r));o.forEach(r=>r.get()),(i=this._$Su)===null||i===void 0||i.get(),n.forEach(r=>r.get()),s.forEach(r=>r.get())}_$Sv(){this.isUpdatePending||queueMicrotask(()=>{this.isUpdatePending||this._$Sl()})}_$S_(){if(this.h!==void 0)return;this._$Su=new ht.Computed(()=>{this._$So.get(),super.performUpdate()});let e=this.h=new ht.subtle.Watcher(function(){let i=Hf.get(this);i!==void 0&&(i._$Si===!1&&(new Set(this.getPending()).has(i._$Su)?i.requestUpdate():i._$Sv()),this.watch())});Hf.set(e,this),a9.register(this,e),e.watch(this._$Su),e.watch(...Array.from(this._$St).map(([i])=>i))}_$Sp(){if(this.h===void 0)return;let e=!1;this.h.unwatch(...ht.subtle.introspectSources(this.h).filter(i=>{var o;let s=((o=this._$St.get(i))===null||o===void 0?void 0:o.manualDispose)!==!0;return s&&this._$St.delete(i),e||(e=!s),s})),e||(this._$Su=void 0,this.h=void 0,this._$St.clear())}updateEffect(e,i){var o;this._$S_();let s=new ht.Computed(()=>{e()});return this.h.watch(s),this._$St.set(s,i),(o=i?.beforeUpdate)!==null&&o!==void 0&&o?ht.subtle.untrack(()=>s.get()):this.updateComplete.then(()=>ht.subtle.untrack(()=>s.get())),()=>{this._$St.delete(s),this.h.unwatch(s),this.isConnected===!1&&this._$Sp()}}performUpdate(){this.isUpdatePending&&(this._$S_(),this._$Si=!0,this._$So.set(this._$So.get()+1),this._$Si=!1,this._$Sl())}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),queueMicrotask(()=>{this.isConnected===!1&&this._$Sp()})}}}var It={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Rt=t=>(...e)=>({_$litDirective$:t,values:e}),Mt=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,i,o){this._$Ct=e,this._$AM=i,this._$Ci=o}_$AS(e,i){return this.update(e,i)}update(e,i){return this.render(...i)}};qt();var{I:l9}=Mf,Wf=t=>t;var Vf=(t,e)=>e===void 0?t?._$litType$!==void 0:t?._$litType$===e;var un=t=>t.strings===void 0,qf=()=>document.createComment(""),oo=(t,e,i)=>{let o=t._$AA.parentNode,s=e===void 0?t._$AB:e._$AA;if(i===void 0){let n=o.insertBefore(qf(),s),r=o.insertBefore(qf(),s);i=new l9(n,r,t,t.options)}else{let n=i._$AB.nextSibling,r=i._$AM,a=r!==t;if(a){let l;i._$AQ?.(t),i._$AM=t,i._$AP!==void 0&&(l=t._$AU)!==r._$AU&&i._$AP(l)}if(n!==s||a){let l=i._$AA;for(;l!==n;){let c=Wf(l).nextSibling;Wf(o).insertBefore(l,s),l=c}}}return i},mi=(t,e,i=t)=>(t._$AI(e,i),t),c9={},so=(t,e=c9)=>t._$AH=e,Uf=t=>t._$AH,pn=t=>{t._$AR(),t._$AA.remove()};var Xo=(t,e)=>{let i=t._$AN;if(i===void 0)return!1;for(let o of i)o._$AO?.(e,!1),Xo(o,e);return!0},hn=t=>{let e,i;do{if((e=t._$AM)===void 0)break;i=e._$AN,i.delete(t),t=e}while(i?.size===0)},Kf=t=>{for(let e;e=t._$AM;t=e){let i=e._$AN;if(i===void 0)e._$AN=i=new Set;else if(i.has(t))break;i.add(t),p9(e)}};function d9(t){this._$AN!==void 0?(hn(this),this._$AM=t,Kf(this)):this._$AM=t}function u9(t,e=!1,i=0){let o=this._$AH,s=this._$AN;if(s!==void 0&&s.size!==0)if(e)if(Array.isArray(o))for(let n=i;n<o.length;n++)Xo(o[n],!1),hn(o[n]);else o!=null&&(Xo(o,!1),hn(o));else Xo(this,t)}var p9=t=>{t.type==It.CHILD&&(t._$AP??=u9,t._$AQ??=d9)},fn=class extends Mt{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,i,o){super._$AT(e,i,o),Kf(this),this.isConnected=e._$AU}_$AO(e,i=!0){e!==this.isConnected&&(this.isConnected=e,e?this.reconnected?.():this.disconnected?.()),i&&(Xo(this,e),hn(this))}setValue(e){if(un(this._$Ct))this._$Ct._$AI(e,this);else{let i=[...this._$Ct._$AH];i[this._$Ci]=e,this._$Ct._$AI(i,this,0)}}disconnected(){}reconnected(){}};var ya=!1,$a=new ht.subtle.Watcher(async()=>{ya||(ya=!0,queueMicrotask(()=>{ya=!1;for(let t of $a.getPending())t.get();$a.watch()}))}),mn=class extends fn{_$S_(){var e,i;this._$Sm===void 0&&(this._$Sj=new ht.Computed(()=>{var o;let s=(o=this._$SW)===null||o===void 0?void 0:o.get();return this.setValue(s),s}),this._$Sm=(i=(e=this._$Sk)===null||e===void 0?void 0:e.h)!==null&&i!==void 0?i:$a,this._$Sm.watch(this._$Sj),ht.subtle.untrack(()=>{var o;return(o=this._$Sj)===null||o===void 0?void 0:o.get()}))}_$Sp(){this._$Sm!==void 0&&(this._$Sm.unwatch(this._$SW),this._$Sm=void 0)}render(e){return ht.subtle.untrack(()=>e.get())}update(e,[i]){var o,s;return(o=this._$Sk)!==null&&o!==void 0||(this._$Sk=(s=e.options)===null||s===void 0?void 0:s.host),i!==this._$SW&&this._$SW!==void 0&&this._$Sp(),this._$SW=i,this._$S_(),ht.subtle.untrack(()=>this._$SW.get())}disconnected(){this._$Sp()}reconnected(){this._$S_()}},wa=Rt(mn);qt();var ka=t=>(e,...i)=>t(e,...i.map(o=>o instanceof ht.State||o instanceof ht.Computed?wa(o):o)),h9=ka(v),f9=ka(xe);var IW=ht.State,RW=ht.Computed,Gf=(t,e)=>new ht.State(t,e),Zf=(t,e)=>new ht.Computed(t,e);var xa=["options","data","localize"];function Jf(){return"litIssuedWarnings"in globalThis||["localhost","127.0.0.1","[::1]"].includes(globalThis.location?.hostname??"")}var Yf=new WeakMap;function _e(t,e,i){if(!Jf())return;let o=Yf.get(t)??Yf.set(t,new Set).get(t);o.has(e)||(o.add(e),console.warn(i))}function m9(t,e){if(Jf())for(let i of xa){let o;try{o=t[i]}catch{continue}o===e&&_e(t.constructor,`member:${i}`,`<${t.localName}>: the public member "${i}" holds a module controller. The editor reads "${i}" as a declaration, so store the controller in a private field (#${i}).`)}}function g9(t,e,i){let o=new AbortController,s=new AbortController,n=new MutationObserver(()=>a()),r=()=>{n.disconnect(),s.abort()},a=()=>s.signal.aborted?!o.signal.aborted:e()?!0:(r(),o.abort(),!1);if(i?.aborted)r();else{for(let l=t;l;){n.observe(l,{attributes:!0});let c=l.getRootNode();l=c instanceof ShadowRoot?c.host:null}i?.addEventListener("abort",r,{once:!0,signal:s.signal}),a()}return{signal:o.signal,check:a}}var ue=class{constructor(e,i={}){this.host=e,this.#t=i.root??(()=>e.shadowRoot)}#t;#o=null;#e=new Set;#i=new Set;get root(){let e=this.#t();if(!e)throw new Error(`${this.constructor.name}: <${this.host.localName}> has no shadow root yet`);return e}get connected(){return this.#o!==null}connect(){this.#o||(this.#o=new AbortController,m9(this.host,this),this.onConnect())}disconnect(){let e=this.#o;e&&(this.#o=null,e.abort())}refresh(){if(this.#o){for(let e of[...this.#i])e.check();this.onRefresh()}}subscribe(e){return this.#e.add(e),()=>this.#e.delete(e)}onConnect(){}onRefresh(){}get signal(){if(!this.#o)throw new Error(`${this.constructor.name} is not connected`);return this.#o.signal}listen(e,i,o,s={}){e.addEventListener(i,o,{...s,signal:this.signal})}cleanup(e){this.signal.addEventListener("abort",e,{once:!0})}notify(){for(let e of[...this.#e])e()}whileAllowed(e,i){let o=i?AbortSignal.any([i,this.signal]):this.signal,s=g9(this.host,e,o);if(!o.aborted&&!s.signal.aborted){this.#i.add(s);let n=()=>this.#i.delete(s);o.addEventListener("abort",n,{once:!0}),s.signal.addEventListener("abort",n,{once:!0})}return s.signal}};O();qt();var Xf=(t,e,i)=>{let o=new Map;for(let s=e;s<=i;s++)o.set(t[s],s);return o},Qo=Rt(class extends Mt{constructor(t){if(super(t),t.type!==It.CHILD)throw Error("repeat() can only be used in text expressions")}dt(t,e,i){let o;i===void 0?i=e:e!==void 0&&(o=e);let s=[],n=[],r=0;for(let a of t)s[r]=o?o(a,r):r,n[r]=i(a,r),r++;return{values:n,keys:s}}render(t,e,i){return this.dt(t,e,i).values}update(t,[e,i,o]){let s=Uf(t),{values:n,keys:r}=this.dt(e,i,o);if(!Array.isArray(s))return this.ut=r,n;let a=this.ut??=[],l=[],c,u,d=0,p=s.length-1,m=0,b=n.length-1;for(;d<=p&&m<=b;)if(s[d]===null)d++;else if(s[p]===null)p--;else if(a[d]===r[m])l[m]=mi(s[d],n[m]),d++,m++;else if(a[p]===r[b])l[b]=mi(s[p],n[b]),p--,b--;else if(a[d]===r[b])l[b]=mi(s[d],n[b]),oo(t,l[b+1],s[d]),d++,b--;else if(a[p]===r[m])l[m]=mi(s[p],n[m]),oo(t,s[d],s[p]),p--,m++;else if(c===void 0&&(c=Xf(r,m,b),u=Xf(a,d,p)),c.has(a[d]))if(c.has(a[p])){let y=u.get(r[m]),x=y!==void 0?s[y]:null;if(x===null){let w=oo(t,s[d]);mi(w,n[m]),l[m]=w}else l[m]=mi(x,n[m]),oo(t,s[d],x),s[y]=null;m++}else pn(s[p]),p--;else pn(s[d]),d++;for(;m<=b;){let y=oo(t,l[b+1]);mi(y,n[m]),l[m++]=y}for(;d<=p;){let y=s[d++];y!==null&&pn(y)}return this.ut=r,so(t,l),wt}});var Aa={};f(Aa,{acceptsWidgetFile:()=>b9,formatWidgetDuration:()=>gn,isBooleanOption:()=>Ze,isNumberOption:()=>no,isRecord:()=>kt,isTemporalOption:()=>vn,localizedText:()=>Xr,parseWidgetDuration:()=>bn,readWidgetOption:()=>x9,validWidgetNumber:()=>yn,validWidgetOptionValue:()=>_9,widgetActionAvailable:()=>w9,widgetActionRows:()=>E9,widgetActionState:()=>$9,widgetControls:()=>Ea,widgetDeclarations:()=>sm,widgetMethod:()=>A9,widgetOptionAttribute:()=>em,widgetOptionAttributeValue:()=>k9,widgetOptionDeclaration:()=>es,widgetOptionGroupState:()=>v9,widgetOptionState:()=>om,widgetOptionType:()=>tm,widgetOptionTypes:()=>_a,widgetOptionValue:()=>Ge,widgetReferenceOption:()=>S9,widgetTreeLeaves:()=>ts});function gn(t){if(!Number.isFinite(t)||t<0)return"";let[e,i=""]=t.toFixed(3).split("."),o=Number(e),s=Math.floor(o/3600),n=Math.floor(o/60)%60,r=i.replace(/0+$/,"");return`${s?`${s}:${String(n).padStart(2,"0")}`:String(n)}:${String(o%60).padStart(2,"0")}${r?`.${r}`:""}`}function bn(t){let e=t.trim().split(":"),i=(n,r)=>(r===e.length-1?/^\d+(?:\.\d+)?$/:/^\d+$/).test(n);if(e.length>3||!e.every(i))return;let o=e.map(Number);if(o.slice(1).some(n=>n>=60))return;let s=o.reduce((n,r)=>n*60+r,0);return Number.isFinite(s)?s:void 0}var _a=["text","textarea","language","checkbox","switch","number","range","duration","date","datetime-local","email","password","tel","time","url","object","array","color","media","select","radio","segmented","tree","reference"],Ze=t=>t==="checkbox"||t==="switch",no=t=>t==="number"||t==="range"||t==="duration",vn=t=>t==="date"||t==="datetime-local"||t==="time";function b9(t,e){if(!e?.trim())return!0;let i=t.type.split(";",1)[0].trim().toLowerCase();return e.toLowerCase().split(",").some(o=>{let s=o.trim();return s.startsWith(".")?t.name.toLowerCase().endsWith(s):s.endsWith("/*")?i.startsWith(s.slice(0,-1)):!!i&&i===s})}var kt=t=>!!t&&typeof t=="object"&&!Array.isArray(t),bi=t=>typeof t=="number"&&Number.isFinite(t)?t:void 0,gi=t=>typeof t=="string"?t:void 0,Vt=(t,e)=>typeof t=="string"||kt(t)?Xr(t,e):void 0,Sa=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replaceAll(/[-_]+/g," ").replace(/^\w/,e=>e.toUpperCase());function tm(t){return _a.includes(t)?t:"text"}function em(t,e){return e.attribute===!1?null:typeof e.attribute=="string"?e.attribute:t.toLowerCase()}function Ge(t,e=0){return t==null||e>8?null:typeof t=="string"||typeof t=="boolean"?t:typeof t=="number"?Number.isFinite(t)?t:null:Array.isArray(t)?t.slice(0,1e3).map(i=>Ge(i,e+1)):kt(t)&&Object.getPrototypeOf(t)===Object.prototype||kt(t)&&Object.getPrototypeOf(t)===null?Object.fromEntries(Object.entries(t).slice(0,1e3).map(([i,o])=>[i,Ge(o,e+1)])):null}var Qf=t=>t!==void 0&&typeof t!="boolean",im=(t,e)=>{let i=Vt(t.disabled,e),o=Qf(t.hidden)||Qf(t.readOnly)||t.disabled!==void 0&&t.disabled!==!1;return{...bi(t.order)!==void 0?{order:t.order}:{},...t.hidden===!0?{hidden:!0}:{},...o?{disabled:i||!0}:{}}};function v9(t,e,i){let o=kt(e)?e:{};return{name:t,label:Vt(o.label,i)??Sa(t),...bi(o.order)!==void 0?{order:o.order}:{},...Vt(o.description,i)?{description:Vt(o.description,i)}:{},...typeof o.open=="boolean"?{open:o.open}:{}}}function y9(t,e){let i=new Set,o=1e3,s=(n,r=0)=>r>8?[]:n.slice(0,Math.max(0,o)).flatMap(a=>{if(o--<=0||!kt(a))return[];let l=Vt(a.label,e)??gi(a.value)??"Group",c=Vt(a.description,e),u={label:l,...c?{description:c}:{}};if(Array.isArray(a.children)){let d=s(a.children,r+1);return d.length?[{...u,children:d}]:[]}return typeof a.value!="string"||i.has(a.value)?[]:(i.add(a.value),[{...u,value:a.value}])});return s(t)}function ts(t){return t.flatMap(e=>e.children?ts(e.children):typeof e.value=="string"?[{value:e.value,label:e.label,...e.description?{description:e.description}:{}}]:[])}function om(t,e,i,o){let s=kt(e)?e:{},n=tm(s.type),r=n==="tree"?y9(Array.isArray(s.options)?s.options:[],o):void 0,a=r?ts(r):Array.isArray(s.options)?s.options.flatMap(c=>kt(c)&&typeof c.value=="string"?[{value:c.value,label:Vt(c.label,o)??c.value,...Vt(c.description,o)?{description:Vt(c.description,o)}:{}}]:[]):void 0,l={...im(s,o),name:t,type:n,label:Vt(s.label,o)??Sa(t),attribute:em(t,s),value:Ge(i),...Ze(n)&&s.attribute!==!1&&s.inverted===!0?{inverted:!0}:{},description:Vt(s.description,o),placeholder:Vt(s.placeholder,o),min:vn(n)?gi(s.min):bi(s.min),max:vn(n)?gi(s.max):bi(s.max),step:bi(s.step),pattern:gi(s.pattern),minlength:bi(s.minlength),maxlength:bi(s.maxlength),swatches:Array.isArray(s.swatches)?s.swatches.filter(c=>typeof c=="string"):void 0,media:n==="media"&&(s.media==="image"||s.media==="audio"||s.media==="video")?s.media:void 0,accept:n==="media"?gi(s.accept):void 0,multiple:n==="tree"||n==="select"&&s.multiple===!0||void 0,choices:a,tree:r,selector:n==="reference"?gi(s.selector):void 0,excludeSelf:n==="reference"&&typeof s.excludeSelf=="boolean"?s.excludeSelf:void 0,group:gi(s.group),unit:gi(s.unit),steps:no(n)&&Array.isArray(s.steps)?[...new Set(s.steps.filter(c=>bi(c)!==void 0))].sort((c,u)=>c-u):void 0,readOnly:s.readOnly===!0||void 0};return Object.fromEntries(Object.entries(l).filter(([,c])=>c!==void 0))}function $9(t,e,i){let o=kt(e)?e:{},s=Vt(o.description,i),n=Vt(o.confirm,i);return{name:t,label:Vt(o.label,i)??Sa(t),...s?{description:s}:{},...im(o,i),...typeof o.group=="string"?{group:o.group}:{},...typeof o.buttonGroup=="string"?{buttonGroup:o.buttonGroup}:{},...typeof o.icon=="string"?{icon:o.icon}:{},...o.intent==="default"||o.intent==="danger"?{intent:o.intent}:{},...n?.trim()?{confirm:n}:o.confirm!==void 0?{disabled:!0}:{},...o.type==="file"?{type:"file",...typeof o.accept=="string"?{accept:o.accept}:{},...o.multiple===!0?{multiple:!0}:{}}:{type:"button"}}}function w9(t,e){return!e.hidden&&!e.disabled&&e.name===t.name&&e.type===t.type&&e.confirm===t.confirm&&e.accept===t.accept&&e.multiple===t.multiple}function k9(t,e,i=!1,o=!1){return Ze(t)?e===!o?"":null:e===null||e===""?null:t==="object"||t==="array"||t==="tree"||t==="select"&&i?JSON.stringify(e):String(e)}function sm(t){try{let e=t.options;return kt(e)?e:{}}catch{return{}}}function Ea(t){let e=()=>Object.create(null),i=e(),o=e(),s=e(),n=e(),r=new Set,a=0;function l(c,u,d){if(!c||!kt(u)||"controls"in u)return;if(r.has(c)){delete i[c],delete o[c],delete s[c];return}if(r.add(c),u.permission===!0){if(!Ze(u.type)||u.inverted)return;let b=es(t,c,u);kt(b)&&b.attribute!==!1&&(s[c]=b);return}let p=u.type==="button"||u.type==="file";if(!p&&u.type!==void 0&&!_a.includes(u.type))return;let m=p?o:i;m[c]={...u,group:d,order:a++}}try{for(let[c,u]of Object.entries(sm(t)))if(kt(u)&&"controls"in u){if(!c||!kt(u.controls)||u.type!==void 0)continue;n[c]={open:u.open,label:u.label,description:u.description,order:a++};for(let[d,p]of Object.entries(u.controls))l(d,p,c)}else l(c,u);return{fields:i,buttons:o,permissions:s,groups:n}}catch{return{fields:e(),buttons:e(),permissions:e(),groups:e()}}}function es(t,e,i){if(!kt(i)||typeof i.attribute=="string"||i.attribute===!1)return i;let o;try{o=t.constructor.elementProperties}catch{return i}let s=o instanceof Map?o.get(e):void 0;return kt(s)?typeof s.attribute=="string"||s.attribute===!1?{...i,attribute:s.attribute}:s.state===!0?{...i,attribute:!1}:i:i}function nm(t,e){if(e.inverted&&e.attribute!==null)return!t.hasAttribute(e.attribute);try{let i=t[e.name];if(i!==void 0||e.attribute===null)return Ge(i);let o=t.getAttribute(e.attribute);return Ze(e.type)?o!==null:o===null?null:no(e.type)?Ge(Number(o)):e.type==="object"||e.type==="array"||e.multiple?Ge(JSON.parse(o)):o}catch{return null}}function x9(t,e,i,o){let s=es(t,e,i),n=om(e,s,null,o);return n.value=nm(t,n),n}function yn(t,e){if(typeof e!="number"||!Number.isFinite(e))return!1;let i=t.type==="range"&&!t.steps?.length,o=typeof t.min=="number"?t.min:i||t.type==="duration"?0:void 0,s=typeof t.max=="number"?t.max:i?100:void 0;if(o!==void 0&&e<o||s!==void 0&&e>s)return!1;if(t.steps?.length)return t.steps.includes(e);let n=t.step??(i?1:0),r=n>0?(e-(o??0))/n:0;return Math.abs(r-Math.round(r))<1e-7}function _9(t,e,i){if(e===null||e==="")return!0;if(Ze(t.type))return typeof e=="boolean";if(no(t.type))return yn(t,e);if(t.type==="reference")return typeof e=="string"&&!!t.choices?.some(o=>o.value===e);if(["select","tree","radio","segmented"].includes(t.type)){let o=t.type==="tree"?nm(i,t):null,s=n=>typeof n=="string"&&(t.type==="tree"?!!t.choices?.some(r=>r.value===n)||Array.isArray(o)&&o.includes(n):!t.choices?.length||t.choices.some(r=>r.value===n));return t.multiple?Array.isArray(e)&&e.every(s):s(e)}if(t.type==="array")return Array.isArray(e);if(t.type==="object")return kt(e);if(typeof e!="string"||t.minlength!==void 0&&e.length<t.minlength||t.maxlength!==void 0&&e.length>t.maxlength)return!1;if(vn(t.type)||t.type==="email"||t.type==="url"||t.pattern){let o=i.ownerDocument.createElement("input");return o.type=t.type,t.pattern&&(o.pattern=t.pattern),t.min!==void 0&&(o.min=String(t.min)),t.max!==void 0&&(o.max=String(t.max)),t.step!==void 0&&(o.step=String(t.step)),o.value=e,!!o.value&&o.checkValidity()}return!0}function S9(t,e,i,o,s=i){if(e.type!=="reference")return e;let n=new Map;s.querySelectorAll("[id]").forEach(r=>{r.id&&n.set(r.id,(n.get(r.id)??0)+1)});try{let r=Array.from(i.querySelectorAll(e.selector??"*")).flatMap(a=>{if(!o(a)||!a.id||n.get(a.id)!==1||e.excludeSelf!==!1&&a===t)return[];let l=a.getAttribute("aria-label")||a.getAttribute("title")||a.localName;return[{value:a.id,label:`${l} #${a.id}`}]});return{...e,choices:r,...typeof e.value=="string"&&e.value&&!r.some(a=>a.value===e.value)?{referenceMissing:!0}:{}}}catch{return{...e,choices:[],disabled:"Invalid reference selector"}}}function E9(t){let e=[];for(let i of t){let o=e.at(-1);i.buttonGroup&&o?.[0].buttonGroup===i.buttonGroup?o.push(i):e.push([i])}return e}function A9(t,e){try{let i=typeof e=="string"?t[e]:e;return typeof i=="function"?i:void 0}catch{return}}var rm=[{code:"en-US",name:"English (US)"},{code:"en-GB",name:"English (UK)"},{code:"en-CA",name:"English (Canada)"},{code:"en-AU",name:"English (Australia)"},{code:"en-IN",name:"English (India)"},{code:"fr",name:"French"},{code:"es",name:"Spanish"},{code:"de-DE",name:"German (Germany)"},{code:"de-AT",name:"German (Austria)"},{code:"de-CH",name:"German (Switzerland)"},{code:"pt-PT",name:"Portuguese (Portugal)"},{code:"pt-BR",name:"Portuguese (Brazil)"},{code:"ru",name:"Russian"},{code:"it",name:"Italian"},{code:"pl",name:"Polish"},{code:"zh-Hans",name:"Chinese (Simplified)"},{code:"zh-Hant",name:"Chinese (Traditional)"},{code:"hi",name:"Hindi"},{code:"ar",name:"Arabic"},{code:"bn",name:"Bangla"},{code:"ur",name:"Urdu"},{code:"id",name:"Indonesian"},{code:"fa",name:"Persian"},{code:"ja",name:"Japanese"},{code:"te",name:"Telugu"},{code:"tr",name:"Turkish"},{code:"vi",name:"Vietnamese"},{code:"ko",name:"Korean"},{code:"bg",name:"Bulgarian"},{code:"hr",name:"Croatian"},{code:"cs",name:"Czech"},{code:"da",name:"Danish"},{code:"nl",name:"Dutch"},{code:"et",name:"Estonian"},{code:"fi",name:"Finnish"},{code:"el",name:"Greek"},{code:"hu",name:"Hungarian"},{code:"ga",name:"Irish"},{code:"lv",name:"Latvian"},{code:"lt",name:"Lithuanian"},{code:"mt",name:"Maltese"},{code:"ro",name:"Romanian"},{code:"sk",name:"Slovak"},{code:"sl",name:"Slovenian"},{code:"sv",name:"Swedish"},{code:"nb",name:"Norwegian Bokmål"},{code:"nn",name:"Norwegian Nynorsk"},{code:"is",name:"Icelandic"},{code:"uk",name:"Ukrainian"},{code:"sr",name:"Serbian"},{code:"sq",name:"Albanian"},{code:"mk",name:"Macedonian"},{code:"bs",name:"Bosnian"},{code:"cnr",name:"Montenegrin"},{code:"lb",name:"Luxembourgish"},{code:"be",name:"Belarusian"},{code:"ca",name:"Catalan"},{code:"gl",name:"Galician"},{code:"ms",name:"Malay"},{code:"he",name:"Hebrew"}];var T9=new Intl.DisplayNames(["en"],{type:"language",fallback:"none"}),am=t=>t.toLocaleLowerCase("en").replaceAll(/[^\p{L}\p{N}]+/gu,"");function lm(t){try{return new Intl.Locale(t).language}catch{return""}}function C9(t){let e=new Intl.DisplayNames([t],{type:"language",fallback:"none"});return e.resolvedOptions().locale.split("-")[0]===t.split("-")[0]?e.of(t):void 0}var $n=[...rm].sort((t,e)=>t.name.localeCompare(e.name,"en",{sensitivity:"base"})).map(({code:t,name:e})=>{let i=C9(t),o=i&&am(i)!==am(e)&&!t.startsWith("en-")?`${e} (${i})`:e;return{value:t,label:o,description:t}}),z9=new Map($n.map(t=>[t.value,lm(t.value)]));function cm(t=globalThis.navigator?.languages??[]){let e=new Set(t.map(lm)),i=[],o=[];for(let s of $n)(e.has(z9.get(s.value))?i:o).push(s);return!i.length||!o.length?$n:[...i,{...o[0],dividerBefore:!0},...o.slice(1)]}function dm(t){let e=$n.find(i=>i.value.toLowerCase()===t.toLowerCase());if(e)return e.label;try{return T9.of(t)??t}catch{return t}}var M9=globalThis.HTMLElement??class{},Ta=class t extends M9{static observedAttributes=["label","value","placeholder","disabled"];#t;#o;#e;constructor(){super();let e=this.attachShadow({mode:"open",delegatesFocus:!0}),i=this.ownerDocument,o=i.createElement("style");o.textContent=`
      :host {display: inline-block; max-inline-size: 100%;}
      :host([hidden]) {display: none;}
      select {box-sizing: border-box; max-inline-size: 100%; font: inherit;}
    `,this.#t=i.createElement("select"),this.#t.setAttribute("part","control"),this.#o=i.createElement("option"),this.#o.value="",this.#e=i.createElement("option"),this.#t.append(this.#o);for(let{value:s,label:n}of cm(i.defaultView?.navigator.languages)){let r=i.createElement("option");r.value=s,r.textContent=n,this.#t.append(r)}this.#t.addEventListener("change",s=>{s.stopPropagation(),!this.disabled&&(this.value=this.#t.value,this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})))}),e.append(o,this.#t)}get label(){return this.getAttribute("label")??"Language"}set label(e){this.setAttribute("label",e)}get value(){return this.getAttribute("value")??""}set value(e){e?this.setAttribute("value",e):this.removeAttribute("value")}get placeholder(){return this.getAttribute("placeholder")??"Inherit language"}set placeholder(e){e===void 0?this.removeAttribute("placeholder"):this.setAttribute("placeholder",e)}get disabled(){return this.hasAttribute("disabled")}set disabled(e){this.toggleAttribute("disabled",e)}connectedCallback(){for(let e of t.observedAttributes){if(!Object.hasOwn(this,e))continue;let i=Reflect.get(this,e);Reflect.deleteProperty(this,e),Reflect.set(this,e,i)}this.#t.setAttribute("aria-label",this.label),this.#t.disabled=this.disabled,this.#o.textContent=this.placeholder,this.#i()}attributeChangedCallback(e,i,o){i!==o&&(e==="value"?this.#i():e==="label"?this.#t.setAttribute("aria-label",this.label):e==="disabled"?this.#t.disabled=this.disabled:e==="placeholder"&&(this.#o.textContent=this.placeholder))}#i(){let e=this.value,i=e.toLowerCase(),o=Array.from(this.#t.options).find(s=>s!==this.#e&&s.value.toLowerCase()===i)?.value;e&&!o?(this.#e.value=e,this.#e.textContent=dm(e),this.#o.after(this.#e)):this.#e.remove(),this.#t.value=o??e}};function um(){let t=globalThis.customElements;t&&!t.get("ww-language-picker")&&t.define("ww-language-picker",Ta)}O();var Ca=P`
  .widget-options {
    display: grid;
    gap: 0.45rem;
    min-width: 12rem;
  }

  .widget-options .widget-option-field :is(input:not([type="checkbox"], [type="radio"], [type="range"]), textarea) {
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    padding: .2rem;
    border: var(--editor-control-border-width, .5px) solid #c5ccd5;
    border-radius: 4px;
    color: #2f3742;
    background: transparent;
    font: inherit;
    font-size: .68rem;
  }
  .widget-options .widget-option-field input:not([type="checkbox"], [type="radio"], [type="range"]) {
    height: 1.7rem;
    min-height: 1.7rem;
  }
  .widget-options .widget-option-field :is(input, textarea):focus-visible {
    border-color: #c5ccd5;
    outline: 2px solid #b9d7f5;
    outline-offset: 0;
  }
  .widget-options .widget-option-field :is(input, textarea):invalid {border-color: #c2413a;}
  .widget-options :is(input, textarea):disabled {opacity: .55; cursor: default;}
  .widget-options input:is([type="checkbox"], [type="radio"]) {accent-color: #3977c7;}
  .widget-options input.editor-switch {--switch-width: 1.9rem; --switch-height: 1.05rem;}

  .develop-field.widget-option-checkbox {
    flex-direction: row;
    align-items: center;
    gap: 0.35rem;
  }

  .widget-option-group, .widget-option-group-fields {
    display: grid;
    gap: 0.45rem;
    min-width: 0;
  }

  .widget-option-group {
    border-top: 1px solid #dce3ec;
    padding-top: 0.45rem;
    font-size: 0.7rem;
    color: #526b86;
  }

  .widget-option-group > details > summary { cursor: pointer; font-weight: 600; }
  .widget-option-group > details[open] > summary { margin-bottom: 0.45rem; }
  .widget-option-group p { margin: 0; }
  .widget-option-value { display: flex; align-items: center; gap: 0.35rem; min-width: 0; }
  .widget-option-value > style-combobox {flex: 1; min-width: 0;}
  .widget-option-value > ribbon-combobox {flex: 0 0 auto;}
  .widget-option-value:has(> .widget-option-unit):not(:has(input[type="range"])) {gap: 0;}
  .widget-option-value:has(> .widget-option-unit) > input {border-top-right-radius: 0; border-bottom-right-radius: 0;}
  .widget-option-value > .widget-option-unit {display: flex; align-items: center; align-self: stretch; padding: 0 .3rem; border: var(--editor-control-border-width, .5px) solid #c5ccd5; border-left: 0; border-radius: 0 4px 4px 0; font-size: .55rem;}
  .widget-option-value:has(input[type="range"]) > .widget-option-unit {border: 0; padding: 0;}
  .widget-option-value input[type="range"] {width: 100%; min-width: 0; height: 1.2rem; min-height: 0; padding: 0; border: 0; box-shadow: none; background: transparent; accent-color: #3977c7;}
  .widget-option-value > input, .widget-option-value > select, .widget-option-value > textarea, .widget-option-media { flex: 1; min-width: 0; }
  .widget-option-media { display: flex; align-items: center; gap: 0.25rem; }
  .widget-option-media > input { flex: 1; min-width: 0; }
  .widget-option-media > button { flex: 0 0 auto; min-height: 1.7rem; padding: 0 .45rem; border: var(--editor-control-border-width, .5px) solid #c5ccd5; border-radius: 4px; background: #f8fafc; color: #2f3742; font: inherit; font-size: .68rem; cursor: pointer; }
  .widget-option-media > button:disabled { opacity: .55; cursor: default; }
  .widget-option-value output, .widget-option-unit { flex: 0 0 auto; }
  .widget-option-field > .develop-field-help { grid-column: 1 / -1; }
  .widget-option-tree { min-width: 0; overflow-wrap: anywhere; }
  .widget-option-tree ul { list-style: none; padding: 0; padding-inline-start: 0.8rem; margin: 0.25rem 0 0; }
  .widget-option-tree li { margin: 0.25rem 0; }
  .widget-option-tree label { display: inline-flex; align-items: flex-start; gap: 0.3rem; max-width: 100%; }
  .widget-option-tree input { flex: 0 0 auto; margin: .05rem 0 0; }
  .widget-option-tree :is(summary, li > label) { box-sizing: border-box; padding-inline-start: 0.8rem; }
  .widget-option-tree summary {cursor: pointer; list-style-position: outside;}
  .widget-option-tree summary > label {vertical-align: top;}
  .widget-option-unit { color: #526b86; font-size: 0.65rem; }
  .widget-option-radios { display: grid; gap: 0.3rem; }
  .widget-option-radios label { display: flex; align-items: center; gap: 0.3rem; }
  .widget-option-segmented button {min-height: 1.7rem; padding: .15rem .2rem; font: .68rem/1.2 system-ui, sans-serif; overflow-wrap: anywhere;}
  .widget-option-segmented button:disabled {opacity: .55; cursor: default;}
  .widget-action-item { display: grid; gap: 0.2rem; min-width: 0; }
  .widget-action-error { color: #b0342c; font-size: 0.65rem; overflow-wrap: anywhere; }
  .widget-action[data-intent="danger"] {--ribbon-control-color: #a72c25;}
  .widget-actions {display: grid; gap: .3rem; min-width: 0;}
  .choice-group.widget-action-group {
    display: flex;
    flex-wrap: wrap;
    background: #c5ccd5;
    --widget-action-border-width: 0;
    --widget-action-border-radius: 0;
  }
  .widget-action-group > .widget-action-item {flex: 1 1 5rem; background: #f7f7f7;}
  .widget-action-group > .widget-action-item > :is(.develop-field-help, .widget-action-error) {padding: 0 .3rem .2rem;}

`;function O9(t,e){if(Ze(t.type))return e.checked;if(t.type==="select"&&t.multiple)return Array.from(e.selectedOptions,i=>i.value);if(no(t.type)){if(!e.value.trim())return null;let i=t.type==="duration"?bn(e.value):e.valueAsNumber;if(!yn(t,i)){e.setCustomValidity(t.steps?.length?`Choose one of ${t.steps.join(", ")}`:"Enter a duration in seconds, m:ss, or h:mm:ss within the allowed range and step"),e.reportValidity();return}return i}if(t.type==="object"||t.type==="array"){if(!e.value.trim())return null;try{let i=Ge(JSON.parse(e.value));if(t.type==="array"?Array.isArray(i):kt(i))return i;e.setCustomValidity(`Enter a JSON ${t.type}`)}catch{e.setCustomValidity("Enter valid JSON")}e.reportValidity();return}return e.value}function pm(t,e,i="",o){if(t.hidden)return M;let s=!!(t.disabled||t.readOnly),n=m=>{s||e(t.name,m)},r=m=>{if(s)return;let b=m.currentTarget;if("setCustomValidity"in b&&b.setCustomValidity(""),"checkValidity"in b&&!b.checkValidity()){b.reportValidity();return}let y=O9(t,b);y!==void 0&&n(y)},a=typeof t.disabled=="string"?t.disabled:void 0,l=v`${t.description?v`<span class="develop-field-help">${t.description}</span>`:M}
    ${a?v`<span class="develop-field-help">${a}</span>`:M}`,c=t.unit?v`<span class="widget-option-unit">${t.unit}</span>`:M,u=o?.label??v`<span class="develop-field-label" id=${`widget-${i}${t.name}`}>${t.label}</span>`;if(Ze(t.type))return v`
    <label class="develop-field widget-option-checkbox" title=${a??t.description??""}>
      <input type="checkbox" class=${t.type==="switch"?"editor-switch":M} role=${t.type==="switch"?"switch":M}
        .checked=${t.value===!0} ?disabled=${s} @change=${r} />
      <span class="develop-field-label">${t.label}</span>${c}
    </label>${l}
  `;let d=t.value===null?"":typeof t.value=="object"?JSON.stringify(t.value,void 0,2):String(t.value);if(t.type==="tree"){let m=new Set(Array.isArray(t.value)?t.value.filter(w=>typeof w=="string"):[]),b=(w,k)=>{let T=new Set(m);for(let A of w)k?T.add(A):T.delete(A);n([...T])},y=(w,k,T)=>{let A=ts(w).map(E=>E.value),S=A.filter(E=>m.has(E)).length;return v`<label><input type="checkbox" data-tree-group=${T??M} ?data-tree-select-all=${T===void 0}
        .checked=${A.length>0&&S===A.length} .indeterminate=${S>0&&S<A.length}
        ?disabled=${s||!A.length} @click=${E=>E.stopPropagation()}
        @change=${E=>b(A,E.currentTarget.checked)} />${k}</label>`},x=w=>v`<ul>${w.map(k=>v`<li>
      ${k.children?v`<details><summary>${y(k.children,k.label,k.label)}</summary>
        ${x(k.children)}</details>`:v`<label title=${k.description??""}>
        <input type="checkbox" data-value=${k.value} .checked=${m.has(k.value)} ?disabled=${s}
          @change=${T=>b([k.value],T.currentTarget.checked)} />${k.label}</label>`}
    </li>`)}</ul>`;return v`<div class="develop-field widget-option-field">${u}
      <div class="widget-option-tree" role="group" aria-label=${t.label}>
        ${y(t.tree??[],"Select all")}${x(t.tree??[])}
      </div>${l}</div>`}if(t.type==="radio"||t.type==="segmented"){let m=`widget-${i}${t.name}`;return v`<div class="develop-field widget-option-field">
      ${u}
      <div class=${t.type==="segmented"?"choice-group widget-option-segmented":"widget-option-radios"}
        style=${t.type==="segmented"?`--choice-columns: ${Math.max(1,Math.min(4,t.choices?.length??1))}`:M}
        role="group" aria-labelledby=${m}>
        ${(t.choices??[]).map(b=>t.type==="radio"?v`
          <label><input type="radio" name=${m} value=${b.value} .checked=${t.value===b.value}
            ?disabled=${s} @change=${()=>n(b.value)} />${b.label}</label>`:v`
          <button type="button" aria-pressed=${t.value===b.value} title=${b.description??b.label}
            ?disabled=${s} @click=${()=>n(b.value)}>${b.label}</button>`)}
      </div>${c}${l}
    </div>`}let p;if(t.type==="duration")p=v`<input type="text" data-duration aria-label=${t.label} inputmode="decimal" .value=${typeof t.value=="number"?gn(t.value):""}
      placeholder=${t.placeholder??"m:ss"} min=${t.min??0} max=${t.max??M} step=${t.step??M}
      ?disabled=${t.disabled} ?readonly=${t.readOnly} @change=${r} />`;else if(t.type==="reference"||t.type==="select"){let m=t.choices??[],b=!!(d&&!m.some(y=>y.value===d));p=o?v`<style-combobox .label=${t.label} .editable=${!1} .disabled=${s}
      .multiple=${!!t.multiple} .values=${Array.isArray(t.value)?t.value.map(String):[]}
      .value=${d} .placeholder=${t.placeholder??"Default"}
      .options=${[...t.multiple?[]:[{value:"",label:"Default"}],...!t.multiple&&b?[{value:d,label:t.type==="reference"?`Missing reference: #${d}`:d,disabled:t.type==="reference"}]:[],...m]}
      @combobox-change=${y=>{if(y.stopPropagation(),t.type==="reference"&&y.detail.value&&!m.some(w=>w.value===y.detail.value))return;let x=y.detail.values??[];t.multiple?n(m.length?x.filter(w=>m.some(k=>k.value===w)):x):n(y.detail.value||null)}}></style-combobox>`:v`<select aria-label=${t.label} ?multiple=${t.multiple} ?disabled=${s} @change=${r}>
      ${t.multiple?M:v`<option value="" .selected=${!d}>${t.placeholder??"Default"}</option>`}
      ${!t.multiple&&b?v`<option .value=${d} .selected=${!0} ?disabled=${t.type==="reference"}>${t.type==="reference"?`Missing reference: #${d}`:d}</option>`:M}
      ${m.map(y=>v`<option .value=${y.value}
        .selected=${Array.isArray(t.value)?t.value.includes(y.value):y.value===d}>${y.label}</option>`)}
    </select>`}else if(t.type==="range"){let m=[...new Set(t.steps??[])].sort((x,w)=>x-w).filter(x=>(t.min===void 0||x>=Number(t.min))&&(t.max===void 0||x<=Number(t.max))),b=m.length>0,y=typeof t.value=="number"?t.value:Number(t.min??m[0]??0);p=v`<input type="range" aria-label=${t.label} min=${b?0:t.min??0} max=${b?m.length-1:t.max??100}
      step=${b?1:t.step??1} .value=${String(b?Math.max(0,m.indexOf(y)):y)}
      aria-valuetext=${`${d}${t.unit?` ${t.unit}`:""}`} ?disabled=${s}
      @input=${x=>{let w=x.currentTarget;n(b?m[Number(w.value)]:Number(w.value))}} /><output>${d}</output>`}else t.type==="color"?p=o?v`<ribbon-combobox variant="color" .name=${`widget-${i}${t.name}`} .label=${t.label}
      .value=${o.safeColor(d)} .swatches=${t.swatches??[]} .disabled=${s}
      @ribbon-combobox-change=${m=>{m.stopPropagation(),n(m.detail.value||null)}}></ribbon-combobox>`:v`<input type="color" aria-label=${t.label} .value=${d}
      ?disabled=${s} @change=${r} />
      ${t.swatches?.length?v`<select aria-label=${`${t.label} presets`} ?disabled=${s} @change=${r}>
        <option value="" .selected=${!t.swatches.includes(d)}>Custom</option>
        ${t.swatches.map(m=>v`<option .value=${m} .selected=${m===d}>${m}</option>`)}
      </select>`:M}`:t.type==="media"?p=v`<div class="widget-option-media">
      <input type="url" aria-label=${t.label} .value=${d} placeholder=${t.placeholder??"https://…"}
        ?disabled=${t.disabled} ?readonly=${t.readOnly} @change=${r} />
      <button type="button" class="widget-option-media-pick" ?disabled=${s}
        @click=${async m=>{let b=m.currentTarget,y=o?.pickMedia?await o.pickMedia(t):await qs(b,{media:t.media,accept:t.accept});y!==null&&!s&&n(y)}}>Choose…</button>
      ${d&&!s?v`<button type="button" class="widget-option-media-clear" @click=${()=>n(null)}>Clear</button>`:M}
    </div>`:t.type==="object"||t.type==="array"?p=v`<textarea data-json aria-label=${t.label} spellcheck="false" .value=${d} placeholder=${t.placeholder??""}
      ?disabled=${t.disabled} ?readonly=${t.readOnly} @change=${r}></textarea>`:t.type==="language"?(um(),p=v`<ww-language-picker .label=${t.label} .value=${d} .placeholder=${t.placeholder} .disabled=${s}
      @change=${m=>n(m.currentTarget.value||null)}></ww-language-picker>`):t.type==="textarea"?p=v`<textarea aria-label=${t.label} .value=${d} placeholder=${t.placeholder??""}
      ?disabled=${t.disabled} ?readonly=${t.readOnly}
      minlength=${t.minlength??M} maxlength=${t.maxlength??M} @change=${r}></textarea>`:p=v`<input type=${t.type} aria-label=${t.label} .value=${d} placeholder=${t.placeholder??""}
      ?disabled=${t.disabled} ?readonly=${t.readOnly}
      min=${t.min??M} max=${t.max??M} step=${t.steps?.length?"any":t.step??(t.type==="number"?"any":M)}
      pattern=${t.pattern??M} minlength=${t.minlength??M} maxlength=${t.maxlength??M}
      @change=${r} />`;return v`<div class="develop-field widget-option-field">${u}
    <span class="widget-option-value">${p}${c}</span>${l}</div>`}function hm(t,e,i,o,s){let n=(c,u)=>(c.order??1/0)-(u.order??1/0),r=new Map(i.map(c=>[c.name,{...c,items:[]}])),a=[];for(let c of[...t,...e].sort(n)){if(c.hidden)continue;let u=c.group?r.get(c.group):void 0;u?u.items.push(c):a.push(c)}for(let c of r.values())c.items.length&&a.push(c);if(!a.length)return M;a.sort(n);function l(c){let u=[];for(let d of c)if("attribute"in d||"items"in d)u.push(d);else{let p=u.at(-1);Array.isArray(p)?p.push(d):u.push([d])}return Qo(u,d=>Array.isArray(d)?"buttons:"+d[0].name:("attribute"in d?"field:":"group:")+d.name,d=>{if(Array.isArray(d))return s(d);if("attribute"in d)return o(d);let p=v`
        ${d.description?v`<p class="develop-field-help">${d.description}</p>`:M}
        <div class="widget-option-group-fields">${l(d.items)}</div>`;return v`<section class="widget-option-group" data-group=${d.name}>
        ${d.open===void 0?v`<strong>${d.label}</strong>${p}`:v`<details .open=${d.open}><summary>${d.label}</summary>${p}</details>`}
      </section>`})}return v`<div class="widget-options">${l(a)}</div>`}var bm=Object.defineProperty,P9=Object.getOwnPropertyDescriptor,N9=Object.getOwnPropertyNames,L9=Object.prototype.hasOwnProperty,I9=(t,e)=>{for(var i in e)bm(t,i,{get:e[i],enumerable:!0})},fm=(t,e,i,o)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of N9(e))!L9.call(t,s)&&s!==i&&bm(t,s,{get:()=>e[s],enumerable:!(o=P9(e,s))||o.enumerable});return t},vm=(t,e,i)=>(fm(t,e,"default"),i&&fm(i,e,"default")),ym={};I9(ym,{LitElementWw:()=>Se,effectAccepts:()=>ud,hasShape:()=>dd,isBoolean:()=>Ur,isDataBlockType:()=>Ws,isNumber:()=>Ho,isSeries:()=>Kr,isString:()=>Bo,isTable:()=>Gr,renderWidgetOptionField:()=>pm,renderWidgetOptions:()=>hm,requestMedia:()=>qs,widgetInternals:()=>pd,widgetOptionControlStyles:()=>Ca,withStatePreservingMoves:()=>fd});var $m={};vm($m,Aa);vm(ym,$m);var mm=new WeakMap,gm=new WeakMap;function R9(t){let e=t.ownerDocument.defaultView?.location;if(!("litIssuedWarnings"in globalThis)&&!["localhost","127.0.0.1","[::1]"].includes(e?.hostname??""))return;let i=t.constructor,o=gm.get(i);o||gm.set(i,o=new Set);let s=t,n=r=>{if(!r||typeof r!="object")return!1;let a=Object.getPrototypeOf(r);return a===Object.prototype||a===null};for(let r of xa){if(o.has(r))continue;let a;try{let l=s[r];a=r==="data"?!Object.hasOwn(t,r):l===void 0||(r==="localize"?typeof l?.getLocale=="function"&&typeof l?.setLocale=="function":n(l)&&Object.values(l).every(n))}catch{a=!1}a||(o.add(r),console.warn(`<${t.localName}> uses "${r}" for a value that conflicts with the WebWriter widget API.`))}}var Se=class extends va(de){static scopedElements={};static dataType=void 0;localize;get registry(){let t=this.constructor,e=mm.get(t);if(!e){e=window.customElements;for(let[i,o]of Object.entries(t.scopedElements))e.get(i)!==o&&e.define(i,o);mm.set(t,e)}return e}createRenderRoot(){let t=this.constructor,e=this.registry,i=this.shadowRoot??this.attachShadow({...t.shadowRootOptions,customElementRegistry:e});Ys(i,t.elementStyles),this.renderOptions.renderBefore??=i.firstChild;let o=i.customElementRegistry;return this.renderOptions.creationScope={importNode:(s,n)=>this.ownerDocument.importNode(s,{customElementRegistry:o,selfOnly:!n})},i}get editable(){return this.isContentEditable}get lang(){return Wo(this)}set lang(t){t==null?this.removeAttribute("lang"):this.setAttribute("lang",t)}static get observedAttributes(){return[...new Set([...super.observedAttributes,...Zr])]}attributeChangedCallback(t,e,i){super.attributeChangedCallback(t,e,i),this.#t.attributeChanged(t,e,i)}#t=new hd(this,{language:()=>this.lang,editable:()=>this.editable,update:(t,e)=>{if(t==="editable"||t==="data"||t==="lang"?this.requestUpdate(t,e):this.requestUpdate(),t==="lang"&&this.isConnected&&this.localize){let i=o=>{this.dispatchEvent(new CustomEvent("localizationerror",{detail:{error:o}})),this.requestUpdate()};try{Promise.resolve(this.localize.setLocale(this.lang)).then(()=>this.requestUpdate(),i)}catch(o){i(o)}}}});get widgetRuntime(){return this.#t}get data(){return this.#t.data}set data(t){this.setData(this.dataType??"text/plain",t??"")}get dataType(){return this.#t.dataType}get dataReady(){return this.#t.dataReady}setData(t,e,i={}){this.#t.setData(t,e,i)}#o=()=>this.requestUpdate();connectedCallback(){super.connectedCallback(),R9(this),this.renderRoot.addEventListener("slotchange",this.#o),this.#t.connect()}disconnectedCallback(){this.#t.disconnect(),this.renderRoot?.removeEventListener("slotchange",this.#o),super.disconnectedCallback()}};var wn={x:0,y:0,k:1},oe=(t,e)=>({x:t.x+e.x*t.k,y:t.y+e.y*t.k}),Ee=(t,e)=>({x:(e.x-t.x)/t.k,y:(e.y-t.y)/t.k}),wm=(t,e)=>({x:t.x+e.x*t.k,y:t.y+e.y*t.k,k:t.k*e.k}),zi=(t,e)=>e>0?Math.round(t/e)*e:t;function Mi(t,e=!1){return t.map((i,o)=>`${o?"L":"M"}${i.x} ${i.y}`).join("")+(e&&t.length?"Z":"")}var Pa=(t,e)=>({type:"poly",points:[t,e]});function km(t,e,i,o,s){if(i==="step")return{type:"poly",points:o.y!==0?[t,{x:t.x,y:(t.y+e.y)/2},{x:e.x,y:(t.y+e.y)/2},e]:[t,{x:(t.x+e.x)/2,y:t.y},{x:(t.x+e.x)/2,y:e.y},e]};if(i==="curve"){let n=Math.max(24,Math.hypot(e.x-t.x,e.y-t.y)*.4);return{type:"cubic",a:t,c1:{x:t.x+o.x*n,y:t.y+o.y*n},c2:{x:e.x+s.x*n,y:e.y+s.y*n},b:e}}return Pa(t,e)}var Na=(t,e,i)=>({x:t.x+(e.x-t.x)*i,y:t.y+(e.y-t.y)*i}),ao=(t,e)=>Math.hypot(t.x-e.x,t.y-e.y),xm=t=>{let e=Math.hypot(t.x,t.y);return e?{x:t.x/e,y:t.y/e}:{x:0,y:0}},lo=t=>t.type==="poly"?t.points[0]:t.a,co=t=>t.type==="poly"?t.points[t.points.length-1]:t.b;function _m(t){return t.type==="poly"?Mi(t.points):t.type==="quad"?`M${t.a.x} ${t.a.y}Q${t.c.x} ${t.c.y} ${t.b.x} ${t.b.y}`:`M${t.a.x} ${t.a.y}C${t.c1.x} ${t.c1.y} ${t.c2.x} ${t.c2.y} ${t.b.x} ${t.b.y}`}function Sm(t,e){let i=1-e;return t.type==="quad"?{x:i*i*t.a.x+2*i*e*t.c.x+e*e*t.b.x,y:i*i*t.a.y+2*i*e*t.c.y+e*e*t.b.y}:{x:i*i*i*t.a.x+3*i*i*e*t.c1.x+3*i*e*e*t.c2.x+e*e*e*t.b.x,y:i*i*i*t.a.y+3*i*i*e*t.c1.y+3*i*e*e*t.c2.y+e*e*e*t.b.y}}function za(t,e){if(t.length===1)return t[0];let i=t.slice(1).map((s,n)=>ao(t[n],s)),o=i.reduce((s,n)=>s+n,0)*Math.min(1,Math.max(0,e));for(let s=0;s<i.length;s++){if(o<=i[s]||s===i.length-1)return Na(t[s],t[s+1],i[s]?Math.min(1,o/i[s]):0);o-=i[s]}return t[t.length-1]}function ro(t,e){return t.type==="poly"?za(t.points,e):Sm(t,e)}function La(t,e=16){if(t.type==="poly")return t.points;let i=[];for(let o=0;o<=e;o++)i.push(Sm(t,o/e));return i}function is(t,e,i){if(e<=0&&i>=1)return t;if(t.type==="poly"){let a=t.points.slice(1).map((m,b)=>ao(t.points[b],m)),l=a.reduce((m,b)=>m+b,0),[c,u]=[e*l,i*l],d=[za(t.points,e)],p=0;for(let m=0;m<a.length;m++)p+=a[m],p>c+1e-9&&p<u-1e-9&&d.push(t.points[m+1]);return d.push(za(t.points,i)),{type:"poly",points:d}}let o=(a,l)=>{let c=[a[0]],u=[a[a.length-1]],d=a;for(;d.length>1;)d=d.slice(1).map((p,m)=>Na(d[m],p,l)),c.push(d[0]),u.unshift(d[d.length-1]);return[c,u]},s=t.type==="quad"?[t.a,t.c,t.b]:[t.a,t.c1,t.c2,t.b],n=i<1?o(s,i)[0]:s,r=e>0?o(n,e/i)[1]:n;return r.length===3?{type:"quad",a:r[0],c:r[1],b:r[2]}:{type:"cubic",a:r[0],c1:r[1],c2:r[2],b:r[3]}}var Bt=64;function Em(t,e,i){let o=0,s=1;if(e){let n=0;for(;n<=Bt&&e(ro(t,n/Bt));)n++;if(n>Bt)return null;if(n>0){let[r,a]=[(n-1)/Bt,n/Bt];for(let l=0;l<24;l++){let c=(r+a)/2;e(ro(t,c))?r=c:a=c}o=a}}if(i){let n=Bt;for(;n>=0&&i(ro(t,n/Bt));)n--;if(n<0)return null;if(n<Bt){let[r,a]=[(n+1)/Bt,n/Bt];for(let l=0;l<24;l++){let c=(r+a)/2;i(ro(t,c))?r=c:a=c}s=a}}return o<s?is(t,o,s):null}function Am(t,e){return Cm(t,e,!1)}function Tm(t,e){return Cm(t,e,!0)}function Cm(t,e,i){if(e<=0)return t;let o=i?lo(t):co(t),s=1;for(;s<=Bt&&ao(ro(t,i?s/Bt:1-s/Bt),o)<e;)s++;let n=.9;if(s>Bt)return i?is(t,n,1):is(t,0,1-n);let[r,a]=[(s-1)/Bt,s/Bt];for(let c=0;c<24;c++){let u=(r+a)/2;ao(ro(t,i?u:1-u),o)<e?r=u:a=u}let l=Math.min(n,a);return i?is(t,l,1):is(t,0,1-l)}function D9(t,e){if(t.length<2)return{at:t[0]??{x:0,y:0},direction:{x:1,y:0}};let i=Math.max(0,e);for(let o=0;o<t.length-1;o++){let s=ao(t[o],t[o+1]);if(i<=s||o===t.length-2){let n=s?Math.min(1,i/s):0,r=s?xm({x:t[o+1].x-t[o].x,y:t[o+1].y-t[o].y}):{x:1,y:0};return{at:Na(t[o],t[o+1],n),direction:r}}i-=s}return{at:t[t.length-1],direction:{x:1,y:0}}}var j9=t=>t.slice(1).reduce((e,i,o)=>e+ao(t[o],i),0);function Oi(t,e){let[i,o]=[t.width/2,t.height/2],[s,n]=[Math.abs(e.x-(t.x+i)),Math.abs(e.y-(t.y+o))];if(t.kind==="circle")return Math.hypot(s,n)<=Math.min(i,o);if(t.kind==="ellipse")return i>0&&o>0&&(s/i)**2+(n/o)**2<=1;if(s>i||n>o)return!1;let r=t.kind==="rounded"?Math.min(t.radius,i,o):0;return r<=0||s<=i-r||n<=o-r?!0:Math.hypot(s-(i-r),n-(o-r))<=r}function kn(t,e){let i={x:t.x+t.width/2,y:t.y+t.height/2},[o,s]=[0,t.width+t.height+1];for(let n=0;n<32;n++){let r=(o+s)/2;Oi(t,{x:i.x+e.x*r,y:i.y+e.y*r})?o=r:s=r}return{x:i.x+e.x*o,y:i.y+e.y*o}}var os=t=>Math.abs(t.x)>=Math.abs(t.y)?{x:Math.sign(t.x)||1,y:0}:{x:0,y:Math.sign(t.y)};function zm(t,e,i){let[o,s]=[e.x-t.x,e.y-t.y];return{x:(t.x+e.x)/2+s*i,y:(t.y+e.y)/2-o*i}}var F9=40;function Mm(t,e,i,o){let s=(i-90)*Math.PI/180,n=F9*Math.PI/180,r=o/(.75*Math.cos(n)),a=u=>({x:Math.cos(s+u)*r,y:Math.sin(s+u)*r}),[l,c]=[a(-n),a(n)];return{type:"cubic",a:t,c1:{x:t.x+l.x,y:t.y+l.y},c2:{x:e.x+c.x,y:e.y+c.y},b:e}}function Ma(t,e,i){let[o,s]=[Math.min(t.x,e.x),Math.max(t.x,e.x)],[n,r]=[Math.min(t.y,e.y),Math.max(t.y,e.y)];return s>i.x&&o<i.x+i.width&&r>i.y&&n<i.y+i.height}function Om(t,e,i,o,s,n){let r=e.x!==0?!0:e.y!==0?!1:Math.abs(i.x-t.x)>=Math.abs(i.y-t.y),a=C=>r?C:{x:C.y,y:C.x},[l,c]=[a(t),a(i)],[u,d]=[r?e.x:e.y,r?o.x:o.y],p=C=>r?C:{x:C.y,y:C.x,width:C.height,height:C.width},m=s.map(p),b=(l.x+c.x)/2,y=C=>[l,{x:C,y:l.y},{x:C,y:c.y},c],x=C=>C.slice(1).every((R,D)=>m.every(nt=>!Ma(C[D],R,{x:nt.x-n/2,y:nt.y-n/2,width:nt.width+n,height:nt.height+n}))),k=[b,...m.flatMap(C=>[C.x-n,C.x+C.width+n])].filter(C=>(u===0||(C-l.x)*u>=0)&&(d===0||(C-c.x)*d>=0)).sort((C,R)=>Math.abs(C-b)-Math.abs(R-b)).find(C=>x(y(C)));if(k!==void 0)return Oa(y(k)).map(a);let T=(C,R)=>n*(C||Math.sign(R)||1),[A,S]=[l.x+T(u,c.x-l.x),c.x+T(d,l.x-c.x)],E=C=>[l,{x:A,y:l.y},{x:A,y:C},{x:S,y:C},{x:S,y:c.y},c],I=m.flatMap(C=>[C.y-n,C.y+C.height+n]).sort((C,R)=>Math.abs(C-(l.y+c.y)/2)-Math.abs(R-(l.y+c.y)/2)).find(C=>x(E(C)));return Oa(I===void 0?y(b):E(I)).map(a)}var Oa=t=>t.filter((i,o,s)=>o===0||i.x!==s[o-1].x||i.y!==s[o-1].y).filter((i,o,s)=>o===0||o===s.length-1||!(i.x===s[o-1].x&&i.x===s[o+1].x||i.y===s[o-1].y&&i.y===s[o+1].y));function Pm(t,e,i,o,s,n,r=[]){n=Math.max(1,n);let a=s.map(z=>({x:z.x-n,y:z.y-n,width:z.width+2*n,height:z.height+2*n})),l=(z,j)=>j.x>z.x&&j.x<z.x+z.width&&j.y>z.y&&j.y<z.y+z.height,c=(z,j)=>z.x||z.y?os(z):os(j);e=c(e,{x:i.x-t.x,y:i.y-t.y}),o=c(o,{x:t.x-i.x,y:t.y-i.y});let u=(z,j)=>{let G=n,st=s.findIndex(et=>z.x>=et.x&&z.x<=et.x+et.width&&z.y>=et.y&&z.y<=et.y+et.height);for(let et of st<0?[]:[a[st]])l(et,z)&&(G=Math.max(G,j.x>0?et.x+et.width-z.x:j.x<0?z.x-et.x:j.y>0?et.y+et.height-z.y:z.y-et.y));let ke={x:z.x+j.x*G,y:z.y+j.y*G};return a.some((et,_t)=>_t!==st&&Ma(z,ke,et))?null:ke},[d,p]=[u(t,e),u(i,o)];if(!d||!p)return[];let m=new Set([d.x-n,d.x,d.x+n,p.x-n,p.x,p.x+n]),b=new Set([d.y-n,d.y,d.y+n,p.y-n,p.y,p.y+n]);for(let z of a)m.add(z.x).add(z.x+z.width),b.add(z.y).add(z.y+z.height);for(let z of r){let j=pe(z);j&&(m.add(j.x-n).add(j.x+j.width+n),b.add(j.y-n).add(j.y+j.height+n));for(let G=1;G<z.length;G++)z[G].x===z[G-1].x&&m.add(z[G].x-n).add(z[G].x+n),z[G].y===z[G-1].y&&b.add(z[G].y-n).add(z[G].y+n)}let y=[...m].sort((z,j)=>z-j),x=[...b].sort((z,j)=>z-j),w=y.length,k=w*x.length,T=z=>({x:y[z%w],y:x[Math.floor(z/w)]}),A=z=>x.indexOf(z.y)*w+y.indexOf(z.x),[S,E]=[A(d),A(p)];if(a.some(z=>l(z,d)||l(z,p)))return[];let L=new Map,I=(z,j,G)=>{let st=Math.min(z,j)*2+Number(G),ke=L.get(st);if(ke!==void 0)return ke;let[et,_t]=[T(z),T(j)],zt=Math.abs(_t.x-et.x)+Math.abs(_t.y-et.y);if(a.some(He=>Ma(et,_t,He)))zt=1/0;else for(let He of r)for(let We=1;We<He.length;We++){let[Et,pi]=[He[We-1],He[We]];if(G?Et.x===pi.x:Et.y===pi.y){let Ro=Math.abs(G?et.x-Et.x:et.y-Et.y),Do=G?Math.min(Math.max(et.y,_t.y),Math.max(Et.y,pi.y))-Math.max(Math.min(et.y,_t.y),Math.min(Et.y,pi.y)):Math.min(Math.max(et.x,_t.x),Math.max(Et.x,pi.x))-Math.max(Math.min(et.x,_t.x),Math.min(Et.x,pi.x));Ro<n&&Do>0&&(zt+=40*Do*(1-Ro/n))}else{let Ro=_t.x-et.x,Do=_t.y-et.y,Zc=pi.x-Et.x,Yc=pi.y-Et.y,qr=Ro*Yc-Do*Zc;if(qr){let Fs=((Et.x-et.x)*Yc-(Et.y-et.y)*Zc)/qr,Jc=((Et.x-et.x)*Do-(Et.y-et.y)*Ro)/qr;Fs>=0&&Fs<=1&&Jc>=0&&Jc<=1&&(zt+=n*16*(Fs===0||Fs===1?.5:1))}}}return L.set(st,zt),zt},C=new Float64Array(k*2).fill(1/0),R=new Int32Array(k*2).fill(-1),D=[],nt=z=>{let j=D.length;for(D.push(z);j>0;){let G=j-1>>1;if(D[G].score<=z.score)break;D[j]=D[G],j=G}D[j]=z},Pt=()=>{let z=D[0],j=D.pop();if(D.length){let G=0;for(;G*2+1<D.length;){let st=G*2+1;if(st+1<D.length&&D[st+1].score<D[st].score&&st++,D[st].score>=j.score)break;D[G]=D[st],G=st}D[G]=j}return z},Nt=S*2+ +(e.y!==0);for(C[Nt]=0,nt({state:Nt,cost:0,score:Math.abs(d.x-p.x)+Math.abs(d.y-p.y)});D.length;){let z=Pt(),j=z.state>>1,G=z.state&1;if(z.cost!==C[z.state])continue;if(j===E){let _t=[];for(let zt=z.state;zt!==-1;zt=R[zt])_t.push(T(zt>>1));return Oa([t,..._t.reverse(),i])}let st=T(j),ke=j%w,et=Math.floor(j/w);for(let _t of[ke>0?j-1:-1,ke+1<w?j+1:-1,et>0?j-w:-1,et+1<x.length?j+w:-1]){if(_t<0)continue;let zt=T(_t),He=zt.y!==st.y;if(j===S&&(zt.x-st.x)*e.x+(zt.y-st.y)*e.y<0||_t===E&&(zt.x-st.x)*o.x+(zt.y-st.y)*o.y>0)continue;let We=_t*2+Number(He),Et=z.cost+I(j,_t,He)+(Number(He)===G?0:n*2);Et>=C[We]||(C[We]=Et,R[We]=z.state,nt({state:We,cost:Et,score:Et+Math.abs(zt.x-p.x)+Math.abs(zt.y-p.y)}))}}return[]}var Nm=["none","arrow","open-arrow","triangle","triangle-filled","diamond","diamond-filled","circle","circle-open"],Lm=t=>8+2*t;function xn(t,e){return t==="arrow"||t==="triangle"||t==="triangle-filled"?e:t==="diamond"||t==="diamond-filled"?1.5*e:t==="circle"||t==="circle-open"?.8*e:0}function Im(t,e,i,o){if(t==="none")return null;let s={x:-i.y,y:i.x},n=(a,l)=>({x:e.x-i.x*a+s.x*l,y:e.y-i.y*a+s.y*l}),r={kind:t,filled:t==="arrow"||t==="triangle-filled"||t==="diamond-filled"||t==="circle",polygon:null,line:null,circle:null};if(t==="arrow"||t==="triangle"||t==="triangle-filled")r.polygon=[e,n(o,.4*o),n(o,-.4*o)];else if(t==="open-arrow")r.line=[n(o,.4*o),e,n(o,-.4*o)];else if(t==="diamond"||t==="diamond-filled")r.polygon=[e,n(.75*o,.45*o),n(1.5*o,0),n(.75*o,-.45*o)];else{let a=.4*o,l=n(a,0);r.circle={x:l.x,y:l.y,r:a}}return r}function Rm(t){if(t.polygon)return t.polygon;if(t.line)return t.line;let e=t.circle;return Array.from({length:12},(i,o)=>({x:e.x+e.r*Math.cos(o/12*2*Math.PI),y:e.y+e.r*Math.sin(o/12*2*Math.PI)}))}function ss(t,e,i){if(!i)return t;let[o,s]=[Math.cos(i*Math.PI/180),Math.sin(i*Math.PI/180)],[n,r]=[t.x-e.x,t.y-e.y];return{x:e.x+n*o-r*s,y:e.y+n*s+r*o}}function Dm(t,e){let i=t.type==="poly"?e?t.points:[...t.points].reverse():t.type==="quad"?e?[t.a,t.c,t.b]:[t.b,t.c,t.a]:e?[t.a,t.c1,t.c2,t.b]:[t.b,t.c2,t.c1,t.a],o=i.slice(1).find(s=>s.x!==i[0].x||s.y!==i[0].y)??{x:i[0].x-1,y:i[0].y};return xm({x:i[0].x-o.x,y:i[0].y-o.y})}function jm(t,e,i,o,s){let[n,r]=[Math.cos(s*Math.PI/180),Math.sin(s*Math.PI/180)];return[[-i/2,-o/2],[i/2,-o/2],[i/2,o/2],[-i/2,o/2]].map(([a,l])=>({x:t+a*n-l*r,y:e+a*r+l*n}))}function Fm(t,e){let i=j9(t),{at:o,direction:s}=D9(t,Math.min(i,Math.max(0,e.where*i+e.along))),n=e.rotate;if(e.follow&&(n=Math.atan2(s.y,s.x)*180/Math.PI,n>90?n-=180:n<=-90&&(n+=180)),e.side==="on")return{x:o.x,y:o.y,rotate:n};let r={x:s.y,y:-s.x},a=e.side==="left"?1:e.side==="right"?-1:e.side==="above"?r.y<-1e-6||Math.abs(r.y)<=1e-6&&r.x>0?1:-1:r.y>1e-6||Math.abs(r.y)<=1e-6&&r.x<0?1:-1,l={x:r.x*a,y:r.y*a},c=n*Math.PI/180,[u,d]=[{x:Math.cos(c),y:Math.sin(c)},{x:-Math.sin(c),y:Math.cos(c)}],p=Math.abs(l.x*u.x+l.y*u.y)*(e.width/2)+Math.abs(l.x*d.x+l.y*d.y)*(e.height/2);return{x:o.x+l.x*(e.gap+p),y:o.y+l.y*(e.gap+p),rotate:n}}function pe(t){let[e,i,o,s]=[1/0,1/0,-1/0,-1/0];for(let{x:n,y:r}of t)e=Math.min(e,n),i=Math.min(i,r),o=Math.max(o,n),s=Math.max(s,r);return e>o?null:{x:e,y:i,width:o-e,height:s-i}}var Ye=t=>[{x:t.x,y:t.y},{x:t.x+t.width,y:t.y},{x:t.x+t.width,y:t.y+t.height},{x:t.x,y:t.y+t.height}];function Ia(t,e){return t.x<=e.x+e.width&&e.x<=t.x+t.width&&t.y<=e.y+e.height&&e.y<=t.y+t.height}function Bm(t,e){for(let i=0;i<t.length-1;i++){let o=t[i],s=t[i+1].x-o.x,n=t[i+1].y-o.y,r=0,a=1,l=[[-s,o.x-e.x],[s,e.x+e.width-o.x],[-n,o.y-e.y],[n,e.y+e.height-o.y]],c=!0;for(let[u,d]of l)u===0?c&&=d>=0:u<0?r=Math.max(r,d/u):a=Math.min(a,d/u);if(c&&r<=a)return!0}return!1}function Hm(t,e,i){let o=t.length===1?Math.hypot(e-t[0].x,i-t[0].y):1/0;for(let s=0;s<t.length-1;s++){let n=t[s],r=t[s+1].x-n.x,a=t[s+1].y-n.y,l=r*r+a*a,c=l?Math.min(1,Math.max(0,((e-n.x)*r+(i-n.y)*a)/l)):0;o=Math.min(o,Math.hypot(e-n.x-c*r,i-n.y-c*a))}return o}function Ra(t,e){let i=!1;for(let o=0,s=t.length-1;o<t.length;s=o++){let[n,r]=[t[o],t[s]];n.y>e.y!=r.y>e.y&&e.x<(r.x-n.x)*(e.y-n.y)/(r.y-n.y)+n.x&&(i=!i)}return i}var Wm="ww-themechange";function ns(t,e){let i=t.defaultView?.CSSStyleSheet??CSSStyleSheet,o=new i;return o.replaceSync(e),o}function vi(t){let e=new WeakMap;return i=>{let o=e.get(i);return o||e.set(i,o=ns(i,t)),o}}var B9=vi(":where([data-ww-control]) { transform-origin: var(--ww-control-origin, center); scale: min(max(1, var(--ww-scene-counter, 1)), var(--ww-control-limit, 6)); }"),_n=new WeakMap;function qm(t){if(!("adoptedStyleSheets"in t))return()=>{};let e=t,i=B9(e.ownerDocument??e);return _n.set(e,(_n.get(e)??0)+1),e.adoptedStyleSheets.includes(i)||(e.adoptedStyleSheets=[...e.adoptedStyleSheets,i]),()=>{let o=(_n.get(e)??1)-1;_n.set(e,o),o<=0&&(e.adoptedStyleSheets=e.adoptedStyleSheets.filter(s=>s!==i))}}var Da=vi(`
::slotted(*) { pointer-events: auto; }
::slotted(ww-path), ::slotted(ww-shape), ::slotted(ww-text), ::slotted(ww-image), ::slotted(ww-sprites) { display: none; }
::slotted(ww-path) { fill: none; stroke: currentColor; stroke-width: 1px; }
::slotted(ww-shape), ::slotted(ww-text) { fill: currentColor; stroke: none; }
`),H9=CSS.supports("translate","attr(x px, 0px) attr(y px, 0px)")&&CSS.supports("scale","attr(scale type(<number>), 1)"),Sn=class{constructor(e,i){this.element=e,this.shared=i;let o=e.attachShadow({mode:"open"});o.innerHTML="<slot></slot>",this.adopt()}#t=null;#o=null;adopt(){let e=this.element.shadowRoot,i=this.shared.map(o=>o(e.ownerDocument));if(!H9){let o=ns(e.ownerDocument,":host {}");this.#t=o.cssRules[0].style,i.push(o)}e.adoptedStyleSheets=i}set(e,i){if(this.#t)for(let[o,s]of Object.entries(e))this.#t.setProperty(o,s);i?this.#o?this.#o.effect.setKeyframes([i]):this.#o=this.element.animate([i],{fill:"forwards"}):(this.#o?.cancel(),this.#o=null)}},Ot=class extends HTMLElement{static attributes=[];static get observedAttributes(){return["class","style","selected","selectable","movable","data-ww-key","aria-label","x","y",...this.attributes]}scene=null;preview=null;#t=new Set;connectedCallback(){let e=this.closest("ww-scene");this.scene=e&&"restructure"in e?e:null,this.scene?.restructure()}disconnectedCallback(){this.scene?.restructure(),this.scene=null}attributeChangedCallback(e,i,o){e==="data-ww-key"&&this.scene?.restructure(),this.scene?.invalidate(this,e)}changed(){this.scene?.invalidate(this)}num(e,i=0){let o=parseFloat(this.getAttribute(e)??"");return Number.isFinite(o)?o:i}reflect(e,i){i==null||i===!1?this.removeAttribute(e):this.setAttribute(e,i===!0?"":Array.isArray(i)?i.join(" "):String(i))}get key(){return this.getAttribute("data-ww-key")??""}get at(){return this.preview??{x:this.num("x"),y:this.num("y")}}setState(e,i){this.localName==="ww-path"&&this.toggleAttribute(`state-${e}`,i),i?this.#t.add(e):this.#t.delete(e)}},W9=vi(`
:host { position: absolute; left: 0; top: 0; box-sizing: border-box;
    translate: attr(x px, 0px) attr(y px, 0px); width: attr(width px, auto); height: attr(height px, auto); }
:host([movable]) { touch-action: none; user-select: none; }
:host([outline=circle]), :host([outline=ellipse]) { border-radius: 50%; }
:host([outline=rounded]) { border-radius: attr(radius px, 0px); }
:host([selected]) { outline: 2px solid var(--ww-scene-selection, Highlight); outline-offset: 2px; }
[part=handle] { display: none; position: absolute; width: 8px; height: 8px; margin: -5px; touch-action: none;
    background: Canvas; border: 1px solid var(--ww-scene-selection, Highlight); }
:host([resizable][selected]) [part=handle] { display: block; }
[data-ww-handle*=n] { top: 0; } [data-ww-handle*=s] { top: 100%; } [data-ww-handle=e], [data-ww-handle=w] { top: 50%; }
[data-ww-handle*=w] { left: 0; } [data-ww-handle*=e] { left: 100%; } [data-ww-handle=n], [data-ww-handle=s] { left: 50%; }
[data-ww-handle=n], [data-ww-handle=s] { cursor: ns-resize; } [data-ww-handle=e], [data-ww-handle=w] { cursor: ew-resize; }
[data-ww-handle=ne], [data-ww-handle=sw] { cursor: nesw-resize; } [data-ww-handle=nw], [data-ww-handle=se] { cursor: nwse-resize; }
`),Vm=["nw","n","ne","e","se","s","sw","w"];function En(t){if(t===null)return[];let e=t.split(/[\s,]+/),i=Vm.filter(o=>e.includes(o));return i.length?i:Vm}var tt=class extends Ot{static attributes=["width","height","resizable","outline","radius"];#t=new Sn(this,[W9]);#o=!1;adoptedCallback(){this.#t.adopt()}connectedCallback(){super.connectedCallback(),this.place()}attributeChangedCallback(e,i,o){if(super.attributeChangedCallback(e,i,o),e==="resizable"){let s=this.shadowRoot,n=En(o);for(let a of s.querySelectorAll("[part=handle]"))n.includes(a.dataset.wwHandle)||a.remove();let r=new Set([...s.querySelectorAll("[part=handle]")].map(a=>a.dataset.wwHandle));s.append(...n.filter(a=>!r.has(a)).map(a=>{let l=document.createElement("div");return l.part.add("handle"),l.dataset.wwHandle=a,l}))}if(e==="selectable"||e==="movable"){let s=this.hasAttribute("selectable")||this.hasAttribute("movable");s&&!this.hasAttribute("tabindex")?(this.tabIndex=0,this.#o=!0):!s&&this.#o&&(this.removeAttribute("tabindex"),this.#o=!1)}}get outline(){let e=this.getAttribute("outline");return e==="rect"||e==="rounded"||e==="circle"||e==="ellipse"?e:null}set outline(e){this.reflect("outline",e)}place(){let e=s=>Number.isFinite(s)?`${s}px`:"auto",i=this.preview,o=this.outline;this.#t.set({translate:`${this.num("x")}px ${this.num("y")}px`,width:e(this.num("width",NaN)),height:e(this.num("height",NaN)),"border-radius":o==="circle"||o==="ellipse"?"50%":o==="rounded"?`${this.num("radius")}px`:""},i&&{translate:`${i.x}px ${i.y}px`,...i.width===void 0?{}:{width:e(i.width),height:e(i.height??NaN)}})}},q9=vi(`:host { position: absolute; left: 0; top: 0; transform-origin: 0 0;
    translate: attr(x px, 0px) attr(y px, 0px); scale: attr(scale type(<number>), 1); }
:host([frame]) { fill: none; stroke: currentColor; stroke-width: 1px; }`),xt=class extends Ot{static attributes=["scale","frame","padding","label","radius"];#t=new Sn(this,[q9,Da]);adoptedCallback(){this.#t.adopt()}get scale(){return this.num("scale",1)}set scale(e){this.reflect("scale",e)}connectedCallback(){super.connectedCallback(),this.place()}place(){let e=this.preview;this.#t.set({translate:`${this.num("x")}px ${this.num("y")}px`,scale:String(this.scale)},e&&{translate:`${e.x}px ${e.y}px`})}},Um=vi("::slotted(ww-text) { display: none; fill: currentColor; stroke: none; stroke-width: 1px; stroke-dasharray: none; }"),ut=class extends Ot{static attributes=["from","to","route","bend","loop","waypoints","marker-start","marker-end","hit-width","rewire"];#t=null;constructor(){super();let e=this.attachShadow({mode:"open"});e.innerHTML="<slot></slot>",e.adoptedStyleSheets=[Um(this.ownerDocument)]}adoptedCallback(){this.shadowRoot.adoptedStyleSheets=[Um(this.ownerDocument)]}get points(){return this.#t}set points(e){this.#t=e,this.changed()}get attached(){return this.hasAttribute("from")&&this.hasAttribute("to")}get route(){let e=this.getAttribute("route");return e==="step"||e==="curve"||e==="arc"||e==="orthogonal"||e==="avoid"?e:"straight"}set route(e){this.reflect("route",e)}get bend(){let e=parseFloat(this.getAttribute("bend")??"");return Number.isFinite(e)?e:null}set bend(e){this.reflect("bend",e)}get loop(){if(!this.hasAttribute("loop"))return null;let e=parseFloat(this.getAttribute("loop"));return Number.isFinite(e)?e:45}set loop(e){this.reflect("loop",e)}get waypoints(){let e=[];for(let i of(this.getAttribute("waypoints")??"").trim().split(/\s+(?=e:|[-+.\d])/)){if(!i)continue;let o=i.startsWith("e:"),[s,n]=i.slice(o?2:0).split(",").map(Number);Number.isFinite(s)&&Number.isFinite(n)&&e.push({x:s,y:n,from:o?"end":"start"})}return e}set waypoints(e){this.reflect("waypoints",typeof e=="object"&&e?e.map(i=>`${i.from==="end"?"e:":""}${i.x},${i.y}`):e)}get markerStart(){return Km(this.getAttribute("marker-start"))}get markerEnd(){return Km(this.getAttribute("marker-end"))}get hitWidth(){let e=parseFloat(this.getAttribute("hit-width")??"");return Number.isFinite(e)?Math.max(0,e):null}get rewire(){let e=this.getAttribute("rewire");if(e===null)return[];let i=e.split(/[\s,]+/),o=["from","to"].filter(s=>i.includes(s));return o.length?o:["to"]}set rewire(e){this.reflect("rewire",e)}};function Km(t){return Nm.includes(t)?t:"none"}var Je=class extends Ot{static attributes=["kind","width","height","r","points","radius","rotate","resizable"];get polygon(){let e=(this.getAttribute("points")??"").split(/[\s,]+/).filter(Boolean).map(Number),i=[];for(let o=0;o+1<e.length;o+=2)i.push({x:e[o],y:e[o+1]});return i}},he=class extends Ot{static attributes=["rotate","at","along","side","gap","follow"];get where(){let e=this.getAttribute("at");if(e==="start")return 0;if(e==="end")return 1;let i=parseFloat(e??"");return Number.isFinite(i)?Math.min(1,Math.max(0,i)):.5}get side(){let e=this.getAttribute("side");return e==="left"||e==="right"||e==="above"||e==="below"?e:"on"}set side(e){this.reflect("side",e)}get at(){return super.at}set at(e){this.reflect("at",typeof e=="object"?null:e)}},uo=class extends Ot{static attributes=["kind","spacing"];get spacing(){return Math.max(2,this.num("spacing",20))}},Ae=class extends Ot{static attributes=["width","height","href","resizable"];#t=null;get source(){return this.#t}set source(e){e!==this.#t&&(this.#t=e??null,this.changed())}get picture(){return this.#t??this.getAttribute("href")}},Xt=class extends Ot{static attributes=["texture"];#t=[];#o=null;get items(){return this.#t}set items(e){this.#t=e??[],this.changed()}get texture(){return this.#o??this.getAttribute("texture")}set texture(e){e!==this.#o&&(this.#o=e,this.changed())}};function Xe(t,e){let i=t.ownerDocument.defaultView?.CSSStyleSheet??CSSStyleSheet,o=new i;return o.replaceSync(e),t.adoptedStyleSheets=[o,...t.adoptedStyleSheets],Object.assign(()=>{t.adoptedStyleSheets=t.adoptedStyleSheets.filter(n=>n!==o)},{sheet:o})}var ja=new WeakMap,V9="[data-ww-live] { position: absolute !important; width: 1px !important; height: 1px !important; margin: 0 !important; padding: 0 !important; border: 0 !important; overflow: hidden !important; clip-path: inset(50%) !important; white-space: nowrap !important; }";function An(t){let e=ja.get(t);if(!e){let r=t.ownerDocument.createElement("div");r.setAttribute("data-ww-live",""),r.setAttribute("aria-live","polite"),r.setAttribute("aria-atomic","true"),e={element:r,users:0,removeStyles:Xe(t,V9)},ja.set(t,e)}let{element:i}=e,o=e;o.users++;let s=!1,n=()=>{i.parentNode!==t&&t.append(i)};return n(),{announce(r){s||(n(),i.textContent=r!==""&&r===i.textContent?`${r} `:r)},release(){s||(s=!0,!(--o.users>0)&&(i.remove(),o.removeStyles(),ja.delete(t)))}}}var fe=class{constructor(e,i,o={}){this.surface=e,this.down=i;let s=o.threshold??4;this.#n=o.convert,this.last=this.#c(i);let n=this.#s.signal,r=a=>a.pointerId===i.pointerId;window.addEventListener("pointermove",a=>{if(!r(a))return;let l=this.#c(a);if(!this.moved){if(Math.hypot(a.clientX-i.clientX,a.clientY-i.clientY)<s)return;this.moved=!0;try{e.setPointerCapture(i.pointerId)}catch{}}a.preventDefault(),this.last=l,this.#t=l,this.#o??=requestAnimationFrame(()=>{this.#o=null,this.#i?.()})},{signal:n,capture:!0}),window.addEventListener("pointerup",a=>r(a)&&this.#r(!1,a),{signal:n,capture:!0}),window.addEventListener("pointercancel",a=>r(a)&&this.#r(!0),{signal:n,capture:!0}),e.addEventListener("lostpointercapture",a=>r(a)&&a.target===e&&this.#r(!0),{signal:n}),window.addEventListener("keydown",a=>a.key==="Escape"&&this.#r(!0),{signal:n,capture:!0}),window.addEventListener("blur",()=>this.#r(!0),{signal:n})}moved=!1;cancelled=!1;last;#t=null;#o=null;#e=!1;#i=null;#s=new AbortController;#n;#a=null;get ended(){return this.#s.signal}cancel(){this.#r(!0)}#c(e){let{clientX:i,clientY:o}=e;if(this.#n){let n=this.#n(i,o);return this.#a??=n,{x:n.x,y:n.y,dx:n.x-this.#a.x,dy:n.y-this.#a.y,clientX:i,clientY:o}}let s=this.surface.getBoundingClientRect();return{x:i-s.left,y:o-s.top,dx:i-this.down.clientX,dy:o-this.down.clientY,clientX:i,clientY:o}}#r(e,i){this.#e||(this.#e=!0,this.cancelled=e,i&&(this.last=this.#c(i)),this.#s.abort(),this.#o!==null&&cancelAnimationFrame(this.#o),this.surface.hasPointerCapture(this.down.pointerId)&&this.surface.releasePointerCapture(this.down.pointerId),this.#i?.())}async*[Symbol.asyncIterator](){for(;;){if(this.#t){let e=this.#t;this.#t=null,yield e;continue}if(this.#e)return;await new Promise(e=>this.#i=e),this.#i=null}}};var po=new WeakMap;function Gm(t,e){po.get(t)===e&&(po.delete(t),e.watch?.disconnect(),e.lifetime.abort())}function U9(t,e){if(e.watch||po.get(t)!==e)return;let i=t.ownerDocument.defaultView?.MutationObserver??MutationObserver,o=e.watch=new i(s);function s(){if(po.get(t)!==e)return;if(!t.isConnected)return Gm(t,e);o.disconnect();let n=t;for(;n;)n=n.parentNode??n.host??null,n&&o.observe(n,{childList:!0})}t.isConnected?s():queueMicrotask(s)}function ho(t,e){let i=po.get(t);if(i)i.depth++;else{let r=t.ownerDocument.defaultView;i={depth:1,lifetime:new(r?.AbortController??AbortController)},po.set(t,i);let a=r?.CustomEvent??CustomEvent;t.dispatchEvent(new a("ww-transaction",{bubbles:!0,composed:!0,detail:{signal:i.lifetime.signal}}))}let o=i,s=()=>{--o.depth===0&&Gm(t,o)},n=!1;try{let r=e();if(r&&typeof r.then=="function"){U9(t,o);let a=Promise.resolve(r).finally(s);return n=!0,a}return r}finally{n||s()}}var W0={"af-NA":()=>Promise.resolve().then(()=>(Ym(),Zm)),"af-ZA":()=>Promise.resolve().then(()=>(Xm(),Jm)),am:()=>Promise.resolve().then(()=>(tg(),Qm)),ar:()=>Promise.resolve().then(()=>(ig(),eg)),az:()=>Promise.resolve().then(()=>(sg(),og)),be:()=>Promise.resolve().then(()=>(rg(),ng)),bg:()=>Promise.resolve().then(()=>(lg(),ag)),bn:()=>Promise.resolve().then(()=>(dg(),cg)),bs:()=>Promise.resolve().then(()=>(pg(),ug)),ca:()=>Promise.resolve().then(()=>(fg(),hg)),"ca-ES-valencia":()=>Promise.resolve().then(()=>(gg(),mg)),ckb:()=>Promise.resolve().then(()=>(vg(),bg)),"ckb-Arab":()=>Promise.resolve().then(()=>($g(),yg)),cs:()=>Promise.resolve().then(()=>(kg(),wg)),cy:()=>Promise.resolve().then(()=>(_g(),xg)),da:()=>Promise.resolve().then(()=>(Eg(),Sg)),de:()=>Promise.resolve().then(()=>(Tg(),Ag)),dv:()=>Promise.resolve().then(()=>(zg(),Cg)),el:()=>Promise.resolve().then(()=>(Og(),Mg)),es:()=>Promise.resolve().then(()=>(Ng(),Pg)),et:()=>Promise.resolve().then(()=>(Ig(),Lg)),eu:()=>Promise.resolve().then(()=>(Dg(),Rg)),fa:()=>Promise.resolve().then(()=>(Fg(),jg)),fi:()=>Promise.resolve().then(()=>(Hg(),Bg)),fil:()=>Promise.resolve().then(()=>(qg(),Wg)),fr:()=>Promise.resolve().then(()=>(Ug(),Vg)),ga:()=>Promise.resolve().then(()=>(Gg(),Kg)),gl:()=>Promise.resolve().then(()=>(Yg(),Zg)),gu:()=>Promise.resolve().then(()=>(Xg(),Jg)),ha:()=>Promise.resolve().then(()=>(tb(),Qg)),he:()=>Promise.resolve().then(()=>(ib(),eb)),hi:()=>Promise.resolve().then(()=>(sb(),ob)),hr:()=>Promise.resolve().then(()=>(rb(),nb)),hu:()=>Promise.resolve().then(()=>(lb(),ab)),hy:()=>Promise.resolve().then(()=>(db(),cb)),id:()=>Promise.resolve().then(()=>(pb(),ub)),is:()=>Promise.resolve().then(()=>(fb(),hb)),it:()=>Promise.resolve().then(()=>(gb(),mb)),ja:()=>Promise.resolve().then(()=>(vb(),bb)),jv:()=>Promise.resolve().then(()=>($b(),yb)),ka:()=>Promise.resolve().then(()=>(kb(),wb)),kk:()=>Promise.resolve().then(()=>(_b(),xb)),km:()=>Promise.resolve().then(()=>(Eb(),Sb)),kn:()=>Promise.resolve().then(()=>(Tb(),Ab)),ko:()=>Promise.resolve().then(()=>(zb(),Cb)),ku:()=>Promise.resolve().then(()=>(Ob(),Mb)),"ku-Arab":()=>Promise.resolve().then(()=>(Nb(),Pb)),"ku-Latn":()=>Promise.resolve().then(()=>(Ib(),Lb)),ky:()=>Promise.resolve().then(()=>(Db(),Rb)),la:()=>Promise.resolve().then(()=>(Fb(),jb)),lb:()=>Promise.resolve().then(()=>(Hb(),Bb)),lo:()=>Promise.resolve().then(()=>(qb(),Wb)),lt:()=>Promise.resolve().then(()=>(Ub(),Vb)),lv:()=>Promise.resolve().then(()=>(Gb(),Kb)),mk:()=>Promise.resolve().then(()=>(Yb(),Zb)),ml:()=>Promise.resolve().then(()=>(Xb(),Jb)),mn:()=>Promise.resolve().then(()=>(tv(),Qb)),mr:()=>Promise.resolve().then(()=>(iv(),ev)),ms:()=>Promise.resolve().then(()=>(sv(),ov)),mt:()=>Promise.resolve().then(()=>(rv(),nv)),my:()=>Promise.resolve().then(()=>(lv(),av)),nb:()=>Promise.resolve().then(()=>(dv(),cv)),ne:()=>Promise.resolve().then(()=>(pv(),uv)),nl:()=>Promise.resolve().then(()=>(fv(),hv)),nn:()=>Promise.resolve().then(()=>(gv(),mv)),no:()=>Promise.resolve().then(()=>(vv(),bv)),om:()=>Promise.resolve().then(()=>($v(),yv)),or:()=>Promise.resolve().then(()=>(kv(),wv)),pa:()=>Promise.resolve().then(()=>(_v(),xv)),pl:()=>Promise.resolve().then(()=>(Ev(),Sv)),ps:()=>Promise.resolve().then(()=>(Tv(),Av)),pt:()=>Promise.resolve().then(()=>(zv(),Cv)),"pt-BR":()=>Promise.resolve().then(()=>(Ov(),Mv)),"pt-PT":()=>Promise.resolve().then(()=>(Nv(),Pv)),ro:()=>Promise.resolve().then(()=>(Iv(),Lv)),ru:()=>Promise.resolve().then(()=>(Dv(),Rv)),si:()=>Promise.resolve().then(()=>(Fv(),jv)),sk:()=>Promise.resolve().then(()=>(Hv(),Bv)),sl:()=>Promise.resolve().then(()=>(qv(),Wv)),so:()=>Promise.resolve().then(()=>(Uv(),Vv)),sq:()=>Promise.resolve().then(()=>(Gv(),Kv)),sr:()=>Promise.resolve().then(()=>(Yv(),Zv)),"sr-Cyrl":()=>Promise.resolve().then(()=>(Xv(),Jv)),"sr-Latn":()=>Promise.resolve().then(()=>(t0(),Qv)),"sr-ME":()=>Promise.resolve().then(()=>(i0(),e0)),"sr-ijekavsk":()=>Promise.resolve().then(()=>(s0(),o0)),sv:()=>Promise.resolve().then(()=>(r0(),n0)),sw:()=>Promise.resolve().then(()=>(l0(),a0)),ta:()=>Promise.resolve().then(()=>(d0(),c0)),te:()=>Promise.resolve().then(()=>(p0(),u0)),tg:()=>Promise.resolve().then(()=>(f0(),h0)),th:()=>Promise.resolve().then(()=>(g0(),m0)),ti:()=>Promise.resolve().then(()=>(v0(),b0)),tk:()=>Promise.resolve().then(()=>($0(),y0)),tpi:()=>Promise.resolve().then(()=>(k0(),w0)),tr:()=>Promise.resolve().then(()=>(_0(),x0)),uk:()=>Promise.resolve().then(()=>(E0(),S0)),ur:()=>Promise.resolve().then(()=>(T0(),A0)),uz:()=>Promise.resolve().then(()=>(z0(),C0)),vi:()=>Promise.resolve().then(()=>(O0(),M0)),"yue-Hans":()=>Promise.resolve().then(()=>(N0(),P0)),"yue-Hant":()=>Promise.resolve().then(()=>(I0(),L0)),zh:()=>Promise.resolve().then(()=>(D0(),R0)),"zh-Hans":()=>Promise.resolve().then(()=>(F0(),j0)),"zh-Hant":()=>Promise.resolve().then(()=>(H0(),B0))};var q0=hi({selection:t=>t===0?"Selection cleared.":t===1?"1 item selected.":`${t} items selected.`,moving:(t,e)=>`x ${t}, y ${e}.`,moved:t=>t===1?"Moved.":`${t} items moved.`,notMoved:"Not moved.",port:(t,e)=>`${t} of ${e}`,linkPort:t=>`Connect from ${t}`,wiring:(t,e)=>`Wire from ${t}. ${e===1?"1 port accepts":`${e} ports accept`} it. Arrow keys choose, Enter connects, Escape cancels.`,target:(t,e,i)=>`${t}, ${e} of ${i}.`,noTarget:"No port accepts this wire.",connected:(t,e)=>`Connected ${t} to ${e}.`,notConnected:"Not connected."},W0);var rs={left:{x:-1,y:0},right:{x:1,y:0},top:{x:0,y:-1},bottom:{x:0,y:1}},qO=[rs.left,rs.right,rs.top,rs.bottom];function VO(t,e){let i=[],o=s=>{for(let n of s.children)n instanceof HTMLElement&&n.hasAttribute("data-ww-port")&&i.push(n),n.shadowRoot&&(e?.(n.shadowRoot),o(n.shadowRoot)),n.firstElementChild&&o(n)};return o(t),i}function V0(t,e){let i=t.getBoundingClientRect(),o=new Map;if(i.width===0&&i.height===0)return{rendered:!1,width:0,height:0,list:[],byName:o};let[s,n]=[t.offsetWidth,t.offsetHeight],r=i.width/s||1,a=[];for(let l of VO(t,e)){let c=l.getBoundingClientRect(),u={x:(c.left+c.width/2-i.left)/r,y:(c.top+c.height/2-i.top)/r},d=rs[l.dataset.wwSide],p=[u.x,s-u.x,u.y,n-u.y],m={name:l.dataset.wwPort,element:l,at:u,side:d??qO[p.indexOf(Math.min(...p))]};a.push(m),o.has(m.name)||o.set(m.name,m)}return o.has("")||o.set("",{name:"",element:null,at:{x:s/2,y:n/2},side:{x:0,y:0}}),{rendered:!0,width:s,height:n,list:a,byName:o}}var G0="http://www.w3.org/2000/svg",UO="http://www.w3.org/1999/xhtml",yt=(t,e={})=>{let i=document.createElementNS(G0,t);for(let[o,s]of Object.entries(e))i.setAttribute(o,String(s));return i},Fa=(t,e,i)=>t?`rotate(${t} ${e} ${i})`:"",Z0=t=>`${t.fontStyle} ${t.fontWeight} ${t.fontSize}px ${t.fontFamily}`,Ba=t=>t.map(e=>`${e.x},${e.y}`).join(" ");function U0(t){try{if(t instanceof HTMLImageElement&&t.currentSrc.startsWith("data:"))return t.currentSrc;let e=t;if(!(t instanceof HTMLCanvasElement)){let{width:i,height:o}=t instanceof HTMLImageElement?{width:t.naturalWidth,height:t.naturalHeight}:t;e=Object.assign(document.createElement("canvas"),{width:i,height:o}),e.getContext("2d").drawImage(t,0,0)}return e.toDataURL()}catch{return null}}function Wa(t,e,i,o,s){let n=s.baseline==="middle"?.5:s.baseline==="bottom"?1:0,r=s.baseline==="alphabetic"?i:i-o.length*s.lineHeight*n;if(t.setAttribute("x",String(e)),t.setAttribute("y",String(r)),o.length===1)t.textContent=o[0];else for(let[a,l]of o.entries())t.append(Object.assign(yt("tspan",{x:e,dy:a?s.lineHeight:0}),{textContent:l}));return r}function Y0(t,e,i=!1){let o=t.style;o.font=Z0(e),o.textAnchor=i?"middle":e.textAnchor,o.dominantBaseline=!i&&e.baseline==="alphabetic"?"alphabetic":"text-before-edge",o.fill=e.fill,o.stroke=e.stroke,o.strokeWidth=`${e.strokeWidth}px`,o.strokeDasharray=e.dash,o.paintOrder="stroke",o.strokeLinejoin="round"}function KO(t,e){let i=t.polygon?yt("polygon",{points:Ba(t.polygon)}):t.line?yt("polyline",{points:Ba(t.line)}):yt("circle",{cx:t.circle.x,cy:t.circle.y,r:t.circle.r}),o=i.style;return o.strokeLinejoin="round",t.filled?(o.fill=e.stroke,o.stroke="none"):(o.fill=t.line?"none":e.markerFill,o.stroke=e.stroke,o.strokeWidth=`${e.strokeWidth}px`),i}function GO(t){let{style:e}=t,i=yt("g",{transform:`translate(${t.x} ${t.y})${t.rotate?` rotate(${t.rotate})`:""}`});if(e.background!=="none"){let n=yt("rect",{x:-t.width/2,y:-t.height/2,width:t.width,height:t.height,rx:e.radius});n.style.fill=e.background,i.append(n)}let o=yt("text");Y0(o,e,!0),o.style.fill=e.fill;let s=t.lines.length*e.lineHeight;return Wa(o,t.shift.x,t.shift.y-s/2,t.lines,{...e,baseline:"top"}),i.append(o),i}function J0(t,e){let i=getComputedStyle(t),o=e.style;for(let r of i)o.setProperty(r,i.getPropertyValue(r),i.getPropertyPriority(r));let s=t.children,n=e.children;for(let r=0;r<s.length;r++)n[r]&&J0(s[r],n[r])}function ZO(t){let e=t.offsetWidth,i=t.offsetHeight;if(!e||!i)return null;let{x:o,y:s}=t.at,n=yt("foreignObject",{x:o,y:s,width:e,height:i}),r=t.cloneNode(!0);J0(t,r);for(let l of["translate","position","left","top","inset","scale","rotate","transform","visibility","pointer-events"])r.style.removeProperty(l);for(let l of[r,...r.querySelectorAll("*")])for(let c of l.getAttributeNames())/^data-ww-(port-|key)|^tabindex$|^aria-label$/.test(c)&&l.removeAttribute(c);r.style.setProperty("margin","0"),r.style.setProperty("width",`${e}px`),r.style.setProperty("height",`${i}px`),r.style.setProperty("display","block");let a=document.createElementNS(UO,"div");return a.append(r),n.append(a),n}function YO(t,e,i,o){let s=[],n=r=>{let a=r.style;a.opacity=String(o.opacity),a.stroke=o.stroke,a.strokeWidth=`${o.strokeWidth}px`,a.strokeDasharray=o.dash,a.fill=o.fill};if(i.type==="rect"){let r=yt("rect",{x:i.x,y:i.y,width:i.width,height:i.height});i.radius&&r.setAttribute("rx",String(i.radius));let a=Fa(i.rotate,i.x+i.width/2,i.y+i.height/2);a&&r.setAttribute("transform",a),n(r),s.push(r)}else if(i.type==="circle"){let r=yt("circle",{cx:i.x,cy:i.y,r:i.r});n(r),s.push(r)}else if(i.type==="polygon"){let r=yt("polygon",{points:Ba(i.points)}),a=Fa(i.rotate,i.origin.x,i.origin.y);a&&r.setAttribute("transform",a),n(r),s.push(r)}else if(i.type==="path"){let r=yt("path",{d:i.d});if(n(r),r.style.strokeLinecap="butt",s.push(r),i.markers.length||i.labels.length){let a=yt("g");a.append(...i.markers.map(l=>KO(l,o)),...i.labels.map(GO)),s.push(a)}}else if(i.type==="image"){let a=(i.picture?U0(i.picture):null)??i.href;a&&s.push(yt("image",{x:i.x,y:i.y,width:i.width,height:i.height,href:a,preserveAspectRatio:"none"}))}else if(i.type==="text"){let r=i.text.split(`
`),a=yt("text");Y0(a,o),a.style.opacity=String(o.opacity);let l=Wa(a,i.x,i.y,r,o),c=Fa(i.rotate,i.x,i.y);if(o.background!=="none"){let u=t.measureText(i.text,e),[d,p,m,b]=o.padding.split(" ").map(Number),y=o.textAnchor==="middle"?i.x-u.width/2:o.textAnchor==="end"?i.x-u.width:i.x,x=yt("rect",{x:y-b,y:l-d,width:u.width+b+p,height:u.height+d+m,rx:o.radius});x.style.fill=o.background,c&&x.setAttribute("transform",c),s.push(x)}c&&a.setAttribute("transform",c),s.push(a)}else if(i.type==="sprites"&&i.texture){let r=U0(i.texture);if(r){let{width:a,height:l}=i.texture,c=yt("g");for(let u of i.items){let d=u.scale??1,p=yt("image",{x:-a/2,y:-l/2,width:a,height:l,href:r,transform:`translate(${u.x} ${u.y}) rotate(${(u.rotation??0)*180/Math.PI}) scale(${d})`});u.alpha!==void 0&&(p.style.opacity=String(u.alpha)),c.append(p)}s.push(c)}}return s}function JO(t,e){let{frame:i}=t;if(!i)return null;let o=yt("g"),s=yt("rect",{x:i.x,y:i.y,width:i.width,height:i.height,rx:i.radius});if(s.style.fill=e.fill,s.style.stroke=e.stroke,s.style.strokeWidth=`${e.strokeWidth}px`,s.style.strokeDasharray=e.dash,o.append(s),i.label){let n=yt("text");n.style.font=Z0(e),n.style.fill=e.color,n.style.dominantBaseline="text-before-edge",Wa(n,i.label.x,i.label.y,[i.label.text],{...e,baseline:"top"}),o.append(n)}return o}function Ha(t,e,i,o,s){for(let n of i.children)if(!(!(n instanceof Ot)||n.hidden)){if(n instanceof xt){let r=t.drawingOf(n),a=t.styleOf(n);if(r?.type!=="group"||!a)continue;let l=yt("g",{transform:`translate(${r.x} ${r.y}) scale(${r.scale})`});if(l.style.opacity=String(a.opacity),o==="drawn"){let c=JO(r,a);c&&l.append(c)}Ha(t,l,n,o,s),l.childElementCount&&e.append(l)}else if(n instanceof tt){if(o==="nodes"&&s){let r=ZO(n);r&&e.append(r)}}else if(o==="drawn"){let r=t.drawingOf(n),a=t.styleOf(n);if(!r||!a||r.type==="grid"||r.type==="group")continue;e.append(...YO(t,n,r,a))}}}function qa(t,e={}){let i=t.extent();if(!i)return null;let o=e.padding??8,s={x:i.x-o,y:i.y-o,width:Math.max(1,i.width+2*o),height:Math.max(1,i.height+2*o)},n=yt("svg",{viewBox:`${s.x} ${s.y} ${s.width} ${s.height}`,width:s.width,height:s.height});return n.setAttribute("xmlns",G0),n.setAttribute("xmlns:xlink","http://www.w3.org/1999/xlink"),e.background&&n.append(yt("rect",{...s,fill:e.background})),Ha(t,n,t.root,"drawn",e.nodes!==!1),e.nodes!==!1&&Ha(t,n,t.root,"nodes",!0),{svg:new XMLSerializer().serializeToString(n),width:s.width,height:s.height}}async function XO(t){return await new Promise((e,i)=>{let o=new FileReader;o.onload=()=>e(String(o.result)),o.onerror=()=>i(o.error),o.readAsDataURL(t)})}async function QO(t){let e=[],i=new Set;for(let o of[...document.styleSheets,...document.adoptedStyleSheets]){let s;try{s=o.cssRules}catch{continue}for(let n of s){if(!(n instanceof CSSFontFaceRule))continue;let r=n.style.getPropertyValue("font-family").replace(/^["']|["']$/g,""),a=/url\(\s*["']?([^"')]+)["']?\s*\)/.exec(n.style.getPropertyValue("src"));if(!r||!a||!t.includes(r))continue;let l=new URL(a[1],o.href??document.baseURI).href,c=`${r}|${n.style.getPropertyValue("font-weight")}|${n.style.getPropertyValue("font-style")}|${l}`;if(!i.has(c)){i.add(c);try{let u=await fetch(l);if(!u.ok)continue;let d=await XO(await u.blob());e.push(`@font-face{font-family:"${r}";font-weight:${n.style.getPropertyValue("font-weight")||"normal"};font-style:${n.style.getPropertyValue("font-style")||"normal"};src:url(${d})}`)}catch{}}}}return e.join("")}var K0=16384,tP=12e7;async function X0(t,e={}){let i=qa(t,e);if(!i)throw new Error("The scene is empty: there is nothing to make a picture of.");let o=e.type??"image/png",s=e.scale??2;s=Math.min(s,K0/i.width,K0/i.height,Math.sqrt(tP/(i.width*i.height)));let n=i.svg;if(e.fonts!==!1){let u=await QO(n);u&&(n=n.replace(/^(<svg[^>]*>)/,`$1<defs><style>${u.replace(/</g,"\\3c ")}</style></defs>`))}let r=new Image;r.decoding="async",r.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(n)}`,await r.decode();let a=Object.assign(document.createElement("canvas"),{width:Math.max(1,Math.round(i.width*s)),height:Math.max(1,Math.round(i.height*s))}),l=a.getContext("2d"),c=e.background??(o==="image/png"?null:"#fff");return c&&(l.fillStyle=c,l.fillRect(0,0,a.width,a.height)),l.drawImage(r,0,0,a.width,a.height),await new Promise((u,d)=>a.toBlob(p=>p?u(p):d(new Error(`The browser cannot make a ${o} picture of this scene (a picture from another origin may have tainted it).`)),o,e.quality))}var Ka=["pointerdown","pointerup","pointermove","pointerover","pointerout","click","dblclick","contextmenu"],ny=12,eP="http://www.w3.org/2000/svg",Q0={subtree:!0,childList:!0,characterData:!0,attributes:!0},iP=new Set(["x","y","width","height","outline","radius"]),ty=12,oP=1.2,sP=new Set(["x","y","selected","selectable","movable","tabindex","data-ww-key","aria-label","axis","bounds","grid","min-x","max-x","min-y","max-y","min-width","min-height","max-width","max-height","keep-ratio","data-ww-accept","data-ww-capacity","data-ww-port-candidate","data-ww-port-over"]),nP=new Set(["tabindex","role","aria-label","data-ww-port-candidate","data-ww-port-over"]),rP=vi(`
:host { display: block; position: relative; overflow: hidden; }
[part=surface] { position: absolute; inset: 0; outline: none; }
[part=surface] > svg, [part=surface] > canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
[part=surface] > svg { overflow: visible; }
[part=hit] { fill: none; stroke: transparent; pointer-events: stroke; stroke-linecap: round; stroke-linejoin: round; }
[part=layer] { position: absolute; inset: 0; transform-origin: 0 0; pointer-events: none; }
[part=layer] > svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
[part=grid] { pointer-events: none; }
[part=frame] { pointer-events: none; }
[part=frame].interactive { pointer-events: all; }
[part=proxy] { fill: none; stroke: transparent; stroke-width: ${ny}px; outline: none; pointer-events: none; }
[part=proxy].line { stroke-linecap: round; stroke-linejoin: round; }
[part=proxy].line.selected { stroke: color-mix(in srgb, var(--ww-scene-selection, Highlight) 35%, transparent); }
[part=proxy]:not(.line).selected { stroke: var(--ww-scene-selection, Highlight); stroke-width: 1.5px; }
[part=proxy]:focus-visible { outline: 2px solid var(--ww-scene-selection, Highlight); outline-offset: 2px; }
[part=marquee] { display: none; fill: color-mix(in srgb, var(--ww-scene-selection, Highlight) 15%, transparent); stroke: var(--ww-scene-selection, Highlight); }
[part=link] { display: none; fill: none; stroke: currentColor; stroke-width: 2px; stroke-dasharray: 4 4; }
[part=marquee].shown, [part=link].shown { display: block; }
[part=resize] { fill: Canvas; stroke: var(--ww-scene-selection, Highlight); pointer-events: all; touch-action: none; }
[part=resize][data-ww-handle=n], [part=resize][data-ww-handle=s] { cursor: ns-resize; }
[part=resize][data-ww-handle=e], [part=resize][data-ww-handle=w] { cursor: ew-resize; }
[part=resize][data-ww-handle=ne], [part=resize][data-ww-handle=sw] { cursor: nesw-resize; }
[part=resize][data-ww-handle=nw], [part=resize][data-ww-handle=se] { cursor: nwse-resize; }
text { dominant-baseline: text-before-edge; user-select: none; }
`),as=null;function aP(){if(!as){do as=`ww-scene-background-${Math.random().toString(36).slice(2,8)}`;while(customElements.get(as));customElements.define(as,uo)}return as}var Va=null,ey=t=>{let e=parseFloat(t.fontSize)||16;return{fontFamily:t.fontFamily,fontSize:e,fontWeight:t.fontWeight,fontStyle:t.fontStyle,lineHeight:parseFloat(t.lineHeight)||e*oP}};function Ua(t,e){Va??=document.createElement("canvas").getContext("2d"),Va.font=`${e.fontStyle} ${e.fontWeight} ${e.fontSize}px ${e.fontFamily}`;let i=t.split(`
`);return{width:Math.max(0,...i.map(s=>Va.measureText(s).width)),height:i.length*e.lineHeight,lines:i.length,lineHeight:e.lineHeight}}var iy=t=>{let[e,i,o,s]=t.padding.split(" ").map(Number);return[e||0,i||0,o||0,s||0]},oy=new WeakMap,sy=0;function lP(t){return t?oy.get(t)??(oy.set(t,++sy),sy):0}function cP(t){if(t instanceof HTMLImageElement)return{width:t.naturalWidth,height:t.naturalHeight};if(t instanceof HTMLVideoElement)return{width:t.videoWidth,height:t.videoHeight};let{width:e,height:i}=t;return{width:typeof e=="number"?e:0,height:typeof i=="number"?i:0}}var Tn=class extends HTMLElement{static observedAttributes=["class","style","data-ww-viewport","background","background-spacing","grid"];stats={flushes:0,styled:0,drawn:0,measured:0,routed:0};surface;overlay;forwarding=!1;#t=new Set;#o;#e;#i=new Map;#s=[];#n=new Map;#a=new Map;#c=new Set;#r=null;#u;#_=new Set;#$=new WeakMap;#p=null;#S=new WeakMap;#v=new Map;#l=new Set;#h=[];#k=!1;#x=!1;#w=!1;#f=!1;#C=!1;#z=null;#M=null;#m=null;#y=wn;#P=null;#d=null;#g=this.#b();constructor(){super();let e=this.attachShadow({mode:"open"});this.#e=this.#F("translate: 0px 0px; scale: 1; --ww-scene-zoom: 1; --ww-scene-counter: 1;"),e.innerHTML='<div part="surface" tabindex="-1"><div part="layer"><svg part="proxies"></svg><slot></slot><svg part="overlay"><path part="link"/><rect part="marquee"/><g part="handles"/></svg></div></div><span part="probe" hidden></span>',this.surface=e.firstElementChild,this.#u=e.lastElementChild,this.#o=e.querySelector("[part=proxies]"),this.overlay={marquee:e.querySelector("[part=marquee]"),link:e.querySelector("[part=link]"),handles:e.querySelector("[part=handles]")}}#F(e){let i=this.ownerDocument,o=ns(i,`[part=layer] { ${e} }`);return this.shadowRoot.adoptedStyleSheets=[rP(i),Da(i),o],o.cssRules[0].style}adoptedCallback(){this.#e=this.#F(this.#e.cssText)}connectedCallback(){let{signal:e}=this.#z=new AbortController,i=this.#g=this.#b();this.ownerDocument.fonts.ready.then(()=>{this.#g===i&&(i.fonts=!0,this.#B())}),this.mount(this.surface);let o=this.#M=new ResizeObserver(r=>this.#E(r));o.observe(this);let s=this.#m=new MutationObserver(r=>this.#H(r)&&this.#B());s.observe(this,Q0);for(let r of Ka)this.#o.addEventListener(r,a=>{let l=this.#S.get(a.target);l&&this.forward(a,l)},{signal:e});let n=r=>{let a=this.ownerOf(r.composedPath()[0]);a instanceof tt&&this.remeasure(a)};this.addEventListener("scroll",n,{signal:e,capture:!0}),this.addEventListener("toggle",n,{signal:e,capture:!0}),this.addEventListener("transitionend",n,{signal:e}),this.addEventListener("animationend",n,{signal:e}),e.addEventListener("abort",()=>{o.disconnect(),s.disconnect(),this.#d?.(),this.#d=null;for(let r of[...this.#i.keys()])this.#et(r);this.#l.clear(),this.#n.clear(),this.#v.clear(),this.#h=[],this.#s=[],this.unmount()}),this.connected(e),this.#tt(e),this.#ot(),this.#R(),this.restructure(),this.#ct(e)}disconnectedCallback(){this.#z?.abort(),this.#z=null,this.#M=this.#m=null}attributeChangedCallback(e){e==="data-ww-viewport"?this.#ot():e==="background"||e==="background-spacing"||e==="grid"?this.#R():this.restyle()}get background(){return this.#r}#R(){if(!this.#z)return;let e=this.getAttribute("background");if(e!=="dots"&&e!=="lines")return this.#r?(this.#r=null,this.restructure()):void 0;this.#r||(this.#r=document.createElement(aP())),this.#r.setAttribute("kind",e),this.#r.setAttribute("spacing",String(parseFloat(this.getAttribute("background-spacing")??"")||parseFloat(this.getAttribute("grid")??"")||20)),this.#l.add(this.#r),this.restructure()}#G(){let e=getComputedStyle(this),i=this.#u.style;i.color="",i.color=e.getPropertyValue("--ww-scene-grid-color").trim()||"color-mix(in srgb, currentColor 25%, transparent)";let o=getComputedStyle(this.#u).color,s={key:"",stroke:o,strokeWidth:parseFloat(e.getPropertyValue("--ww-scene-grid-size"))||1,dash:"none",fill:o,opacity:1,transition:"",fontFamily:"",fontSize:0,fontWeight:"",fontStyle:"",textAnchor:"",lineHeight:0,lineSet:!1,baseline:"",whiteSpace:"",background:"none",padding:"",radius:0,color:"",markerFill:"",markerSize:0};return s.key=Object.values(s).join("|"),s}invalidate(e,i){if(!this.#z||i&&e instanceof tt&&!iP.has(i))return;let o=e.parentElement instanceof ut?e.parentElement:e;this.#l.add(o),this.#B()}restructure(){this.#k=!0,this.#B()}refresh(){if(this.#z){for(let e of this.#c)this.#l.add(e);this.refreshed(),this.flush()}}restyle(){this.#x=!0,this.#B()}remeasure(e){for(let i of e?[e]:this.#i.keys())i instanceof tt&&this.#it(i);this.#B()}#B(){this.#C||!this.#z||(this.#C=!0,queueMicrotask(()=>this.#C&&this.flush()))}flush(){if(this.#C=!1,!this.#z)return;this.stats.flushes++,this.#H(this.#m.takeRecords()),this.#k&&this.#L();let e=this.#x;this.#k=this.#x=!1,this.#p=null;let i=this.#l;this.#l=new Set;let o=!1;for(let p of i){if(p instanceof xt)for(let m of p.children)this.#i.has(m)&&i.add(m);if(p instanceof tt){o=!0;for(let m of this.#a.get(p)??[])i.add(m)}}if(o)for(let p of this.#_)this.#i.has(p)&&i.add(p);if(o||e||[...i].some(p=>p instanceof ut))for(let p of this.#s)p instanceof ut&&p.route==="avoid"&&i.add(p);for(let p of i)(p instanceof tt||p instanceof xt)&&p.place();let s=[],n=new Set,a=[...[...e?this.#i.keys():i].filter(p=>!(p instanceof ut&&p.route==="avoid")),...this.#s.filter(p=>p instanceof ut&&p.route==="avoid"&&(e||i.has(p)))];for(let p of a){let m=this.#i.get(p);if(!m)continue;for(let k=m.parent;k&&!n.has(k);k=this.#i.get(k)?.parent??null)n.add(k);if(m.standIn&&m.parent&&i.has(m.parent)&&n.add(p),p instanceof tt){this.portsOf(p);continue}if(m.refused)continue;let b=p===this.#r?this.#G():this.#V(p),x=i.has(p)||e&&p instanceof ut&&p.childElementCount>0||!m.drawing?this.#T(p,m,b):m.drawing,w=this.#ft(p,x,b);m.style=b,m.drawing=x,!(w!==null&&w===m.signature)&&(m.signature=w,s.push([p,m]))}for(let[p,m]of s)this.stats.drawn++,this.draw(p,m.drawing,m.style),n.add(p);let l=[...new Set([...n,...i])].filter(p=>p instanceof xt&&p.hasAttribute("frame")&&this.#i.has(p)),c=p=>{let m=0;for(let b=this.groupOf(p);b;b=this.groupOf(b))m++;return m};for(let p of l.sort((m,b)=>c(b)-c(m))){let m=this.#i.get(p);if(m.refused||!m.drawing||m.drawing.type!=="group")continue;let b=this.#U(p,m.style??this.#V(p));if(JSON.stringify(b)===JSON.stringify(m.drawing.frame))continue;let y={...m.drawing,frame:b};m.drawing=y,m.signature=this.#ft(p,y,m.style),this.stats.drawn++,this.draw(p,y,m.style),n.add(p)}let u=[];for(let p of n){let m=this.#i.get(p);m&&this.#pt(p,m)&&u.push([m,p,this.outline(p)])}for(let[p,m,b]of u){let y=p.standIn.classList.contains("line"),x=y?this.extras(m).map(w=>Mi(w,!0)).join(""):"";p.standIn.setAttribute("d",Mi(b,!y)+x)}this.#f&&this.#bt();let d=this.#h.filter(p=>this.#i.has(p));this.#h=[],d.length&&this.measured(d),this.painted(),this.#N(),this.synced()}#b(){let e=()=>{};return{promise:new Promise(o=>e=o),done:e,over:!1,fonts:!1}}#N(){let e=this.#g;if(e.over||!e.fonts)return;let i=[...this.#i.keys()].filter(o=>o instanceof tt);i.length&&!i.some(o=>this.#i.get(o)?.ports?.rendered)||(e.over=!0,e.done(),this.tell(this,"ww-ready",{}))}get ready(){return this.#g.promise}#L(){let e=new Map,i=new Map([[null,[]]]),o=(s,n)=>{for(let r of s.children)r instanceof Ot&&(e.set(r,n),r instanceof tt||i.get(n).push(r),r instanceof xt&&(i.set(r,[]),o(r,r)))};this.#r&&(e.set(this.#r,null),i.get(null).push(this.#r)),o(this,null);for(let[s,n]of[...this.#i])(!e.has(s)||e.get(s)!==n.parent)&&this.#et(s);for(let[s,n]of e){if(this.#i.has(s))continue;let r={parent:n,style:null,drawing:null,signature:null,standIn:null,ports:null,ends:[],refused:!1};if(this.#i.set(s,r),this.#l.add(s),s instanceof Xt&&this.#c.add(s),s instanceof tt)this.#M.observe(s);else try{this.create(s)}catch(a){r.refused=!0,this.report("unsupported",a.message,s)}}for(let[s,n]of i)this.arrange(s,n.filter(r=>!this.#i.get(r).refused));this.#s=[...e.keys()].filter(s=>s!==this.#r),this.#f=!0,this.#n.clear();for(let s of this.#s)s.key&&this.#n.set(s.key,s),s instanceof ut&&this.#l.add(s)}#et(e){let i=this.#i.get(e);this.#i.delete(e),this.#l.delete(e),i.standIn?.remove(),i.parent&&this.#i.has(i.parent)&&this.#l.add(i.parent),this.dropped(e);for(let o of this.#v.values())o.users.delete(e);e instanceof Xt&&this.#c.delete(e),e instanceof ut&&(this.#mt(e,i,[]),this.#_.delete(e),this.#$.delete(e)),e instanceof tt?(this.#M.unobserve(e),this.#a.delete(e)):i.refused||this.destroy(e)}#E(e){for(let{target:i}of e)if(i===this)this.#Z(),this.resized(this.clientWidth,this.clientHeight);else if(i instanceof tt){let o=this.#i.get(i)?.ports;(!o||o.width!==i.offsetWidth||o.height!==i.offsetHeight)&&this.#it(i)}this.flush()}#Z(){this.#r&&(this.#l.add(this.#r),this.#B())}#H(e){let i=!1;for(let{target:o,type:s,attributeName:n}of e){let r=this.ownerOf(o);if(r instanceof he){if(s==="attributes")continue;this.#l.add(r)}else if(r instanceof ut){if(s==="attributes"&&o===r)continue;this.#l.add(r)}else if(r instanceof tt){if(s==="attributes"&&(o===r?sP:nP).has(n))continue;this.#it(r)}else continue;i=!0}return i}ownerOf(e){for(let i=e;i&&i!==this;i=i.parentNode??(i instanceof ShadowRoot?i.host:null))if(i instanceof Ot)return!this.#i.has(i)&&i.parentElement instanceof ut?this.#i.has(i.parentElement)?i.parentElement:null:this.#i.has(i)?i:null;return null}#it(e){let i=this.#i.get(e);i&&(i.ports=null,this.#l.add(e))}#V(e){this.stats.styled++;let i=getComputedStyle(e),o=e instanceof he,n=o||e instanceof xt&&e.hasAttribute("label")?ey(i):null,r={middle:"middle",central:"middle",mathematical:"middle",alphabetic:"alphabetic",ideographic:"alphabetic","text-after-edge":"bottom","text-bottom":"bottom"},a=i.backgroundColor==="rgba(0, 0, 0, 0)"||i.backgroundColor==="transparent",l={key:"",stroke:i.stroke,strokeWidth:parseFloat(i.strokeWidth)||0,dash:i.strokeDasharray,fill:i.fill,opacity:parseFloat(i.opacity),transition:i.transition,fontFamily:n?n.fontFamily:"",fontSize:n?n.fontSize:0,fontWeight:n?n.fontWeight:"",fontStyle:n?n.fontStyle:"",textAnchor:o?i.textAnchor:"",lineHeight:n?n.lineHeight:0,lineSet:!!n&&i.lineHeight!=="normal",baseline:o?r[i.dominantBaseline]??"top":"",whiteSpace:o?i.whiteSpace:"",background:o&&!a?i.backgroundColor:"none",padding:o?[i.paddingTop,i.paddingRight,i.paddingBottom,i.paddingLeft].map(c=>parseFloat(c)||0).join(" "):"",radius:o&&parseFloat(i.borderTopLeftRadius)||0,color:e instanceof xt?i.color:"",markerFill:e instanceof ut?i.getPropertyValue("--ww-scene-marker-fill").trim()||"none":"",markerSize:e instanceof ut&&parseFloat(i.getPropertyValue("--ww-scene-marker-size"))||0};return l.key=Object.values(l).join("|"),l}#A(e,i){let o=(e.textContent??"").trim();return/^pre/.test(i.whiteSpace)||i.whiteSpace==="break-spaces"?i.whiteSpace==="pre-line"?o.split(/\s*\n\s*/).map(s=>s.replace(/[ \t]+/g," ")):o.split(/\r?\n/):[o.replace(/\s+/g," ")]}#T(e,i,o){let{x:s,y:n}=e.at;if(e instanceof xt)return{type:"group",x:s,y:n,scale:e.scale,frame:i.drawing?.type==="group"?i.drawing.frame:null};if(e instanceof uo)return this.#nt(e,i,o);if(e instanceof ut)return this.#K(e,i,o);if(e instanceof Je){let r=e.getAttribute("kind"),a=e.num("rotate");return r==="circle"?{type:"circle",x:s,y:n,r:e.num("r")}:r==="polygon"?{type:"polygon",points:e.polygon.map(l=>({x:l.x+s,y:l.y+n})),origin:{x:s,y:n},rotate:a}:{type:"rect",x:s,y:n,width:e.preview?.width??e.num("width"),height:e.preview?.height??e.num("height"),radius:Math.max(0,e.num("radius")),rotate:a}}if(e instanceof Ae){let r=this.#D(e.picture,e),a=r?cP(r):{width:0,height:0},l=e.preview?.width??e.num("width",NaN),c=e.preview?.height??e.num("height",NaN);return Number.isNaN(l)&&(l=Number.isNaN(c)||!a.height?a.width:c*a.width/a.height),Number.isNaN(c)&&(c=a.width?l*a.height/a.width:a.height),{type:"image",x:s,y:n,width:l,height:c,picture:r,href:e.source?null:e.getAttribute("href")}}if(e instanceof Xt){let r=this.#D(e.texture,e);return{type:"sprites",items:e.items,texture:r,ready:!!r||!e.texture}}return{type:"text",x:s,y:n,text:this.#A(e,o).join(`
`),rotate:e.num("rotate")}}#nt(e,i,o){let s=this.#O(i.parent),n=Ee(s,Ee(this.#y,{x:0,y:0})),r=Ee(s,Ee(this.#y,{x:this.clientWidth,y:this.clientHeight})),a=e.spacing,[l,c]=[Math.floor(Math.min(n.x,r.x)/a)*a-a,Math.floor(Math.min(n.y,r.y)/a)*a-a],[u,d]=[Math.ceil(Math.max(n.x,r.x)/a)*a+a,Math.ceil(Math.max(n.y,r.y)/a)*a+a];return{type:"grid",kind:e.getAttribute("kind")==="lines"?"lines":"dots",spacing:a,r:o.strokeWidth,area:{x:l,y:c,width:u-l,height:d-c}}}#U(e,i){if(!e.hasAttribute("frame"))return null;let o=[];for(let d of e.children){let p=this.#i.get(d);p&&o.push(...this.#Y(d,p))}let s=pe(o);if(!s)return null;let n=Math.max(0,e.num("padding",8)),r=(e.getAttribute("label")??"").trim(),a=r?Ua(r,{fontFamily:i.fontFamily,fontSize:i.fontSize,fontWeight:i.fontWeight,fontStyle:i.fontStyle,lineHeight:i.lineHeight}):null,l=a?a.height:0,c=Math.max(s.width+2*n,a?a.width+2*n:0),u={x:s.x-n,y:s.y-n-l,width:c,height:s.height+2*n+l};return{...u,radius:Math.max(0,e.num("radius")),interactive:e.hasAttribute("selectable")||e.hasAttribute("movable"),label:a?{text:r,x:u.x+n,y:u.y+n/2}:null}}#Y(e,i){return[...this.#ut(e,i),...this.#dt(i).flat()]}#q(e){let i=this.transformOf(e),o=oe(i,e.at);return{kind:e.outline??"rect",x:o.x,y:o.y,width:e.offsetWidth*i.k,height:e.offsetHeight*i.k,radius:e.num("radius")*i.k}}#J(){if(!this.#p){this.#p=[];for(let[e]of this.#i){if(!(e instanceof tt)||!(e.offsetWidth||e.offsetHeight))continue;let{x:i,y:o,width:s,height:n}=this.#q(e);this.#p.push({node:e,box:{x:i,y:o,width:s,height:n}})}}return this.#p}#rt(e,i){let o=[],s=!0;for(let n of this.#s){if(n===e){s=!1;continue}if(!(n instanceof ut)||!s&&n.route==="avoid")continue;let r=this.#i.get(n);if(r.drawing?.type!=="path"||r.refused)continue;let a=this.#O(r.parent);o.push(r.drawing.points.map(l=>Ee(i,oe(a,l))))}return o}#W(e,i,o,s){let n=w=>{if(!w)return null;let k=Ee(i,w);return{...w,x:k.x,y:k.y,width:w.width/i.k,height:w.height/i.k,radius:w.radius/i.k}},[r,a]=[Ee(i,o.at),Ee(i,s.at)],[l,c]=[n(o.outline),n(s.outline)],u=[l,c],d=(w,k)=>({x:w.x-k.x,y:w.y-k.y}),p=e.route,m=e.loop,b=e.bend,y=e.waypoints,x;if(m!==null&&o.node===s.node){let w=n(this.#q(o.node)),k=o.centre&&s.centre,T=(m-90)*Math.PI/180,A=kn(w,{x:Math.cos(T),y:Math.sin(T)}),S=Math.max(14,.4*Math.min(w.width,w.height));x=Mm(r,a,m,k?Math.hypot(A.x-(w.x+w.width/2),A.y-(w.y+w.height/2))+2*S:2*S),k&&(u=[w,w])}else if(y.length)x={type:"poly",points:[r,...y.map(k=>({x:(k.from==="end"?a.x:r.x)+k.x,y:(k.from==="end"?a.y:r.y)+k.y})),a]};else if((p==="arc"||p==="straight")&&(b??(p==="arc"?.25:0))!==0)x={type:"quad",a:r,c:zm(r,a,b??.25),b:a};else if(p==="step"||p==="curve"||p==="orthogonal"||p==="avoid"){let[w,k,T,A]=[r,a,o.side,s.side];if(l&&(T=os(d(a,r)),w=kn(l,T),u=[null,u[1]]),c&&(A=os(d(r,a)),k=kn(c,A),u=[u[0],null]),p==="orthogonal"||p==="avoid"){let S=this.#J().filter(({node:L})=>p==="avoid"||L!==o.node&&L!==s.node).map(({box:L})=>{let I=Ee(i,L);return{x:I.x,y:I.y,width:L.width/i.k,height:L.height/i.k}}),E;if(p==="avoid"){let L=this.#rt(e,i),I=JSON.stringify([w,T,k,A,S,L]),C=this.#$.get(e);C?.key===I?E=C.points:(this.stats.routed++,E=Pm(w,T,k,A,S,ty,L),this.#$.set(e,{key:I,points:E}))}else E=Om(w,T,k,A,S,ty);x=E.length?{type:"poly",points:E}:null}else x=km(w,k,p,T,A)}else x=Pa(r,a);return x?u[0]||u[1]?Em(x,u[0]&&(w=>Oi(u[0],w)),u[1]&&(w=>Oi(u[1],w))):x:null}#K(e,i,o){let{x:s,y:n}=e.at,r=e.hitWidth,a=r!==null?Math.max(r,o.strokeWidth):e.hasAttribute("selectable")||e.hasAttribute("movable")||e.hasAttribute("rewire")?Math.max(ny,o.strokeWidth):0,l=this.#Q(e.getAttribute("from")),c=this.#Q(e.getAttribute("to"));this.#mt(e,i,[...new Set([l?.node,c?.node].filter(w=>!!w))]),e.route==="orthogonal"?this.#_.add(e):this.#_.delete(e);let u={type:"path",d:"",points:[],hit:a,markers:[],labels:[]},d;if(e.attached){if(!l?.at||!c?.at)return u;d=this.#W(e,this.#O(i.parent),l,c)}else{let w=(e.points??[]).map(k=>({x:k.x+s,y:k.y+n}));d=w.length?{type:"poly",points:w}:null}if(!d)return u;let[p,m]=[e.markerStart,e.markerEnd],b=[],y=d;if(p!=="none"||m!=="none"){let w=o.markerSize||Lm(o.strokeWidth),k=xn(p,w)+xn(m,w),T=Math.hypot(co(d).x-lo(d).x,co(d).y-lo(d).y);k>.8*T&&T>0&&(w*=.8*T/k);for(let A of[!0,!1]){let S=A?p:m;if(S==="none")continue;let[E,L]=[A?lo(d):co(d),xn(S,w)];y=A?Tm(y,L):Am(y,L);let I=A?lo(y):co(y),C={x:E.x-I.x,y:E.y-I.y},R=Math.hypot(C.x,C.y),D=L>0&&R>1e-6?{x:C.x/R,y:C.y/R}:Dm(d,A),nt=Im(S,E,D,w);nt&&b.push(nt)}}let x=this.#ht(e,La(d,32));return{type:"path",d:_m(y),points:La(y),hit:a,markers:b,labels:x}}#ht(e,i){let o=[];for(let s of e.children){if(!(s instanceof he))continue;let n=this.#V(s),r=this.#A(s,n),a=Ua(r.join(`
`),{fontFamily:n.fontFamily,fontSize:n.fontSize,fontWeight:n.fontWeight,fontStyle:n.fontStyle,lineHeight:n.lineHeight}),[l,c,u,d]=iy(n),[p,m]=[a.width+d+c,a.height+l+u],b=Fm(i,{where:s.where,along:s.num("along"),side:s.side,gap:s.num("gap",4),follow:s.hasAttribute("follow"),rotate:s.num("rotate"),width:p,height:m}),y=ss({x:(d-c)/2,y:(l-u)/2},{x:0,y:0},b.rotate);o.push({...b,width:p,height:m,shift:y,lines:r,style:n})}return o}#ft(e,i,o){if(i.type==="sprites")return null;let s;i.type==="path"?s=`${i.d}|${i.hit}|${JSON.stringify(i.markers)}|${JSON.stringify(i.labels)}`:i.type==="polygon"?s=`${Mi(i.points)}|${i.origin.x}|${i.origin.y}|${i.rotate}`:i.type==="image"?s=[i.x,i.y,i.width,i.height,i.href,lP(i.picture)].join("|"):s=JSON.stringify(i);let n=[e.hasAttribute("selected"),e.hasAttribute("selectable"),e.hasAttribute("movable"),e.getAttribute("aria-label")].join("|");return`${i.type}|${s}|${o.key}|${n}`}#mt(e,i,o){for(let s of i.ends)o.includes(s)||this.#a.get(s)?.delete(e);for(let s of o){let n=this.#a.get(s)??new Set;this.#a.set(s,n.add(e))}i.ends=o}#D(e,i){if(!e)return null;if(typeof e!="string"&&!(e instanceof HTMLImageElement)||typeof e!="string"&&e.complete&&e.naturalWidth>0)return e;let o=this.#v.get(e);if(o)o.status==="failed"&&!o.users.has(i)&&this.#X(e,i);else{let s=typeof e=="string"?Object.assign(new Image,{crossOrigin:"anonymous",src:e}):e,n=o={image:s,status:"loading",users:new Set};this.#v.set(e,n),s.decode().then(()=>"ready",()=>"failed").then(r=>{if(this.#v.get(e)===n){n.status=r;for(let a of n.users)r==="ready"?a.changed():this.#X(e,a)}})}return o.users.add(i),o.status==="ready"?o.image:null}#X(e,i){let o=typeof e=="string"?`"${e.length>80?`${e.slice(0,80)}…`:e}"`:"source";this.report("load",`The picture ${o} of <${i.localName}> could not be loaded.`,i)}#O(e){return e?wm(this.#O(this.#i.get(e)?.parent??null),{...e.at,k:e.scale}):wn}transformOf(e){return this.#O(this.#i.get(e)?.parent??null)}portsOf(e){let i=this.#i.get(e);return i?(i.ports||(this.stats.measured++,this.#h.push(e),i.ports=V0(e,o=>this.#m?.observe(o,Q0))),i.ports):null}portAt(e,i){let o=e.at;return oe(this.transformOf(e),{x:o.x+i.at.x,y:o.y+i.at.y})}#Q(e){if(!e)return null;let i=e.lastIndexOf(":"),o=this.#n.get(i<0?e:e.slice(0,i));if(!(o instanceof tt))return null;let s=this.portsOf(o),n=s?.byName.get(i<0?"":e.slice(i+1))??s?.byName.get("");if(!n)return{node:o,at:null,side:{x:0,y:0},outline:null,centre:!1};let r=n.element===null;if(r&&i<0&&o.outline){let a=this.#q(o);return{node:o,at:{x:a.x+a.width/2,y:a.y+a.height/2},side:{x:0,y:0},outline:a,centre:r}}return{node:o,at:this.portAt(o,n),side:n.side,outline:null,centre:r}}portPosition(e){return this.#Q(e)?.at??null}resolve(e){if(!e)return null;let i=e.lastIndexOf(":"),o=this.#n.get(i<0?e:e.slice(0,i));if(!(o instanceof tt))return null;let s=i<0?"":e.slice(i+1);if(!s)return{node:o,element:o,name:s};let n=this.portsOf(o)?.byName.get(s)?.element;return n?{node:o,element:n,name:s}:null}endsOf(e){this.#j();let i=o=>{let s=this.resolve(o);return s&&o?{reference:o,node:s.node,port:s.name,element:s.element}:null};return{from:i(e.getAttribute("from")),to:i(e.getAttribute("to"))}}nodeOutline(e){return this.#q(e)}wiresAt(e){this.#j();let i=r=>r?.endsWith(":")?r.slice(0,-1):r??"",o=i(e),s=o.lastIndexOf(":"),n=this.#n.get(s<0?o:o.slice(0,s));return n instanceof tt?[...this.#a.get(n)??[]].filter(r=>this.#i.has(r)&&(i(r.getAttribute("from"))===o||i(r.getAttribute("to"))===o)):[]}get viewport(){return this.#P}set viewport(e){e!==this.#P&&(this.#P=e,this.#ot())}get view(){return this.#y}get windowed(){return this.hasAttribute("data-ww-viewport")||!!this.parentElement?.hasAttribute("data-ww-viewport")}#ot(){this.#d?.(),this.#d=null;let e=this.#z&&this.getAttribute("data-ww-viewport")==="canvas"?this.#P:null;if(!e)return this.#I(wn);let i=()=>{let{x:o,y:s,scale:n}=e.getSnapshot();this.#I({x:o,y:s,k:n})};this.#d=e.subscribe(i),i()}#I(e){let i=this.#y;e.x===i.x&&e.y===i.y&&e.k===i.k||(this.#y=e,this.#Z(),this.#e.setProperty("translate",`${e.x}px ${e.y}px`),this.#e.setProperty("scale",String(e.k)),this.#e.setProperty("--ww-scene-zoom",String(e.k)),this.#e.setProperty("--ww-scene-counter",String(e.k>0?1/e.k:1)),this.viewed(e),this.zoomed())}toSurface(e,i){let o=this.getBoundingClientRect(),s=o.width/this.offsetWidth||1;return{x:(e-o.left)/s-this.clientLeft,y:(i-o.top)/s-this.clientTop}}toScene(e,i){return Ee(this.#y,this.toSurface(e,i))}toClient(e,i){let o=oe(this.#y,{x:e,y:i}),s=this.getBoundingClientRect(),n=s.width/this.offsetWidth||1;return{x:s.left+(o.x+this.clientLeft)*n,y:s.top+(o.y+this.clientTop)*n}}itemsAt(e,i={}){this.#j();let o=i.client?this.toScene(e.x,e.y):e,s=[],n=[...this.#s].reverse();for(let r of[!0,!1])for(let a of n){if(a instanceof tt!==r)continue;let l=this.#i.get(a);!l||l.refused||!this.#at(a,l,o)||getComputedStyle(a).pointerEvents!=="none"&&s.push(a)}return s}itemAt(e,i={}){return this.itemsAt(e,i)[0]??null}#at(e,i,o){if(e instanceof tt)return(e.offsetWidth>0||e.offsetHeight>0)&&Oi(this.#q(e),o);let s=this.transformOf(e).k,n=i.drawing;if(e instanceof xt){if(n?.type!=="group"||!n.frame)return!1;let r=pe(this.#lt(i.parent,Ye(n.frame).map(a=>oe({x:n.x,y:n.y,k:n.scale},a))));return!!r&&o.x>=r.x&&o.x<=r.x+r.width&&o.y>=r.y&&o.y<=r.y+r.height}if(n?.type==="path"){let r=Math.max(n.hit,i.style?.strokeWidth??0)/2*s;return Hm(this.outline(e),o.x,o.y)<=r||this.extras(e).some(a=>Ra(a,o))}if(n?.type==="circle"){let r=oe(this.transformOf(e),n);return Math.hypot(o.x-r.x,o.y-r.y)<=n.r*s}return n?.type==="grid"||n?.type==="sprites"?!1:Ra(this.outline(e),o)}#lt(e,i){let o=this.#O(e);return i.map(s=>oe(o,s))}#j(){this.#z&&(this.#C||this.#l.size||this.#k)&&this.flush()}extent(){this.#j();let e=[];for(let[i,o]of this.#i)if(!(i instanceof xt&&!i.hasAttribute("frame"))&&!(i instanceof uo))if(i instanceof Xt){let s=this.#O(o.parent);for(let n of i.items)e.push(oe(s,n))}else e.push(...this.outline(i),...this.extras(i).flat());return pe(e)}drawingOf(e){return this.#j(),this.#i.get(e)?.drawing??null}styleOf(e){return this.#j(),this.#i.get(e)?.style??null}#tt(e){this.ownerDocument.addEventListener(Wm,()=>{this.restyle(),this.remeasure()},{signal:e}),e.addEventListener("abort",qm(this.getRootNode()),{once:!0})}get#st(){return{root:this,extent:()=>this.extent(),drawingOf:e=>this.drawingOf(e),styleOf:e=>this.styleOf(e),measureText:(e,i)=>this.measureText(e,i)}}toSVG(e){return qa(this.#st,e)?.svg??null}toImage(e){return X0(this.#st,e)}get printing(){return this.#w}#ct(e){let i=this.ownerDocument.defaultView;if(!i)return;let o=i.matchMedia("print"),s=!1,n=()=>{let r=!e.aborted&&(s||o.matches);r!==this.#w&&(r&&this.flush(),this.#w=r,this.printed(r))};i.addEventListener("beforeprint",()=>{s=!0,n()},{signal:e}),i.addEventListener("afterprint",()=>{s=!1,n()},{signal:e}),o.addEventListener("change",()=>{this.restyle(),this.remeasure(),n(),this.#j()},{signal:e}),e.addEventListener("abort",n,{once:!0}),n()}outline(e){let i=this.#i.get(e);if(!i)return[];let o=this.#O(i.parent);return this.#ut(e,i).map(s=>oe(o,s))}extras(e){let i=this.#i.get(e);if(!i)return[];let o=this.#O(i.parent);return this.#dt(i).map(s=>s.map(n=>oe(o,n)))}#dt(e){let i=e.drawing;return i?.type!=="path"?[]:[...i.markers.map(Rm),...i.labels.map(o=>jm(o.x,o.y,o.width,o.height,o.rotate))]}#ut(e,i){if(e instanceof tt){let[s,n]=[e.offsetWidth,e.offsetHeight];return s||n?Ye({...e.at,width:s,height:n}):[]}if(e instanceof xt){let s={...e.at,k:e.scale},n=[];for(let l of e.children){let c=this.#i.get(l);if(c)for(let u of this.#Y(l,c))n.push(oe(s,u))}let r=i.drawing?.type==="group"?i.drawing.frame:null;r&&n.push(...Ye(r).map(l=>oe(s,l)));let a=pe(n);return a?Ye(a):[]}let o=i.drawing;if(o?.type==="path")return o.points;if(o?.type==="polygon")return o.points.map(s=>ss(s,o.origin,o.rotate));if(o?.type==="rect")return Ye(o).map(s=>ss(s,{x:o.x+o.width/2,y:o.y+o.height/2},o.rotate));if(o?.type==="image")return Ye(o);if(o?.type==="circle")return Ye({x:o.x-o.r,y:o.y-o.r,width:2*o.r,height:2*o.r});if(o?.type==="text"){let s=this.measure(e);if(!s)return[];let[n,r,a,l]=iy(i.style);return Ye({x:s.x-l,y:s.y-n,width:s.width+l+r,height:s.height+n+a}).map(c=>ss(c,{x:o.x,y:o.y},o.rotate))}return[]}measureText(e,i){let o=ey(getComputedStyle(i instanceof Element?i:this));return Ua(e,i&&!(i instanceof Element)?{...o,...i}:o)}#pt(e,i){if(!(!(e instanceof tt||e instanceof Xt)&&(e.hasAttribute("selectable")||e.hasAttribute("movable"))))return i.standIn&&(this.#f=!0),i.standIn?.remove(),i.standIn=null,!1;i.standIn||(i.standIn=document.createElementNS(eP,"path"),i.standIn.setAttribute("part","proxy"),i.standIn.setAttribute("tabindex","0"),i.standIn.setAttribute("role","img"),this.#S.set(i.standIn,e),this.#o.append(i.standIn),this.#f=!0);let s=e.getAttribute("aria-label")??e.key;return i.standIn.getAttribute("aria-label")!==s&&i.standIn.setAttribute("aria-label",s),i.standIn.classList.toggle("line",e instanceof ut),i.standIn.classList.toggle("selected",e.hasAttribute("selected")),!0}#bt(){this.#f=!1;let e=this.#o.firstElementChild;for(let i of this.#s){let o=this.#i.get(i)?.standIn;o&&(o===e?e=e.nextElementSibling:this.#o.insertBefore(o,e))}}standInOf(e){return this.#i.get(e)?.standIn??null}standInItem(e){return(e&&this.#S.get(e))??null}forward(e,i,o=e.type){(o==="pointerover"||o==="pointerout")&&(i.setState("hover",o==="pointerover"),this.invalidate(i));let s=new e.constructor(o,e);e.defaultPrevented&&s.preventDefault(),this.forwarding=!0;let n=!1;try{n=!i.dispatchEvent(s)}finally{this.forwarding=!1}return n&&e.preventDefault(),o===e.type&&(n||o!=="pointerdown"||!this.windowed)&&e.stopPropagation(),n}fire(e,i,o){return e.dispatchEvent(new CustomEvent(i,{detail:o,bubbles:!0,composed:!0,cancelable:!0}))}tell(e,i,o){e.dispatchEvent(new CustomEvent(i,{detail:o,bubbles:!0,composed:!0}))}report(e,i,o){let s={code:e,message:i,item:o};this.fire(o??this,"ww-sceneerror",s)&&_e(this,`${e}:${i}`,`<ww-scene>: ${i}`)}setState(e,i){i?this.#t.add(e):this.#t.delete(e)}get items(){return this.#s}has(e){return this.#i.has(e)}recorded(e){return this.#i.get(e)?.drawing??null}groupOf(e){return this.#i.get(e)?.parent??null}connected(e){}printed(e){}refreshed(){}measured(e){}dropped(e){}painted(){}synced(){}zoomed(){}resized(e,i){}};var ry="input, textarea, select, [contenteditable]",dP=`${ry}, button, a[href]`,ay={ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0},ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1}},Cn=t=>Object.hasOwn(ay,t),ls=t=>t?.endsWith(":")?t.slice(0,-1):t??"",uP=24,Ga=500,pP=600,zn=class extends Tn{can=null;undoHost=null;rendered=null;whileAllowed=null;messages;changed=null;#t=new Ve(this,q0,()=>{let e=this.messages;return(typeof e=="function"?e():e)??{}});#o=new Ve(this,Ks);#e=()=>{};#i=null;#s=!1;#n=null;#a=null;#c=new Map;#r=null;#u=null;#_=null;#$=-1/0;#p=new WeakMap;#S="";#v=(e,i)=>this.toScene(e,i);connected(e){this.#r=e;let i=this.getRootNode();if(i instanceof ShadowRoot){let r=An(i);this.#e=r.announce,e.addEventListener("abort",r.release)}let o=this.#t.follow(()=>this.refreshed()),s=this.#o.follow(()=>{});this.addEventListener("pointerdown",this.#F,{signal:e}),this.addEventListener("contextmenu",this.#it,{signal:e}),this.addEventListener("click",this.#Z,{signal:e}),this.addEventListener("keydown",this.#X,{signal:e}),this.addEventListener("keyup",this.#mt,{signal:e}),this.addEventListener("focusout",this.#O,{signal:e});let n=r=>{this.#i?.down.pointerType==="touch"&&r.cancelable&&r.preventDefault()};this.addEventListener("touchmove",n,{signal:e,passive:!1}),this.addEventListener("contextmenu",n,{signal:e}),e.addEventListener("abort",()=>{o(),s(),this.#i?.cancel(),this.#D(!1,!0),this.#wt(!1,!0),this.#gt(),this.overlay.handles.replaceChildren(),this.#S="";for(let r of[...this.#c.keys()])this.#_t(r);this.#e=()=>{}})}#l(e,i,o){return this.can?.(e,i,o)!==!1}#h(e,i,o){let s=this.whileAllowed?.(e,i),n=()=>{this.#e(this.#o.current.notAllowed),o()};s?.aborted?n():s?.addEventListener("abort",n,{once:!0})}async#k(e,i){let o=this.#x(),s=!1;try{e&&await ho(o,async()=>{s=e(),s&&await this.rendered?.()})}finally{i(),this.flush()}return s}#x(){let e=this.getRootNode().host??this,i=this.undoHost;if(i==="outermost"){let o=e;for(let s=o.getRootNode();s instanceof ShadowRoot;s=o.getRootNode())o=s.host;return o}return(typeof i=="function"?i():i)??e}get#w(){let e=this.getAttribute("select");return e==="single"||e==="multiple"?e:"none"}get grid(){return parseFloat(this.getAttribute("grid")??"")||0}get moveStep(){let e=parseFloat(this.getAttribute("move-step")??"");return e>0?e:0}get marquee(){return this.#s}selection(){return this.items.filter(e=>e.hasAttribute("selected"))}#f(e){let i=this.selection();return i.length===e.length&&e.every(o=>i.includes(o))?!0:this.fire(this,"ww-select",{keys:e.map(o=>o.key),items:e})}#C(e){let i=this.selection();return i.includes(e)?i.filter(o=>o!==e):[...i,e]}#z(){return this.items.filter(e=>e.hasAttribute("selectable")&&this.#l("select",e))}#M(e){return!e.hasAttribute("movable")||e instanceof Xt||e instanceof ut&&e.attached?!1:this.#l("move",e)}#m(e){for(let i=e;i;i=this.groupOf(i))if(i.hasAttribute("selectable")||i.hasAttribute("movable"))return i;return null}#y(e){let i=e instanceof tt?e:this.standInOf(e);i&&i.tabIndex>=0&&i.focus({preventScroll:!0})}#P(e){let i=e.composedPath(),o=i.slice(0,i.indexOf(this)).filter(r=>r instanceof Element),s=o.find(r=>r instanceof Ot)??null,n=s?o.slice(0,o.indexOf(s)):o;return{inside:o,hit:s,within:n,control:n.some(r=>r.matches(dP))}}#d(e){return{...this.toScene(e.clientX,e.clientY),clientX:e.clientX,clientY:e.clientY}}#g(e){return{x:e.x,y:e.y,clientX:e.clientX,clientY:e.clientY}}#F=e=>{if(e.button!==0||e.defaultPrevented||this.#i)return;this.#D(!0),this.#wt(!1);let{inside:i,hit:o,within:s,control:n}=this.#P(e),r=o?void 0:i.find(u=>this.#p.has(u));if(r)return void this.#ot(e,this.#p.get(r),r.dataset.wwHandle);if(o instanceof tt){let u=s.find(d=>d.hasAttribute("data-ww-handle"));if(u)return void this.#ot(e,o,u.dataset.wwHandle);if(this.#R(e,o,s,n))return}else if(o instanceof ut&&!n&&this.#G(e,o))return;let a=o&&this.#m(o),l=!!a&&a.hasAttribute("selectable")&&this.#w!=="none"&&this.#l("select",a),c=!!a&&!n&&this.#M(a);if(a&&(l||c))return n||this.#L(e,o),void this.#V(e,a,l,c,n);!n&&!(this.forwarding&&this.windowed)&&(this.#L(e,o),this.#A(e))};#R(e,i,o,s){let n=o.find(u=>u.hasAttribute("data-ww-port"))??(!s&&(i.hasAttribute("data-ww-link")||i.hasAttribute("data-ww-accept"))?i:null),r=n?ls(this.#at(i,n)):null,a=r===null?[]:this.wiresAt(r).reverse();for(let u of a){let d=u.hasAttribute("selected")&&u.rewire.find(p=>ls(u.getAttribute(p))===r);if(d)return this.#yt(e,u,d),!0}let c=o.find(u=>u.hasAttribute("data-ww-link"))??(!s&&i.hasAttribute("data-ww-link")?i:null);if(c&&!this.#lt(i,c))return this.#bt(e,i,c),!0;if(!n)return!1;for(let u of a){let d=u.rewire.find(p=>ls(u.getAttribute(p))===r);if(d)return this.#yt(e,u,d),!0}return!1}#G(e,i){let o=i.rewire;if(!o.length||!i.attached)return!1;let s=this.outline(i);if(s.length<2)return!1;let n=this.toScene(e.clientX,e.clientY),r=16/this.view.k,a=c=>{let u=c==="from"?s[0]:s[s.length-1];return Math.hypot(u.x-n.x,u.y-n.y)},l=o.filter(c=>a(c)<=r).sort((c,u)=>a(c)-a(u))[0];return l?(this.#yt(e,i,l),!0):!1}#B(e,i){let o=this.#m(e)??e,s=[];for(let n=this.groupOf(e);n;n=this.groupOf(n))s.push(n);return{key:o.key,item:o,hit:e,groups:s,target:i}}#b(e,i,o,s,n,r){let a=this.#B(e,i),{shiftKey:l,ctrlKey:c,altKey:u,metaKey:d}=n;this.tell(a.item,"ww-activate",{...a,via:o,count:s,shiftKey:l,ctrlKey:c,altKey:u,metaKey:d,pointer:r})}#N(e,i,o){let{shiftKey:s,ctrlKey:n,altKey:r,metaKey:a,pointerType:l}=i;this.tell(this,"ww-background",{gesture:e,point:o,pointerType:l,shiftKey:s,ctrlKey:n,altKey:r,metaKey:a})}#L(e,i){let o=new AbortController,s=AbortSignal.any([o.signal,this.#r]),n=m=>m.pointerId===e.pointerId,r=m=>Math.hypot(m.clientX-e.clientX,m.clientY-e.clientY)>=4,a=e.pointerType==="touch",l=this.#E(e),c=i&&(this.#m(i)??i),u=a&&this.#w==="multiple"&&(!c||c.hasAttribute("selectable")),d=!1,p=window.setTimeout(()=>{a&&(d=!0),!i&&!u&&(d=!0,this.#N("longpress",e,this.#d(e))),a&&!u&&(this.#$=performance.now(),this.#H(i,l,"touch",e))},Ga);s.addEventListener("abort",()=>clearTimeout(p)),window.addEventListener("pointermove",m=>n(m)&&r(m)&&o.abort(),{signal:s}),window.addEventListener("pointercancel",m=>n(m)&&o.abort(),{signal:s}),window.addEventListener("pointerup",m=>{n(m)&&(o.abort(),!r(m)&&!d&&setTimeout(()=>this.#et(e,m,i,l),0))},{signal:s})}#et(e,i,o,s){if(!this.isConnected||o&&!this.has(o))return;let n=this.#_,a=!!n&&i.timeStamp-n.time<450&&n.item===o&&Math.hypot(i.clientX-n.x,i.clientY-n.y)<8?n.count+1:1;this.#_={time:i.timeStamp,x:i.clientX,y:i.clientY,item:o,count:a};let l=this.#d(i);if(o)return this.#b(o,s,"pointer",a,i,l);this.#N("click",i,l),a===2&&this.#N("dblclick",i,l)}#E(e){let i=e.composedPath()[0];return i instanceof Element?i:null}#Z=e=>{if(e.detail!==0)return;let{hit:i,control:o}=this.#P(e);!i||o||this.#b(i,this.#E(e),"keyboard",1,e,null)};#H(e,i,o,s){let n=this.#d(s),r=e&&o==="keyboard"?pe(this.outline(e)):null;if(r){let c={x:r.x+r.width/2,y:r.y+r.height/2},u=this.toClient(c.x,c.y);n={...c,clientX:u.x,clientY:u.y}}let a=e?e instanceof tt?"node":e instanceof ut?"path":e instanceof Je?"shape":e instanceof he?"text":e instanceof Ae?"image":e instanceof xt?"group":"sprites":"background",l=e?{kind:a,...this.#B(e,i),point:n,via:o}:{kind:a,key:"",item:null,hit:null,groups:[],target:i,point:n,via:o};return this.fire(e??this,"ww-context",l)}#it=e=>{if(performance.now()-this.#$<1e3)return void e.preventDefault();let{inside:i,hit:o}=this.#P(e),s=e.pointerType;this.#H(o,i[0]??null,s===""?"keyboard":s==="touch"?"touch":"pointer",e)||e.preventDefault()};async#V(e,i,o,s,n){let r=this.#w==="multiple",a=e.shiftKey||e.ctrlKey||e.metaKey,l=!1,c=m=>{let b=i.hasAttribute("selected");return m?this.#f(r?this.#C(i):b?[]:[i]):b?(l=this.selection().length>1,!0):this.#f([i])},u=o&&r&&!a&&!n&&e.pointerType==="touch";if(o&&!u&&!c(a)||(n||(e.preventDefault(),this.#y(i)),!s&&!l&&!u))return;let d=this.#i=new fe(this,e,{convert:this.#v});if(u){let m=window.setTimeout(()=>{!u||d.moved||(u=!1,c(!0)||d.cancel(),l=!1)},Ga);d.ended.addEventListener("abort",()=>clearTimeout(m))}s&&this.#h(()=>this.#l("move",i),d.ended,()=>d.cancel());let p=null;for await(let m of d)u&&(u=!1,c(!1)||d.cancel()),!(!s||d.cancelled)&&(p??=this.#U(i),this.#W(p,m.dx,m.dy,this.#g(m)));this.#i=null,u&&!d.cancelled&&c(!1),p?await this.#ht(p,d.moved&&!d.cancelled,this.#g(d.last)):l&&!d.cancelled&&!d.moved&&this.#f([i])}#A(e){if(this.#w==="none")return;let i=this.#w==="multiple";if(i&&e.shiftKey)return void this.#T(e);let o=new AbortController,s=AbortSignal.any([o.signal,this.#r]),n=l=>l.pointerId===e.pointerId,r=l=>Math.hypot(l.clientX-e.clientX,l.clientY-e.clientY)>=4,a=i&&e.pointerType==="touch"?window.setTimeout(()=>(o.abort(),void this.#T(e)),Ga):0;s.addEventListener("abort",()=>clearTimeout(a)),window.addEventListener("pointermove",l=>n(l)&&r(l)&&o.abort(),{signal:s}),window.addEventListener("pointercancel",l=>n(l)&&o.abort(),{signal:s}),window.addEventListener("pointerup",l=>{n(l)&&(o.abort(),r(l)||this.#f([]))},{signal:s})}async#T(e){e.preventDefault();let i=this.#i=new fe(this,e,{convert:this.#v}),{marquee:o}=this.overlay,s=this.toScene(e.clientX,e.clientY),n=null;this.#nt(!0);for await(let l of i){n={x:Math.min(s.x,l.x),y:Math.min(s.y,l.y),width:Math.abs(l.x-s.x),height:Math.abs(l.y-s.y)};for(let[c,u]of Object.entries(n))o.setAttribute(c,String(u));o.classList.add("shown")}if(this.#i=null,o.classList.remove("shown"),this.#nt(!1),i.cancelled||!n)return;let r=n,a=this.#z().filter(l=>{let c=this.outline(l),u=pe(c);return l instanceof ut?Bm(c,r)||this.extras(l).some(d=>{let p=pe(d);return!!p&&Ia(p,r)}):!!u&&Ia(u,r)});this.#f([...new Set([...this.selection(),...a])])}#nt(e){e!==this.#s&&(this.#s=e,this.setState("marquee",e),this.changed?.())}#U(e){let i=e.hasAttribute("selected")?this.selection().filter(r=>r===e||this.#M(r)):[e],o=r=>{for(let a=this.groupOf(r);a;a=this.groupOf(a))if(i.includes(a))return!0;return!1},s=i.filter(r=>!o(r)),n=new Map(s.map(r=>[r,r.hasAttribute("bounds")?this.#q(r):null]));return{lead:e,items:s,delta:{x:0,y:0},clamped:{x:!1,y:!1},announced:!1,boxes:n}}#Y(e){let[i,o,s,n]=(e.getAttribute("bounds")??"").trim().split(/[\s,]+/).map(Number);return[i,o,s,n].every(Number.isFinite)&&s>=0&&n>=0?{x:i,y:o,width:s,height:n}:null}#q(e){if(e instanceof tt)return{x:e.num("x"),y:e.num("y"),width:e.offsetWidth,height:e.offsetHeight};let i=pe(this.outline(e));if(!i)return null;let{x:o,y:s,k:n}=this.transformOf(e);return{x:(i.x-o)/n,y:(i.y-s)/n,width:i.width/n,height:i.height/n}}#J(e){return Math.max(0,e.num("grid",this.grid))}#rt(e,i){let o=this.transformOf(e.lead).k,s={x:-1/0,y:-1/0},n={x:1/0,y:1/0};for(let a of e.items){let l=o/this.transformOf(a).k,c=a.getAttribute("axis");for(let p of["x","y"]){let m=a.num(p);c===(p==="x"?"y":"x")&&(s[p]=n[p]=0);let[b,y]=[a.num(`min-${p}`,-1/0),a.num(`max-${p}`,1/0)];s[p]=Math.max(s[p],(b-m)/l),n[p]=Math.min(n[p],(y-m)/l)}let u=this.#Y(a),d=e.boxes.get(a);u&&d&&(s.x=Math.max(s.x,(u.x-d.x)/l),n.x=Math.min(n.x,(u.x+u.width-d.x-d.width)/l),s.y=Math.max(s.y,(u.y-d.y)/l),n.y=Math.min(n.y,(u.y+u.height-d.y-d.height)/l))}let r=a=>s[a]>n[a]?0:Math.min(n[a],Math.max(s[a],i[a]));return{x:r("x"),y:r("y")}}#W(e,i,o,s=null){let{lead:n}=e,r=this.transformOf(n).k,a=this.#J(n),[l,c]=[n.num("x"),n.num("y")],u={x:zi(l+i/r,a)-l,y:zi(c+o/r,a)-c};e.delta=this.#rt(e,u),e.clamped={x:e.delta.x!==u.x,y:e.delta.y!==u.y};for(let d of e.items){let p=r/this.transformOf(d).k;d.preview={x:d.num("x")+e.delta.x*p,y:d.num("y")+e.delta.y*p},d.changed()}this.#K(e,s,"move",!1)}#K(e,i,o,s){if(o==="move")e.announced=!0;else if(!e.announced)return;let n=e.items.map(r=>({key:r.key,item:r,x:r.at.x,y:r.at.y}));this.tell(e.lead,"ww-moving",{items:n,dx:e.delta.x,dy:e.delta.y,pointer:i,state:o,committed:s})}async#ht(e,i,o=null){let{lead:s,items:n,delta:r}=e,a=i&&(r.x!==0||r.y!==0)&&n.every(u=>u.isConnected)&&this.#l("move",s),l={items:n.map(u=>({key:u.key,item:u,x:u.at.x,y:u.at.y})),dx:r.x,dy:r.y,pointer:o},c=await this.#k(a?()=>this.fire(s,"ww-move",l):null,()=>{for(let u of n)u.preview=null,u.changed()});return this.#K(e,null,"end",c),c}#ft(e,i){let o=this.#n;if(!o){if(!this.#M(i)||i.hasAttribute("selectable")&&this.#w!=="none"&&!i.hasAttribute("selected"))return!1;let d=new AbortController;if(o=this.#n={move:this.#U(i),sum:{x:0,y:0},held:new Set,timer:0,stop:d},this.#h(()=>this.#l("move",i),d.signal,()=>{this.#D(!1,!0)}),!this.#n)return!0}clearTimeout(o.timer),o.held.add(e.key);let s=this.#J(i),n=this.moveStep,r=e.shiftKey?n?5*n:s?5*s:10:n||s||1,a=ay[e.key],l=this.transformOf(i).k;o.sum={x:o.sum.x+a.x*r,y:o.sum.y+a.y*r},this.#W(o.move,o.sum.x*l,o.sum.y*l);let{clamped:c,delta:u}=o.move;return o.sum={x:c.x?u.x:o.sum.x,y:c.y?u.y:o.sum.y},this.#e(this.#t.current.moving(i.at.x,i.at.y)),!0}#mt=e=>{let i=this.#n;!i||!Cn(e.key)||(i.held.delete(e.key),clearTimeout(i.timer),i.held.size===0&&(i.timer=window.setTimeout(()=>{this.#D(!0)},pP)))};async#D(e,i=!1){let o=this.#n;if(!o)return;this.#n=null,clearTimeout(o.timer),o.stop.abort();let{move:s}=o,n=s.delta.x!==0||s.delta.y!==0,r=await this.#ht(s,e);if(i||!n)return;let a=this.#t.current;this.#e(e?r?a.moved(s.items.length):a.notMoved:this.#o.current.cancelled)}#X=e=>{let i=e.composedPath()[0];if(!(i instanceof Element))return;let o=()=>{e.preventDefault(),e.stopPropagation()};if(this.#a&&this.#Et(e.key,this.#a))return o();let s=e.key==="Enter"||e.key===" "?this.#kt(i):null;if(s)return o(),this.#St(s.node,s.port);if(i.matches(ry))return;let n=i instanceof Ot?i:this.standInItem(i),r=this.#n;if(r&&!(Cn(e.key)&&n===r.move.lead)&&(this.#D(e.key!=="Escape"),e.key==="Escape"||e.key==="Enter"))return o();if(Cn(e.key)){n&&this.has(n)&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&this.#ft(e,n)&&o();return}if((e.key==="Enter"||e.key===" ")&&n&&this.has(n)&&!e.repeat&&queueMicrotask(()=>this.has(n)&&this.#b(n,i,"keyboard",1,e,null)),this.#w==="none")return;let a=l=>{this.#f(l)&&this.#e(this.#t.current.selection(l.length))};if(e.key==="Escape")!this.#i&&this.selection().length&&a([]);else if(e.key==="a"&&(e.ctrlKey||e.metaKey)){if(this.#w!=="multiple")return;o(),a(this.#z())}else if(e.key===" "||e.key==="Enter"){if(!n?.hasAttribute("selectable")||!this.#l("select",n))return;o();let l=(e.shiftKey||e.ctrlKey||e.metaKey)&&this.#w==="multiple";a(l?this.#C(n):[n])}};#O=e=>{let i=e.composedPath()[0],o=this.#n?.move.lead;o&&(i===o||i===this.standInOf(o))&&this.#D(!0),i===this.#a?.wire.port&&this.#wt(!1)};#Q(e){if(e instanceof tt)return{x:e.num("x"),y:e.num("y"),width:e.offsetWidth,height:e.offsetHeight};let i=this.recorded(e);return i?.type==="rect"||i?.type==="image"?{x:e.num("x"),y:e.num("y"),width:i.width,height:i.height}:null}async#ot(e,i,o){if(!this.#l("resize",i)||!En(i.getAttribute("resizable")).includes(o))return;let s=this.#Q(i);if(!s)return;e.preventDefault();let n=this.transformOf(i).k,r={width:i.num("min-width",16),height:i.num("min-height",16)},a={width:i.num("max-width",1/0),height:i.num("max-height",1/0)},l=i.hasAttribute("keep-ratio")?s.width/s.height:0,c=this.#J(i),u=this.#Y(i),[d,p,m,b]=u?[u.x,u.x+u.width,u.y,u.y+u.height]:[-1/0,1/0,-1/0,1/0],y=this.#i=new fe(this,e,{threshold:1,convert:this.#v});this.#h(()=>this.#l("resize",i),y.ended,()=>y.cancel());let x=s,w=!1;for await(let I of y){let C=s.x,R=s.y,D=s.x+s.width,nt=s.y+s.height;o.includes("w")&&(C=Math.min(Math.max(zi(C+I.dx/n,c),D-a.width,d),D-r.width)),o.includes("e")&&(D=Math.max(Math.min(zi(D+I.dx/n,c),C+a.width,p),C+r.width)),o.includes("n")&&(R=Math.min(Math.max(zi(R+I.dy/n,c),nt-a.height,m),nt-r.height)),o.includes("s")&&(nt=Math.max(Math.min(zi(nt+I.dy/n,c),R+a.height,b),R+r.height));let Pt=D-C,Nt=nt-R;if(l){o==="n"||o==="s"?Pt=Nt*l:Nt=Pt/l;let z=Math.max(1,r.width/Pt,r.height/Nt);Pt*=z,Nt*=z,o.includes("w")&&(C=D-Pt),o.includes("n")&&(R=nt-Nt)}x={x:C,y:R,width:Pt,height:Nt},i.preview=x,i.changed(),w=!0,this.tell(i,"ww-resizing",{key:i.key,item:i,...x,state:"resize",committed:!1})}this.#i=null;let k=x,T=Object.keys(s).some(I=>s[I]!==k[I]),A=!y.cancelled&&T&&i.isConnected&&this.#l("resize",i),S={key:i.key,item:i,...k},E=await this.#k(A?()=>this.fire(i,"ww-resize",S):null,()=>{i.preview=null,i.changed()}),L=w?this.#Q(i):null;L&&this.tell(i,"ww-resizing",{key:i.key,item:i,...L,state:"end",committed:E})}#I(){let e=this.view.k,i=[];for(let a of this.items){if(!(a instanceof Je||a instanceof Ae)||!a.hasAttribute("resizable")||!a.hasAttribute("selected"))continue;let l=this.recorded(a);if(!l||l.type!=="rect"&&l.type!=="image"||l.type==="rect"&&l.rotate)continue;let c=pe(this.outline(a));c&&i.push({item:a,names:En(a.getAttribute("resizable")),box:c})}let o=`${e}|${i.map(({item:a,names:l})=>`${this.items.indexOf(a)}:${l.join(" ")}`).join(";")}`,s=8/e,n="http://www.w3.org/2000/svg",r=i.flatMap(({item:a,names:l,box:c})=>l.map(u=>({item:a,name:u,x:(u.includes("w")?c.x:u.includes("e")?c.x+c.width:c.x+c.width/2)-s/2,y:(u.includes("n")?c.y:u.includes("s")?c.y+c.height:c.y+c.height/2)-s/2})));o!==this.#S&&(this.#S=o,this.overlay.handles.replaceChildren(...r.map(({item:a,name:l})=>{let c=document.createElementNS(n,"rect");return c.setAttribute("part","resize"),c.setAttribute("data-ww-handle",l),c.style.vectorEffect="non-scaling-stroke",this.#p.set(c,a),c}))),r.forEach(({x:a,y:l},c)=>{let u=this.overlay.handles.children[c];for(let[d,p]of Object.entries({x:a,y:l,width:s,height:s}))u.getAttribute(d)!==String(p)&&u.setAttribute(d,String(p))})}synced(){this.#I()}zoomed(){this.#I()}#at(e,i){return i===e?e.key:`${e.key}:${i.dataset.wwPort??""}`}#lt(e,i,o=null){let s=parseInt(i.dataset.wwCapacity??"",10);return s>=0?this.wiresAt(this.#at(e,i)).filter(n=>n!==o).length>=s:!1}#j(e,i,o=null){let s=this.#at(e,i),n=this.portPosition(s);if(!n)return null;let r=o?.end??"to",a=i.dataset.wwLink,l=(i.dataset.wwAccept??"").split(/\s+/).filter(Boolean);if(r==="to"&&a===void 0)return null;let c=r==="to"?a:this.resolve(o.path.getAttribute("from"))?.element.dataset.wwLink??"",u=[],d=(p,m,b,y,x)=>{if(m===i)return;let w=r==="to"?(m.dataset.wwAccept??"").split(/\s+/).includes(a)?a:null:l.includes(m.dataset.wwLink??"\0")?m.dataset.wwLink:null;w===null||this.#lt(p,m,o?.path??null)||u.push({node:p,element:m,to:b,at:y,kind:w,contains:x})};for(let p of this.items)if(p instanceof tt){for(let m of this.portsOf(p)?.list??[])d(p,m.element,`${p.key}:${m.name}`,this.portAt(p,m),null);if(p!==e&&(p.hasAttribute("data-ww-link")||p.hasAttribute("data-ww-accept"))){let m=this.nodeOutline(p);d(p,p,p.key,{x:m.x+m.width/2,y:m.y+m.height/2},b=>Oi(m,b))}}for(let{element:p}of u)p.setAttribute("data-ww-port-candidate","");return{node:e,port:i,kind:c,from:s,start:n,candidates:u,path:o?.path??null,end:r,announced:!1}}#tt(e,i){let o=r=>Math.hypot(r.at.x-i.x,r.at.y-i.y),s=e.candidates.filter(r=>r.contains?.(i));return(s.length?s:e.candidates.filter(r=>o(r)<=uP)).sort((r,a)=>o(r)-o(a))[0]??null}#st(e,i,o,s,n){let r=n==="end"?null:i?.to??null,[a,l]=e.end==="to"?[e.from,r]:[r,e.from];return{from:a,to:l,kind:i?.kind??e.kind,source:e.port,target:n==="end"?null:i?.element??null,state:n,via:s,pointer:o,path:e.path,end:e.path?e.end:null}}#ct(e,i,o,s=null,n="pointer"){for(let{element:l}of e.candidates)l.toggleAttribute("data-ww-port-over",l===i?.element);this.setState("wiring",!0),e.announced=!0;let r=this.fire(e.port,"ww-connecting",this.#st(e,i,s,n,"move")),{link:a}=this.overlay;a.setAttribute("d",Mi([e.start,i?.at??o??e.start])),a.classList.toggle("shown",r)}#dt(e,i=null,o="pointer"){this.overlay.link.classList.remove("shown"),this.setState("wiring",!1);for(let{element:s}of e.candidates)s.removeAttribute("data-ww-port-candidate"),s.removeAttribute("data-ww-port-over");e.announced&&(e.announced=!1,this.tell(e.port,"ww-connecting",this.#st(e,null,i,o,"end")))}async#ut(e,i,o=null){if(!i.element.isConnected||!this.#l("connect",e.node,e.port))return!1;let s=e.end==="to",n={from:s?e.from:i.to,to:s?i.to:e.from},r={source:s?e.port:i.element,target:s?i.element:e.port},{path:a}=e;if(!a){let u={...n,kind:e.kind,...r,pointer:o};return this.#k(()=>this.fire(i.element,"ww-connect",u),()=>{})}let l={from:a.getAttribute("from")??"",to:a.getAttribute("to")??""};if(ls(l[e.end])===ls(i.to))return!1;let c={path:a,end:e.end,...n,previous:l,kind:i.kind,...r,pointer:o};return this.#k(()=>this.fire(a,"ww-reconnect",c),()=>{})}#pt(e,i){let o=e.path,s={path:o,end:e.end,from:o.getAttribute("from")??"",to:o.getAttribute("to")??"",kind:e.kind,pointer:i};return this.#k(()=>this.fire(o,"ww-disconnect",s),()=>{})}async#bt(e,i,o){if(!this.#l("connect",i,o))return;let s=this.#j(i,o);if(!s)return;e.preventDefault(),this.#gt();let n=this.#i=new fe(this,e,{threshold:2,convert:this.#v});this.#h(()=>this.#l("connect",i,o),n.ended,()=>n.cancel());let r=null;for await(let l of n)r=this.#tt(s,l),this.#ct(s,r,l,this.#g(l));this.#i=null;let a=this.#g(n.last);if(!n.moved&&!n.cancelled&&this.hasAttribute("connect-click"))return this.#vt(s,a);this.#dt(s,a),!n.cancelled&&r&&await this.#ut(s,r,a)}#vt(e,i){let o=new AbortController,s=AbortSignal.any([o.signal,this.#r]),n=this.#u={wire:e,stop:o},r=l=>this.#d(l),a=l=>this.#ct(e,this.#tt(e,l),l,l,"click");s.addEventListener("abort",()=>{this.#u===n&&(this.#u=null),this.#dt(e,null,"click"),e.path&&(e.path.setState("rewiring",!1),e.path.changed())}),a(i),window.addEventListener("pointermove",l=>a(r(l)),{signal:s}),window.addEventListener("pointerdown",l=>{if(l.button!==0)return;l.preventDefault(),l.stopPropagation();let c=r(l),d=l.composedPath().includes(this)?this.#P(l):null,p=this.#tt(e,c);if(e.path){let b=d?.inside.find(y=>y.hasAttribute("data-ww-port"));(!d||d.control&&(!p||!d.inside.includes(p.element))||b&&b!==p?.element)&&(p=null)}let m=e.path&&d&&!d.hit&&!d.control&&!this.itemAt(c)&&!d.inside.some(b=>this.#p.has(b));o.abort(),p?this.#ut(e,p,c):e.path&&m&&this.#pt(e,c)},{signal:s,capture:!0}),window.addEventListener("keydown",l=>{l.key==="Escape"&&(o.abort(),this.#e(this.#o.current.cancelled))},{signal:s}),this.#h(()=>this.#l("connect",e.node,e.port),s,()=>o.abort())}#gt(){this.#u?.stop.abort()}async#yt(e,i,o){let s=this.resolve(i.getAttribute(o==="to"?"from":"to"));if(!s||!this.#l("connect",s.node,s.element))return;let n=this.#j(s.node,s.element,{path:i,end:o});if(!n)return;e.preventDefault(),this.#gt();let r=i.hasAttribute("selected");i.setState("rewiring",!0),i.changed();let a=this.#i=new fe(this,e,{threshold:2,convert:this.#v});this.#h(()=>this.#l("connect",s.node,s.element),a.ended,()=>a.cancel());let l=null;try{for await(let u of a)l=this.#tt(n,u),this.#ct(n,l,u,this.#g(u));this.#i=null;let c=this.#g(a.last);if(!a.cancelled&&!a.moved&&r&&this.hasAttribute("connect-click")&&!(e.shiftKey||e.ctrlKey||e.metaKey)){this.#vt(n,c);return}if(this.#dt(n,c),a.cancelled)return;if(!a.moved){if(i.hasAttribute("selectable")&&this.#w!=="none"&&this.#l("select",i)){let u=(e.shiftKey||e.ctrlKey||e.metaKey)&&this.#w==="multiple";this.#f(u?this.#C(i):[i])}this.#b(i,null,"pointer",1,e,c);return}l?await this.#ut(n,l,c):await this.#pt(n,c)}finally{this.#i=null,this.#u?.wire!==n&&(i.setState("rewiring",!1),i.changed())}}#kt(e){if(!(e instanceof HTMLElement)||e.dataset.wwLink===void 0)return null;let i=this.ownerOf(e);return i instanceof tt?{node:i,port:e}:null}#$t(e,i,o=this.#t.current){return o.port(i.dataset.wwPort||i.dataset.wwLink||"",e.getAttribute("aria-label")??e.key)}#St(e,i){if(!this.#l("connect",e,i))return;let o=this.#t.current;if(this.#gt(),this.#lt(e,i))return this.#e(o.noTarget);let s=this.#j(e,i);if(!s)return;let n=s.candidates.length;if(n===0)return this.#e(o.noTarget);let r=s.candidates.map(c=>Math.hypot(c.at.x-s.start.x,c.at.y-s.start.y)),a=this.#a={wire:s,index:r.indexOf(Math.min(...r)),stop:new AbortController};if(this.#h(()=>this.#l("connect",e,i),a.stop.signal,()=>this.#wt(!1,!0)),this.#a!==a)return;let l=s.candidates[a.index];this.#ct(s,l,void 0,null,"keyboard"),this.#e(`${o.wiring(this.#$t(e,i),n)} ${o.target(this.#$t(l.node,l.element),a.index+1,n)}`)}#Et(e,i){let{wire:o}=i,s=o.candidates.length;if(e==="Escape")this.#wt(!1);else if(e==="Enter"||e===" ")this.#wt(!0);else if(Cn(e)){let n=e==="ArrowRight"||e==="ArrowDown";i.index=(i.index+(n?1:s-1))%s;let r=o.candidates[i.index];this.#ct(o,r,void 0,null,"keyboard"),this.#e(this.#t.current.target(this.#$t(r.node,r.element),i.index+1,s))}else return!1;return!0}#wt(e,i=!1){let o=this.#a;if(!o)return;this.#a=null,o.stop.abort();let{wire:s}=o,n=s.candidates[o.index];if(this.#dt(s,null,"keyboard"),!e){i||this.#e(this.#o.current.cancelled);return}this.#ut(s,n).then(r=>{let a=this.#t.current;this.#e(r?a.connected(this.#$t(s.node,s.port),this.#$t(n.node,n.element)):a.notConnected)})}measured(e){this.#xt(e,!0)}refreshed(){this.#xt([...this.#c.keys()],!1)}dropped(e){this.#u&&(this.#u.wire.path===e||this.#u.wire.node===e)&&this.#gt(),e instanceof tt&&this.#_t(e)}#xt(e,i){if(!e.length)return;let o=this.#t.current,s=`${this.#t.locale}:${this.#t.loaded}`;for(let n of e){let r=this.#l("connect",n),a=r?[...n.hasAttribute("data-ww-link")?[n]:[],...(this.portsOf(n)?.list??[]).flatMap(p=>p.element.dataset.wwLink===void 0?[]:[p.element])]:[],l=a.filter(p=>this.#l("connect",n,p)),c=`${r}|${l.map(p=>a.indexOf(p)).join(",")}|${s}`,u=this.#c.get(n);if(!i&&u?.state===c)continue;let d=u??{state:c,added:new Map};d.state=c;for(let[p,m]of d.added)if(!l.includes(p)){for(let b of m)p.removeAttribute(b);d.added.delete(p)}for(let p of l){let m=d.added.get(p)??[],b=p===n?{tabindex:"0"}:{tabindex:"0",role:"button","aria-label":o.linkPort(this.#$t(n,p,o))};for(let[y,x]of Object.entries(b))m.includes(y)?p.getAttribute(y)!==x&&p.setAttribute(y,x):!p.hasAttribute(y)&&!(y==="tabindex"&&p.tabIndex>=0)&&!(y==="aria-label"&&p.hasAttribute("aria-labelledby"))&&(p.setAttribute(y,x),m.push(y));d.added.set(p,m)}d.added.size||!r?this.#c.set(n,d):this.#c.delete(n)}}#_t(e){for(let[i,o]of this.#c.get(e)?.added??[])for(let s of o)i.removeAttribute(s);this.#c.delete(e)}};var cs="http://www.w3.org/2000/svg",ly={group:"g",rect:"rect",circle:"circle",polygon:"polygon",path:"path",text:"text",image:"image",sprites:"g",grid:"g"},cy=new WeakMap,hP=0;function fP(t){if(t instanceof HTMLImageElement)return t.currentSrc||t.src;let e=cy.get(t);if(e===void 0){let i=t;if(!(i instanceof HTMLCanvasElement)){let{width:o,height:s}=t;i=Object.assign(document.createElement("canvas"),{width:o,height:s}),i.getContext("2d").drawImage(t,0,0)}e=i.toDataURL(),cy.set(t,e)}return e}var Dt=(t,e={})=>{let i=document.createElementNS(cs,t);for(let[o,s]of Object.entries(e))i.setAttribute(o,String(s));return i},Za=(t,e,i)=>t?`rotate(${t} ${e} ${i})`:"",fo=class extends zn{#t=null;#o=null;#e=new Map;#i=new Map;#s=new Map;#n=new Map;#a=new Map;#c=new WeakMap;mount(e){let i=this.#t=document.createElementNS(cs,"svg");i.setAttribute("part","drawing"),this.#o=i.appendChild(document.createElementNS(cs,"g"));let o=s=>{for(let n=s.target;n&&n!==i;n=n.parentNode){let r=this.#c.get(n);if(r)return void this.forward(s,r)}};for(let s of Ka)i.addEventListener(s,o);e.prepend(i),this.viewed(this.view)}unmount(){this.#t?.remove(),this.#t=this.#o=null}create(e){if(e instanceof Xt)throw new Error("<ww-sprites> is not drawn by the SVG renderer. Register PixiScene from scene/pixi as ww-scene to draw sprite batches.");this.#r(e,e instanceof xt?"g":e instanceof ut?"path":e instanceof he?"text":e instanceof Ae?"image":"rect")}#r(e,i){let o=document.createElementNS(cs,i);return this.#e.set(e,o),this.#c.set(o,e),o}destroy(e){this.#e.get(e)?.remove(),this.#e.delete(e);for(let i of[this.#i,this.#s,this.#n,this.#a])i.get(e)?.remove(),i.delete(e)}arrange(e,i){let o=e?this.#e.get(e):this.#o;if(!o)return;let s=e&&this.#a.has(e)?[this.#a.get(e)]:[];for(let r of i)for(let a of[this.#i.get(r),this.#s.get(r),this.#e.get(r),this.#n.get(r)])a&&s.push(a);let n=o.firstElementChild;for(let r of s)r===n?n=n.nextElementSibling:o.insertBefore(r,n)}draw(e,i,o){let s=this.#e.get(e);if(s.localName!==ly[i.type]){let l=s;s=this.#r(e,ly[i.type]),l.replaceWith(s)}let n=l=>{for(let[c,u]of Object.entries(l))s.setAttribute(c,String(u))},r=(l,c)=>c?s.setAttribute(l,c):s.removeAttribute(l),a=s.style;a.opacity=String(o.opacity),i.type!=="group"&&i.type!=="grid"&&(a.transition=o.transition,a.stroke=o.stroke,a.strokeWidth=`${o.strokeWidth}px`,a.strokeDasharray=o.dash,a.fill=o.fill,i.type==="text"&&(a.font=`${o.fontStyle} ${o.fontWeight} ${o.fontSize}px ${o.fontFamily}`,a.textAnchor=o.textAnchor,a.dominantBaseline=o.baseline==="alphabetic"?"alphabetic":"text-before-edge",a.paintOrder="stroke",a.strokeLinejoin="round")),i.type==="group"?(n({transform:`translate(${i.x} ${i.y}) scale(${i.scale})`}),this.#l(e,s,i.frame,o)):i.type==="rect"?(n({x:i.x,y:i.y,width:i.width,height:i.height}),r("rx",i.radius?String(i.radius):""),r("transform",Za(i.rotate,i.x+i.width/2,i.y+i.height/2))):i.type==="circle"?n({cx:i.x,cy:i.y,r:i.r}):i.type==="polygon"?(n({points:i.points.map(l=>`${l.x},${l.y}`).join(" ")}),r("transform",Za(i.rotate,i.origin.x,i.origin.y))):i.type==="path"?(n({d:i.d}),this.#$(e,s,i),this.#p(e,s,i,o)):i.type==="image"?(n({x:i.x,y:i.y,width:i.width,height:i.height}),i.picture?n({href:i.href??fP(i.picture)}):s.removeAttribute("href")):i.type==="text"?(this.#u(s,i.x,i.y,i.text.split(`
`),o),r("transform",Za(i.rotate,i.x,i.y)),this.#_(e,s,o,i.rotate?`rotate(${i.rotate} ${i.x} ${i.y})`:"")):i.type==="grid"&&this.#h(s,i,o)}#u(e,i,o,s,n){let r=n.baseline==="middle"?.5:n.baseline==="bottom"?1:0,a=n.baseline==="alphabetic"?o:o-s.length*n.lineHeight*r;if(e.setAttribute("x",String(i)),e.setAttribute("y",String(a)),s.length===1){delete e.dataset.lines,(e.childElementCount||e.textContent!==s[0])&&(e.textContent=s[0]);return}let l=`${i}|${a}|${n.lineHeight}|${s.join(`
`)}`;e.dataset.lines!==l&&(e.dataset.lines=l,e.replaceChildren(...s.map((c,u)=>Object.assign(Dt("tspan",{x:i,dy:u?n.lineHeight:0}),{textContent:c}))))}#_(e,i,o,s){let n=this.#s.get(e);if(o.background==="none"){n?.remove(),this.#s.delete(e);return}n||(n=Dt("rect"),this.#s.set(e,n),this.#c.set(n,e)),n.nextElementSibling!==i&&i.before(n);let[r,a,l,c]=o.padding.split(" ").map(Number),{x:u,y:d,width:p,height:m}=i.getBBox();n.setAttribute("x",String(u-c)),n.setAttribute("y",String(d-r)),n.setAttribute("width",String(p+c+a)),n.setAttribute("height",String(m+r+l)),n.setAttribute("rx",String(o.radius)),s?n.setAttribute("transform",s):n.removeAttribute("transform"),n.style.fill=o.background}#$(e,i,o){let s=this.#i.get(e);if(!o.hit){s?.remove(),this.#i.delete(e);return}s||(s=document.createElementNS(cs,"polyline"),s.setAttribute("part","hit"),this.#i.set(e,s),this.#c.set(s,e)),s.nextElementSibling!==i&&i.before(s),s.setAttribute("points",o.points.map(n=>`${n.x},${n.y}`).join(" ")),s.style.strokeWidth=`${o.hit}px`}#p(e,i,o,s){let n=this.#n.get(e);if(!o.markers.length&&!o.labels.length){n?.remove(),this.#n.delete(e);return}n||(n=Dt("g",{part:"decor"}),this.#n.set(e,n),this.#c.set(n,e)),i.nextElementSibling!==n&&i.after(n),n.replaceChildren(...o.markers.map(r=>this.#S(r,s)),...o.labels.map(r=>this.#v(r)))}#S(e,i){let o=e.polygon?Dt("polygon",{points:e.polygon.map(n=>`${n.x},${n.y}`).join(" ")}):e.line?Dt("polyline",{points:e.line.map(n=>`${n.x},${n.y}`).join(" ")}):Dt("circle",{cx:e.circle.x,cy:e.circle.y,r:e.circle.r}),s=o.style;return s.pointerEvents="all",s.strokeLinejoin="round",e.filled?(s.fill=i.stroke,s.stroke="none"):(s.fill=e.line?"none":i.markerFill,s.stroke=i.stroke,s.strokeWidth=`${i.strokeWidth}px`),o}#v(e){let{style:i}=e,o=Dt("g",{transform:`translate(${e.x} ${e.y})${e.rotate?` rotate(${e.rotate})`:""}`});if(i.background!=="none"){let a=Dt("rect",{x:-e.width/2,y:-e.height/2,width:e.width,height:e.height,rx:i.radius});a.style.fill=i.background,o.append(a)}let s=Dt("text"),n=s.style;n.font=`${i.fontStyle} ${i.fontWeight} ${i.fontSize}px ${i.fontFamily}`,n.textAnchor="middle",n.fill=i.fill,n.stroke=i.stroke,n.strokeWidth=`${i.strokeWidth}px`,n.paintOrder="stroke",n.strokeLinejoin="round";let r=e.lines.length*i.lineHeight;return this.#u(s,e.shift.x,e.shift.y-r/2,e.lines,{...i,baseline:"top"}),o.append(s),o}#l(e,i,o,s){let n=this.#a.get(e);if(!o){n?.remove(),this.#a.delete(e);return}n||(n=Dt("g",{part:"frame"}),n.append(Dt("rect")),this.#a.set(e,n),this.#c.set(n,e),i.prepend(n)),n.classList.toggle("interactive",o.interactive);let r=n.firstElementChild;for(let[a,l]of Object.entries({x:o.x,y:o.y,width:o.width,height:o.height,rx:o.radius}))r.setAttribute(a,String(l));if(r.style.fill=s.fill,r.style.stroke=s.stroke,r.style.strokeWidth=`${s.strokeWidth}px`,r.style.strokeDasharray=s.dash,n.querySelector("text")?.remove(),o.label){let a=Dt("text");a.style.font=`${s.fontStyle} ${s.fontWeight} ${s.fontSize}px ${s.fontFamily}`,a.style.fill=s.color,this.#u(a,o.label.x,o.label.y,[o.label.text],{...s,baseline:"top"}),n.append(a)}}#h(e,i,o){if(!e.firstElementChild){let d=`ww-grid-${++hP}`;e.setAttribute("part","grid");let p=Dt("pattern",{id:d,patternUnits:"userSpaceOnUse"});e.append(Dt("defs"),Dt("rect")),e.firstElementChild.append(p),e.lastElementChild.setAttribute("fill",`url(#${d})`)}let s=e.querySelector("pattern"),{spacing:n,kind:r,r:a,area:l}=i;for(let[d,p]of Object.entries({x:-n/2,y:-n/2,width:n,height:n}))s.setAttribute(d,String(p));let c=r==="dots"?Dt("circle",{cx:n/2,cy:n/2,r:a}):Dt("path",{d:`M${n/2} 0V${n}M0 ${n/2}H${n}`});r==="dots"?c.style.fill=o.fill:(c.style.fill="none",c.style.stroke=o.stroke,c.style.strokeWidth=`${o.strokeWidth}px`),s.replaceChildren(c);let u=e.lastElementChild;for(let[d,p]of Object.entries({x:l.x,y:l.y,width:l.width,height:l.height}))u.setAttribute(d,String(p))}measure(e){let i=this.#e.get(e);if(!(i instanceof SVGGraphicsElement)||!i.isConnected)return null;let{x:o,y:s,width:n,height:r}=i.getBBox();return{x:o,y:s,width:n,height:r}}viewed(e){this.#o?.setAttribute("transform",`translate(${e.x} ${e.y}) scale(${e.k})`)}rendering(e){return this.#e.get(e)}};var dy="ww-permissionsrequest";function mP(t){let e=t;for(let i=e.getRootNode();i instanceof ShadowRoot;i=e.getRootNode())e=i.host;return e}function uy(t){let e,i={provide:o=>e=o};return t.dispatchEvent(new CustomEvent(dy,{detail:i,bubbles:!0,composed:!0})),e}function py(t,e){return(uy(t)??new Ya(mP(t))).can(e)}var Ya=class extends ue{#t;#o={editing:!1,granted:[]};#e;#i=null;#s="";constructor(e,i={}){super(e,i),this.#t=i}get names(){return Object.keys(this.#n)}get#n(){let e=Ea(this.host).permissions;return Object.hasOwn(e,"edit")&&(_e(this.host.constructor,"permission:edit",`<${this.host.localName}>: "edit" is reserved for author-only controls and cannot be the name of a permission.`),delete e.edit),e}attributeOf(e){return this.#a(e,this.#n[e])}#a(e,i){let o=this.#t.attribute?.(e);if(o)return o;let s=es(this.host,e,i??{});return kt(s)&&typeof s.attribute=="string"?s.attribute:e.toLowerCase()}get editing(){return this.#t.editing?this.#t.editing():this.#e?this.#e.editing:this.#c?.editable??this.host.isContentEditable}can(e){if(this.editing)return!0;if(e==="edit")return!1;let i=this.#n;return Object.hasOwn(i,e)?this.host.hasAttribute(this.#a(e,i[e])):this.#e?.can(e)??!1}getSnapshot(){return this.#o}onConnect(){this.#e=this.#t.editing?void 0:uy(this.host),this.#e&&this.cleanup(this.#e.subscribe(()=>this.#r(!0))),this.listen(this.host,dy,i=>{i.target===this.host&&(i.stopPropagation(),i.detail.provide(this))}),this.cleanup(Xe(this.root,"[data-ww-can][hidden] { display: none !important; }"));let e=this.#c;e&&this.cleanup(e.subscribe(()=>this.#r())),this.listen(this.host,"optionschange",i=>{i.target===this.host&&this.#r()}),this.#i=new MutationObserver(()=>this.#r()),this.cleanup(()=>{this.#i?.disconnect(),this.#i=null,this.#s="",this.#e=void 0}),this.#r()}onRefresh(){this.#r()}get#c(){return this.host.widgetRuntime}#r(e=!1){let i=this.#n,o=["contenteditable"],s=[];for(let[l,c]of Object.entries(i)){let u=this.#a(l,c);o.push(u),this.host.hasAttribute(u)&&s.push(l)}this.#i&&o.join()!==this.#s&&(this.#s=o.join(),this.#i.observe(this.host,{attributeFilter:o}));let n=this.editing,r=this.#o,a=e||n!==r.editing||s.join()!==r.granted.join();a&&(this.#o={editing:n,granted:s});for(let l of this.root.querySelectorAll("[data-ww-can]")){let c=l.dataset.wwCan,u=n||c!=="edit"&&(Object.hasOwn(i,c)?s.includes(c):this.#e?.can(c)??!1);l.dataset.wwCanMode==="disable"?l.inert===u&&(l.inert=!u):!!l.hidden===u&&(l.hidden=!u)}a&&this.notify()}};var Ja=Object.freeze({marquee:!1}),gP=Object.freeze({marquee:!0}),bP={attributeFilter:["class","style","data-theme"]},ds=class extends ue{#t;#o=Ja;#e=null;#i=[];#s=null;constructor(e,i={}){super(e,i),this.#t=i}getSnapshot(){return this.#o}get scenes(){return[...this.root.querySelectorAll("ww-scene")].filter(e=>"refresh"in e)}extent(){return this.scenes[0]?.extent()??null}measureText(e,i){let o=this.scenes[0];return o?o.measureText(e,i):{width:0,height:0,lines:e.split(`
`).length,lineHeight:0}}get ready(){return this.scenes[0]?.ready??Promise.resolve()}toScene(e,i){return this.scenes[0]?.toScene(e,i)??{x:e,y:i}}toClient(e,i){return this.scenes[0]?.toClient(e,i)??{x:e,y:i}}itemAt(e,i){return this.scenes[0]?.itemAt(e,i)??null}itemsAt(e,i){return this.scenes[0]?.itemsAt(e,i)??[]}endsOf(e){return this.scenes[0]?.endsOf(e)??{from:null,to:null}}wiresAt(e){return this.scenes[0]?.wiresAt(e)??[]}toSVG(e){return this.scenes[0]?.toSVG(e)??null}toImage(e){let i=this.scenes[0];return i?i.toImage(e):Promise.reject(new Error("The widget has no scene."))}get printing(){return this.scenes[0]?.printing??!1}restyle(){for(let e of this.scenes)e.restyle()}remeasure(){for(let e of this.scenes)e.remeasure()}onConnect(){let e=()=>{this.restyle(),this.remeasure()};this.listen(matchMedia("(prefers-color-scheme: dark)"),"change",e),this.#e=new MutationObserver(e),this.cleanup(()=>{this.#e?.disconnect(),this.#e=null,this.#i=[],this.#s=null,this.#o=Ja})}onRefresh(){let{can:e,rendered:i,viewport:o,messages:s,undoHost:n}=this.#t,r=this.scenes;for(let a of r)a.can=typeof e=="function"?e:e?l=>this.#a(e[l]):null,a.rendered=i??null,a.whileAllowed=(l,c)=>this.whileAllowed(l,c),a.messages=s,a.undoHost=n??null,a.viewport=o??null,a.changed=()=>this.#c(),a.refresh();this.#n(r)}#n(e){let i=this.host.ownerDocument,o=new Set([this.host,i.documentElement,i.body]);for(let n of e)for(let r=n.parentElement;r;r=r.parentElement)o.add(r);let s=[...o];if(!(s.length===this.#i.length&&s.every((n,r)=>n===this.#i[r]))){this.#e.disconnect();for(let n of s)this.#e.observe(n,bP);this.#i=s}}#a(e){if(!e)return!0;this.#s||(this.#s=new Map,queueMicrotask(()=>this.#s=null));let i=this.#s.get(e);return i===void 0&&this.#s.set(e,i=py(this.host,e)),i}#c(){let e=this.scenes.some(i=>i.marquee)?gP:Ja;e!==this.#o&&(this.#o=e,this.notify())}};var Xa=()=>!1;var hy={"ww-scene":fo,"ww-node":tt,"ww-path":ut,"ww-shape":Je,"ww-text":he,"ww-image":Ae,"ww-group":xt,"ww-sprites":Xt};var Le=class{constructor(e,i){this.host=e,this.core=i(()=>e.renderRoot),e.addController(this)}core;#t=null;get snapshot(){return this.core.getSnapshot()}shouldRender(){return!0}hostConnected(){this.#t??=this.core.subscribe(()=>{this.shouldRender()&&this.host.requestUpdate()}),this.core.connect()}hostDisconnected(){this.#t?.(),this.#t=null,this.core.disconnect()}hostUpdated(){this.core.refresh()}};var Mn=class extends Le{constructor(e,i={}){super(e,o=>new ds(e,{rendered:()=>e.updateComplete,...i,root:o}))}get marquee(){return this.snapshot.marquee}extent(){return this.core.extent()}measureText(e,i){return this.core.measureText(e,i)}get ready(){return this.core.ready}toScene(e,i){return this.core.toScene(e,i)}toClient(e,i){return this.core.toClient(e,i)}itemAt(e,i){return this.core.itemAt(e,i)}itemsAt(e,i){return this.core.itemsAt(e,i)}endsOf(e){return this.core.endsOf(e)}wiresAt(e){return this.core.wiresAt(e)}toSVG(e){return this.core.toSVG(e)}toImage(e){return this.core.toImage(e)}get printing(){return this.core.printing}restyle(){this.core.restyle()}remeasure(){this.core.remeasure()}};var lx={"af-NA":()=>Promise.resolve().then(()=>(my(),fy)),"af-ZA":()=>Promise.resolve().then(()=>(by(),gy)),am:()=>Promise.resolve().then(()=>(yy(),vy)),ar:()=>Promise.resolve().then(()=>(wy(),$y)),az:()=>Promise.resolve().then(()=>(xy(),ky)),be:()=>Promise.resolve().then(()=>(Sy(),_y)),bg:()=>Promise.resolve().then(()=>(Ay(),Ey)),bn:()=>Promise.resolve().then(()=>(Cy(),Ty)),bs:()=>Promise.resolve().then(()=>(My(),zy)),ca:()=>Promise.resolve().then(()=>(Py(),Oy)),"ca-ES-valencia":()=>Promise.resolve().then(()=>(Ly(),Ny)),ckb:()=>Promise.resolve().then(()=>(Ry(),Iy)),"ckb-Arab":()=>Promise.resolve().then(()=>(jy(),Dy)),cs:()=>Promise.resolve().then(()=>(By(),Fy)),cy:()=>Promise.resolve().then(()=>(Wy(),Hy)),da:()=>Promise.resolve().then(()=>(Vy(),qy)),de:()=>Promise.resolve().then(()=>(Ky(),Uy)),dv:()=>Promise.resolve().then(()=>(Zy(),Gy)),el:()=>Promise.resolve().then(()=>(Jy(),Yy)),es:()=>Promise.resolve().then(()=>(Qy(),Xy)),et:()=>Promise.resolve().then(()=>(e$(),t$)),eu:()=>Promise.resolve().then(()=>(o$(),i$)),fa:()=>Promise.resolve().then(()=>(n$(),s$)),fi:()=>Promise.resolve().then(()=>(a$(),r$)),fil:()=>Promise.resolve().then(()=>(c$(),l$)),fr:()=>Promise.resolve().then(()=>(u$(),d$)),ga:()=>Promise.resolve().then(()=>(h$(),p$)),gl:()=>Promise.resolve().then(()=>(m$(),f$)),gu:()=>Promise.resolve().then(()=>(b$(),g$)),ha:()=>Promise.resolve().then(()=>(y$(),v$)),he:()=>Promise.resolve().then(()=>(w$(),$$)),hi:()=>Promise.resolve().then(()=>(x$(),k$)),hr:()=>Promise.resolve().then(()=>(S$(),_$)),hu:()=>Promise.resolve().then(()=>(A$(),E$)),hy:()=>Promise.resolve().then(()=>(C$(),T$)),id:()=>Promise.resolve().then(()=>(M$(),z$)),is:()=>Promise.resolve().then(()=>(P$(),O$)),it:()=>Promise.resolve().then(()=>(L$(),N$)),ja:()=>Promise.resolve().then(()=>(R$(),I$)),jv:()=>Promise.resolve().then(()=>(j$(),D$)),ka:()=>Promise.resolve().then(()=>(B$(),F$)),kk:()=>Promise.resolve().then(()=>(W$(),H$)),km:()=>Promise.resolve().then(()=>(V$(),q$)),kn:()=>Promise.resolve().then(()=>(K$(),U$)),ko:()=>Promise.resolve().then(()=>(Z$(),G$)),ku:()=>Promise.resolve().then(()=>(J$(),Y$)),"ku-Arab":()=>Promise.resolve().then(()=>(Q$(),X$)),"ku-Latn":()=>Promise.resolve().then(()=>(ew(),tw)),ky:()=>Promise.resolve().then(()=>(ow(),iw)),la:()=>Promise.resolve().then(()=>(nw(),sw)),lb:()=>Promise.resolve().then(()=>(aw(),rw)),lo:()=>Promise.resolve().then(()=>(cw(),lw)),lt:()=>Promise.resolve().then(()=>(uw(),dw)),lv:()=>Promise.resolve().then(()=>(hw(),pw)),mk:()=>Promise.resolve().then(()=>(mw(),fw)),ml:()=>Promise.resolve().then(()=>(bw(),gw)),mn:()=>Promise.resolve().then(()=>(yw(),vw)),mr:()=>Promise.resolve().then(()=>(ww(),$w)),ms:()=>Promise.resolve().then(()=>(xw(),kw)),mt:()=>Promise.resolve().then(()=>(Sw(),_w)),my:()=>Promise.resolve().then(()=>(Aw(),Ew)),nb:()=>Promise.resolve().then(()=>(Cw(),Tw)),ne:()=>Promise.resolve().then(()=>(Mw(),zw)),nl:()=>Promise.resolve().then(()=>(Pw(),Ow)),nn:()=>Promise.resolve().then(()=>(Lw(),Nw)),no:()=>Promise.resolve().then(()=>(Rw(),Iw)),om:()=>Promise.resolve().then(()=>(jw(),Dw)),or:()=>Promise.resolve().then(()=>(Bw(),Fw)),pa:()=>Promise.resolve().then(()=>(Ww(),Hw)),pl:()=>Promise.resolve().then(()=>(Vw(),qw)),ps:()=>Promise.resolve().then(()=>(Kw(),Uw)),pt:()=>Promise.resolve().then(()=>(Zw(),Gw)),"pt-BR":()=>Promise.resolve().then(()=>(Jw(),Yw)),"pt-PT":()=>Promise.resolve().then(()=>(Qw(),Xw)),ro:()=>Promise.resolve().then(()=>(ek(),tk)),ru:()=>Promise.resolve().then(()=>(ok(),ik)),si:()=>Promise.resolve().then(()=>(nk(),sk)),sk:()=>Promise.resolve().then(()=>(ak(),rk)),sl:()=>Promise.resolve().then(()=>(ck(),lk)),so:()=>Promise.resolve().then(()=>(uk(),dk)),sq:()=>Promise.resolve().then(()=>(hk(),pk)),sr:()=>Promise.resolve().then(()=>(mk(),fk)),"sr-Cyrl":()=>Promise.resolve().then(()=>(bk(),gk)),"sr-Latn":()=>Promise.resolve().then(()=>(yk(),vk)),"sr-ME":()=>Promise.resolve().then(()=>(wk(),$k)),"sr-ijekavsk":()=>Promise.resolve().then(()=>(xk(),kk)),sv:()=>Promise.resolve().then(()=>(Sk(),_k)),sw:()=>Promise.resolve().then(()=>(Ak(),Ek)),ta:()=>Promise.resolve().then(()=>(Ck(),Tk)),te:()=>Promise.resolve().then(()=>(Mk(),zk)),tg:()=>Promise.resolve().then(()=>(Pk(),Ok)),th:()=>Promise.resolve().then(()=>(Lk(),Nk)),ti:()=>Promise.resolve().then(()=>(Rk(),Ik)),tk:()=>Promise.resolve().then(()=>(jk(),Dk)),tpi:()=>Promise.resolve().then(()=>(Bk(),Fk)),tr:()=>Promise.resolve().then(()=>(Wk(),Hk)),uk:()=>Promise.resolve().then(()=>(Vk(),qk)),ur:()=>Promise.resolve().then(()=>(Kk(),Uk)),uz:()=>Promise.resolve().then(()=>(Zk(),Gk)),vi:()=>Promise.resolve().then(()=>(Jk(),Yk)),"yue-Hans":()=>Promise.resolve().then(()=>(Qk(),Xk)),"yue-Hant":()=>Promise.resolve().then(()=>(ex(),tx)),zh:()=>Promise.resolve().then(()=>(ox(),ix)),"zh-Hans":()=>Promise.resolve().then(()=>(nx(),sx)),"zh-Hant":()=>Promise.resolve().then(()=>(ax(),rx))};var cx=hi({viewport:"Viewport",zoomOut:"Zoom out",zoomIn:"Zoom in",percent:t=>`${t}%`,reset:t=>`Zoom ${t}%. Reset to 100%`,fit:"Fit to view"},lx);var mL='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4"/></svg>',gL=[{action:"out",content:"−",keys:"-"},{action:"in",content:"+",keys:"+"},{action:"reset",content:"",keys:""},{action:"fit",content:mL,keys:"0"}],ux=`
:where([data-ww-viewport-controls]) { display: inline-flex; align-items: center; gap: 2px; padding: 2px; border-radius: 6px; background: Canvas; color: CanvasText; box-shadow: 0 0 0 1px rgb(0 0 0 / 0.15); }
:where([data-ww-viewport-action]) { display: inline-grid; place-items: center; min-width: 28px; height: 28px; padding: 0 4px; border: 0; border-radius: 4px; background: none; color: inherit; font: 13px/1 system-ui, sans-serif; cursor: pointer; }
:where([data-ww-viewport-action]:hover:not([aria-disabled="true"])) { background: rgb(0 0 0 / 0.08); }
:where([data-ww-viewport-action][aria-disabled="true"]) { opacity: 0.4; cursor: default; }
`,dx=":scope > [data-ww-viewport-action]";function px(t,e){let{scale:i,min:o,max:s,locked:n,messages:r}=e,a=Math.round(i*100),l={out:r.zoomOut,in:r.zoomIn,reset:r.reset(a),fit:r.fit},c=r.percent(a);for(let u of t.querySelectorAll("[data-ww-viewport-controls]")){u.querySelector(dx)||u.append(...gL.map(({action:d,content:p,keys:m})=>{let b=document.createElement("button");return b.type="button",b.setAttribute("data-ww-viewport-action",d),m&&b.setAttribute("aria-keyshortcuts",m),b.innerHTML=p,b}));for(let d of u.querySelectorAll(dx)){let p=d.getAttribute("data-ww-viewport-action"),m=n||p==="out"&&i<=o+1e-6||p==="in"&&i>=s-1e-6;d.getAttribute("aria-disabled")==="true"!==m&&(m?d.setAttribute("aria-disabled","true"):d.removeAttribute("aria-disabled")),d.getAttribute("aria-label")!==l[p]&&(d.setAttribute("aria-label",l[p]),d.title=l[p]),p==="reset"&&d.textContent!==c&&(d.textContent=c)}}}function hx(t){for(let e of t.querySelectorAll("[data-ww-viewport-controls] > [data-ww-viewport-action]"))e.remove()}function fx(t,e){let i=t.target.closest?.("[data-ww-viewport-controls] > [data-ww-viewport-action]");return!i||!e.contains(i)||i.getAttribute("aria-disabled")==="true"?null:i.getAttribute("data-ww-viewport-action")}var On=class{cancelled=!1;remaining=null;start;#t=new AbortController;#o=new Map;#e=new Map;#i;constructor(e,i,o){for(let r of[e,i])this.#o.set(r.pointerId,{x:r.clientX,y:r.clientY}),this.#e.set(r.pointerId,r);this.#i=Math.max(this.#s(),1),this.start=this.#n();let s=this.#t.signal,n=r=>this.#o.has(r.pointerId);window.addEventListener("pointermove",r=>{n(r)&&(r.preventDefault(),this.#o.set(r.pointerId,{x:r.clientX,y:r.clientY}),this.#e.set(r.pointerId,r),o(this.#n()))},{signal:s,capture:!0}),window.addEventListener("pointerup",r=>{n(r)&&(this.#e.delete(r.pointerId),this.remaining=[...this.#e.values()][0]??null,this.#a(!1))},{signal:s,capture:!0}),window.addEventListener("pointercancel",r=>n(r)&&this.#a(!0),{signal:s,capture:!0}),window.addEventListener("keydown",r=>r.key==="Escape"&&this.#a(!0),{signal:s,capture:!0}),window.addEventListener("blur",()=>this.#a(!0),{signal:s})}get ended(){return this.#t.signal}cancel(){this.#a(!0)}#s(){let[e,i]=[...this.#o.values()];return Math.hypot(e.x-i.x,e.y-i.y)}#n(){let[e,i]=[...this.#o.values()];return{x:(e.x+i.x)/2,y:(e.y+i.y)/2,ratio:Math.max(this.#s(),1)/this.#i}}#a(e){this.#t.signal.aborted||(this.cancelled=e,e&&(this.remaining=null),this.#t.abort())}};var Pn=1.2,bL=.002,Nn=40,vL=.875,yL=200,$L=1e-6,wL=350,kL=64,mx=16,us='[data-ww-viewport]:not(canvas, [data-ww-viewport="canvas"], [data-ww-viewport="external"])',xL=':is(canvas[data-ww-viewport]:not([data-ww-viewport="external"]), [data-ww-viewport="canvas"])',_L=0,SL=1,EL=2,AL=`
${us} > :first-child { zoom: 1; }
${us} { overflow: auto; }
${xL} { touch-action: none; }
${us} { scroll-axis-lock: none; }
${us}[data-ww-viewport-pan="x"] { overflow-y: hidden; }
${us}[data-ww-viewport-pan="y"] { overflow-x: hidden; }
${ux}`,gx={"+":"in","=":"in","-":"out","−":"out",0:"fit"},bx={ArrowLeft:[Nn,0],ArrowRight:[-Nn,0],ArrowUp:[0,Nn],ArrowDown:[0,-Nn]},Qe=(t,e,i)=>Math.min(Math.max(t,e),i);function pt(t){let e=t.getAttribute("data-ww-viewport");return e==="external"?"external":e==="canvas"||t instanceof HTMLCanvasElement?"canvas":"scroll"}function mo(t){let e=t.getBoundingClientRect();return{x:e.left+t.clientLeft,y:e.top+t.clientTop}}var Ln=class extends ue{#t;#o;#e={x:0,y:0,scale:1,min:.25,max:4,width:0,height:0};#i=null;#s=null;#n=[];#a=null;#c=!1;#r=!0;#u=null;#_=null;#$=null;#p=null;#S=[];#v=0;#l=0;#h=null;#k=null;#x=null;#w=null;#f=null;#C=null;#z=null;#M=0;#m=new WeakMap;#y=null;#P=null;constructor(e,i={}){super(e,i),this.#t=i,this.#o=new Ve(e,cx,i.messages)}getSnapshot(){return this.#e}get form(){let e=this.#d();return e?pt(e):null}get tracksView(){return this.form==="canvas"}toWorld=(e,i)=>{let o=this.#d();if(!o||pt(o)==="external")return{x:e,y:i};let s=this.#b(o),n=mo(o);return{x:(e-n.x-s.x)/s.scale,y:(i-n.y-s.y)/s.scale}};toClient=(e,i)=>{let o=this.#d();if(!o||pt(o)==="external")return{x:e,y:i};let s=this.#b(o),n=mo(o);return{x:e*s.scale+s.x+n.x,y:i*s.scale+s.y+n.y}};zoomTo(e,i){let o=this.#d(),s=this.#F(o);s?s.zoomBy(e/s.scale):o&&this.#Z(o,e,i)}zoomBy(e,i){this.zoomTo(this.#e.scale*e,i)}panBy(e,i){let o=this.#d();o&&pt(o)!=="external"&&this.#H(o,e,i)}fit(e={}){let i=this.#d(),o=this.#F(i);if(o)o.fit();else if(i&&pt(i)!=="external")return this.#W(i,!1,{reason:"request",follow:e.follow,box:e.box,ms:this.#V(e.animate)}).then(()=>this.#e);return Promise.resolve(this.#e)}fitted(){return this.connected?new Promise((e,i)=>{this.#S.push({resolve:e,reject:i}),this.#K()}):Promise.reject(new DOMException("Viewport is not connected","AbortError"))}centerOn(e,i,o={}){return this.#nt(s=>{let n=Qe(i??this.#e.scale,...this.#R(s));return{scale:n,x:s.clientWidth/2-e.x*n,y:s.clientHeight/2-e.y*n}},o)}setView(e,i={}){return this.#nt(o=>{let s=Qe(e.scale??this.#e.scale,...this.#R(o));if("x"in e)return{scale:s,x:e.x,y:e.y};let n=this.#N({...this.#b(o),width:o.clientWidth,height:o.clientHeight});return{scale:s,x:o.clientWidth/2-n.x*s,y:o.clientHeight/2-n.y*s}},i)}autoPan(e,i){let o=this.#d();if(!o||pt(o)==="external")return!1;let s=o.getBoundingClientRect();if(e<s.left||e>s.right||i<s.top||i>s.bottom)return!1;let n=(l,c,u)=>{let d=Math.min(kL,(u-c)/4);return l<c+d?-(1-(l-c)/d):l>u-d?1-(u-l)/d:0},r=n(e,s.left,s.right),a=n(i,s.top,s.bottom);return!!(r||a)&&this.#H(o,-r*mx,-a*mx,!0)}autoPanWhile(e){if(!this.connected)return;cancelAnimationFrame(this.#v);let i=()=>{e.ended.aborted||!this.connected||(this.autoPan(e.last.clientX,e.last.clientY),this.#v=requestAnimationFrame(i))};this.#v=requestAnimationFrame(i)}contentChanged(){let e=this.#d();e&&this.#c&&pt(e)==="canvas"&&this.#D(e)}onConnect(){let e=this.root;this.#i=Xe(e,AL),this.cleanup(this.#i),this.cleanup(this.#o.follow(()=>this.refresh())),this.#s=new ResizeObserver(()=>this.#ht());let i=new MutationObserver(o=>this.#ot(o));i.observe(this.host,{attributes:!0}),this.listen(e,"wheel",o=>this.#lt(o),{passive:!1}),this.listen(e,"pointerdown",o=>this.#dt(o),{capture:!0}),this.listen(e,"pointerdown",o=>this.#ut(o)),this.listen(e,"keydown",o=>this.#tt(o)),this.listen(e,"keyup",o=>this.#st(o)),this.listen(e,"focusout",()=>this.#x=null),this.listen(e,"click",o=>this.#ct(o)),this.listen(e,"scroll",o=>this.#j(o),{capture:!0}),this.cleanup(()=>{this.#s?.disconnect(),i.disconnect(),this.#pt(),this.#P?.(),clearTimeout(this.#M),cancelAnimationFrame(this.#v),this.#A(),this.#p?.done();for(let s of this.#S.splice(0))s.reject(new DOMException("Viewport disconnected","AbortError"));hx(e);let o=this.#n[0];for(let[s,n]of o&&this.#m.get(o)||[])o.getAttribute(s)===n&&o.removeAttribute(s);o&&this.#m.delete(o),this.#i=this.#s=this.#a=this.#k=this.#w=this.#x=this.#z=this.#h=this.#y=this.#P=this.#u=this.#_=this.#p=null,this.#n=[],this.#c=!1,this.#r=!0})}onRefresh(){let e=this.root.querySelectorAll("[data-ww-viewport]");e.length>1&&_e(this.host.constructor,"viewport:many",`<${this.host.localName}>: ${e.length} elements are marked data-ww-viewport. A widget has one viewport; only the first one is used.`);let i=e[0]??null,o=i&&pt(i),s=i&&o==="scroll"?i.firstElementChild:null,n=i?s?[i,s]:[i]:[];(n.length!==this.#n.length||n.some((r,a)=>r!==this.#n[a]))&&(i!==this.#n[0]&&(this.#n[0]&&this.#c&&!this.#r&&(this.#h=this.#N(this.#e)),this.#c=!1,this.#pt()),this.#s.disconnect(),i&&this.#s.observe(i,{box:"border-box"}),s&&this.#s.observe(s),this.#n=n),this.#B(!i||o==="external"?this.#t.adapter?.()??null:null),i&&o==="external"&&!this.#t.adapter&&_e(this.host.constructor,"viewport:adapter",`<${this.host.localName}>: data-ww-viewport="external" needs the adapter option of Viewport.`),i&&this.#G(i,o),i&&this.#c&&o==="canvas"&&this.#D(i),this.#yt(),this.#kt()}#d(){return this.connected?this.root.querySelector("[data-ww-viewport]"):null}#g(){return this.#t.can?.()!==!1}#F(e){return!e||pt(e)==="external"?this.#y:null}#R(e){if(!e||pt(e)==="external")return this.#y?[this.#y.min,this.#y.max]:[this.#e.min,this.#e.max];let[i,o]=(e.dataset.wwViewportZoom??"").trim().split(/\s+/).map(Number);return i>0&&o>=i?[i,o]:[.25,4]}#G(e,i){let o=this.#m.get(e)??new Map;this.#m.set(e,o);let s=(n,r)=>{let a=e.getAttribute(n);a===r||a!==null&&o.get(n)!==a||(e.setAttribute(n,r),o.set(n,r))};s("tabindex","0"),s("role","group"),e.hasAttribute("aria-labelledby")||s("aria-label",this.#o.current.viewport),this.#a=i!=="external"&&e.dataset.wwViewportSave||null}#B(e){e!==this.#y&&(this.#P?.(),this.#y=e,this.#P=e?.subscribe(()=>this.#L(this.#d(),this.#e))??null,this.#L(this.#d(),this.#e))}#b(e){let{x:i,y:o,scale:s}=this.#e;if(pt(e)!=="scroll")return{x:i,y:o,scale:s};let n=e.firstElementChild;if(!n)return{x:-e.scrollLeft,y:-e.scrollTop,scale:s};let r=mo(e),a=n.getBoundingClientRect();return{x:a.left-r.x,y:a.top-r.y,scale:s}}#N(e){return{x:(e.width/2-e.x)/e.scale,y:(e.height/2-e.y)/e.scale,scale:e.scale}}#L(e,i){let[o,s]=this.#R(e),n=this.#F(e),r={x:n?0:i.x,y:n?0:i.y,scale:n?n.scale:i.scale,min:o,max:s,width:e?.clientWidth??0,height:e?.clientHeight??0},a=this.#e;Object.keys(r).every(l=>Math.abs(r[l]-a[l])<$L)||(this.#e=r,this.#kt(),this.notify())}#et(e,i){let o=this.#t.bounds?.();if(!o)return i;let s=this.#t.margin??0,n=(r,a,l,c)=>{let u=-a*i.scale,d=c-(a+l)*i.scale;return Qe(r,Math.min(u,d)-s,Math.max(u,d)+s)};return{scale:i.scale,x:n(i.x,o.x,o.width,e.clientWidth),y:n(i.y,o.y,o.height,e.clientHeight)}}#E(e,i,o=!1){let s=o?void 0:e.dataset.wwViewportPan;if(pt(e)==="canvas"){let r=this.#b(e);this.#L(e,this.#et(e,{scale:i.scale,x:s==="y"?r.x:i.x,y:s==="x"?r.y:i.y}));return}this.#i?.sheet.cssRules[_L]?.style.setProperty("zoom",String(i.scale));let n=this.#b(e);s!=="y"&&(e.scrollLeft+=n.x-i.x),s!=="x"&&(e.scrollTop+=n.y-i.y),this.#k={left:e.scrollLeft,top:e.scrollTop},this.#L(e,{...this.#b(e),scale:i.scale})}#Z(e,i,o,s=!1){this.#A();let[n,r]=this.#R(e),a=mo(e),l=o?{x:o.x-a.x,y:o.y-a.y}:{x:e.clientWidth/2,y:e.clientHeight/2},c=this.#b(e),u=Qe(i,n,r),d=this.#w,m=d&&d.x===l.x&&d.y===l.y&&["x","y","scale"].every(b=>Math.abs(d.view[b]-c[b])<.01)?d.world:{x:(l.x-c.x)/c.scale,y:(l.y-c.y)/c.scale};this.#r=!1,this.#E(e,{scale:u,x:l.x-m.x*u,y:l.y-m.y*u}),this.#w={...l,world:m,view:this.#b(e)},s&&this.#I()}#H(e,i,o,s=!1){this.#A();let n=this.#b(e),r=this.#e;return this.#E(e,{scale:n.scale,x:n.x+i,y:n.y+o}),this.#e===r?!1:(this.#r=!1,s&&this.#I(),!0)}#it(e,i){let o=this.#d(),s=this.#F(o);if(s)e==="fit"?s.fit():s.zoomBy(e==="in"?Pn:e==="out"?1/Pn:1/s.scale);else{if(!o||pt(o)==="external")return;e==="fit"?this.#W(o,i,{reason:"request"}):this.#Z(o,e==="reset"?1:this.#e.scale*(e==="in"?Pn:1/Pn),void 0,i)}}#V(e){let i=e===!0?wL:typeof e=="number"&&e>0?e:0;return i>0&&!matchMedia("(prefers-reduced-motion: reduce)").matches?i:0}#A(){let e=this.#$;e&&(this.#$=null,cancelAnimationFrame(e.frame),e.done())}#T(e,i,o){if(this.#A(),o<=0)return this.#E(e,i,!0),Promise.resolve();let s={width:e.clientWidth,height:e.clientHeight},n=this.#N({...this.#b(e),...s}),r=this.#N({...i,...s});return new Promise(a=>{let l={frame:0,done:a};this.#$=l;let c,u=d=>{if(this.#$!==l)return;if(this.#d()!==e)return this.#A();c??=d;let m=Qe((d-c)/o,0,1),b=1-(1-m)**3,y=n.scale*(r.scale/n.scale)**b,x={x:n.x+(r.x-n.x)*b,y:n.y+(r.y-n.y)*b};this.#E(e,m===1?i:{scale:y,x:s.width/2-x.x*y,y:s.height/2-x.y*y},!0),m<1?l.frame=requestAnimationFrame(u):this.#A()};l.frame=requestAnimationFrame(u)})}#nt(e,i){let o=this.#d();return!o||pt(o)==="external"?Promise.resolve():new Promise(s=>{let n=()=>{this.#p=null;let r=this.#d();if(!r)return s();this.#r=!1,this.#T(r,e(r),this.#V(i.animate)).then(s)};if(this.#c)return n();this.#p?.done(),this.#p={run:n,done:s}})}#U(e){let i=this.#t.fit,o=(typeof i=="function"?i():i)??{},s=a=>a===void 0||a.trim()===""||!Number.isFinite(Number(a))?void 0:Number(a),n=()=>{let a=e.dataset.wwViewportFitInset?.trim().split(/\s+/).map(Number);if(a?.length&&a.length<=4&&a.every(Number.isFinite)){let[u,d=u,p=u,m=d]=a;return{top:u,right:d,bottom:p,left:m}}let l=o.inset,c=typeof l=="number"?{top:l,right:l,bottom:l,left:l}:l??{};return{top:c.top??0,right:c.right??0,bottom:c.bottom??0,left:c.left??0}},r=e.dataset.wwViewportFollow;return{padding:Math.max(0,s(e.dataset.wwViewportFitPadding)??o.padding??0),inset:n(),max:s(e.dataset.wwViewportFitMax)??o.maxScale??1/0,target:o.target,follow:(r==="all"||r==="window"||r==="none"?r:o.follow)??"all"}}#Y(e,i=this.#U(e)){let o=getComputedStyle(e);if(pt(e)!=="scroll"){let{inset:n,padding:r}=i,a=n.left+r,l=n.top+r;return{left:a,top:l,width:Math.max(1,e.clientWidth-a-n.right-r),height:Math.max(1,e.clientHeight-l-n.bottom-r)}}let s=(n,r)=>parseFloat(n)+parseFloat(r);return{left:0,top:0,width:e.clientWidth-s(o.paddingLeft,o.paddingRight),height:e.clientHeight-s(o.paddingTop,o.paddingBottom)}}#q(e,i=this.#U(e)){if(pt(e)==="canvas")return i.target?.()??this.#t.bounds?.()??null;let o=e.firstElementChild?.getBoundingClientRect(),s=this.#e.scale;return o?{x:0,y:0,width:o.width/s,height:o.height/s}:null}#J(e){let i=this.#U(e),o=this.#q(e,i),s=c=>c.map(u=>Math.round(u??0)).join(" "),{top:n,right:r,bottom:a,left:l}=i.inset;return{window:s([e.offsetWidth,e.offsetHeight,i.padding,n,r,a,l])+` ${i.max}`,content:s([o?.x,o?.y,o?.width,o?.height])}}#rt(e){let i=this.#_??this.#U(e).follow;if(i==="none")return!1;let o=this.#J(e),s=this.#u;return!s||o.window!==s.window||i==="all"&&o.content!==s.content}#W(e,i=!1,o={reason:"request"}){this.#A();let s=++this.#l;this.#r=!0,o.reason!=="follow"&&(this.#_=o.box?"none":o.follow??null);let n=this.#U(e),r=e.dataset.wwViewportFit??"content",[a,l]=this.#R(e),c=Math.max(a,Math.min(l,n.max)),u=pt(e)==="canvas",d=(y,x,w)=>{let k=1;y&&y.width>0&&y.height>0&&r!=="none"&&(k=r==="width"&&!w?x.width/y.width:Math.min(x.width/y.width,x.height/y.height)),k=Qe(Math.floor(k*1e3)/1e3,a,c);let T={scale:k,x:0,y:0};return u&&y&&r!=="none"&&(T.x=x.left+(x.width-y.width*k)/2-y.x*k,T.y=r==="width"?x.top-y.y*k:x.top+(x.height-y.height*k)/2-y.y*k),T},p=()=>{this.#u=this.#J(e),i&&this.#I(),this.host.dispatchEvent(new CustomEvent("ww-viewportfit",{detail:{...this.#e,reason:o.reason},bubbles:!0,composed:!0})),this.#K()},m=()=>o.box??this.#q(e,n);if(u&&o.ms){let y=d(m(),this.#Y(e,n),!1);return this.#u=this.#J(e),this.#T(e,y,o.ms).then(()=>{this.#r&&this.#l===s&&p()})}let b=[];for(let y=0;y<4;y++){let x=this.#Y(e,n);this.#E(e,d(m(),x,!1),!0);let w=this.#Y(e,n);if(w.width===x.width&&w.height===x.height)break;if(b.some(k=>k.width===w.width&&k.height===w.height)){let k={left:0,top:0,width:Math.max(x.width,w.width),height:Math.max(x.height,w.height)};this.#E(e,d(m(),k,!0),!0);break}b.push(x)}return p(),Promise.resolve()}#K(){if(this.#S.length===0)return;let e=this.#d();if(!(!(e&&pt(e)==="external")&&(!e||!this.#c||!this.#r||this.#$||this.#rt(e))))for(let o of this.#S.splice(0))o.resolve(this.#e)}#ht(){let e=this.#d();if(!e)return;if(pt(e)==="external")return this.#L(e,this.#e);if(e.clientWidth===0)return;if(this.#c)return this.#D(e);this.#c=!0;let i=this.#h??this.#O();this.#h=null;let o=i?null:this.#ft(e);i?this.#X(e,i):o&&o!=="fit"?this.#mt(e,o):this.#W(e,!1,{reason:"open"});let s=this.#p;s&&s.run(),this.#K()}#ft(e){let i=e.dataset.wwViewportStart?.trim();if(i!==void 0){if(i==="fit")return"fit";let[s,n,r,...a]=i.split(/\s+/).map(Number);if(a.length===0&&[s,n].every(Number.isFinite)&&(r===void 0||r>0))return{centre:{x:s,y:n},scale:r};_e(this.host.constructor,"viewport:start",`<${this.host.localName}>: data-ww-viewport-start="${i}" is neither "fit" nor "x y scale". It is ignored.`)}let o=this.#t.start;return(typeof o=="function"?o():o)??null}#mt(e,i){if("box"in i)return void this.#W(e,!1,{reason:"open",box:i.box});if("centre"in i)return this.#X(e,{x:i.centre.x,y:i.centre.y,scale:i.scale??1});let[o,s]=this.#R(e);this.#r=!1,this.#E(e,{scale:Qe(i.scale??1,o,s),x:i.x,y:i.y},!0)}#D(e){if(this.#r&&this.#rt(e))this.#W(e,!1,{reason:"follow"});else{let i=this.#b(e),o=this.#e,s=(e.dataset.wwViewportResize??this.#t.resize)==="centre"&&o.width>0;s&&(i.x+=(e.clientWidth-o.width)/2,i.y+=(e.clientHeight-o.height)/2),pt(e)==="canvas"||s?this.#E(e,i,!0):this.#L(e,i),this.#K()}}#X(e,i){this.#A();let[o,s]=this.#R(e),n=Qe(i.scale,o,s);this.#r=!1,this.#E(e,{scale:n,x:e.clientWidth/2-i.x*n,y:e.clientHeight/2-i.y*n},!0)}#O(){let[e,i,o,...s]=this.#a&&this.host.getAttribute(this.#a)?.trim().split(/\s+/).map(Number)||[];return s.length===0&&[e,i,o].every(Number.isFinite)&&o>0?{x:e,y:i,scale:o}:null}#Q(e){if(this.#r)return null;let i=this.#N({...this.#b(e),width:e.clientWidth,height:e.clientHeight});return`${Math.round(i.x*10)/10} ${Math.round(i.y*10)/10} ${Math.round(i.scale*1e3)/1e3}`}#ot(e){let i=this.#d();if(i&&this.#c&&this.#a&&e.some(o=>o.attributeName===this.#a)&&this.host.getAttribute(this.#a)!==this.#Q(i)){clearTimeout(this.#M),this.#pt();let o=this.#O();o?this.#X(i,o):this.#W(i)}this.#yt(),this.#kt()}#I(){this.#a&&(clearTimeout(this.#M),this.#M=window.setTimeout(()=>this.#at(),yL))}#at(){let e=this.#d(),i=this.#a;if(!e||!i||!this.#g()||this.#t.canSave?.()===!1)return;let o=this.#Q(e);this.host.getAttribute(i)!==o&&ho(this.host,()=>(o===null?this.host.removeAttribute(i):this.host.setAttribute(i,o),this.#t.rendered?.()))}#lt(e){let i=this.#d();if(!i||!e.composedPath().includes(i))return;let o=pt(i);if(o==="external"||!this.#g())return;let s=e.ctrlKey||e.metaKey,n=i.dataset.wwViewportWheel??this.#t.wheel,r=s||n==="zoom"&&e.deltaY!==0;if(!r&&(o==="scroll"||n==="page"))return;let a=e.deltaMode===1?16:e.deltaMode===2?i.clientHeight:1;if(r)return e.preventDefault(),this.#Z(i,this.#e.scale*Math.exp(-e.deltaY*a*bL),{x:e.clientX,y:e.clientY},!0);let l=e.shiftKey&&e.deltaX===0;this.#H(i,-(l?e.deltaY:e.deltaX)*a,l?0:-e.deltaY*a,!0)&&e.preventDefault()}#j(e){let i=this.#d();if(!i||e.target!==i||pt(i)!=="scroll")return;let o=this.#k,s=!!o&&Math.abs(i.scrollLeft-o.left)<1&&Math.abs(i.scrollTop-o.top)<1;this.#k=null,this.#L(i,this.#b(i)),!s&&(this.#r=!1,this.#I())}#tt(e){let i=this.#d();if(!i||e.target!==i||e.ctrlKey||e.metaKey||e.altKey||!this.#g())return;let o=pt(i);if(Object.hasOwn(gx,e.key))this.#it(gx[e.key],!0);else{if(o==="external")return;if(e.key===" ")this.#x??={used:!1};else if(o==="canvas"&&Object.hasOwn(bx,e.key))this.#H(i,...bx[e.key],!0);else return}e.preventDefault()}#st(e){if(e.key!==" ")return;let i=this.#x;this.#x=null;let o=this.#d();!i||i.used||!o||e.target!==o||pt(o)!=="scroll"||!this.#g()||o.dataset.wwViewportPan!=="x"&&o.scrollBy({top:(e.shiftKey?-1:1)*o.clientHeight*vL})}#ct(e){let i=fx(e,this.root);i&&this.#g()&&this.#it(i,!0)}#dt(e){let i=this.#d();if(!i||!e.composedPath().includes(i))return;let o=pt(i);if(o==="external"||!this.#g())return;let s=this.#f;if(o==="canvas"&&s&&e.pointerType==="touch"&&s.down.pointerType==="touch"&&e.pointerId!==s.down.pointerId)return e.preventDefault(),this.#gt(i,s,e);!(e.button===1||e.button===0&&this.#x!==null)||o==="scroll"&&e.pointerType==="touch"||(e.preventDefault(),this.#x&&(this.#x.used=!0),this.#vt(i,e))}#ut(e){let i=this.#d();if(!i||e.defaultPrevented||e.button!==0||!e.composedPath().includes(i))return;let o=pt(i);o==="external"||o==="scroll"&&e.pointerType==="touch"||!this.#g()||(e.target===i||e.target===i.firstElementChild)&&this.#vt(i,e)}#pt(){let[e,i]=[this.#f,this.#C];this.#f=this.#C=null,e?.cancel(),i?.cancel()}#bt(e,i){this.#E(e,i.view,!0),this.#r=i.followed}#vt(e,i,o){this.#A(),this.#pt();let s=this.#f=new fe(e,i),n=this.#b(e),r=this.#z=o??{view:n,followed:this.#r};this.whileAllowed(()=>this.#g(),s.ended).addEventListener("abort",()=>s.cancel()),(async()=>{for await(let a of s){if(this.#f!==s)return;this.#r=!1,this.#E(e,{scale:n.scale,x:n.x+a.dx,y:n.y+a.dy})}this.#f===s&&(this.#f=null,!(!s.moved&&!o)&&(s.cancelled?this.#bt(e,r):this.#I()))})()}#gt(e,i,o){this.#A();let s=this.#z;this.#f=null,i.cancel();let n=new PointerEvent("pointermove",{pointerId:i.down.pointerId,pointerType:"touch",clientX:i.last.clientX,clientY:i.last.clientY}),r=this.#b(e),a=mo(e),l={x:((n.clientX+o.clientX)/2-a.x-r.x)/r.scale,y:((n.clientY+o.clientY)/2-a.y-r.y)/r.scale},c=this.#C=new On(n,o,u=>{if(this.#C!==c)return;let[d,p]=this.#R(e),m=Qe(r.scale*u.ratio,d,p),b=mo(e);this.#r=!1,this.#E(e,{scale:m,x:u.x-b.x-l.x*m,y:u.y-b.y-l.y*m})});this.whileAllowed(()=>this.#g(),c.ended).addEventListener("abort",()=>c.cancel()),c.ended.addEventListener("abort",()=>{this.#C===c&&(this.#C=null,c.cancelled?this.#bt(e,s):c.remaining?this.#vt(e,c.remaining,s):this.#I())})}#yt(){let e=this.#i?.sheet;if(!e)return;let i=!this.#g(),o=(s,n,r)=>{let a=e.cssRules[s].style;a.getPropertyValue(n)!==r&&a.setProperty(n,r)};o(SL,"overflow",i?"hidden":"auto"),o(EL,"touch-action",i?"auto":"none")}#kt(){if(!this.connected)return;let{scale:e,min:i,max:o}=this.#e,s=this.#d(),n=(!s||pt(s)==="external")&&!this.#y;px(this.root,{scale:e,min:i,max:o,locked:n||!this.#g(),messages:this.#o.current})}};var In=class extends Le{#t=1;constructor(e,i={}){super(e,o=>new Ln(e,{rendered:()=>e.updateComplete,...i,root:o}))}get x(){return this.snapshot.x}get y(){return this.snapshot.y}get scale(){return this.snapshot.scale}get min(){return this.snapshot.min}get max(){return this.snapshot.max}get width(){return this.snapshot.width}get height(){return this.snapshot.height}toWorld=(e,i)=>this.core.toWorld(e,i);toClient=(e,i)=>this.core.toClient(e,i);zoomBy(e,i){this.core.zoomBy(e,i)}zoomTo(e,i){this.core.zoomTo(e,i)}panBy(e,i){this.core.panBy(e,i)}fit(e){return this.core.fit(e)}fitted(){return this.core.fitted()}centerOn(e,i,o){return this.core.centerOn(e,i,o)}setView(e,i){return this.core.setView(e,i)}autoPan(e,i){return this.core.autoPan(e,i)}autoPanWhile(e){this.core.autoPanWhile(e)}contentChanged(){this.core.contentChanged()}shouldRender(){let e=this.snapshot.scale,i=e!==this.#t;return this.#t=e,i||this.core.tracksView}};var Rn=class{};O();O();var vx=P`
    .workspace-footer {
        position: absolute;
        inset: auto 10px 10px auto;
        z-index: 1500;
        display: flex;
        flex-wrap: wrap;
        justify-content: flex-end;
        align-items: flex-end;
        gap: 8px;
        width: max-content;
        max-width: calc(100% - 76px);
        pointer-events: none;
    }

    .warning-panel {
        width: max-content;
        max-width: min(16rem, 100%);
        font-family: var(--sl-font-sans, sans-serif);
    }

    .warning-panel--all {
        display: none;
        pointer-events: auto;
    }

    .workspace:has(.mode_switch__error_indicator:is(:hover, :focus)) .warning-panel--all {
        display: block;
    }

    .workspace:has(.mode_switch__error_indicator:is(:hover, :focus)) .warning-panel--node {
        display: none;
    }

    .warning-panel::part(message) {
        padding: 8px 12px;
    }

    .warning-panel ul {
        margin: 0;
        padding-inline-start: 1em;
        max-height: 110px;
        overflow: auto;
        overflow-wrap: anywhere;
    }

    .editing-bar {
        pointer-events: auto;
        min-width: 0;
        display: flex;
        align-items: center;
        gap: 6px;
        box-sizing: border-box;
        max-width: 100%;
        height: var(--sl-input-height-large);
        padding: 4px 6px;
        border: 1px solid var(--sl-panel-border-color);
        border-radius: var(--sl-border-radius-medium);
        background: var(--sl-panel-background-color);
        color: var(--sl-color-neutral-700);
        font-family: var(--sl-font-sans, sans-serif);
        font-size: var(--sl-font-size-small);
    }

    .editing-bar > :is(sl-input, sl-select) {
        flex: 0 1 5.5rem;
        min-width: 40px;
    }

    .editing-bar :is(sl-input, sl-select)::part(form-control-label) {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
    }

    .editing-bar__delete {
        --sl-input-height-small: 26px;
        flex: none;
    }

    .editing-bar__delete svg {
        width: 14px;
        height: 14px;
    }

    .editing-bar sl-button::part(label) {
        display: grid;
        place-items: center;
    }

    .editing-bar__checks {
        display: flex;
        flex: 0 1 auto;
        flex-direction: column;
        gap: 1px;
        height: var(--sl-input-height-small);
        min-width: 0;
    }

    .editing-bar__checks sl-checkbox {
        display: flex;
        flex: 1;
        align-items: center;
        --sl-spacing-x-small: 4px;
        --sl-toggle-size-small: 12px;
        --sl-input-font-size-small: 11px;
        min-width: 0;
        min-height: 0;
    }

    .editing-bar__checks sl-checkbox::part(base) {
        align-items: center;
        line-height: 1;
    }

    .editing-bar__checks sl-checkbox::part(label) {
        min-width: 0;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
    }

    .editing-bar__edge-fields {
        display: flex;
        align-items: center;
        gap: 6px;
        min-width: 0;
        overflow-x: auto;
        max-height: 100%;
        scrollbar-width: thin;
        padding: 3px;
    }

    .editing-bar__edge-fields > * {
        flex: none;
    }

    .editing-bar__symbol,
    .editing-bar__stack-actions,
    .editing-bar__range {
        display: flex;
        align-items: center;
        gap: 4px;
    }

    .editing-bar .editing-bar__symbol sl-select { width: 4.75rem; }
    .editing-bar__symbol + .editing-bar__symbol {
        padding-inline-start: 6px;
        border-inline-start: 1px solid var(--sl-panel-border-color);
    }

    .editing-bar__symbol :is(sl-input, sl-select) {
        width: 50px;
    }

    @supports (field-sizing: content) {
        .editing-bar sl-input::part(base) {
            inline-size: auto;
            min-inline-size: 100%;
            max-inline-size: 100%;
        }

        .editing-bar sl-input::part(input) {
            field-sizing: content;
        }

        .editing-bar > sl-input {
            flex-basis: auto;
            min-inline-size: 3.5rem;
            max-inline-size: 12rem;
        }

        .editing-bar__symbol sl-input {
            inline-size: auto;
            min-inline-size: 2.75rem;
            max-inline-size: 8rem;
        }

        .editing-bar__symbol sl-input[maxlength="1"] {
            max-inline-size: 4rem;
        }
    }

    .editing-bar__range {
        white-space: nowrap;
    }

    .editing-bar__range input {
        width: 44px;
        margin: 0;
        accent-color: var(--sl-color-primary-600);
    }
`;var TL=P`
    :host {
        background: white;
        display: block;
        box-sizing: border-box;
        min-width: 300px;
        max-width: var(--ww-widget-max, 2100px);
        height: 500px;
        min-height: 300px;
        max-height: 1200px;

        color: var(--ww-text-color, inherit);
        font-family: var(--ww-font-family, inherit);
        user-select: none;
    }

    :host(:fullscreen) {
        width: 100%;
        height: 100%;
        max-width: none;
        min-width: 0;
        min-height: 0;
        max-height: none;
    }

    .print-machine {
        display: none;
    }

    #graphCanvas {
        height: 100%;
        width: 100%;
        color: var(--ww-text-color, black);
        outline: 1px solid lightgray;
        outline-offset: -1px;
        user-select: none;
    }

    #graphCanvas:focus-visible {
        outline: 2px solid var(--sl-color-primary-600);
    }

    :host(:focus) {
        outline: none;
    }

    #graphCanvas.scene--adding {
        cursor: crosshair;
    }

    ww-path {
        stroke: var(--ww-text-color, black);
        stroke-width: 1px;
    }

    ww-path[state-hover],
    ww-path[selected] {
        stroke: var(--ww-theme-accent-1, var(--sl-color-primary-600));
    }

    ww-path.active {
        stroke: var(--ww-theme-accent-2, #075985);
        stroke-width: 2px;
    }

    ww-path.planned {
        stroke: var(--ww-theme-accent-1, var(--sl-color-primary-600));
        stroke-dasharray: 4 3;
    }

    ww-text.label {
        fill: var(--ww-text-color, #222);
        font: 12px var(--ww-font-family, Arial, sans-serif);
        white-space: pre-line;
        background-color: white;
        padding: 0 2px;
    }

    ww-node.state {
        box-sizing: border-box;
        font: 12px var(--ww-font-family, Arial, sans-serif);
        color: var(--ww-text-color, black);
    }

    .state__ring {
        position: absolute;
        inset: 0;
        box-sizing: border-box;
        border: 1px solid var(--ww-text-color, black);
        border-radius: 50%;
        background: white;
    }

    ww-node.state.final .state__ring::after {
        content: "";
        position: absolute;
        inset: 4px;
        border: 1px solid var(--ww-text-color, black);
        border-radius: 50%;
    }

    .state__label {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        white-space: nowrap;
        pointer-events: none;
    }

    ww-node.state:hover .state__ring,
    ww-node.state.active .state__ring {
        background: #e0f2fe;
        border-color: var(--ww-theme-accent-2, #075985);
    }

    ww-node.state[selected] .state__ring {
        background: #e0f2fe;
        border-color: var(--ww-theme-accent-1, #0284c7);
        border-width: 2px;
    }

    ww-node.state.error .state__ring {
        background: #fef3c7;
        border-color: #b45309;
    }

    ww-node.state.error .state__ring::before {
        content: "";
        position: absolute;
        right: 3px;
        bottom: 3px;
        width: 10px;
        height: 10px;
        background: red;
        clip-path: polygon(100% 0, 100% 100%, 0 100%);
    }

    ww-node.state--preview {
        opacity: 0.75;
        pointer-events: none;
    }

    ww-node.state--preview .state__ring {
        background: #e0f2fe;
        border-color: var(--ww-theme-accent-2, #075985);
    }

    .state__target {
        position: absolute;
        left: 50%;
        top: 50%;
        width: 2px;
        height: 2px;
        pointer-events: none;
    }

    .state__port {
        position: absolute;
        width: 24px;
        height: 24px;
        translate: -50% -50%;
        touch-action: none;
        cursor: crosshair;
        z-index: 1;
    }

    .state__port::after {
        content: "";
        position: absolute;
        inset: 7px;
        border: 1px solid var(--sl-color-primary-600);
        border-radius: 50%;
        background: var(--sl-color-neutral-0);
    }

    .state__port:is(:hover, :focus-visible, [data-ww-port-over])::after {
        background: var(--sl-color-primary-600);
    }

    .state__port--top { left: 50%; top: -4px; }
    .state__port--bottom { left: 50%; top: calc(100% + 4px); }
    .state__port--left { left: -4px; top: 50%; }
    .state__port--right { left: calc(100% + 4px); top: 50%; }

    .view-controls {
        position: absolute;
        left: 10px;
        top: 50%;
        translate: 0 -50%;
        z-index: 1000;
        display: flex;
        flex-direction: column;
    }

    .hidden {
        display: none;
    }

    .show {
        display: block;
    }

    .editor {
        container: automaton / size;
        contain: layout;
        position: relative;
        display: flex;
        flex-direction: column;
        height: 100%;
    }

    .editor--compact {
        overflow: hidden;
    }

    .workspace {
        --stack-width: 62px;
        position: relative;
        display: flex;
        flex: 1;
        min-height: 0;
    }

    .graph {
        position: relative;
        flex: 1;
        min-width: 0;
    }

    .empty-canvas-hint {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        padding: 16px;
        text-align: center;
        font-family: var(--sl-font-sans, sans-serif);
        color: var(--sl-color-neutral-500);
        pointer-events: none;
    }

    .node-drop-preview + .empty-canvas-hint {
        visibility: hidden;
    }

    #simulatorMenu {
        position: absolute;
        inset: auto 10px calc(10px + (var(--sl-input-height-large) - var(--sl-input-height-medium)) / 2);
        z-index: 1500;
    }

    .workspace > stack-extension {
        position: absolute;
        inset: 60px 10px 10px auto;
        display: flex;
        align-items: flex-end;
        width: var(--stack-width);
        pointer-events: none;
    }

    .workspace[data-mode="simulate"] > stack-extension {
        bottom: calc(20px + var(--sl-input-height-large));
    }

    .workspace:has(.editing-bar) > stack-extension {
        bottom: 66px;
    }

    .workspace:has(> stack-extension) #simulatorMenu {
        --simulator-feedback-end: calc(var(--stack-width) + 6px);
    }

    .workspace[data-mode="edit"]:has(> stack-extension:is([change], [delete])) {
        --stack-width: 120px;
    }

    @container automaton (width >= 800px) {
        .workspace {
            --stack-width: 100px;
        }
    }

    .mode_switch {
        position: absolute;
        top: 10px;
        left: 10px;
        max-width: calc(100% - 70px);

        z-index: 1500;
    }

    @container automaton (width >= 500px) {
        .mode_switch {
            max-width: calc(100% - 270px);
        }
    }

    @container automaton (500px <= width < 560px) {
        .mode_switch {
            max-width: calc(100% - 232px);
        }
    }

    .mode_switch__error_indicator {
        position: absolute;
        bottom: -8px;
        right: -6px;
        display: grid;
        place-items: center;
        padding: 4px;
        border: 0;
        background: transparent;
        color: var(--sl-color-warning-600);
        cursor: help;
    }

    .mode_switch__error_indicator span {
        display: flex;
    }

    .mode_switch__buttons {
        display: flex;
        user-select: none;
    }

    .mode_switch__buttons button {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 4px;
        min-width: 0;
        min-height: var(--sl-input-height-medium);
        padding: 4px 10px;
        border: 1px solid var(--sl-input-border-color);
        background: var(--sl-color-neutral-0);
        color: var(--sl-color-neutral-700);
        font: 500 var(--sl-font-size-small) / 1.05 var(--sl-font-sans);
        cursor: pointer;
    }

    .mode_switch__buttons button:first-child {
        border-radius: var(--sl-border-radius-medium) 0 0 var(--sl-border-radius-medium);
    }

    .mode_switch__buttons button + button {
        border-left: 0;
        border-radius: 0 var(--sl-border-radius-medium) var(--sl-border-radius-medium) 0;
    }

    .mode_switch__buttons button[aria-pressed="true"] {
        background: var(--sl-color-primary-700);
        color: var(--sl-color-neutral-0);
    }

    .mode_switch__buttons button:focus-visible {
        outline: var(--sl-focus-ring);
        outline-offset: -2px;
    }

    .mode_switch__buttons button:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }

    .mode_switch__buttons [aria-hidden] {
        display: flex;
    }

    .mode_switch__label {
        overflow-wrap: anywhere;
    }

    .help-backdrop {
        background-color: rgba(0, 0, 0, 0.1);
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;

        z-index: 1900;
    }

    .help-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;

        z-index: 2000;
    }

    .help-overlay > * {
        position: absolute;
    }

    .help-overlay .line {
        border-bottom: 2px solid white;
        border-right: 2px solid white;
    }

    .help-overlay__fullscreen {
        top: 228px;
        right: 10px;
    }

    .edit-help__transition {
        bottom: 128px;
        left: 80px;
    }

    .edit-help__sink {
        bottom: calc(16px + var(--sl-input-height-large) + (var(--sl-input-height-small) - 22px) / 2);
        left: 70px;
    }

    @container automaton (width >= 500px) {
        .workspace:has(> stack-extension) .help-overlay__fullscreen {
            top: 54px;
            right: calc(var(--stack-width) + 18px);
        }

        .workspace:has(> stack-extension) .edit-help {
            width: calc(100% - var(--stack-width));
        }
    }

    @container automaton (500px <= width < 800px) {
        .workspace:has(> stack-extension) .edit-help__transition {
            bottom: 151px;
        }
    }

    .simulator-help {
        display: flex;
        justify-content: space-between;
        align-items: flex-end;
        box-sizing: border-box;
        padding: 10px;
    }

    .simulator-help > * {
        position: static;
    }

    .compact-help {
        position: absolute;
        inset: 112px 10px 10px;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
        overflow: auto;
        overflow-wrap: anywhere;
        font-family: var(--sl-font-sans, sans-serif);
        font-size: var(--sl-font-size-small, 0.875rem);
        z-index: 2000;
    }

    .compact-help > span {
        background: var(--sl-color-neutral-0, white);
        border-radius: 4px;
        padding: 4px 8px;
    }

    @media print {
        :host {
            height: auto !important;
            min-height: 0 !important;
            max-height: none !important;
            min-width: 0 !important;
            max-width: 100% !important;
            break-inside: avoid;
        }

        .editor {
            display: none;
        }

        .print-machine {
            display: block;
            margin: 0;
            break-inside: avoid;
            color: #000;
            font: 10pt/1.4 var(--ww-font-family, var(--sl-font-sans, sans-serif));
        }

        .print-machine figcaption {
            display: flex;
            flex-wrap: wrap;
            align-items: baseline;
            gap: 0.25em 1em;
            padding-block: 0.25em;
            border-block-end: 1px solid #aaa;
            overflow-wrap: anywhere;
        }

        .print-machine svg {
            display: block;
            max-width: 100%;
            height: auto;
            margin: 0.5em auto 0;
        }
    }
`,yx=[TL,vx];O();var $x=P`
  :host {
    --track-width: 2px;
    --track-color: rgb(128 128 128 / 25%);
    --indicator-color: var(--sl-color-primary-600);
    --speed: 2s;

    display: inline-flex;
    width: 1em;
    height: 1em;
    flex: none;
  }

  .spinner {
    flex: 1 1 auto;
    height: 100%;
    width: 100%;
  }

  .spinner__track,
  .spinner__indicator {
    fill: none;
    stroke-width: var(--track-width);
    r: calc(0.5em - var(--track-width) / 2);
    cx: 0.5em;
    cy: 0.5em;
    transform-origin: 50% 50%;
  }

  .spinner__track {
    stroke: var(--track-color);
    transform-origin: 0% 0%;
  }

  .spinner__indicator {
    stroke: var(--indicator-color);
    stroke-linecap: round;
    stroke-dasharray: 150% 75%;
    animation: spin var(--speed) linear infinite;
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
      stroke-dasharray: 0.05em, 3em;
    }

    50% {
      transform: rotate(450deg);
      stroke-dasharray: 1.375em, 1.375em;
    }

    100% {
      transform: rotate(1080deg);
      stroke-dasharray: 0.05em, 3em;
    }
  }
`;var Qa=new Set,go=new Map,ti,tl="ltr",el="en",wx=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(wx){let t=new MutationObserver(kx);tl=document.documentElement.dir||"ltr",el=document.documentElement.lang||navigator.language,t.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function ps(...t){t.map(e=>{let i=e.$code.toLowerCase();go.has(i)?go.set(i,Object.assign(Object.assign({},go.get(i)),e)):go.set(i,e),ti||(ti=e)}),kx()}function kx(){wx&&(tl=document.documentElement.dir||"ltr",el=document.documentElement.lang||navigator.language),[...Qa.keys()].map(t=>{typeof t.requestUpdate=="function"&&t.requestUpdate()})}var Dn=class{constructor(e){this.host=e,this.host.addController(this)}hostConnected(){Qa.add(this.host)}hostDisconnected(){Qa.delete(this.host)}dir(){return`${this.host.dir||tl}`.toLowerCase()}lang(){let e=`${this.host.lang||el}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(e),e}catch{return ti?ti.$code.toLowerCase():"en"}}getTranslationData(e){var i,o;let s;try{s=new Intl.Locale(e.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let n=s.language.toLowerCase(),r=(o=(i=s.region)===null||i===void 0?void 0:i.toLowerCase())!==null&&o!==void 0?o:"",a=go.get(`${n}-${r}`),l=go.get(n);return{locale:s,language:n,region:r,primary:a,secondary:l}}exists(e,i){var o;let{primary:s,secondary:n}=this.getTranslationData((o=i.lang)!==null&&o!==void 0?o:this.lang());return i=Object.assign({includeFallback:!1},i),!!(s&&s[e]||n&&n[e]||i.includeFallback&&ti&&ti[e])}term(e,...i){let{primary:o,secondary:s}=this.getTranslationData(this.lang()),n;if(o&&o[e])n=o[e];else if(s&&s[e])n=s[e];else if(ti&&ti[e])n=ti[e];else return console.error(`No translation found for: ${String(e)}`),String(e);return typeof n=="function"?n(...i):n}date(e,i){return e=new Date(e),new Intl.DateTimeFormat(this.lang(),i).format(e)}number(e,i){return e=Number(e),isNaN(e)?"":new Intl.NumberFormat(this.lang(),i).format(e)}relativeTime(e,i,o){return new Intl.RelativeTimeFormat(this.lang(),o).format(e,i)}};var xx={$code:"en",$name:"English",$dir:"ltr",carousel:"Carousel",clearEntry:"Clear entry",close:"Close",copied:"Copied",copy:"Copy",currentValue:"Current value",error:"Error",goToSlide:(t,e)=>`Go to slide ${t} of ${e}`,hidePassword:"Hide password",loading:"Loading",nextSlide:"Next slide",numOptionsSelected:t=>t===0?"No options selected":t===1?"1 option selected":`${t} options selected`,previousSlide:"Previous slide",progress:"Progress",remove:"Remove",resize:"Resize",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",selectAColorFromTheScreen:"Select a color from the screen",showPassword:"Show password",slideNum:t=>`Slide ${t}`,toggleColorFormat:"Toggle color format"};ps(xx);var _x=xx;var ft=class extends Dn{};ps(_x);O();var Z=P`
  :host {
    box-sizing: border-box;
  }

  :host *,
  :host *::before,
  :host *::after {
    box-sizing: inherit;
  }

  [hidden] {
    display: none !important;
  }
`;var Ax=Object.defineProperty,CL=Object.defineProperties,zL=Object.getOwnPropertyDescriptor,ML=Object.getOwnPropertyDescriptors,Sx=Object.getOwnPropertySymbols,OL=Object.prototype.hasOwnProperty,PL=Object.prototype.propertyIsEnumerable,il=(t,e)=>(e=Symbol[t])?e:Symbol.for("Symbol."+t),ol=t=>{throw TypeError(t)},Ex=(t,e,i)=>e in t?Ax(t,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):t[e]=i,Ut=(t,e)=>{for(var i in e||(e={}))OL.call(e,i)&&Ex(t,i,e[i]);if(Sx)for(var i of Sx(e))PL.call(e,i)&&Ex(t,i,e[i]);return t},yi=(t,e)=>CL(t,ML(e)),g=(t,e,i,o)=>{for(var s=o>1?void 0:o?zL(e,i):e,n=t.length-1,r;n>=0;n--)(r=t[n])&&(s=(o?r(e,i,s):r(s))||s);return o&&s&&Ax(e,i,s),s},Tx=(t,e,i)=>e.has(t)||ol("Cannot "+i),Cx=(t,e,i)=>(Tx(t,e,"read from private field"),i?i.call(t):e.get(t)),zx=(t,e,i)=>e.has(t)?ol("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,i),Mx=(t,e,i,o)=>(Tx(t,e,"write to private field"),o?o.call(t,i):e.set(t,i),i),NL=function(t,e){this[0]=t,this[1]=e},Ox=t=>{var e=t[il("asyncIterator")],i=!1,o,s={};return e==null?(e=t[il("iterator")](),o=n=>s[n]=r=>e[n](r)):(e=e.call(t),o=n=>s[n]=r=>{if(i){if(i=!1,n==="throw")throw r;return r}return i=!0,{done:!1,value:new NL(new Promise(a=>{var l=e[n](r);l instanceof Object||ol("Object expected"),a(l)}),1)}}),s[il("iterator")]=()=>s,o("next"),"throw"in e?o("throw"):s.throw=n=>{throw n},"return"in e&&o("return"),s};O();var jn,V=class extends de{constructor(){super(),zx(this,jn,!1),this.initialReflectedProperties=new Map,Object.entries(this.constructor.dependencies).forEach(([t,e])=>{this.constructor.define(t,e)})}emit(t,e){let i=new CustomEvent(t,Ut({bubbles:!0,cancelable:!1,composed:!0,detail:{}},e));return this.dispatchEvent(i),i}static define(t,e=this,i={}){let o=customElements.get(t);if(!o){try{customElements.define(t,e,i)}catch{customElements.define(t,class extends e{},i)}return}let s=" (unknown version)",n=s;"version"in e&&e.version&&(s=" v"+e.version),"version"in o&&o.version&&(n=" v"+o.version),!(s&&n&&s===n)&&console.warn(`Attempted to register <${t}>${s}, but <${t}>${n} has already been registered.`)}attributeChangedCallback(t,e,i){Cx(this,jn)||(this.constructor.elementProperties.forEach((o,s)=>{o.reflect&&this[s]!=null&&this.initialReflectedProperties.set(s,this[s])}),Mx(this,jn,!0)),super.attributeChangedCallback(t,e,i)}willUpdate(t){super.willUpdate(t),this.initialReflectedProperties.forEach((e,i)=>{t.has(i)&&this[i]==null&&(this[i]=e)})}};jn=new WeakMap;V.version="2.20.1";V.dependencies={};g([$()],V.prototype,"dir",2);g([$()],V.prototype,"lang",2);O();var sl=class extends V{constructor(){super(...arguments),this.localize=new ft(this)}render(){return v`
      <svg part="base" class="spinner" role="progressbar" aria-label=${this.localize.term("loading")}>
        <circle class="spinner__track"></circle>
        <circle class="spinner__indicator"></circle>
      </svg>
    `}};sl.styles=[Z,$x];var hs=new WeakMap,fs=new WeakMap,ms=new WeakMap,nl=new WeakSet,Fn=new WeakMap,Ie=class{constructor(t,e){this.handleFormData=i=>{let o=this.options.disabled(this.host),s=this.options.name(this.host),n=this.options.value(this.host),r=this.host.tagName.toLowerCase()==="sl-button";this.host.isConnected&&!o&&!r&&typeof s=="string"&&s.length>0&&typeof n<"u"&&(Array.isArray(n)?n.forEach(a=>{i.formData.append(s,a.toString())}):i.formData.append(s,n.toString()))},this.handleFormSubmit=i=>{var o;let s=this.options.disabled(this.host),n=this.options.reportValidity;this.form&&!this.form.noValidate&&((o=hs.get(this.form))==null||o.forEach(r=>{this.setUserInteracted(r,!0)})),this.form&&!this.form.noValidate&&!s&&!n(this.host)&&(i.preventDefault(),i.stopImmediatePropagation())},this.handleFormReset=()=>{this.options.setValue(this.host,this.options.defaultValue(this.host)),this.setUserInteracted(this.host,!1),Fn.set(this.host,[])},this.handleInteraction=i=>{let o=Fn.get(this.host);o.includes(i.type)||o.push(i.type),o.length===this.options.assumeInteractionOn.length&&this.setUserInteracted(this.host,!0)},this.checkFormValidity=()=>{if(this.form&&!this.form.noValidate){let i=this.form.querySelectorAll("*");for(let o of i)if(typeof o.checkValidity=="function"&&!o.checkValidity())return!1}return!0},this.reportFormValidity=()=>{if(this.form&&!this.form.noValidate){let i=this.form.querySelectorAll("*");for(let o of i)if(typeof o.reportValidity=="function"&&!o.reportValidity())return!1}return!0},(this.host=t).addController(this),this.options=Ut({form:i=>{let o=i.form;if(o){let n=i.getRootNode().querySelector(`#${o}`);if(n)return n}return i.closest("form")},name:i=>i.name,value:i=>i.value,defaultValue:i=>i.defaultValue,disabled:i=>{var o;return(o=i.disabled)!=null?o:!1},reportValidity:i=>typeof i.reportValidity=="function"?i.reportValidity():!0,checkValidity:i=>typeof i.checkValidity=="function"?i.checkValidity():!0,setValue:(i,o)=>i.value=o,assumeInteractionOn:["sl-input"]},e)}hostConnected(){let t=this.options.form(this.host);t&&this.attachForm(t),Fn.set(this.host,[]),this.options.assumeInteractionOn.forEach(e=>{this.host.addEventListener(e,this.handleInteraction)})}hostDisconnected(){this.detachForm(),Fn.delete(this.host),this.options.assumeInteractionOn.forEach(t=>{this.host.removeEventListener(t,this.handleInteraction)})}hostUpdated(){let t=this.options.form(this.host);t||this.detachForm(),t&&this.form!==t&&(this.detachForm(),this.attachForm(t)),this.host.hasUpdated&&this.setValidity(this.host.validity.valid)}attachForm(t){t?(this.form=t,hs.has(this.form)?hs.get(this.form).add(this.host):hs.set(this.form,new Set([this.host])),this.form.addEventListener("formdata",this.handleFormData),this.form.addEventListener("submit",this.handleFormSubmit),this.form.addEventListener("reset",this.handleFormReset),fs.has(this.form)||(fs.set(this.form,this.form.reportValidity),this.form.reportValidity=()=>this.reportFormValidity()),ms.has(this.form)||(ms.set(this.form,this.form.checkValidity),this.form.checkValidity=()=>this.checkFormValidity())):this.form=void 0}detachForm(){if(!this.form)return;let t=hs.get(this.form);t&&(t.delete(this.host),t.size<=0&&(this.form.removeEventListener("formdata",this.handleFormData),this.form.removeEventListener("submit",this.handleFormSubmit),this.form.removeEventListener("reset",this.handleFormReset),fs.has(this.form)&&(this.form.reportValidity=fs.get(this.form),fs.delete(this.form)),ms.has(this.form)&&(this.form.checkValidity=ms.get(this.form),ms.delete(this.form)),this.form=void 0))}setUserInteracted(t,e){e?nl.add(t):nl.delete(t),t.requestUpdate()}doAction(t,e){if(this.form){let i=document.createElement("button");i.type=t,i.style.position="absolute",i.style.width="0",i.style.height="0",i.style.clipPath="inset(50%)",i.style.overflow="hidden",i.style.whiteSpace="nowrap",e&&(i.name=e.name,i.value=e.value,["formaction","formenctype","formmethod","formnovalidate","formtarget"].forEach(o=>{e.hasAttribute(o)&&i.setAttribute(o,e.getAttribute(o))})),this.form.append(i),i.click(),i.remove()}}getForm(){var t;return(t=this.form)!=null?t:null}reset(t){this.doAction("reset",t)}submit(t){this.doAction("submit",t)}setValidity(t){let e=this.host,i=!!nl.has(e),o=!!e.required;e.toggleAttribute("data-required",o),e.toggleAttribute("data-optional",!o),e.toggleAttribute("data-invalid",!t),e.toggleAttribute("data-valid",t),e.toggleAttribute("data-user-invalid",!t&&i),e.toggleAttribute("data-user-valid",t&&i)}updateValidity(){let t=this.host;this.setValidity(t.validity.valid)}emitInvalidEvent(t){let e=new CustomEvent("sl-invalid",{bubbles:!1,composed:!1,cancelable:!0,detail:{}});t||e.preventDefault(),this.host.dispatchEvent(e)||t?.preventDefault()}},Bn=Object.freeze({badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:!0,valueMissing:!1}),SU=Object.freeze(yi(Ut({},Bn),{valid:!1,valueMissing:!0})),EU=Object.freeze(yi(Ut({},Bn),{valid:!1,customError:!0}));O();var Px=P`
  :host {
    display: inline-block;
    position: relative;
    width: auto;
    cursor: pointer;
  }

  .button {
    display: inline-flex;
    align-items: stretch;
    justify-content: center;
    width: 100%;
    border-style: solid;
    border-width: var(--sl-input-border-width);
    font-family: var(--sl-input-font-family);
    font-weight: var(--sl-font-weight-semibold);
    text-decoration: none;
    user-select: none;
    -webkit-user-select: none;
    white-space: nowrap;
    vertical-align: middle;
    padding: 0;
    transition:
      var(--sl-transition-x-fast) background-color,
      var(--sl-transition-x-fast) color,
      var(--sl-transition-x-fast) border,
      var(--sl-transition-x-fast) box-shadow;
    cursor: inherit;
  }

  .button::-moz-focus-inner {
    border: 0;
  }

  .button:focus {
    outline: none;
  }

  .button:focus-visible {
    outline: var(--sl-focus-ring);
    outline-offset: var(--sl-focus-ring-offset);
  }

  .button--disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* When disabled, prevent mouse events from bubbling up from children */
  .button--disabled * {
    pointer-events: none;
  }

  .button__prefix,
  .button__suffix {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    pointer-events: none;
  }

  .button__label {
    display: inline-block;
  }

  .button__label::slotted(sl-icon) {
    vertical-align: -2px;
  }

  /*
   * Standard buttons
   */

  /* Default */
  .button--standard.button--default {
    background-color: var(--sl-color-neutral-0);
    border-color: var(--sl-input-border-color);
    color: var(--sl-color-neutral-700);
  }

  .button--standard.button--default:hover:not(.button--disabled) {
    background-color: var(--sl-color-primary-50);
    border-color: var(--sl-color-primary-300);
    color: var(--sl-color-primary-700);
  }

  .button--standard.button--default:active:not(.button--disabled) {
    background-color: var(--sl-color-primary-100);
    border-color: var(--sl-color-primary-400);
    color: var(--sl-color-primary-700);
  }

  /* Primary */
  .button--standard.button--primary {
    background-color: var(--sl-color-primary-600);
    border-color: var(--sl-color-primary-600);
    color: var(--sl-color-neutral-0);
  }

  .button--standard.button--primary:hover:not(.button--disabled) {
    background-color: var(--sl-color-primary-500);
    border-color: var(--sl-color-primary-500);
    color: var(--sl-color-neutral-0);
  }

  .button--standard.button--primary:active:not(.button--disabled) {
    background-color: var(--sl-color-primary-600);
    border-color: var(--sl-color-primary-600);
    color: var(--sl-color-neutral-0);
  }

  /* Success */
  .button--standard.button--success {
    background-color: var(--sl-color-success-600);
    border-color: var(--sl-color-success-600);
    color: var(--sl-color-neutral-0);
  }

  .button--standard.button--success:hover:not(.button--disabled) {
    background-color: var(--sl-color-success-500);
    border-color: var(--sl-color-success-500);
    color: var(--sl-color-neutral-0);
  }

  .button--standard.button--success:active:not(.button--disabled) {
    background-color: var(--sl-color-success-600);
    border-color: var(--sl-color-success-600);
    color: var(--sl-color-neutral-0);
  }

  /* Neutral */
  .button--standard.button--neutral {
    background-color: var(--sl-color-neutral-600);
    border-color: var(--sl-color-neutral-600);
    color: var(--sl-color-neutral-0);
  }

  .button--standard.button--neutral:hover:not(.button--disabled) {
    background-color: var(--sl-color-neutral-500);
    border-color: var(--sl-color-neutral-500);
    color: var(--sl-color-neutral-0);
  }

  .button--standard.button--neutral:active:not(.button--disabled) {
    background-color: var(--sl-color-neutral-600);
    border-color: var(--sl-color-neutral-600);
    color: var(--sl-color-neutral-0);
  }

  /* Warning */
  .button--standard.button--warning {
    background-color: var(--sl-color-warning-600);
    border-color: var(--sl-color-warning-600);
    color: var(--sl-color-neutral-0);
  }
  .button--standard.button--warning:hover:not(.button--disabled) {
    background-color: var(--sl-color-warning-500);
    border-color: var(--sl-color-warning-500);
    color: var(--sl-color-neutral-0);
  }

  .button--standard.button--warning:active:not(.button--disabled) {
    background-color: var(--sl-color-warning-600);
    border-color: var(--sl-color-warning-600);
    color: var(--sl-color-neutral-0);
  }

  /* Danger */
  .button--standard.button--danger {
    background-color: var(--sl-color-danger-600);
    border-color: var(--sl-color-danger-600);
    color: var(--sl-color-neutral-0);
  }

  .button--standard.button--danger:hover:not(.button--disabled) {
    background-color: var(--sl-color-danger-500);
    border-color: var(--sl-color-danger-500);
    color: var(--sl-color-neutral-0);
  }

  .button--standard.button--danger:active:not(.button--disabled) {
    background-color: var(--sl-color-danger-600);
    border-color: var(--sl-color-danger-600);
    color: var(--sl-color-neutral-0);
  }

  /*
   * Outline buttons
   */

  .button--outline {
    background: none;
    border: solid 1px;
  }

  /* Default */
  .button--outline.button--default {
    border-color: var(--sl-input-border-color);
    color: var(--sl-color-neutral-700);
  }

  .button--outline.button--default:hover:not(.button--disabled),
  .button--outline.button--default.button--checked:not(.button--disabled) {
    border-color: var(--sl-color-primary-600);
    background-color: var(--sl-color-primary-600);
    color: var(--sl-color-neutral-0);
  }

  .button--outline.button--default:active:not(.button--disabled) {
    border-color: var(--sl-color-primary-700);
    background-color: var(--sl-color-primary-700);
    color: var(--sl-color-neutral-0);
  }

  /* Primary */
  .button--outline.button--primary {
    border-color: var(--sl-color-primary-600);
    color: var(--sl-color-primary-600);
  }

  .button--outline.button--primary:hover:not(.button--disabled),
  .button--outline.button--primary.button--checked:not(.button--disabled) {
    background-color: var(--sl-color-primary-600);
    color: var(--sl-color-neutral-0);
  }

  .button--outline.button--primary:active:not(.button--disabled) {
    border-color: var(--sl-color-primary-700);
    background-color: var(--sl-color-primary-700);
    color: var(--sl-color-neutral-0);
  }

  /* Success */
  .button--outline.button--success {
    border-color: var(--sl-color-success-600);
    color: var(--sl-color-success-600);
  }

  .button--outline.button--success:hover:not(.button--disabled),
  .button--outline.button--success.button--checked:not(.button--disabled) {
    background-color: var(--sl-color-success-600);
    color: var(--sl-color-neutral-0);
  }

  .button--outline.button--success:active:not(.button--disabled) {
    border-color: var(--sl-color-success-700);
    background-color: var(--sl-color-success-700);
    color: var(--sl-color-neutral-0);
  }

  /* Neutral */
  .button--outline.button--neutral {
    border-color: var(--sl-color-neutral-600);
    color: var(--sl-color-neutral-600);
  }

  .button--outline.button--neutral:hover:not(.button--disabled),
  .button--outline.button--neutral.button--checked:not(.button--disabled) {
    background-color: var(--sl-color-neutral-600);
    color: var(--sl-color-neutral-0);
  }

  .button--outline.button--neutral:active:not(.button--disabled) {
    border-color: var(--sl-color-neutral-700);
    background-color: var(--sl-color-neutral-700);
    color: var(--sl-color-neutral-0);
  }

  /* Warning */
  .button--outline.button--warning {
    border-color: var(--sl-color-warning-600);
    color: var(--sl-color-warning-600);
  }

  .button--outline.button--warning:hover:not(.button--disabled),
  .button--outline.button--warning.button--checked:not(.button--disabled) {
    background-color: var(--sl-color-warning-600);
    color: var(--sl-color-neutral-0);
  }

  .button--outline.button--warning:active:not(.button--disabled) {
    border-color: var(--sl-color-warning-700);
    background-color: var(--sl-color-warning-700);
    color: var(--sl-color-neutral-0);
  }

  /* Danger */
  .button--outline.button--danger {
    border-color: var(--sl-color-danger-600);
    color: var(--sl-color-danger-600);
  }

  .button--outline.button--danger:hover:not(.button--disabled),
  .button--outline.button--danger.button--checked:not(.button--disabled) {
    background-color: var(--sl-color-danger-600);
    color: var(--sl-color-neutral-0);
  }

  .button--outline.button--danger:active:not(.button--disabled) {
    border-color: var(--sl-color-danger-700);
    background-color: var(--sl-color-danger-700);
    color: var(--sl-color-neutral-0);
  }

  @media (forced-colors: active) {
    .button.button--outline.button--checked:not(.button--disabled) {
      outline: solid 2px transparent;
    }
  }

  /*
   * Text buttons
   */

  .button--text {
    background-color: transparent;
    border-color: transparent;
    color: var(--sl-color-primary-600);
  }

  .button--text:hover:not(.button--disabled) {
    background-color: transparent;
    border-color: transparent;
    color: var(--sl-color-primary-500);
  }

  .button--text:focus-visible:not(.button--disabled) {
    background-color: transparent;
    border-color: transparent;
    color: var(--sl-color-primary-500);
  }

  .button--text:active:not(.button--disabled) {
    background-color: transparent;
    border-color: transparent;
    color: var(--sl-color-primary-700);
  }

  /*
   * Size modifiers
   */

  .button--small {
    height: auto;
    min-height: var(--sl-input-height-small);
    font-size: var(--sl-button-font-size-small);
    line-height: calc(var(--sl-input-height-small) - var(--sl-input-border-width) * 2);
    border-radius: var(--sl-input-border-radius-small);
  }

  .button--medium {
    height: auto;
    min-height: var(--sl-input-height-medium);
    font-size: var(--sl-button-font-size-medium);
    line-height: calc(var(--sl-input-height-medium) - var(--sl-input-border-width) * 2);
    border-radius: var(--sl-input-border-radius-medium);
  }

  .button--large {
    height: auto;
    min-height: var(--sl-input-height-large);
    font-size: var(--sl-button-font-size-large);
    line-height: calc(var(--sl-input-height-large) - var(--sl-input-border-width) * 2);
    border-radius: var(--sl-input-border-radius-large);
  }

  /*
   * Pill modifier
   */

  .button--pill.button--small {
    border-radius: var(--sl-input-height-small);
  }

  .button--pill.button--medium {
    border-radius: var(--sl-input-height-medium);
  }

  .button--pill.button--large {
    border-radius: var(--sl-input-height-large);
  }

  /*
   * Circle modifier
   */

  .button--circle {
    padding-left: 0;
    padding-right: 0;
  }

  .button--circle.button--small {
    width: var(--sl-input-height-small);
    border-radius: 50%;
  }

  .button--circle.button--medium {
    width: var(--sl-input-height-medium);
    border-radius: 50%;
  }

  .button--circle.button--large {
    width: var(--sl-input-height-large);
    border-radius: 50%;
  }

  .button--circle .button__prefix,
  .button--circle .button__suffix,
  .button--circle .button__caret {
    display: none;
  }

  /*
   * Caret modifier
   */

  .button--caret .button__suffix {
    display: none;
  }

  .button--caret .button__caret {
    height: auto;
  }

  /*
   * Loading modifier
   */

  .button--loading {
    position: relative;
    cursor: wait;
  }

  .button--loading .button__prefix,
  .button--loading .button__label,
  .button--loading .button__suffix,
  .button--loading .button__caret {
    visibility: hidden;
  }

  .button--loading sl-spinner {
    --indicator-color: currentColor;
    position: absolute;
    font-size: 1em;
    height: 1em;
    width: 1em;
    top: calc(50% - 0.5em);
    left: calc(50% - 0.5em);
  }

  /*
   * Badges
   */

  .button ::slotted(sl-badge) {
    position: absolute;
    top: 0;
    right: 0;
    translate: 50% -50%;
    pointer-events: none;
  }

  .button--rtl ::slotted(sl-badge) {
    right: auto;
    left: 0;
    translate: -50% -50%;
  }

  /*
   * Button spacing
   */

  .button--has-label.button--small .button__label {
    padding: 0 var(--sl-spacing-small);
  }

  .button--has-label.button--medium .button__label {
    padding: 0 var(--sl-spacing-medium);
  }

  .button--has-label.button--large .button__label {
    padding: 0 var(--sl-spacing-large);
  }

  .button--has-prefix.button--small {
    padding-inline-start: var(--sl-spacing-x-small);
  }

  .button--has-prefix.button--small .button__label {
    padding-inline-start: var(--sl-spacing-x-small);
  }

  .button--has-prefix.button--medium {
    padding-inline-start: var(--sl-spacing-small);
  }

  .button--has-prefix.button--medium .button__label {
    padding-inline-start: var(--sl-spacing-small);
  }

  .button--has-prefix.button--large {
    padding-inline-start: var(--sl-spacing-small);
  }

  .button--has-prefix.button--large .button__label {
    padding-inline-start: var(--sl-spacing-small);
  }

  .button--has-suffix.button--small,
  .button--caret.button--small {
    padding-inline-end: var(--sl-spacing-x-small);
  }

  .button--has-suffix.button--small .button__label,
  .button--caret.button--small .button__label {
    padding-inline-end: var(--sl-spacing-x-small);
  }

  .button--has-suffix.button--medium,
  .button--caret.button--medium {
    padding-inline-end: var(--sl-spacing-small);
  }

  .button--has-suffix.button--medium .button__label,
  .button--caret.button--medium .button__label {
    padding-inline-end: var(--sl-spacing-small);
  }

  .button--has-suffix.button--large,
  .button--caret.button--large {
    padding-inline-end: var(--sl-spacing-small);
  }

  .button--has-suffix.button--large .button__label,
  .button--caret.button--large .button__label {
    padding-inline-end: var(--sl-spacing-small);
  }

  /*
   * Button groups support a variety of button types (e.g. buttons with tooltips, buttons as dropdown triggers, etc.).
   * This means buttons aren't always direct descendants of the button group, thus we can't target them with the
   * ::slotted selector. To work around this, the button group component does some magic to add these special classes to
   * buttons and we style them here instead.
   */

  :host([data-sl-button-group__button--first]:not([data-sl-button-group__button--last])) .button {
    border-start-end-radius: 0;
    border-end-end-radius: 0;
  }

  :host([data-sl-button-group__button--inner]) .button {
    border-radius: 0;
  }

  :host([data-sl-button-group__button--last]:not([data-sl-button-group__button--first])) .button {
    border-start-start-radius: 0;
    border-end-start-radius: 0;
  }

  /* All except the first */
  :host([data-sl-button-group__button]:not([data-sl-button-group__button--first])) {
    margin-inline-start: calc(-1 * var(--sl-input-border-width));
  }

  /* Add a visual separator between solid buttons */
  :host(
      [data-sl-button-group__button]:not(
          [data-sl-button-group__button--first],
          [data-sl-button-group__button--radio],
          [variant='default']
        ):not(:hover)
    )
    .button:after {
    content: '';
    position: absolute;
    top: 0;
    inset-inline-start: 0;
    bottom: 0;
    border-left: solid 1px rgb(128 128 128 / 33%);
    mix-blend-mode: multiply;
  }

  /* Bump hovered, focused, and checked buttons up so their focus ring isn't clipped */
  :host([data-sl-button-group__button--hover]) {
    z-index: 1;
  }

  /* Focus and checked are always on top */
  :host([data-sl-button-group__button--focus]),
  :host([data-sl-button-group__button][checked]) {
    z-index: 2;
  }
`;var Qt=class{constructor(t,...e){this.slotNames=[],this.handleSlotChange=i=>{let o=i.target;(this.slotNames.includes("[default]")&&!o.name||o.name&&this.slotNames.includes(o.name))&&this.host.requestUpdate()},(this.host=t).addController(this),this.slotNames=e}hasDefaultSlot(){return[...this.host.childNodes].some(t=>{if(t.nodeType===t.TEXT_NODE&&t.textContent.trim()!=="")return!0;if(t.nodeType===t.ELEMENT_NODE){let e=t;if(e.tagName.toLowerCase()==="sl-visually-hidden")return!1;if(!e.hasAttribute("slot"))return!0}return!1})}hasNamedSlot(t){return this.host.querySelector(`:scope > [slot="${t}"]`)!==null}test(t){return t==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(t)}hostConnected(){this.host.shadowRoot.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){this.host.shadowRoot.removeEventListener("slotchange",this.handleSlotChange)}};var rl="";function Nx(t){rl=t}function Lx(t=""){if(!rl){let e=[...document.getElementsByTagName("script")],i=e.find(o=>o.hasAttribute("data-shoelace"));if(i)Nx(i.getAttribute("data-shoelace"));else{let o=e.find(n=>/shoelace(\.min)?\.js($|\?)/.test(n.src)||/shoelace-autoloader(\.min)?\.js($|\?)/.test(n.src)),s="";o&&(s=o.getAttribute("src")),Nx(s.split("/").slice(0,-1).join("/"))}}return rl.replace(/\/$/,"")+(t?`/${t.replace(/^\//,"")}`:"")}var LL={name:"default",resolver:t=>Lx(`assets/icons/${t}.svg`)},Ix=LL;var Rx={caret:`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="6 9 12 15 18 9"></polyline>
    </svg>
  `,check:`
    <svg part="checked-icon" class="checkbox__icon" viewBox="0 0 16 16">
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round">
        <g stroke="currentColor">
          <g transform="translate(3.428571, 3.428571)">
            <path d="M0,5.71428571 L3.42857143,9.14285714"></path>
            <path d="M9.14285714,0 L3.42857143,9.14285714"></path>
          </g>
        </g>
      </g>
    </svg>
  `,"chevron-down":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-down" viewBox="0 0 16 16">
      <path fill-rule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"/>
    </svg>
  `,"chevron-left":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-left" viewBox="0 0 16 16">
      <path fill-rule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"/>
    </svg>
  `,"chevron-right":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-right" viewBox="0 0 16 16">
      <path fill-rule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"/>
    </svg>
  `,copy:`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-copy" viewBox="0 0 16 16">
      <path fill-rule="evenodd" d="M4 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V2Zm2-1a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H6ZM2 5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-1h1v1a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1v1H2Z"/>
    </svg>
  `,eye:`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-eye" viewBox="0 0 16 16">
      <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM1.173 8a13.133 13.133 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.133 13.133 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5c-2.12 0-3.879-1.168-5.168-2.457A13.134 13.134 0 0 1 1.172 8z"/>
      <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z"/>
    </svg>
  `,"eye-slash":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-eye-slash" viewBox="0 0 16 16">
      <path d="M13.359 11.238C15.06 9.72 16 8 16 8s-3-5.5-8-5.5a7.028 7.028 0 0 0-2.79.588l.77.771A5.944 5.944 0 0 1 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.134 13.134 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755-.165.165-.337.328-.517.486l.708.709z"/>
      <path d="M11.297 9.176a3.5 3.5 0 0 0-4.474-4.474l.823.823a2.5 2.5 0 0 1 2.829 2.829l.822.822zm-2.943 1.299.822.822a3.5 3.5 0 0 1-4.474-4.474l.823.823a2.5 2.5 0 0 0 2.829 2.829z"/>
      <path d="M3.35 5.47c-.18.16-.353.322-.518.487A13.134 13.134 0 0 0 1.172 8l.195.288c.335.48.83 1.12 1.465 1.755C4.121 11.332 5.881 12.5 8 12.5c.716 0 1.39-.133 2.02-.36l.77.772A7.029 7.029 0 0 1 8 13.5C3 13.5 0 8 0 8s.939-1.721 2.641-3.238l.708.709zm10.296 8.884-12-12 .708-.708 12 12-.708.708z"/>
    </svg>
  `,eyedropper:`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-eyedropper" viewBox="0 0 16 16">
      <path d="M13.354.646a1.207 1.207 0 0 0-1.708 0L8.5 3.793l-.646-.647a.5.5 0 1 0-.708.708L8.293 5l-7.147 7.146A.5.5 0 0 0 1 12.5v1.793l-.854.853a.5.5 0 1 0 .708.707L1.707 15H3.5a.5.5 0 0 0 .354-.146L11 7.707l1.146 1.147a.5.5 0 0 0 .708-.708l-.647-.646 3.147-3.146a1.207 1.207 0 0 0 0-1.708l-2-2zM2 12.707l7-7L10.293 7l-7 7H2v-1.293z"></path>
    </svg>
  `,"grip-vertical":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-grip-vertical" viewBox="0 0 16 16">
      <path d="M7 2a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zM7 5a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zM7 8a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm-3 3a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm-3 3a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0z"></path>
    </svg>
  `,indeterminate:`
    <svg part="indeterminate-icon" class="checkbox__icon" viewBox="0 0 16 16">
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round">
        <g stroke="currentColor" stroke-width="2">
          <g transform="translate(2.285714, 6.857143)">
            <path d="M10.2857143,1.14285714 L1.14285714,1.14285714"></path>
          </g>
        </g>
      </g>
    </svg>
  `,"person-fill":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-person-fill" viewBox="0 0 16 16">
      <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1H3zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/>
    </svg>
  `,"play-fill":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-play-fill" viewBox="0 0 16 16">
      <path d="m11.596 8.697-6.363 3.692c-.54.313-1.233-.066-1.233-.697V4.308c0-.63.692-1.01 1.233-.696l6.363 3.692a.802.802 0 0 1 0 1.393z"></path>
    </svg>
  `,"pause-fill":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pause-fill" viewBox="0 0 16 16">
      <path d="M5.5 3.5A1.5 1.5 0 0 1 7 5v6a1.5 1.5 0 0 1-3 0V5a1.5 1.5 0 0 1 1.5-1.5zm5 0A1.5 1.5 0 0 1 12 5v6a1.5 1.5 0 0 1-3 0V5a1.5 1.5 0 0 1 1.5-1.5z"></path>
    </svg>
  `,radio:`
    <svg part="checked-icon" class="radio__icon" viewBox="0 0 16 16">
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g fill="currentColor">
          <circle cx="8" cy="8" r="3.42857143"></circle>
        </g>
      </g>
    </svg>
  `,"star-fill":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
    </svg>
  `,"x-lg":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-x-lg" viewBox="0 0 16 16">
      <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8 2.146 2.854Z"/>
    </svg>
  `,"x-circle-fill":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-x-circle-fill" viewBox="0 0 16 16">
      <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM5.354 4.646a.5.5 0 1 0-.708.708L7.293 8l-2.647 2.646a.5.5 0 0 0 .708.708L8 8.707l2.646 2.647a.5.5 0 0 0 .708-.708L8.707 8l2.647-2.646a.5.5 0 0 0-.708-.708L8 7.293 5.354 4.646z"></path>
    </svg>
  `},IL={name:"system",resolver:t=>t in Rx?`data:image/svg+xml,${encodeURIComponent(Rx[t])}`:""},Dx=IL;var RL=[Ix,Dx],al=[];function jx(t){al.push(t)}function Fx(t){al=al.filter(e=>e!==t)}function ll(t){return RL.find(e=>e.name===t)}O();var Bx=P`
  :host {
    display: inline-block;
    width: 1em;
    height: 1em;
    box-sizing: content-box !important;
  }

  svg {
    display: block;
    height: 100%;
    width: 100%;
  }
`;function K(t,e){let i=Ut({waitUntilFirstUpdate:!1},e);return(o,s)=>{let{update:n}=o,r=Array.isArray(t)?t:[t];o.update=function(a){r.forEach(l=>{let c=l;if(a.has(c)){let u=a.get(c),d=this[c];u!==d&&(!i.waitUntilFirstUpdate||this.hasUpdated)&&this[s](u,d)}}),n.call(this,a)}}}O();var gs=Symbol(),Hn=Symbol(),cl,dl=new Map,rt=class extends V{constructor(){super(...arguments),this.initialRender=!1,this.svg=null,this.label="",this.library="default"}async resolveIcon(t,e){var i;let o;if(e?.spriteSheet)return this.svg=v`<svg part="svg">
        <use part="use" href="${t}"></use>
      </svg>`,this.svg;try{if(o=await fetch(t,{mode:"cors"}),!o.ok)return o.status===410?gs:Hn}catch{return Hn}try{let s=document.createElement("div");s.innerHTML=await o.text();let n=s.firstElementChild;if(((i=n?.tagName)==null?void 0:i.toLowerCase())!=="svg")return gs;cl||(cl=new DOMParser);let a=cl.parseFromString(n.outerHTML,"text/html").body.querySelector("svg");return a?(a.part.add("svg"),document.adoptNode(a)):gs}catch{return gs}}connectedCallback(){super.connectedCallback(),jx(this)}firstUpdated(){this.initialRender=!0,this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),Fx(this)}getIconSource(){let t=ll(this.library);return this.name&&t?{url:t.resolver(this.name),fromLibrary:!0}:{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){var t;let{url:e,fromLibrary:i}=this.getIconSource(),o=i?ll(this.library):void 0;if(!e){this.svg=null;return}let s=dl.get(e);if(s||(s=this.resolveIcon(e,o),dl.set(e,s)),!this.initialRender)return;let n=await s;if(n===Hn&&dl.delete(e),e===this.getIconSource().url){if(Vf(n)){if(this.svg=n,o){await this.updateComplete;let r=this.shadowRoot.querySelector("[part='svg']");typeof o.mutator=="function"&&r&&o.mutator(r)}return}switch(n){case Hn:case gs:this.svg=null,this.emit("sl-error");break;default:this.svg=n.cloneNode(!0),(t=o?.mutator)==null||t.call(o,this.svg),this.emit("sl-load")}}}render(){return this.svg}};rt.styles=[Z,Bx];g([B()],rt.prototype,"svg",2);g([$({reflect:!0})],rt.prototype,"name",2);g([$()],rt.prototype,"src",2);g([$()],rt.prototype,"label",2);g([$({reflect:!0})],rt.prototype,"library",2);g([K("label")],rt.prototype,"handleLabelChange",1);g([K(["name","src","library"])],rt.prototype,"setIcon",1);qt();var J=Rt(class extends Mt{constructor(t){if(super(t),t.type!==It.ATTRIBUTE||t.name!=="class"||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(o=>o!=="")));for(let o in e)e[o]&&!this.nt?.has(o)&&this.st.add(o);return this.render(e)}let i=t.element.classList;for(let o of this.st)o in e||(i.remove(o),this.st.delete(o));for(let o in e){let s=!!e[o];s===this.st.has(o)||this.nt?.has(o)||(s?(i.add(o),this.st.add(o)):(i.remove(o),this.st.delete(o)))}return wt}});qt();var Wx=Symbol.for(""),DL=t=>{if(t?.r===Wx)return t?._$litStatic$};var bo=(t,...e)=>({_$litStatic$:e.reduce((i,o,s)=>i+(n=>{if(n._$litStatic$!==void 0)return n._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${n}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(o)+t[s+1],t[0]),r:Wx}),Hx=new Map,ul=t=>(e,...i)=>{let o=i.length,s,n,r=[],a=[],l,c=0,u=!1;for(;c<o;){for(l=e[c];c<o&&(n=i[c],(s=DL(n))!==void 0);)l+=s+e[++c],u=!0;c!==o&&a.push(n),r.push(l),c++}if(c===o&&r.push(e[o]),u){let d=r.join("$$lit$$");(e=Hx.get(d))===void 0&&(r.raw=r,Hx.set(d,e=r)),i=a}return t(e,...i)},vo=ul(v),dK=ul(xe),uK=ul(Tf);qt();var q=t=>t??M;var X=class extends V{constructor(){super(...arguments),this.formControlController=new Ie(this,{assumeInteractionOn:["click"]}),this.hasSlotController=new Qt(this,"[default]","prefix","suffix"),this.localize=new ft(this),this.hasFocus=!1,this.invalid=!1,this.title="",this.variant="default",this.size="medium",this.caret=!1,this.disabled=!1,this.loading=!1,this.outline=!1,this.pill=!1,this.circle=!1,this.type="button",this.name="",this.value="",this.href="",this.rel="noreferrer noopener"}get validity(){return this.isButton()?this.button.validity:Bn}get validationMessage(){return this.isButton()?this.button.validationMessage:""}firstUpdated(){this.isButton()&&this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleClick(){this.type==="submit"&&this.formControlController.submit(this),this.type==="reset"&&this.formControlController.reset(this)}handleInvalid(t){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(t)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.isButton()&&this.formControlController.setValidity(this.disabled)}click(){this.button.click()}focus(t){this.button.focus(t)}blur(){this.button.blur()}checkValidity(){return this.isButton()?this.button.checkValidity():!0}getForm(){return this.formControlController.getForm()}reportValidity(){return this.isButton()?this.button.reportValidity():!0}setCustomValidity(t){this.isButton()&&(this.button.setCustomValidity(t),this.formControlController.updateValidity())}render(){let t=this.isLink(),e=t?bo`a`:bo`button`;return vo`
      <${e}
        part="base"
        class=${J({button:!0,"button--default":this.variant==="default","button--primary":this.variant==="primary","button--success":this.variant==="success","button--neutral":this.variant==="neutral","button--warning":this.variant==="warning","button--danger":this.variant==="danger","button--text":this.variant==="text","button--small":this.size==="small","button--medium":this.size==="medium","button--large":this.size==="large","button--caret":this.caret,"button--circle":this.circle,"button--disabled":this.disabled,"button--focused":this.hasFocus,"button--loading":this.loading,"button--standard":!this.outline,"button--outline":this.outline,"button--pill":this.pill,"button--rtl":this.localize.dir()==="rtl","button--has-label":this.hasSlotController.test("[default]"),"button--has-prefix":this.hasSlotController.test("prefix"),"button--has-suffix":this.hasSlotController.test("suffix")})}
        ?disabled=${q(t?void 0:this.disabled)}
        type=${q(t?void 0:this.type)}
        title=${this.title}
        name=${q(t?void 0:this.name)}
        value=${q(t?void 0:this.value)}
        href=${q(t&&!this.disabled?this.href:void 0)}
        target=${q(t?this.target:void 0)}
        download=${q(t?this.download:void 0)}
        rel=${q(t?this.rel:void 0)}
        role=${q(t?void 0:"button")}
        aria-disabled=${this.disabled?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @blur=${this.handleBlur}
        @focus=${this.handleFocus}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="prefix" part="prefix" class="button__prefix"></slot>
        <slot part="label" class="button__label"></slot>
        <slot name="suffix" part="suffix" class="button__suffix"></slot>
        ${this.caret?vo` <sl-icon part="caret" class="button__caret" library="system" name="caret"></sl-icon> `:""}
        ${this.loading?vo`<sl-spinner part="spinner"></sl-spinner>`:""}
      </${e}>
    `}};X.styles=[Z,Px];X.dependencies={"sl-icon":rt,"sl-spinner":sl};g([W(".button")],X.prototype,"button",2);g([B()],X.prototype,"hasFocus",2);g([B()],X.prototype,"invalid",2);g([$()],X.prototype,"title",2);g([$({reflect:!0})],X.prototype,"variant",2);g([$({reflect:!0})],X.prototype,"size",2);g([$({type:Boolean,reflect:!0})],X.prototype,"caret",2);g([$({type:Boolean,reflect:!0})],X.prototype,"disabled",2);g([$({type:Boolean,reflect:!0})],X.prototype,"loading",2);g([$({type:Boolean,reflect:!0})],X.prototype,"outline",2);g([$({type:Boolean,reflect:!0})],X.prototype,"pill",2);g([$({type:Boolean,reflect:!0})],X.prototype,"circle",2);g([$()],X.prototype,"type",2);g([$()],X.prototype,"name",2);g([$()],X.prototype,"value",2);g([$()],X.prototype,"href",2);g([$()],X.prototype,"target",2);g([$()],X.prototype,"rel",2);g([$()],X.prototype,"download",2);g([$()],X.prototype,"form",2);g([$({attribute:"formaction"})],X.prototype,"formAction",2);g([$({attribute:"formenctype"})],X.prototype,"formEnctype",2);g([$({attribute:"formmethod"})],X.prototype,"formMethod",2);g([$({attribute:"formnovalidate",type:Boolean})],X.prototype,"formNoValidate",2);g([$({attribute:"formtarget"})],X.prototype,"formTarget",2);g([K("disabled",{waitUntilFirstUpdate:!0})],X.prototype,"handleDisabledChange",1);O();var qx=P`
  :host {
    display: block;
  }

  .input {
    flex: 1 1 auto;
    display: inline-flex;
    align-items: stretch;
    justify-content: start;
    position: relative;
    width: 100%;
    font-family: var(--sl-input-font-family);
    font-weight: var(--sl-input-font-weight);
    letter-spacing: var(--sl-input-letter-spacing);
    vertical-align: middle;
    overflow: hidden;
    cursor: text;
    transition:
      var(--sl-transition-fast) color,
      var(--sl-transition-fast) border,
      var(--sl-transition-fast) box-shadow,
      var(--sl-transition-fast) background-color;
  }

  /* Standard inputs */
  .input--standard {
    background-color: var(--sl-input-background-color);
    border: solid var(--sl-input-border-width) var(--sl-input-border-color);
  }

  .input--standard:hover:not(.input--disabled) {
    background-color: var(--sl-input-background-color-hover);
    border-color: var(--sl-input-border-color-hover);
  }

  .input--standard.input--focused:not(.input--disabled) {
    background-color: var(--sl-input-background-color-focus);
    border-color: var(--sl-input-border-color-focus);
    box-shadow: 0 0 0 var(--sl-focus-ring-width) var(--sl-input-focus-ring-color);
  }

  .input--standard.input--focused:not(.input--disabled) .input__control {
    color: var(--sl-input-color-focus);
  }

  .input--standard.input--disabled {
    background-color: var(--sl-input-background-color-disabled);
    border-color: var(--sl-input-border-color-disabled);
    opacity: 0.5;
    cursor: not-allowed;
  }

  .input--standard.input--disabled .input__control {
    color: var(--sl-input-color-disabled);
  }

  .input--standard.input--disabled .input__control::placeholder {
    color: var(--sl-input-placeholder-color-disabled);
  }

  /* Filled inputs */
  .input--filled {
    border: none;
    background-color: var(--sl-input-filled-background-color);
    color: var(--sl-input-color);
  }

  .input--filled:hover:not(.input--disabled) {
    background-color: var(--sl-input-filled-background-color-hover);
  }

  .input--filled.input--focused:not(.input--disabled) {
    background-color: var(--sl-input-filled-background-color-focus);
    outline: var(--sl-focus-ring);
    outline-offset: var(--sl-focus-ring-offset);
  }

  .input--filled.input--disabled {
    background-color: var(--sl-input-filled-background-color-disabled);
    opacity: 0.5;
    cursor: not-allowed;
  }

  .input__control {
    flex: 1 1 auto;
    font-family: inherit;
    font-size: inherit;
    font-weight: inherit;
    min-width: 0;
    height: 100%;
    color: var(--sl-input-color);
    border: none;
    background: inherit;
    box-shadow: none;
    padding: 0;
    margin: 0;
    cursor: inherit;
    -webkit-appearance: none;
  }

  .input__control::-webkit-search-decoration,
  .input__control::-webkit-search-cancel-button,
  .input__control::-webkit-search-results-button,
  .input__control::-webkit-search-results-decoration {
    -webkit-appearance: none;
  }

  .input__control:-webkit-autofill,
  .input__control:-webkit-autofill:hover,
  .input__control:-webkit-autofill:focus,
  .input__control:-webkit-autofill:active {
    box-shadow: 0 0 0 var(--sl-input-height-large) var(--sl-input-background-color-hover) inset !important;
    -webkit-text-fill-color: var(--sl-color-primary-500);
    caret-color: var(--sl-input-color);
  }

  .input--filled .input__control:-webkit-autofill,
  .input--filled .input__control:-webkit-autofill:hover,
  .input--filled .input__control:-webkit-autofill:focus,
  .input--filled .input__control:-webkit-autofill:active {
    box-shadow: 0 0 0 var(--sl-input-height-large) var(--sl-input-filled-background-color) inset !important;
  }

  .input__control::placeholder {
    color: var(--sl-input-placeholder-color);
    user-select: none;
    -webkit-user-select: none;
  }

  .input:hover:not(.input--disabled) .input__control {
    color: var(--sl-input-color-hover);
  }

  .input__control:focus {
    outline: none;
  }

  .input__prefix,
  .input__suffix {
    display: inline-flex;
    flex: 0 0 auto;
    align-items: center;
    cursor: default;
  }

  .input__prefix ::slotted(sl-icon),
  .input__suffix ::slotted(sl-icon) {
    color: var(--sl-input-icon-color);
  }

  /*
   * Size modifiers
   */

  .input--small {
    border-radius: var(--sl-input-border-radius-small);
    font-size: var(--sl-input-font-size-small);
    height: var(--sl-input-height-small);
  }

  .input--small .input__control {
    height: calc(var(--sl-input-height-small) - var(--sl-input-border-width) * 2);
    padding: 0 var(--sl-input-spacing-small);
  }

  .input--small .input__clear,
  .input--small .input__password-toggle {
    width: calc(1em + var(--sl-input-spacing-small) * 2);
  }

  .input--small .input__prefix ::slotted(*) {
    margin-inline-start: var(--sl-input-spacing-small);
  }

  .input--small .input__suffix ::slotted(*) {
    margin-inline-end: var(--sl-input-spacing-small);
  }

  .input--medium {
    border-radius: var(--sl-input-border-radius-medium);
    font-size: var(--sl-input-font-size-medium);
    height: var(--sl-input-height-medium);
  }

  .input--medium .input__control {
    height: calc(var(--sl-input-height-medium) - var(--sl-input-border-width) * 2);
    padding: 0 var(--sl-input-spacing-medium);
  }

  .input--medium .input__clear,
  .input--medium .input__password-toggle {
    width: calc(1em + var(--sl-input-spacing-medium) * 2);
  }

  .input--medium .input__prefix ::slotted(*) {
    margin-inline-start: var(--sl-input-spacing-medium);
  }

  .input--medium .input__suffix ::slotted(*) {
    margin-inline-end: var(--sl-input-spacing-medium);
  }

  .input--large {
    border-radius: var(--sl-input-border-radius-large);
    font-size: var(--sl-input-font-size-large);
    height: var(--sl-input-height-large);
  }

  .input--large .input__control {
    height: calc(var(--sl-input-height-large) - var(--sl-input-border-width) * 2);
    padding: 0 var(--sl-input-spacing-large);
  }

  .input--large .input__clear,
  .input--large .input__password-toggle {
    width: calc(1em + var(--sl-input-spacing-large) * 2);
  }

  .input--large .input__prefix ::slotted(*) {
    margin-inline-start: var(--sl-input-spacing-large);
  }

  .input--large .input__suffix ::slotted(*) {
    margin-inline-end: var(--sl-input-spacing-large);
  }

  /*
   * Pill modifier
   */

  .input--pill.input--small {
    border-radius: var(--sl-input-height-small);
  }

  .input--pill.input--medium {
    border-radius: var(--sl-input-height-medium);
  }

  .input--pill.input--large {
    border-radius: var(--sl-input-height-large);
  }

  /*
   * Clearable + Password Toggle
   */

  .input__clear,
  .input__password-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: inherit;
    color: var(--sl-input-icon-color);
    border: none;
    background: none;
    padding: 0;
    transition: var(--sl-transition-fast) color;
    cursor: pointer;
  }

  .input__clear:hover,
  .input__password-toggle:hover {
    color: var(--sl-input-icon-color-hover);
  }

  .input__clear:focus,
  .input__password-toggle:focus {
    outline: none;
  }

  /* Don't show the browser's password toggle in Edge */
  ::-ms-reveal {
    display: none;
  }

  /* Hide the built-in number spinner */
  .input--no-spin-buttons input[type='number']::-webkit-outer-spin-button,
  .input--no-spin-buttons input[type='number']::-webkit-inner-spin-button {
    -webkit-appearance: none;
    display: none;
  }

  .input--no-spin-buttons input[type='number'] {
    -moz-appearance: textfield;
  }
`;O();var yo=(t="value")=>(e,i)=>{let o=e.constructor,s=o.prototype.attributeChangedCallback;o.prototype.attributeChangedCallback=function(n,r,a){var l;let c=o.getPropertyOptions(t),u=typeof c.attribute=="string"?c.attribute:t;if(n===u){let d=c.converter||fi,m=(typeof d=="function"?d:(l=d?.fromAttribute)!=null?l:fi.fromAttribute)(a,c.type);this[t]!==m&&(this[i]=m)}s.call(this,n,r,a)}};O();var $i=P`
  .form-control .form-control__label {
    display: none;
  }

  .form-control .form-control__help-text {
    display: none;
  }

  /* Label */
  .form-control--has-label .form-control__label {
    display: inline-block;
    color: var(--sl-input-label-color);
    margin-bottom: var(--sl-spacing-3x-small);
  }

  .form-control--has-label.form-control--small .form-control__label {
    font-size: var(--sl-input-label-font-size-small);
  }

  .form-control--has-label.form-control--medium .form-control__label {
    font-size: var(--sl-input-label-font-size-medium);
  }

  .form-control--has-label.form-control--large .form-control__label {
    font-size: var(--sl-input-label-font-size-large);
  }

  :host([required]) .form-control--has-label .form-control__label::after {
    content: var(--sl-input-required-content);
    margin-inline-start: var(--sl-input-required-content-offset);
    color: var(--sl-input-required-content-color);
  }

  /* Help text */
  .form-control--has-help-text .form-control__help-text {
    display: block;
    color: var(--sl-input-help-text-color);
    margin-top: var(--sl-spacing-3x-small);
  }

  .form-control--has-help-text.form-control--small .form-control__help-text {
    font-size: var(--sl-input-help-text-font-size-small);
  }

  .form-control--has-help-text.form-control--medium .form-control__help-text {
    font-size: var(--sl-input-help-text-font-size-medium);
  }

  .form-control--has-help-text.form-control--large .form-control__help-text {
    font-size: var(--sl-input-help-text-font-size-large);
  }

  .form-control--has-help-text.form-control--radio-group .form-control__help-text {
    margin-top: var(--sl-spacing-2x-small);
  }
`;O();qt();var Pi=Rt(class extends Mt{constructor(t){if(super(t),t.type!==It.PROPERTY&&t.type!==It.ATTRIBUTE&&t.type!==It.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!un(t))throw Error("`live` bindings can only contain a single expression")}render(t){return t}update(t,[e]){if(e===wt||e===M)return e;let i=t.element,o=t.name;if(t.type===It.PROPERTY){if(e===i[o])return wt}else if(t.type===It.BOOLEAN_ATTRIBUTE){if(!!e===i.hasAttribute(o))return wt}else if(t.type===It.ATTRIBUTE&&i.getAttribute(o)===e+"")return wt;return so(t),e}});var U=class extends V{constructor(){super(...arguments),this.formControlController=new Ie(this,{assumeInteractionOn:["sl-blur","sl-input"]}),this.hasSlotController=new Qt(this,"help-text","label"),this.localize=new ft(this),this.hasFocus=!1,this.title="",this.__numberInput=Object.assign(document.createElement("input"),{type:"number"}),this.__dateInput=Object.assign(document.createElement("input"),{type:"date"}),this.type="text",this.name="",this.value="",this.defaultValue="",this.size="medium",this.filled=!1,this.pill=!1,this.label="",this.helpText="",this.clearable=!1,this.disabled=!1,this.placeholder="",this.readonly=!1,this.passwordToggle=!1,this.passwordVisible=!1,this.noSpinButtons=!1,this.form="",this.required=!1,this.spellcheck=!0}get valueAsDate(){var t;return this.__dateInput.type=this.type,this.__dateInput.value=this.value,((t=this.input)==null?void 0:t.valueAsDate)||this.__dateInput.valueAsDate}set valueAsDate(t){this.__dateInput.type=this.type,this.__dateInput.valueAsDate=t,this.value=this.__dateInput.value}get valueAsNumber(){var t;return this.__numberInput.value=this.value,((t=this.input)==null?void 0:t.valueAsNumber)||this.__numberInput.valueAsNumber}set valueAsNumber(t){this.__numberInput.valueAsNumber=t,this.value=this.__numberInput.value}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}firstUpdated(){this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleChange(){this.value=this.input.value,this.emit("sl-change")}handleClearClick(t){t.preventDefault(),this.value!==""&&(this.value="",this.emit("sl-clear"),this.emit("sl-input"),this.emit("sl-change")),this.input.focus()}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleInput(){this.value=this.input.value,this.formControlController.updateValidity(),this.emit("sl-input")}handleInvalid(t){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(t)}handleKeyDown(t){let e=t.metaKey||t.ctrlKey||t.shiftKey||t.altKey;t.key==="Enter"&&!e&&setTimeout(()=>{!t.defaultPrevented&&!t.isComposing&&this.formControlController.submit()})}handlePasswordToggle(){this.passwordVisible=!this.passwordVisible}handleDisabledChange(){this.formControlController.setValidity(this.disabled)}handleStepChange(){this.input.step=String(this.step),this.formControlController.updateValidity()}async handleValueChange(){await this.updateComplete,this.formControlController.updateValidity()}focus(t){this.input.focus(t)}blur(){this.input.blur()}select(){this.input.select()}setSelectionRange(t,e,i="none"){this.input.setSelectionRange(t,e,i)}setRangeText(t,e,i,o="preserve"){let s=e??this.input.selectionStart,n=i??this.input.selectionEnd;this.input.setRangeText(t,s,n,o),this.value!==this.input.value&&(this.value=this.input.value)}showPicker(){"showPicker"in HTMLInputElement.prototype&&this.input.showPicker()}stepUp(){this.input.stepUp(),this.value!==this.input.value&&(this.value=this.input.value)}stepDown(){this.input.stepDown(),this.value!==this.input.value&&(this.value=this.input.value)}checkValidity(){return this.input.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return this.input.reportValidity()}setCustomValidity(t){this.input.setCustomValidity(t),this.formControlController.updateValidity()}render(){let t=this.hasSlotController.test("label"),e=this.hasSlotController.test("help-text"),i=this.label?!0:!!t,o=this.helpText?!0:!!e,n=this.clearable&&!this.disabled&&!this.readonly&&(typeof this.value=="number"||this.value.length>0);return v`
      <div
        part="form-control"
        class=${J({"form-control":!0,"form-control--small":this.size==="small","form-control--medium":this.size==="medium","form-control--large":this.size==="large","form-control--has-label":i,"form-control--has-help-text":o})}
      >
        <label
          part="form-control-label"
          class="form-control__label"
          for="input"
          aria-hidden=${i?"false":"true"}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <div
            part="base"
            class=${J({input:!0,"input--small":this.size==="small","input--medium":this.size==="medium","input--large":this.size==="large","input--pill":this.pill,"input--standard":!this.filled,"input--filled":this.filled,"input--disabled":this.disabled,"input--focused":this.hasFocus,"input--empty":!this.value,"input--no-spin-buttons":this.noSpinButtons})}
          >
            <span part="prefix" class="input__prefix">
              <slot name="prefix"></slot>
            </span>

            <input
              part="input"
              id="input"
              class="input__control"
              type=${this.type==="password"&&this.passwordVisible?"text":this.type}
              title=${this.title}
              name=${q(this.name)}
              ?disabled=${this.disabled}
              ?readonly=${this.readonly}
              ?required=${this.required}
              placeholder=${q(this.placeholder)}
              minlength=${q(this.minlength)}
              maxlength=${q(this.maxlength)}
              min=${q(this.min)}
              max=${q(this.max)}
              step=${q(this.step)}
              .value=${Pi(this.value)}
              autocapitalize=${q(this.autocapitalize)}
              autocomplete=${q(this.autocomplete)}
              autocorrect=${q(this.autocorrect)}
              ?autofocus=${this.autofocus}
              spellcheck=${this.spellcheck}
              pattern=${q(this.pattern)}
              enterkeyhint=${q(this.enterkeyhint)}
              inputmode=${q(this.inputmode)}
              aria-describedby="help-text"
              @change=${this.handleChange}
              @input=${this.handleInput}
              @invalid=${this.handleInvalid}
              @keydown=${this.handleKeyDown}
              @focus=${this.handleFocus}
              @blur=${this.handleBlur}
            />

            ${n?v`
                  <button
                    part="clear-button"
                    class="input__clear"
                    type="button"
                    aria-label=${this.localize.term("clearEntry")}
                    @click=${this.handleClearClick}
                    tabindex="-1"
                  >
                    <slot name="clear-icon">
                      <sl-icon name="x-circle-fill" library="system"></sl-icon>
                    </slot>
                  </button>
                `:""}
            ${this.passwordToggle&&!this.disabled?v`
                  <button
                    part="password-toggle-button"
                    class="input__password-toggle"
                    type="button"
                    aria-label=${this.localize.term(this.passwordVisible?"hidePassword":"showPassword")}
                    @click=${this.handlePasswordToggle}
                    tabindex="-1"
                  >
                    ${this.passwordVisible?v`
                          <slot name="show-password-icon">
                            <sl-icon name="eye-slash" library="system"></sl-icon>
                          </slot>
                        `:v`
                          <slot name="hide-password-icon">
                            <sl-icon name="eye" library="system"></sl-icon>
                          </slot>
                        `}
                  </button>
                `:""}

            <span part="suffix" class="input__suffix">
              <slot name="suffix"></slot>
            </span>
          </div>
        </div>

        <div
          part="form-control-help-text"
          id="help-text"
          class="form-control__help-text"
          aria-hidden=${o?"false":"true"}
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
      </div>
    `}};U.styles=[Z,$i,qx];U.dependencies={"sl-icon":rt};g([W(".input__control")],U.prototype,"input",2);g([B()],U.prototype,"hasFocus",2);g([$()],U.prototype,"title",2);g([$({reflect:!0})],U.prototype,"type",2);g([$()],U.prototype,"name",2);g([$()],U.prototype,"value",2);g([yo()],U.prototype,"defaultValue",2);g([$({reflect:!0})],U.prototype,"size",2);g([$({type:Boolean,reflect:!0})],U.prototype,"filled",2);g([$({type:Boolean,reflect:!0})],U.prototype,"pill",2);g([$()],U.prototype,"label",2);g([$({attribute:"help-text"})],U.prototype,"helpText",2);g([$({type:Boolean})],U.prototype,"clearable",2);g([$({type:Boolean,reflect:!0})],U.prototype,"disabled",2);g([$()],U.prototype,"placeholder",2);g([$({type:Boolean,reflect:!0})],U.prototype,"readonly",2);g([$({attribute:"password-toggle",type:Boolean})],U.prototype,"passwordToggle",2);g([$({attribute:"password-visible",type:Boolean})],U.prototype,"passwordVisible",2);g([$({attribute:"no-spin-buttons",type:Boolean})],U.prototype,"noSpinButtons",2);g([$({reflect:!0})],U.prototype,"form",2);g([$({type:Boolean,reflect:!0})],U.prototype,"required",2);g([$()],U.prototype,"pattern",2);g([$({type:Number})],U.prototype,"minlength",2);g([$({type:Number})],U.prototype,"maxlength",2);g([$()],U.prototype,"min",2);g([$()],U.prototype,"max",2);g([$()],U.prototype,"step",2);g([$()],U.prototype,"autocapitalize",2);g([$()],U.prototype,"autocorrect",2);g([$()],U.prototype,"autocomplete",2);g([$({type:Boolean})],U.prototype,"autofocus",2);g([$()],U.prototype,"enterkeyhint",2);g([$({type:Boolean,converter:{fromAttribute:t=>!(!t||t==="false"),toAttribute:t=>t?"true":"false"}})],U.prototype,"spellcheck",2);g([$()],U.prototype,"inputmode",2);g([K("disabled",{waitUntilFirstUpdate:!0})],U.prototype,"handleDisabledChange",1);g([K("step",{waitUntilFirstUpdate:!0})],U.prototype,"handleStepChange",1);g([K("value",{waitUntilFirstUpdate:!0})],U.prototype,"handleValueChange",1);O();var Vx=P`
  :host {
    display: inline-block;
  }

  .checkbox {
    position: relative;
    display: inline-flex;
    align-items: flex-start;
    font-family: var(--sl-input-font-family);
    font-weight: var(--sl-input-font-weight);
    color: var(--sl-input-label-color);
    vertical-align: middle;
    cursor: pointer;
  }

  .checkbox--small {
    --toggle-size: var(--sl-toggle-size-small);
    font-size: var(--sl-input-font-size-small);
  }

  .checkbox--medium {
    --toggle-size: var(--sl-toggle-size-medium);
    font-size: var(--sl-input-font-size-medium);
  }

  .checkbox--large {
    --toggle-size: var(--sl-toggle-size-large);
    font-size: var(--sl-input-font-size-large);
  }

  .checkbox__control {
    flex: 0 0 auto;
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: var(--toggle-size);
    height: var(--toggle-size);
    border: solid var(--sl-input-border-width) var(--sl-input-border-color);
    border-radius: 2px;
    background-color: var(--sl-input-background-color);
    color: var(--sl-color-neutral-0);
    transition:
      var(--sl-transition-fast) border-color,
      var(--sl-transition-fast) background-color,
      var(--sl-transition-fast) color,
      var(--sl-transition-fast) box-shadow;
  }

  .checkbox__input {
    position: absolute;
    opacity: 0;
    padding: 0;
    margin: 0;
    pointer-events: none;
  }

  .checkbox__checked-icon,
  .checkbox__indeterminate-icon {
    display: inline-flex;
    width: var(--toggle-size);
    height: var(--toggle-size);
  }

  /* Hover */
  .checkbox:not(.checkbox--checked):not(.checkbox--disabled) .checkbox__control:hover {
    border-color: var(--sl-input-border-color-hover);
    background-color: var(--sl-input-background-color-hover);
  }

  /* Focus */
  .checkbox:not(.checkbox--checked):not(.checkbox--disabled) .checkbox__input:focus-visible ~ .checkbox__control {
    outline: var(--sl-focus-ring);
    outline-offset: var(--sl-focus-ring-offset);
  }

  /* Checked/indeterminate */
  .checkbox--checked .checkbox__control,
  .checkbox--indeterminate .checkbox__control {
    border-color: var(--sl-color-primary-600);
    background-color: var(--sl-color-primary-600);
  }

  /* Checked/indeterminate + hover */
  .checkbox.checkbox--checked:not(.checkbox--disabled) .checkbox__control:hover,
  .checkbox.checkbox--indeterminate:not(.checkbox--disabled) .checkbox__control:hover {
    border-color: var(--sl-color-primary-500);
    background-color: var(--sl-color-primary-500);
  }

  /* Checked/indeterminate + focus */
  .checkbox.checkbox--checked:not(.checkbox--disabled) .checkbox__input:focus-visible ~ .checkbox__control,
  .checkbox.checkbox--indeterminate:not(.checkbox--disabled) .checkbox__input:focus-visible ~ .checkbox__control {
    outline: var(--sl-focus-ring);
    outline-offset: var(--sl-focus-ring-offset);
  }

  /* Disabled */
  .checkbox--disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .checkbox__label {
    display: inline-block;
    color: var(--sl-input-label-color);
    line-height: var(--toggle-size);
    margin-inline-start: 0.5em;
    user-select: none;
    -webkit-user-select: none;
  }

  :host([required]) .checkbox__label::after {
    content: var(--sl-input-required-content);
    color: var(--sl-input-required-content-color);
    margin-inline-start: var(--sl-input-required-content-offset);
  }
`;O();var St=class extends V{constructor(){super(...arguments),this.formControlController=new Ie(this,{value:t=>t.checked?t.value||"on":void 0,defaultValue:t=>t.defaultChecked,setValue:(t,e)=>t.checked=e}),this.hasSlotController=new Qt(this,"help-text"),this.hasFocus=!1,this.title="",this.name="",this.size="medium",this.disabled=!1,this.checked=!1,this.indeterminate=!1,this.defaultChecked=!1,this.form="",this.required=!1,this.helpText=""}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}firstUpdated(){this.formControlController.updateValidity()}handleClick(){this.checked=!this.checked,this.indeterminate=!1,this.emit("sl-change")}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleInput(){this.emit("sl-input")}handleInvalid(t){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(t)}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleDisabledChange(){this.formControlController.setValidity(this.disabled)}handleStateChange(){this.input.checked=this.checked,this.input.indeterminate=this.indeterminate,this.formControlController.updateValidity()}click(){this.input.click()}focus(t){this.input.focus(t)}blur(){this.input.blur()}checkValidity(){return this.input.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return this.input.reportValidity()}setCustomValidity(t){this.input.setCustomValidity(t),this.formControlController.updateValidity()}render(){let t=this.hasSlotController.test("help-text"),e=this.helpText?!0:!!t;return v`
      <div
        class=${J({"form-control":!0,"form-control--small":this.size==="small","form-control--medium":this.size==="medium","form-control--large":this.size==="large","form-control--has-help-text":e})}
      >
        <label
          part="base"
          class=${J({checkbox:!0,"checkbox--checked":this.checked,"checkbox--disabled":this.disabled,"checkbox--focused":this.hasFocus,"checkbox--indeterminate":this.indeterminate,"checkbox--small":this.size==="small","checkbox--medium":this.size==="medium","checkbox--large":this.size==="large"})}
        >
          <input
            class="checkbox__input"
            type="checkbox"
            title=${this.title}
            name=${this.name}
            value=${q(this.value)}
            .indeterminate=${Pi(this.indeterminate)}
            .checked=${Pi(this.checked)}
            .disabled=${this.disabled}
            .required=${this.required}
            aria-checked=${this.checked?"true":"false"}
            aria-describedby="help-text"
            @click=${this.handleClick}
            @input=${this.handleInput}
            @invalid=${this.handleInvalid}
            @blur=${this.handleBlur}
            @focus=${this.handleFocus}
          />

          <span
            part="control${this.checked?" control--checked":""}${this.indeterminate?" control--indeterminate":""}"
            class="checkbox__control"
          >
            ${this.checked?v`
                  <sl-icon part="checked-icon" class="checkbox__checked-icon" library="system" name="check"></sl-icon>
                `:""}
            ${!this.checked&&this.indeterminate?v`
                  <sl-icon
                    part="indeterminate-icon"
                    class="checkbox__indeterminate-icon"
                    library="system"
                    name="indeterminate"
                  ></sl-icon>
                `:""}
          </span>

          <div part="label" class="checkbox__label">
            <slot></slot>
          </div>
        </label>

        <div
          aria-hidden=${e?"false":"true"}
          class="form-control__help-text"
          id="help-text"
          part="form-control-help-text"
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
      </div>
    `}};St.styles=[Z,$i,Vx];St.dependencies={"sl-icon":rt};g([W('input[type="checkbox"]')],St.prototype,"input",2);g([B()],St.prototype,"hasFocus",2);g([$()],St.prototype,"title",2);g([$()],St.prototype,"name",2);g([$()],St.prototype,"value",2);g([$({reflect:!0})],St.prototype,"size",2);g([$({type:Boolean,reflect:!0})],St.prototype,"disabled",2);g([$({type:Boolean,reflect:!0})],St.prototype,"checked",2);g([$({type:Boolean,reflect:!0})],St.prototype,"indeterminate",2);g([yo("checked")],St.prototype,"defaultChecked",2);g([$({reflect:!0})],St.prototype,"form",2);g([$({type:Boolean,reflect:!0})],St.prototype,"required",2);g([$({attribute:"help-text"})],St.prototype,"helpText",2);g([K("disabled",{waitUntilFirstUpdate:!0})],St.prototype,"handleDisabledChange",1);g([K(["checked","indeterminate"],{waitUntilFirstUpdate:!0})],St.prototype,"handleStateChange",1);O();var Ux=P`
  :host {
    --max-width: 20rem;
    --hide-delay: 0ms;
    --show-delay: 150ms;

    display: contents;
  }

  .tooltip {
    --arrow-size: var(--sl-tooltip-arrow-size);
    --arrow-color: var(--sl-tooltip-background-color);
  }

  .tooltip::part(popup) {
    z-index: var(--sl-z-index-tooltip);
  }

  .tooltip[placement^='top']::part(popup) {
    transform-origin: bottom;
  }

  .tooltip[placement^='bottom']::part(popup) {
    transform-origin: top;
  }

  .tooltip[placement^='left']::part(popup) {
    transform-origin: right;
  }

  .tooltip[placement^='right']::part(popup) {
    transform-origin: left;
  }

  .tooltip__body {
    display: block;
    width: max-content;
    max-width: var(--max-width);
    border-radius: var(--sl-tooltip-border-radius);
    background-color: var(--sl-tooltip-background-color);
    font-family: var(--sl-tooltip-font-family);
    font-size: var(--sl-tooltip-font-size);
    font-weight: var(--sl-tooltip-font-weight);
    line-height: var(--sl-tooltip-line-height);
    text-align: start;
    white-space: normal;
    color: var(--sl-tooltip-color);
    padding: var(--sl-tooltip-padding);
    pointer-events: none;
    user-select: none;
    -webkit-user-select: none;
  }
`;O();var Kx=P`
  :host {
    --arrow-color: var(--sl-color-neutral-1000);
    --arrow-size: 6px;

    /*
     * These properties are computed to account for the arrow's dimensions after being rotated 45º. The constant
     * 0.7071 is derived from sin(45), which is the diagonal size of the arrow's container after rotating.
     */
    --arrow-size-diagonal: calc(var(--arrow-size) * 0.7071);
    --arrow-padding-offset: calc(var(--arrow-size-diagonal) - var(--arrow-size));

    display: contents;
  }

  .popup {
    position: absolute;
    isolation: isolate;
    max-width: var(--auto-size-available-width, none);
    max-height: var(--auto-size-available-height, none);
  }

  .popup--fixed {
    position: fixed;
  }

  .popup:not(.popup--active) {
    display: none;
  }

  .popup__arrow {
    position: absolute;
    width: calc(var(--arrow-size-diagonal) * 2);
    height: calc(var(--arrow-size-diagonal) * 2);
    rotate: 45deg;
    background: var(--arrow-color);
    z-index: -1;
  }

  /* Hover bridge */
  .popup-hover-bridge:not(.popup-hover-bridge--visible) {
    display: none;
  }

  .popup-hover-bridge {
    position: fixed;
    z-index: calc(var(--sl-z-index-dropdown) - 1);
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    clip-path: polygon(
      var(--hover-bridge-top-left-x, 0) var(--hover-bridge-top-left-y, 0),
      var(--hover-bridge-top-right-x, 0) var(--hover-bridge-top-right-y, 0),
      var(--hover-bridge-bottom-right-x, 0) var(--hover-bridge-bottom-right-y, 0),
      var(--hover-bridge-bottom-left-x, 0) var(--hover-bridge-bottom-left-y, 0)
    );
  }
`;var ei=Math.min,Re=Math.max,vs=Math.round,ys=Math.floor,ii=t=>({x:t,y:t}),jL={left:"right",right:"left",bottom:"top",top:"bottom"};function $s(t,e,i){return Re(t,ei(e,i))}function Ni(t,e){return typeof t=="function"?t(e):t}function Li(t){return t.split("-")[0]}function Ii(t){return t.split("-")[1]}function pl(t){return t==="x"?"y":"x"}function ws(t){return t==="y"?"height":"width"}function Te(t){let e=t[0];return e==="t"||e==="b"?"y":"x"}function qn(t){return pl(Te(t))}function Gx(t,e,i){i===void 0&&(i=!1);let o=Ii(t),s=qn(t),n=ws(s),r=s==="x"?o===(i?"end":"start")?"right":"left":o==="start"?"bottom":"top";return e.reference[n]>e.floating[n]&&(r=bs(r)),[r,bs(r)]}function Zx(t){let e=bs(t);return[Wn(t),e,Wn(e)]}function Wn(t){return t.includes("start")?t.replace("start","end"):t.replace("end","start")}function FL(t,e,i){return Te(t)==="y"?e!==!!i?["left","right"]:["right","left"]:e?["top","bottom"]:["bottom","top"]}function Yx(t,e,i,o){let s=Ii(t),n=FL(t,i==="start",o);return s&&(n=n.map(r=>r+"-"+s),e&&(n=n.concat(n.map(Wn)))),n}function bs(t){let e=Li(t);return jL[e]+t.slice(e.length)}function BL(t){var e,i,o,s;return{top:(e=t.top)!=null?e:0,right:(i=t.right)!=null?i:0,bottom:(o=t.bottom)!=null?o:0,left:(s=t.left)!=null?s:0}}function hl(t){return typeof t!="number"?BL(t):{top:t,right:t,bottom:t,left:t}}function Ri(t){let{x:e,y:i,width:o,height:s}=t;return{width:o,height:s,top:i,left:e,right:e+o,bottom:i+s,x:e,y:i}}function Jx(t,e,i){let{reference:o,floating:s}=t,n=Te(e),r=qn(e),a=ws(n),l=ws(r),c=Li(e),u=Ii(e),d=o[l]/2-s[l]/2;return{[n]:c==="top"||c==="left"?o[n]-s[a]:o[n]+o[a],[r]:o[r]+o[l]/2-s[l]/2+(u?d*(u==="end"?1:-1)*(i&&n==="y"?-1:1):0)}}async function Xx(t,e){var i;e===void 0&&(e={});let{x:o,y:s,platform:n,rects:r,elements:a,strategy:l}=t,{boundary:c="clippingAncestors",rootBoundary:u="viewport",elementContext:d="floating",altBoundary:p=!1,padding:m=0}=Ni(e,t),b=hl(m),x=a[p?d==="floating"?"reference":"floating":d],w=Ri(await n.getClippingRect({element:(i=await(n.isElement==null?void 0:n.isElement(x)))==null||i?x:x.contextElement||await(n.getDocumentElement==null?void 0:n.getDocumentElement(a.floating)),boundary:c,rootBoundary:u,strategy:l})),k=d==="floating"?{x:o,y:s,width:r.floating.width,height:r.floating.height}:r.reference,T=await(n.getOffsetParent==null?void 0:n.getOffsetParent(a.floating)),A=Ri(n.convertOffsetParentRelativeRectToViewportRelativeRect?await n.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:k,offsetParent:T,strategy:l}):k),S=k.width?A.width/k.width:0,E=k.height?A.height/k.height:0,L=await(n.isElement==null?void 0:n.isElement(T))&&await(n.getScale==null?void 0:n.getScale(T))||{x:S||E||1,y:E||S||1};return{top:(w.top-A.top+b.top)/L.y,bottom:(A.bottom-w.bottom+b.bottom)/L.y,left:(w.left-A.left+b.left)/L.x,right:(A.right-w.right+b.right)/L.x}}var HL=50,Qx=async(t,e,i)=>{let{placement:o="bottom",strategy:s="absolute",middleware:n=[],platform:r}=i,a=r.detectOverflow?r:{...r,detectOverflow:Xx},l=await(r.isRTL==null?void 0:r.isRTL(e)),c=await r.getElementRects({reference:t,floating:e,strategy:s}),{x:u,y:d}=Jx(c,o,l),p=o,m=0,b={};for(let y=0;y<n.length;y++){let x=n[y];if(!x)continue;let{name:w,fn:k}=x,{x:T,y:A,data:S,reset:E}=await k({x:u,y:d,initialPlacement:o,placement:p,strategy:s,middlewareData:b,rects:c,platform:a,elements:{reference:t,floating:e}});u=T??u,d=A??d,b[w]={...b[w],...S},E&&m<HL&&(m++,typeof E=="object"&&(E.placement&&(p=E.placement),E.rects&&(c=E.rects===!0?await r.getElementRects({reference:t,floating:e,strategy:s}):E.rects),{x:u,y:d}=Jx(c,p,l)),y=-1)}return{x:u,y:d,placement:p,strategy:s,middlewareData:b}},t1=t=>({name:"arrow",options:t,async fn(e){let{placement:i,rects:o,platform:s,elements:n,middlewareData:r}=e,{element:a,padding:l=0}=Ni(t,e)||{};if(a==null)return{};let c=hl(l),u=qn(i),d=ws(u),p=await s.getDimensions(a),m=u==="y",b=m?"top":"left",y=m?"bottom":"right",x=m?"clientHeight":"clientWidth",w=o.reference[d]+o.reference[u]-e[u]-o.floating[d],k=e[u]-o.reference[u],T=await(s.getOffsetParent==null?void 0:s.getOffsetParent(a)),A=T?T[x]:0;(!A||!await(s.isElement==null?void 0:s.isElement(T)))&&(A=n.floating[x]||o.floating[d]);let S=w/2-k/2,E=A/2-p[d]/2-1,L=ei(c[b],E),I=ei(c[y],E),C=A-p[d]-I,R=A/2-p[d]/2+S,D=$s(L,R,C),nt=!r.arrow&&Ii(i)!=null&&R!==D&&o.reference[d]/2-(R<L?L:I)-p[d]/2<0,Pt=nt?R<L?R-L:R-C:0;return{[u]:e[u]+Pt,data:{[u]:D,centerOffset:R-D-Pt,...nt&&{alignmentOffset:Pt}},reset:nt}}});var e1=function(t){return t===void 0&&(t={}),{name:"flip",options:t,async fn(e){var i,o;let{placement:s,middlewareData:n,rects:r,initialPlacement:a,platform:l,elements:c}=e,{mainAxis:u=!0,crossAxis:d=!0,fallbackPlacements:p,fallbackStrategy:m="bestFit",fallbackAxisSideDirection:b="none",flipAlignment:y=!0,...x}=Ni(t,e);if((i=n.arrow)!=null&&i.alignmentOffset)return{};let w=Li(s),k=Te(a),T=Li(a)===a,A=await(l.isRTL==null?void 0:l.isRTL(c.floating)),S=p||(T||!y?[bs(a)]:Zx(a)),E=b!=="none";!p&&E&&S.push(...Yx(a,y,b,A));let L=[a,...S],I=await l.detectOverflow(e,x),C=[],R=((o=n.flip)==null?void 0:o.overflows)||[];if(u&&C.push(I[w]),d){let Nt=Gx(s,r,A);C.push(I[Nt[0]],I[Nt[1]])}if(R=[...R,{placement:s,overflows:C}],!C.every(Nt=>Nt<=0)){var D,nt;let Nt=(((D=n.flip)==null?void 0:D.index)||0)+1,z=L[Nt];if(z&&(!(d==="alignment"?k!==Te(z):!1)||R.every(st=>Te(st.placement)===k?st.overflows[0]>0:!0)))return{data:{index:Nt,overflows:R},reset:{placement:z}};let j=(nt=R.filter(G=>G.overflows[0]<=0).sort((G,st)=>G.overflows[1]-st.overflows[1])[0])==null?void 0:nt.placement;if(!j)if(m==="bestFit"){var Pt;j=(Pt=R.filter(G=>{let st=Te(G.placement);return!E||st===k||st==="y"}).map(G=>[G.placement,G.overflows.reduce((st,ke)=>st+(ke>0?ke:0),0)]).sort((G,st)=>G[1]-st[1])[0])==null?void 0:Pt[0]}else m==="initialPlacement"&&(j=a);if(s!==j)return{reset:{placement:j}}}return{}}}};var WL=new Set(["left","top"]);async function qL(t,e){let{placement:i,platform:o,elements:s}=t,n=await(o.isRTL==null?void 0:o.isRTL(s.floating)),r=Li(i),a=Ii(i),l=Te(i)==="y",c=WL.has(r)?-1:1,u=n&&l?-1:1,d=Ni(e,t),p,m=0,b;return typeof d=="number"?p=d:(p=d.mainAxis||0,m=d.crossAxis||0,b=d.alignmentAxis),a&&typeof b=="number"&&(m=a==="end"?b*-1:b),l?{x:m*u,y:p*c}:{x:p*c,y:m*u}}var i1=function(t){return t===void 0&&(t=0),{name:"offset",options:t,async fn(e){var i,o;let{x:s,y:n,placement:r,middlewareData:a}=e,l=await qL(e,t);return r===((i=a.offset)==null?void 0:i.placement)&&(o=a.arrow)!=null&&o.alignmentOffset?{}:{x:s+l.x,y:n+l.y,data:{...l,placement:r}}}}},o1=function(t){return t===void 0&&(t={}),{name:"shift",options:t,async fn(e){let{x:i,y:o,placement:s,platform:n}=e,{mainAxis:r=!0,crossAxis:a=!1,limiter:l={fn:w=>{let{x:k,y:T}=w;return{x:k,y:T}}},...c}=Ni(t,e),u=await n.detectOverflow(e,c),d=Te(s),p=pl(d),m=e[p],b=e[d],y=(w,k)=>$s(k+u[w==="y"?"top":"left"],k,k-u[w==="y"?"bottom":"right"]);r&&(m=y(p,m)),a&&(b=y(d,b));let x=l.fn({...e,[p]:m,[d]:b});return{...x,data:{x:x.x-i,y:x.y-o,enabled:{[p]:r,[d]:a}}}}}};var s1=function(t){return t===void 0&&(t={}),{name:"size",options:t,async fn(e){let{placement:i,rects:o,platform:s,elements:n}=e,{apply:r=()=>{},...a}=Ni(t,e),l=await s.detectOverflow(e,a),c=Li(i),u=Ii(i),d=Te(i)==="y",{width:p,height:m}=o.floating,b,y;d?(b=c,y=u===(await(s.isRTL==null?void 0:s.isRTL(n.floating))?"start":"end")?"left":"right"):(y=c,b=u==="end"?"top":"bottom");let x=m-l.top-l.bottom,w=p-l.left-l.right,k=ei(m-l[b],x),T=ei(p-l[y],w),A=e.middlewareData.shift,S=!A,E=k,L=T;A!=null&&A.enabled.x&&(L=w),A!=null&&A.enabled.y&&(E=x),S&&!u&&(d?L=p-2*Re(l.left,l.right):E=m-2*Re(l.top,l.bottom)),await r({...e,availableWidth:L,availableHeight:E});let I=await s.getDimensions(n.floating);return p!==I.width||m!==I.height?{reset:{rects:!0}}:{}}}};function Vn(){return typeof window<"u"}function $o(t){return r1(t)?(t.nodeName||"").toLowerCase():"#document"}function Kt(t){var e;return(t==null||(e=t.ownerDocument)==null?void 0:e.defaultView)||window}function Ce(t){var e;return(e=(r1(t)?t.ownerDocument:t.document)||window.document)==null?void 0:e.documentElement}function r1(t){return Vn()?t instanceof Node||t instanceof Kt(t).Node:!1}function se(t){return Vn()?t instanceof Element||t instanceof Kt(t).Element:!1}function oi(t){return Vn()?t instanceof HTMLElement||t instanceof Kt(t).HTMLElement:!1}function n1(t){return!Vn()||typeof ShadowRoot>"u"?!1:t instanceof ShadowRoot||t instanceof Kt(t).ShadowRoot}function ks(t){let{overflow:e,overflowX:i,overflowY:o,display:s}=me(t);return/auto|scroll|overlay|hidden|clip/.test(e+o+i)&&s!=="inline"&&s!=="contents"}function a1(t){return/^(table|td|th)$/.test($o(t))}var fl=[":popover-open",":modal"];function xs(t){if(typeof t.matches!="function")return!1;for(let e=0;e<fl.length;)try{if(t.matches(fl[e]))return!0;e++}catch{fl.splice(e,1)}return!1}var VL=/transform|translate|scale|rotate|perspective|filter/,UL=/paint|layout|strict|content/,Di=t=>!!t&&t!=="none",ml;function wo(t){let e=se(t)?me(t):t;return Di(e.transform)||Di(e.translate)||Di(e.scale)||Di(e.rotate)||Di(e.perspective)||!Un()&&(Di(e.backdropFilter)||Di(e.filter))||VL.test(e.willChange||"")||UL.test(e.contain||"")}function l1(t){let e=wi(t);for(;oi(e)&&!Fi(e);){if(wo(e))return e;if(xs(e))return null;e=wi(e)}return null}function Un(){return ml==null&&(ml=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),ml}function Fi(t){return/^(html|body|#document)$/.test($o(t))}function me(t){return Kt(t).getComputedStyle(t)}function Kn(t){return se(t)?{scrollLeft:t.scrollLeft,scrollTop:t.scrollTop}:{scrollLeft:t.scrollX,scrollTop:t.scrollY}}function wi(t){if($o(t)==="html")return t;let e=t.assignedSlot||t.parentNode||n1(t)&&t.host||Ce(t);return n1(e)?e.host:e}function c1(t){let e=wi(t);return Fi(e)?(t.ownerDocument||t).body||Ce(t):oi(e)&&ks(e)?e:c1(e)}function ji(t,e,i){var o;e===void 0&&(e=[]),i===void 0&&(i=!0);let s=c1(t),n=s===((o=t.ownerDocument)==null?void 0:o.body)||s===Ce(t),r=Kt(s);if(n){let a=Gn(r);return e.concat(r,r.visualViewport||[],s&&ks(s)?s:[],a&&i?ji(a):[])}else return e.concat(s,ji(s,[],i))}function Gn(t){return t.parent&&Object.getPrototypeOf(t.parent)?t.frameElement:null}function p1(t){let e=me(t),i=parseFloat(e.width)||0,o=parseFloat(e.height)||0,s=oi(t),n=s?t.offsetWidth:i,r=s?t.offsetHeight:o,a=vs(i)!==n||vs(o)!==r;return a&&(i=n,o=r),{width:i,height:o,$:a}}function bl(t){return se(t)?t:t.contextElement}function _s(t){let e=bl(t);if(!oi(e))return ii(1);let i=e.getBoundingClientRect(),{width:o,height:s,$:n}=p1(e),r=(n?vs(i.width):i.width)/o,a=(n?vs(i.height):i.height)/s;return{x:r&&Number.isFinite(r)?r:1,y:a&&Number.isFinite(a)?a:1}}var KL=ii(0);function h1(t){let e=Kt(t);return!Un()||!e.visualViewport?KL:{x:e.visualViewport.offsetLeft,y:e.visualViewport.offsetTop}}function GL(t,e,i){return e===void 0&&(e=!1),!!i&&e&&i===Kt(t)}function Ss(t,e,i,o){e===void 0&&(e=!1),i===void 0&&(i=!1);let s=t.getBoundingClientRect(),n=bl(t),r=e&&(!o||se(o))?_s(o||t):ii(1),a=GL(n,i,o)?h1(n):ii(0),l=(s.left+a.x)/r.x,c=(s.top+a.y)/r.y,u=s.width/r.x,d=s.height/r.y;if(n&&o){let p=Kt(n),m=se(o)?Kt(o):o,b=p,y=Gn(b);for(;y&&m!==b;){let x=_s(y),w=y.getBoundingClientRect(),k=me(y),T=w.left+(y.clientLeft+parseFloat(k.paddingLeft))*x.x,A=w.top+(y.clientTop+parseFloat(k.paddingTop))*x.y;l*=x.x,c*=x.y,u*=x.x,d*=x.y,l+=T,c+=A,b=Kt(y),y=Gn(b)}}return Ri({width:u,height:d,x:l,y:c})}function Zn(t){return t.currentCSSZoom||1}function Yn(t,e){return e===void 0&&(e=t.getBoundingClientRect()),e.left+t.scrollLeft}function f1(t,e){let i=t.getBoundingClientRect(),o=i.left+e.scrollLeft-Yn(t,i),s=i.top+e.scrollTop;return{x:o,y:s}}function ZL(t){let{elements:e,rect:i,offsetParent:o,strategy:s}=t,n=s==="fixed",r=Ce(o);if(o===r)return i;let a={scrollLeft:0,scrollTop:0},l=ii(1),c=0,u=0,d=oi(o);if((d||!n)&&(($o(o)!=="body"||ks(r))&&(a=Kn(o)),d)){let m=Ss(o);l=_s(o),c=m.x+o.clientLeft*l.x,u=m.y+o.clientTop*l.y}let p=!d&&!n?f1(r,a):ii(0);return!se(o)&&e&&(l=ii(Zn(e.floating))),{width:i.width*l.x,height:i.height*l.y,x:i.x*l.x-a.scrollLeft*(d?l.x:1)+c+p.x,y:i.y*l.y-a.scrollTop*(d?l.y:1)+u+p.y}}function YL(t){return t.getClientRects?Array.from(t.getClientRects()):[]}function JL(t){let e=Kn(t),i=t.ownerDocument.body||t,o=Re(t.scrollWidth,t.clientWidth,i.scrollWidth,i.clientWidth),s=Re(t.scrollHeight,t.clientHeight,i.scrollHeight,i.clientHeight),n=-e.scrollLeft+Yn(t),r=-e.scrollTop;return me(i).direction==="rtl"&&(n+=Re(t.clientWidth,i.clientWidth)-o),{width:o,height:s,x:n,y:r}}var XL=25;function QL(t,e,i){i===void 0&&(i="viewport");let o=i==="layoutViewport",s=Kt(t),n=Ce(t),r=s.visualViewport,a=n.clientWidth,l=n.clientHeight,c=0,u=0;if(r){let b=!Un()||e==="fixed";o?b||(c=-r.offsetLeft,u=-r.offsetTop):(a=r.width,l=r.height,b&&(c=r.offsetLeft,u=r.offsetTop))}let d=n.getBoundingClientRect(),p=Yn(n,d),m=s.document.compatMode==="BackCompat"?a-n.clientWidth:n.clientWidth-n.offsetWidth*Zn(n);if(p<=0&&m>0&&m/Zn(n.ownerDocument.body||n)<=XL){let b=me(n).scrollbarGutter;b&&b!=="auto"&&(a-=m)}return{width:a,height:l,x:c,y:u}}function tI(t,e){let i=Ss(t,!0,e==="fixed"),o=i.top+t.clientTop,s=i.left+t.clientLeft,n=_s(t),r=t.clientWidth*n.x,a=t.clientHeight*n.y,l=s*n.x,c=o*n.y;return{width:r,height:a,x:l,y:c}}function d1(t,e,i){let o;if(e==="viewport"||e==="layoutViewport")o=QL(t,i,e);else if(e==="document")o=JL(Ce(t));else if(se(e))o=tI(e,i);else{let s=h1(t);o={x:e.x-s.x,y:e.y-s.y,width:e.width,height:e.height}}return Ri(o)}function eI(t,e){let i=e.get(t);if(i)return i;let o=ji(t,[],!1).filter(a=>se(a)&&!Fi(a)),s=null,n=me(t).position==="fixed",r=n?wi(t):t;for(;se(r)&&!Fi(r);){let a=me(r),l=wo(r),c=s?s.position:n?"fixed":"";if(!l&&(c==="fixed"||c==="absolute"&&a.position==="static")?o=o.filter(d=>d!==r):s=a,xs(r)){let d=ji(r,[],!1);o=o.filter(p=>!d.includes(p));break}r=wi(r)}return e.set(t,o),o}function iI(t){let{element:e,boundary:i,rootBoundary:o,strategy:s}=t,r=[...i==="clippingAncestors"?xs(e)?[]:eI(e,this._c):[].concat(i),o],a=d1(e,r[0],s),l=a.top,c=a.right,u=a.bottom,d=a.left;for(let p=1;p<r.length;p++){let m=d1(e,r[p],s);l=Re(m.top,l),c=ei(m.right,c),u=ei(m.bottom,u),d=Re(m.left,d)}return{width:c-d,height:u-l,x:d,y:l}}function oI(t){let{width:e,height:i}=p1(t);return{width:e,height:i}}function sI(t,e,i,o){let s=oi(e),n=Ce(e),r=i==="fixed",a=Ss(t,!0,r,e),l={scrollLeft:0,scrollTop:0},c=0,u=0;if((s||!r)&&(($o(e)!=="body"||ks(n))&&(l=Kn(e)),s)){let m=Ss(e,!0,r,e);c=m.x+e.clientLeft,u=m.y+e.clientTop}s||(c=Yn(n));let d=!s&&!r?f1(n,l):ii(0),p=se(e)?1:Zn(o);return{x:(a.left+l.scrollLeft-c-d.x)/p,y:(a.top+l.scrollTop-u-d.y)/p,width:a.width/p,height:a.height/p}}function gl(t){return me(t).position==="static"}function u1(t,e){if(!oi(t)||me(t).position==="fixed")return null;if(e)return e(t);let i=t.offsetParent;return Ce(t)===i&&(i=i.ownerDocument.body),i}function m1(t,e){let i=Kt(t);if(xs(t))return i;if(!oi(t)){let s=wi(t);for(;s&&!Fi(s);){if(se(s)&&!gl(s))return s;s=wi(s)}return i}let o=u1(t,e);for(;o&&a1(o)&&gl(o);)o=u1(o,e);return o&&Fi(o)&&gl(o)&&!wo(o)?i:o||l1(t)||i}var nI=async function(t){let e=this.getOffsetParent||m1,i=this.getDimensions,o=await i(t.floating);return{reference:sI(t.reference,await e(t.floating),t.strategy,t.floating),floating:{x:0,y:0,width:o.width,height:o.height}}};function rI(t){return me(t).direction==="rtl"}var Es={convertOffsetParentRelativeRectToViewportRelativeRect:ZL,getDocumentElement:Ce,getClippingRect:iI,getOffsetParent:m1,getElementRects:nI,getClientRects:YL,getDimensions:oI,getScale:_s,isElement:se,isRTL:rI};function g1(t,e){return t.x===e.x&&t.y===e.y&&t.width===e.width&&t.height===e.height}function aI(t,e,i){let o=null,s,n=Ce(t);function r(){var u;clearTimeout(s),(u=o)==null||u.disconnect(),o=null}function a(u,d){u===void 0&&(u=!1),d===void 0&&(d=1),r();let p=t.getBoundingClientRect(),{left:m,top:b,width:y,height:x}=p;if(u||e(),!y||!x)return;let w=ys(b),k=ys(n.clientWidth-(m+y)),T=ys(n.clientHeight-(b+x)),A=ys(m),E={rootMargin:-w+"px "+-k+"px "+-T+"px "+-A+"px",threshold:$s(0,d,1)||1},L=!0;function I(C){let R=C[0].intersectionRatio;if(!g1(p,t.getBoundingClientRect()))return a();if(R!==d){if(!L)return a();R?a(!1,R):s=setTimeout(()=>{a(!1,1e-7)},1e3)}L=!1}try{o=new IntersectionObserver(I,{...E,root:n.ownerDocument})}catch{o=new IntersectionObserver(I,E)}o.observe(t)}let l=Kt(t),c=()=>a(i);return l.addEventListener("resize",c),a(!0),()=>{l.removeEventListener("resize",c),r()}}function b1(t,e,i,o){o===void 0&&(o={});let{ancestorScroll:s=!0,ancestorResize:n=!0,elementResize:r=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=o,c=bl(t),u=s||n?[...c?ji(c):[],...e?ji(e):[]]:[];u.forEach(S=>{s&&S.addEventListener("scroll",i),n&&S.addEventListener("resize",i)});let d=c&&a?aI(c,i,n):null,p=-1,m=null,b=-1,y=-1,x=!1;r&&(m=new ResizeObserver(S=>{let E=!1,L=!1;S.forEach(I=>{let{target:C,contentRect:R}=I;if(C!==e){E=!0,L=!0;return}x&&(x=!1,E=!0);let{width:D,height:nt}=R;(D!==b||nt!==y)&&(E=!0),b=D,y=nt}),E&&(m&&e&&(m.unobserve(e),cancelAnimationFrame(p),p=requestAnimationFrame(()=>{var I;(I=m)==null||I.observe(e)}),x=L),i())}),c&&!l&&m.observe(c),e&&m.observe(e));let w,k=null,T=!1;l&&A();function A(){let S=Ss(t);k&&!g1(k,S)&&i(),k=S,T||(w=requestAnimationFrame(A))}return i(),()=>{var S;u.forEach(E=>{s&&E.removeEventListener("scroll",i),n&&E.removeEventListener("resize",i)}),d?.(),(S=m)==null||S.disconnect(),m=null,l&&(T=!0,cancelAnimationFrame(w))}}var v1=i1;var y1=o1,$1=e1,vl=s1;var w1=t1;var k1=(t,e,i)=>{let o=new Map,s=i??{},n={...Es,...s.platform,_c:o};return Qx(t,e,{...s,platform:n})};O();function x1(t){return lI(t)}function yl(t){return t.assignedSlot?t.assignedSlot:t.parentNode instanceof ShadowRoot?t.parentNode.host:t.parentNode}function lI(t){for(let e=t;e;e=yl(e))if(e instanceof Element&&getComputedStyle(e).display==="none")return null;for(let e=yl(t);e;e=yl(e)){if(!(e instanceof Element))continue;let i=getComputedStyle(e);if(i.display!=="contents"&&(i.position!=="static"||wo(i)||e.tagName==="BODY"))return e}return null}function cI(t){return t!==null&&typeof t=="object"&&"getBoundingClientRect"in t&&("contextElement"in t?t.contextElement instanceof Element:!0)}var it=class extends V{constructor(){super(...arguments),this.localize=new ft(this),this.active=!1,this.placement="top",this.strategy="absolute",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl){let t=this.anchorEl.getBoundingClientRect(),e=this.popup.getBoundingClientRect(),i=this.placement.includes("top")||this.placement.includes("bottom"),o=0,s=0,n=0,r=0,a=0,l=0,c=0,u=0;i?t.top<e.top?(o=t.left,s=t.bottom,n=t.right,r=t.bottom,a=e.left,l=e.top,c=e.right,u=e.top):(o=e.left,s=e.bottom,n=e.right,r=e.bottom,a=t.left,l=t.top,c=t.right,u=t.top):t.left<e.left?(o=t.right,s=t.top,n=e.left,r=e.top,a=t.right,l=t.bottom,c=e.left,u=e.bottom):(o=e.right,s=e.top,n=t.left,r=t.top,a=e.right,l=e.bottom,c=t.left,u=t.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${o}px`),this.style.setProperty("--hover-bridge-top-left-y",`${s}px`),this.style.setProperty("--hover-bridge-top-right-x",`${n}px`),this.style.setProperty("--hover-bridge-top-right-y",`${r}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${a}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${c}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${u}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(t){super.updated(t),t.has("active")&&(this.active?this.start():this.stop()),t.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){let t=this.getRootNode();this.anchorEl=t.getElementById(this.anchor)}else this.anchor instanceof Element||cI(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.active&&this.start()}start(){!this.anchorEl||!this.active||(this.cleanup=b1(this.anchorEl,this.popup,()=>{this.reposition()}))}async stop(){return new Promise(t=>{this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>t())):t()})}reposition(){if(!this.active||!this.anchorEl)return;let t=[v1({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?t.push(vl({apply:({rects:i})=>{let o=this.sync==="width"||this.sync==="both",s=this.sync==="height"||this.sync==="both";this.popup.style.width=o?`${i.reference.width}px`:"",this.popup.style.height=s?`${i.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height=""),this.flip&&t.push($1({boundary:this.flipBoundary,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&t.push(y1({boundary:this.shiftBoundary,padding:this.shiftPadding})),this.autoSize?t.push(vl({boundary:this.autoSizeBoundary,padding:this.autoSizePadding,apply:({availableWidth:i,availableHeight:o})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${o}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${i}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&t.push(w1({element:this.arrowEl,padding:this.arrowPadding}));let e=this.strategy==="absolute"?i=>Es.getOffsetParent(i,x1):Es.getOffsetParent;k1(this.anchorEl,this.popup,{placement:this.placement,middleware:t,strategy:this.strategy,platform:yi(Ut({},Es),{getOffsetParent:e})}).then(({x:i,y:o,middlewareData:s,placement:n})=>{let r=this.localize.dir()==="rtl",a={top:"bottom",right:"left",bottom:"top",left:"right"}[n.split("-")[0]];if(this.setAttribute("data-current-placement",n),Object.assign(this.popup.style,{left:`${i}px`,top:`${o}px`}),this.arrow){let l=s.arrow.x,c=s.arrow.y,u="",d="",p="",m="";if(this.arrowPlacement==="start"){let b=typeof l=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",d=r?b:"",m=r?"":b}else if(this.arrowPlacement==="end"){let b=typeof l=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";d=r?"":b,m=r?b:"",p=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(m=typeof l=="number"?"calc(50% - var(--arrow-size-diagonal))":"",u=typeof c=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(m=typeof l=="number"?`${l}px`:"",u=typeof c=="number"?`${c}px`:"");Object.assign(this.arrowEl.style,{top:u,right:d,bottom:p,left:m,[a]:"calc(var(--arrow-size-diagonal) * -1)"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.emit("sl-reposition")}render(){return v`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${J({"popup-hover-bridge":!0,"popup-hover-bridge--visible":this.hoverBridge&&this.active})}
      ></span>

      <div
        part="popup"
        class=${J({popup:!0,"popup--active":this.active,"popup--fixed":this.strategy==="fixed","popup--has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?v`<div part="arrow" class="popup__arrow" role="presentation"></div>`:""}
      </div>
    `}};it.styles=[Z,Kx];g([W(".popup")],it.prototype,"popup",2);g([W(".popup__arrow")],it.prototype,"arrowEl",2);g([$()],it.prototype,"anchor",2);g([$({type:Boolean,reflect:!0})],it.prototype,"active",2);g([$({reflect:!0})],it.prototype,"placement",2);g([$({reflect:!0})],it.prototype,"strategy",2);g([$({type:Number})],it.prototype,"distance",2);g([$({type:Number})],it.prototype,"skidding",2);g([$({type:Boolean})],it.prototype,"arrow",2);g([$({attribute:"arrow-placement"})],it.prototype,"arrowPlacement",2);g([$({attribute:"arrow-padding",type:Number})],it.prototype,"arrowPadding",2);g([$({type:Boolean})],it.prototype,"flip",2);g([$({attribute:"flip-fallback-placements",converter:{fromAttribute:t=>t.split(" ").map(e=>e.trim()).filter(e=>e!==""),toAttribute:t=>t.join(" ")}})],it.prototype,"flipFallbackPlacements",2);g([$({attribute:"flip-fallback-strategy"})],it.prototype,"flipFallbackStrategy",2);g([$({type:Object})],it.prototype,"flipBoundary",2);g([$({attribute:"flip-padding",type:Number})],it.prototype,"flipPadding",2);g([$({type:Boolean})],it.prototype,"shift",2);g([$({type:Object})],it.prototype,"shiftBoundary",2);g([$({attribute:"shift-padding",type:Number})],it.prototype,"shiftPadding",2);g([$({attribute:"auto-size"})],it.prototype,"autoSize",2);g([$()],it.prototype,"sync",2);g([$({type:Object})],it.prototype,"autoSizeBoundary",2);g([$({attribute:"auto-size-padding",type:Number})],it.prototype,"autoSizePadding",2);g([$({attribute:"hover-bridge",type:Boolean})],it.prototype,"hoverBridge",2);var S1=new Map,dI=new WeakMap;function uI(t){return t??{keyframes:[],options:{duration:0}}}function _1(t,e){return e.toLowerCase()==="rtl"?{keyframes:t.rtlKeyframes||t.keyframes,options:t.options}:t}function Gt(t,e){S1.set(t,uI(e))}function Zt(t,e,i){let o=dI.get(t);if(o?.[e])return _1(o[e],i.dir);let s=S1.get(e);return s?_1(s,i.dir):{keyframes:[],options:{duration:0}}}function ge(t,e){return new Promise(i=>{function o(s){s.target===t&&(t.removeEventListener(e,o),i())}t.addEventListener(e,o)})}function Yt(t,e,i){return new Promise(o=>{if(i?.duration===1/0)throw new Error("Promise-based animations must be finite.");let s=t.animate(e,yi(Ut({},i),{duration:pI()?0:i.duration}));s.addEventListener("cancel",o,{once:!0}),s.addEventListener("finish",o,{once:!0})})}function $l(t){return t=t.toString().toLowerCase(),t.indexOf("ms")>-1?parseFloat(t):t.indexOf("s")>-1?parseFloat(t)*1e3:parseFloat(t)}function pI(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}function te(t){return Promise.all(t.getAnimations().map(e=>new Promise(i=>{e.cancel(),requestAnimationFrame(i)})))}O();var mt=class extends V{constructor(){super(),this.localize=new ft(this),this.content="",this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.trigger="hover focus",this.hoist=!1,this.handleBlur=()=>{this.hasTrigger("focus")&&this.hide()},this.handleClick=()=>{this.hasTrigger("click")&&(this.open?this.hide():this.show())},this.handleFocus=()=>{this.hasTrigger("focus")&&this.show()},this.handleDocumentKeyDown=t=>{t.key==="Escape"&&(t.stopPropagation(),this.hide())},this.handleMouseOver=()=>{if(this.hasTrigger("hover")){let t=$l(getComputedStyle(this).getPropertyValue("--show-delay"));clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),t)}},this.handleMouseOut=()=>{if(this.hasTrigger("hover")){let t=$l(getComputedStyle(this).getPropertyValue("--hide-delay"));clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.hide(),t)}},this.addEventListener("blur",this.handleBlur,!0),this.addEventListener("focus",this.handleFocus,!0),this.addEventListener("click",this.handleClick),this.addEventListener("mouseover",this.handleMouseOver),this.addEventListener("mouseout",this.handleMouseOut)}disconnectedCallback(){var t;super.disconnectedCallback(),(t=this.closeWatcher)==null||t.destroy(),document.removeEventListener("keydown",this.handleDocumentKeyDown)}firstUpdated(){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition())}hasTrigger(t){return this.trigger.split(" ").includes(t)}async handleOpenChange(){var t,e;if(this.open){if(this.disabled)return;this.emit("sl-show"),"CloseWatcher"in window?((t=this.closeWatcher)==null||t.destroy(),this.closeWatcher=new CloseWatcher,this.closeWatcher.onclose=()=>{this.hide()}):document.addEventListener("keydown",this.handleDocumentKeyDown),await te(this.body),this.body.hidden=!1,this.popup.active=!0;let{keyframes:i,options:o}=Zt(this,"tooltip.show",{dir:this.localize.dir()});await Yt(this.popup.popup,i,o),this.popup.reposition(),this.emit("sl-after-show")}else{this.emit("sl-hide"),(e=this.closeWatcher)==null||e.destroy(),document.removeEventListener("keydown",this.handleDocumentKeyDown),await te(this.body);let{keyframes:i,options:o}=Zt(this,"tooltip.hide",{dir:this.localize.dir()});await Yt(this.popup.popup,i,o),this.popup.active=!1,this.body.hidden=!0,this.emit("sl-after-hide")}}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!this.open)return this.open=!0,ge(this,"sl-after-show")}async hide(){if(this.open)return this.open=!1,ge(this,"sl-after-hide")}render(){return v`
      <sl-popup
        part="base"
        exportparts="
          popup:base__popup,
          arrow:base__arrow
        "
        class=${J({tooltip:!0,"tooltip--open":this.open})}
        placement=${this.placement}
        distance=${this.distance}
        skidding=${this.skidding}
        strategy=${this.hoist?"fixed":"absolute"}
        flip
        shift
        arrow
        hover-bridge
      >
        ${""}
        <slot slot="anchor" aria-describedby="tooltip"></slot>

        ${""}
        <div part="body" id="tooltip" class="tooltip__body" role="tooltip" aria-live=${this.open?"polite":"off"}>
          <slot name="content">${this.content}</slot>
        </div>
      </sl-popup>
    `}};mt.styles=[Z,Ux];mt.dependencies={"sl-popup":it};g([W("slot:not([name])")],mt.prototype,"defaultSlot",2);g([W(".tooltip__body")],mt.prototype,"body",2);g([W("sl-popup")],mt.prototype,"popup",2);g([$()],mt.prototype,"content",2);g([$()],mt.prototype,"placement",2);g([$({type:Boolean,reflect:!0})],mt.prototype,"disabled",2);g([$({type:Number})],mt.prototype,"distance",2);g([$({type:Boolean,reflect:!0})],mt.prototype,"open",2);g([$({type:Number})],mt.prototype,"skidding",2);g([$()],mt.prototype,"trigger",2);g([$({type:Boolean})],mt.prototype,"hoist",2);g([K("open",{waitUntilFirstUpdate:!0})],mt.prototype,"handleOpenChange",1);g([K(["content","distance","hoist","placement","skidding"])],mt.prototype,"handleOptionsChange",1);g([K("disabled")],mt.prototype,"handleDisabledChange",1);Gt("tooltip.show",{keyframes:[{opacity:0,scale:.8},{opacity:1,scale:1}],options:{duration:150,easing:"ease"}});Gt("tooltip.hide",{keyframes:[{opacity:1,scale:1},{opacity:0,scale:.8}],options:{duration:150,easing:"ease"}});O();var E1=P`
  :host {
    display: inline-block;
  }

  .button-group {
    display: flex;
    flex-wrap: nowrap;
  }
`;O();var si=class extends V{constructor(){super(...arguments),this.disableRole=!1,this.label=""}handleFocus(t){let e=As(t.target);e?.toggleAttribute("data-sl-button-group__button--focus",!0)}handleBlur(t){let e=As(t.target);e?.toggleAttribute("data-sl-button-group__button--focus",!1)}handleMouseOver(t){let e=As(t.target);e?.toggleAttribute("data-sl-button-group__button--hover",!0)}handleMouseOut(t){let e=As(t.target);e?.toggleAttribute("data-sl-button-group__button--hover",!1)}handleSlotChange(){let t=[...this.defaultSlot.assignedElements({flatten:!0})];t.forEach(e=>{let i=t.indexOf(e),o=As(e);o&&(o.toggleAttribute("data-sl-button-group__button",!0),o.toggleAttribute("data-sl-button-group__button--first",i===0),o.toggleAttribute("data-sl-button-group__button--inner",i>0&&i<t.length-1),o.toggleAttribute("data-sl-button-group__button--last",i===t.length-1),o.toggleAttribute("data-sl-button-group__button--radio",o.tagName.toLowerCase()==="sl-radio-button"))})}render(){return v`
      <div
        part="base"
        class="button-group"
        role="${this.disableRole?"presentation":"group"}"
        aria-label=${this.label}
        @focusout=${this.handleBlur}
        @focusin=${this.handleFocus}
        @mouseover=${this.handleMouseOver}
        @mouseout=${this.handleMouseOut}
      >
        <slot @slotchange=${this.handleSlotChange}></slot>
      </div>
    `}};si.styles=[Z,E1];g([W("slot")],si.prototype,"defaultSlot",2);g([B()],si.prototype,"disableRole",2);g([$()],si.prototype,"label",2);function As(t){var e;let i="sl-button, sl-radio-button";return(e=t.closest(i))!=null?e:t.querySelector(i)}var Jn=t=>{var e;let{activeElement:i}=document;i&&t.contains(i)&&((e=document.activeElement)==null||e.blur())};O();var A1=P`
  :host {
    display: inline-block;
    color: var(--sl-color-neutral-600);
  }

  .icon-button {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    background: none;
    border: none;
    border-radius: var(--sl-border-radius-medium);
    font-size: inherit;
    color: inherit;
    padding: var(--sl-spacing-x-small);
    cursor: pointer;
    transition: var(--sl-transition-x-fast) color;
    -webkit-appearance: none;
  }

  .icon-button:hover:not(.icon-button--disabled),
  .icon-button:focus-visible:not(.icon-button--disabled) {
    color: var(--sl-color-primary-600);
  }

  .icon-button:active:not(.icon-button--disabled) {
    color: var(--sl-color-primary-700);
  }

  .icon-button:focus {
    outline: none;
  }

  .icon-button--disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .icon-button:focus-visible {
    outline: var(--sl-focus-ring);
    outline-offset: var(--sl-focus-ring-offset);
  }

  .icon-button__icon {
    pointer-events: none;
  }
`;var gt=class extends V{constructor(){super(...arguments),this.hasFocus=!1,this.label="",this.disabled=!1}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleClick(t){this.disabled&&(t.preventDefault(),t.stopPropagation())}click(){this.button.click()}focus(t){this.button.focus(t)}blur(){this.button.blur()}render(){let t=!!this.href,e=t?bo`a`:bo`button`;return vo`
      <${e}
        part="base"
        class=${J({"icon-button":!0,"icon-button--disabled":!t&&this.disabled,"icon-button--focused":this.hasFocus})}
        ?disabled=${q(t?void 0:this.disabled)}
        type=${q(t?void 0:"button")}
        href=${q(t?this.href:void 0)}
        target=${q(t?this.target:void 0)}
        download=${q(t?this.download:void 0)}
        rel=${q(t&&this.target?"noreferrer noopener":void 0)}
        role=${q(t?void 0:"button")}
        aria-disabled=${this.disabled?"true":"false"}
        aria-label="${this.label}"
        tabindex=${this.disabled?"-1":"0"}
        @blur=${this.handleBlur}
        @focus=${this.handleFocus}
        @click=${this.handleClick}
      >
        <sl-icon
          class="icon-button__icon"
          name=${q(this.name)}
          library=${q(this.library)}
          src=${q(this.src)}
          aria-hidden="true"
        ></sl-icon>
      </${e}>
    `}};gt.styles=[Z,A1];gt.dependencies={"sl-icon":rt};g([W(".icon-button")],gt.prototype,"button",2);g([B()],gt.prototype,"hasFocus",2);g([$()],gt.prototype,"name",2);g([$()],gt.prototype,"library",2);g([$()],gt.prototype,"src",2);g([$()],gt.prototype,"href",2);g([$()],gt.prototype,"target",2);g([$()],gt.prototype,"download",2);g([$()],gt.prototype,"label",2);g([$({type:Boolean,reflect:!0})],gt.prototype,"disabled",2);O();var T1=P`
  :host {
    display: contents;

    /* For better DX, we'll reset the margin here so the base part can inherit it */
    margin: 0;
  }

  .alert {
    position: relative;
    display: flex;
    align-items: stretch;
    background-color: var(--sl-panel-background-color);
    border: solid var(--sl-panel-border-width) var(--sl-panel-border-color);
    border-top-width: calc(var(--sl-panel-border-width) * 3);
    border-radius: var(--sl-border-radius-medium);
    font-family: var(--sl-font-sans);
    font-size: var(--sl-font-size-small);
    font-weight: var(--sl-font-weight-normal);
    line-height: 1.6;
    color: var(--sl-color-neutral-700);
    margin: inherit;
    overflow: hidden;
  }

  .alert:not(.alert--has-icon) .alert__icon,
  .alert:not(.alert--closable) .alert__close-button {
    display: none;
  }

  .alert__icon {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    font-size: var(--sl-font-size-large);
    padding-inline-start: var(--sl-spacing-large);
  }

  .alert--has-countdown {
    border-bottom: none;
  }

  .alert--primary {
    border-top-color: var(--sl-color-primary-600);
  }

  .alert--primary .alert__icon {
    color: var(--sl-color-primary-600);
  }

  .alert--success {
    border-top-color: var(--sl-color-success-600);
  }

  .alert--success .alert__icon {
    color: var(--sl-color-success-600);
  }

  .alert--neutral {
    border-top-color: var(--sl-color-neutral-600);
  }

  .alert--neutral .alert__icon {
    color: var(--sl-color-neutral-600);
  }

  .alert--warning {
    border-top-color: var(--sl-color-warning-600);
  }

  .alert--warning .alert__icon {
    color: var(--sl-color-warning-600);
  }

  .alert--danger {
    border-top-color: var(--sl-color-danger-600);
  }

  .alert--danger .alert__icon {
    color: var(--sl-color-danger-600);
  }

  .alert__message {
    flex: 1 1 auto;
    display: block;
    padding: var(--sl-spacing-large);
    overflow: hidden;
  }

  .alert__close-button {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    font-size: var(--sl-font-size-medium);
    margin-inline-end: var(--sl-spacing-medium);
    align-self: center;
  }

  .alert__countdown {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: calc(var(--sl-panel-border-width) * 3);
    background-color: var(--sl-panel-border-color);
    display: flex;
  }

  .alert__countdown--ltr {
    justify-content: flex-end;
  }

  .alert__countdown .alert__countdown-elapsed {
    height: 100%;
    width: 0;
  }

  .alert--primary .alert__countdown-elapsed {
    background-color: var(--sl-color-primary-600);
  }

  .alert--success .alert__countdown-elapsed {
    background-color: var(--sl-color-success-600);
  }

  .alert--neutral .alert__countdown-elapsed {
    background-color: var(--sl-color-neutral-600);
  }

  .alert--warning .alert__countdown-elapsed {
    background-color: var(--sl-color-warning-600);
  }

  .alert--danger .alert__countdown-elapsed {
    background-color: var(--sl-color-danger-600);
  }

  .alert__timer {
    display: none;
  }
`;O();var ne=class Bi extends V{constructor(){super(...arguments),this.hasSlotController=new Qt(this,"icon","suffix"),this.localize=new ft(this),this.open=!1,this.closable=!1,this.variant="primary",this.duration=1/0,this.remainingTime=this.duration}static get toastStack(){return this.currentToastStack||(this.currentToastStack=Object.assign(document.createElement("div"),{className:"sl-toast-stack"})),this.currentToastStack}firstUpdated(){this.base.hidden=!this.open}restartAutoHide(){this.handleCountdownChange(),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval),this.open&&this.duration<1/0&&(this.autoHideTimeout=window.setTimeout(()=>this.hide(),this.duration),this.remainingTime=this.duration,this.remainingTimeInterval=window.setInterval(()=>{this.remainingTime-=100},100))}pauseAutoHide(){var e;(e=this.countdownAnimation)==null||e.pause(),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval)}resumeAutoHide(){var e;this.duration<1/0&&(this.autoHideTimeout=window.setTimeout(()=>this.hide(),this.remainingTime),this.remainingTimeInterval=window.setInterval(()=>{this.remainingTime-=100},100),(e=this.countdownAnimation)==null||e.play())}handleCountdownChange(){if(this.open&&this.duration<1/0&&this.countdown){let{countdownElement:e}=this,i="100%",o="0";this.countdownAnimation=e.animate([{width:i},{width:o}],{duration:this.duration,easing:"linear"})}}handleCloseClick(){this.hide()}async handleOpenChange(){if(this.open){this.emit("sl-show"),this.duration<1/0&&this.restartAutoHide(),await te(this.base),this.base.hidden=!1;let{keyframes:e,options:i}=Zt(this,"alert.show",{dir:this.localize.dir()});await Yt(this.base,e,i),this.emit("sl-after-show")}else{Jn(this),this.emit("sl-hide"),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval),await te(this.base);let{keyframes:e,options:i}=Zt(this,"alert.hide",{dir:this.localize.dir()});await Yt(this.base,e,i),this.base.hidden=!0,this.emit("sl-after-hide")}}handleDurationChange(){this.restartAutoHide()}async show(){if(!this.open)return this.open=!0,ge(this,"sl-after-show")}async hide(){if(this.open)return this.open=!1,ge(this,"sl-after-hide")}async toast(){return new Promise(e=>{this.handleCountdownChange(),Bi.toastStack.parentElement===null&&document.body.append(Bi.toastStack),Bi.toastStack.appendChild(this),requestAnimationFrame(()=>{this.clientWidth,this.show()}),this.addEventListener("sl-after-hide",()=>{Bi.toastStack.removeChild(this),e(),Bi.toastStack.querySelector("sl-alert")===null&&Bi.toastStack.remove()},{once:!0})})}render(){return v`
      <div
        part="base"
        class=${J({alert:!0,"alert--open":this.open,"alert--closable":this.closable,"alert--has-countdown":!!this.countdown,"alert--has-icon":this.hasSlotController.test("icon"),"alert--primary":this.variant==="primary","alert--success":this.variant==="success","alert--neutral":this.variant==="neutral","alert--warning":this.variant==="warning","alert--danger":this.variant==="danger"})}
        role="alert"
        aria-hidden=${this.open?"false":"true"}
        @mouseenter=${this.pauseAutoHide}
        @mouseleave=${this.resumeAutoHide}
      >
        <div part="icon" class="alert__icon">
          <slot name="icon"></slot>
        </div>

        <div part="message" class="alert__message" aria-live="polite">
          <slot></slot>
        </div>

        ${this.closable?v`
              <sl-icon-button
                part="close-button"
                exportparts="base:close-button__base"
                class="alert__close-button"
                name="x-lg"
                library="system"
                label=${this.localize.term("close")}
                @click=${this.handleCloseClick}
              ></sl-icon-button>
            `:""}

        <div role="timer" class="alert__timer">${this.remainingTime}</div>

        ${this.countdown?v`
              <div
                class=${J({alert__countdown:!0,"alert__countdown--ltr":this.countdown==="ltr"})}
              >
                <div class="alert__countdown-elapsed"></div>
              </div>
            `:""}
      </div>
    `}};ne.styles=[Z,T1];ne.dependencies={"sl-icon-button":gt};g([W('[part~="base"]')],ne.prototype,"base",2);g([W(".alert__countdown-elapsed")],ne.prototype,"countdownElement",2);g([$({type:Boolean,reflect:!0})],ne.prototype,"open",2);g([$({type:Boolean,reflect:!0})],ne.prototype,"closable",2);g([$({reflect:!0})],ne.prototype,"variant",2);g([$({type:Number})],ne.prototype,"duration",2);g([$({type:String,reflect:!0})],ne.prototype,"countdown",2);g([B()],ne.prototype,"remainingTime",2);g([K("open",{waitUntilFirstUpdate:!0})],ne.prototype,"handleOpenChange",1);g([K("duration")],ne.prototype,"handleDurationChange",1);var wl=ne;Gt("alert.show",{keyframes:[{opacity:0,scale:.8},{opacity:1,scale:1}],options:{duration:250,easing:"ease"}});Gt("alert.hide",{keyframes:[{opacity:1,scale:1},{opacity:0,scale:.8}],options:{duration:250,easing:"ease"}});O();var C1=P`
  :host {
    display: inline-block;
  }

  .tag {
    display: flex;
    align-items: center;
    border: solid 1px;
    line-height: 1;
    white-space: nowrap;
    user-select: none;
    -webkit-user-select: none;
  }

  .tag__remove::part(base) {
    color: inherit;
    padding: 0;
  }

  /*
   * Variant modifiers
   */

  .tag--primary {
    background-color: var(--sl-color-primary-50);
    border-color: var(--sl-color-primary-200);
    color: var(--sl-color-primary-800);
  }

  .tag--primary:active > sl-icon-button {
    color: var(--sl-color-primary-600);
  }

  .tag--success {
    background-color: var(--sl-color-success-50);
    border-color: var(--sl-color-success-200);
    color: var(--sl-color-success-800);
  }

  .tag--success:active > sl-icon-button {
    color: var(--sl-color-success-600);
  }

  .tag--neutral {
    background-color: var(--sl-color-neutral-50);
    border-color: var(--sl-color-neutral-200);
    color: var(--sl-color-neutral-800);
  }

  .tag--neutral:active > sl-icon-button {
    color: var(--sl-color-neutral-600);
  }

  .tag--warning {
    background-color: var(--sl-color-warning-50);
    border-color: var(--sl-color-warning-200);
    color: var(--sl-color-warning-800);
  }

  .tag--warning:active > sl-icon-button {
    color: var(--sl-color-warning-600);
  }

  .tag--danger {
    background-color: var(--sl-color-danger-50);
    border-color: var(--sl-color-danger-200);
    color: var(--sl-color-danger-800);
  }

  .tag--danger:active > sl-icon-button {
    color: var(--sl-color-danger-600);
  }

  /*
   * Size modifiers
   */

  .tag--small {
    font-size: var(--sl-button-font-size-small);
    height: calc(var(--sl-input-height-small) * 0.8);
    line-height: calc(var(--sl-input-height-small) - var(--sl-input-border-width) * 2);
    border-radius: var(--sl-input-border-radius-small);
    padding: 0 var(--sl-spacing-x-small);
  }

  .tag--medium {
    font-size: var(--sl-button-font-size-medium);
    height: calc(var(--sl-input-height-medium) * 0.8);
    line-height: calc(var(--sl-input-height-medium) - var(--sl-input-border-width) * 2);
    border-radius: var(--sl-input-border-radius-medium);
    padding: 0 var(--sl-spacing-small);
  }

  .tag--large {
    font-size: var(--sl-button-font-size-large);
    height: calc(var(--sl-input-height-large) * 0.8);
    line-height: calc(var(--sl-input-height-large) - var(--sl-input-border-width) * 2);
    border-radius: var(--sl-input-border-radius-large);
    padding: 0 var(--sl-spacing-medium);
  }

  .tag__remove {
    margin-inline-start: var(--sl-spacing-x-small);
  }

  /*
   * Pill modifier
   */

  .tag--pill {
    border-radius: var(--sl-border-radius-pill);
  }
`;O();var re=class extends V{constructor(){super(...arguments),this.localize=new ft(this),this.variant="neutral",this.size="medium",this.pill=!1,this.removable=!1}handleRemoveClick(){this.emit("sl-remove")}render(){return v`
      <span
        part="base"
        class=${J({tag:!0,"tag--primary":this.variant==="primary","tag--success":this.variant==="success","tag--neutral":this.variant==="neutral","tag--warning":this.variant==="warning","tag--danger":this.variant==="danger","tag--text":this.variant==="text","tag--small":this.size==="small","tag--medium":this.size==="medium","tag--large":this.size==="large","tag--pill":this.pill,"tag--removable":this.removable})}
      >
        <slot part="content" class="tag__content"></slot>

        ${this.removable?v`
              <sl-icon-button
                part="remove-button"
                exportparts="base:remove-button__base"
                name="x-lg"
                library="system"
                label=${this.localize.term("remove")}
                class="tag__remove"
                @click=${this.handleRemoveClick}
                tabindex="-1"
              ></sl-icon-button>
            `:""}
      </span>
    `}};re.styles=[Z,C1];re.dependencies={"sl-icon-button":gt};g([$({reflect:!0})],re.prototype,"variant",2);g([$({reflect:!0})],re.prototype,"size",2);g([$({type:Boolean,reflect:!0})],re.prototype,"pill",2);g([$({type:Boolean})],re.prototype,"removable",2);O();var z1=P`
  :host {
    display: block;
  }

  /** The popup */
  .select {
    flex: 1 1 auto;
    display: inline-flex;
    width: 100%;
    position: relative;
    vertical-align: middle;
  }

  .select::part(popup) {
    z-index: var(--sl-z-index-dropdown);
  }

  .select[data-current-placement^='top']::part(popup) {
    transform-origin: bottom;
  }

  .select[data-current-placement^='bottom']::part(popup) {
    transform-origin: top;
  }

  /* Combobox */
  .select__combobox {
    flex: 1;
    display: flex;
    width: 100%;
    min-width: 0;
    position: relative;
    align-items: center;
    justify-content: start;
    font-family: var(--sl-input-font-family);
    font-weight: var(--sl-input-font-weight);
    letter-spacing: var(--sl-input-letter-spacing);
    vertical-align: middle;
    overflow: hidden;
    cursor: pointer;
    transition:
      var(--sl-transition-fast) color,
      var(--sl-transition-fast) border,
      var(--sl-transition-fast) box-shadow,
      var(--sl-transition-fast) background-color;
  }

  .select__display-input {
    position: relative;
    width: 100%;
    font: inherit;
    border: none;
    background: none;
    color: var(--sl-input-color);
    cursor: inherit;
    overflow: hidden;
    padding: 0;
    margin: 0;
    -webkit-appearance: none;
  }

  .select__display-input::placeholder {
    color: var(--sl-input-placeholder-color);
  }

  .select:not(.select--disabled):hover .select__display-input {
    color: var(--sl-input-color-hover);
  }

  .select__display-input:focus {
    outline: none;
  }

  /* Visually hide the display input when multiple is enabled */
  .select--multiple:not(.select--placeholder-visible) .select__display-input {
    position: absolute;
    z-index: -1;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
  }

  .select__value-input {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    padding: 0;
    margin: 0;
    opacity: 0;
    z-index: -1;
  }

  .select__tags {
    display: flex;
    flex: 1;
    align-items: center;
    flex-wrap: wrap;
    margin-inline-start: var(--sl-spacing-2x-small);
  }

  .select__tags::slotted(sl-tag) {
    cursor: pointer !important;
  }

  .select--disabled .select__tags,
  .select--disabled .select__tags::slotted(sl-tag) {
    cursor: not-allowed !important;
  }

  /* Standard selects */
  .select--standard .select__combobox {
    background-color: var(--sl-input-background-color);
    border: solid var(--sl-input-border-width) var(--sl-input-border-color);
  }

  .select--standard.select--disabled .select__combobox {
    background-color: var(--sl-input-background-color-disabled);
    border-color: var(--sl-input-border-color-disabled);
    color: var(--sl-input-color-disabled);
    opacity: 0.5;
    cursor: not-allowed;
    outline: none;
  }

  .select--standard:not(.select--disabled).select--open .select__combobox,
  .select--standard:not(.select--disabled).select--focused .select__combobox {
    background-color: var(--sl-input-background-color-focus);
    border-color: var(--sl-input-border-color-focus);
    box-shadow: 0 0 0 var(--sl-focus-ring-width) var(--sl-input-focus-ring-color);
  }

  /* Filled selects */
  .select--filled .select__combobox {
    border: none;
    background-color: var(--sl-input-filled-background-color);
    color: var(--sl-input-color);
  }

  .select--filled:hover:not(.select--disabled) .select__combobox {
    background-color: var(--sl-input-filled-background-color-hover);
  }

  .select--filled.select--disabled .select__combobox {
    background-color: var(--sl-input-filled-background-color-disabled);
    opacity: 0.5;
    cursor: not-allowed;
  }

  .select--filled:not(.select--disabled).select--open .select__combobox,
  .select--filled:not(.select--disabled).select--focused .select__combobox {
    background-color: var(--sl-input-filled-background-color-focus);
    outline: var(--sl-focus-ring);
  }

  /* Sizes */
  .select--small .select__combobox {
    border-radius: var(--sl-input-border-radius-small);
    font-size: var(--sl-input-font-size-small);
    min-height: var(--sl-input-height-small);
    padding-block: 0;
    padding-inline: var(--sl-input-spacing-small);
  }

  .select--small .select__clear {
    margin-inline-start: var(--sl-input-spacing-small);
  }

  .select--small .select__prefix::slotted(*) {
    margin-inline-end: var(--sl-input-spacing-small);
  }

  .select--small.select--multiple:not(.select--placeholder-visible) .select__prefix::slotted(*) {
    margin-inline-start: var(--sl-input-spacing-small);
  }

  .select--small.select--multiple:not(.select--placeholder-visible) .select__combobox {
    padding-block: 2px;
    padding-inline-start: 0;
  }

  .select--small .select__tags {
    gap: 2px;
  }

  .select--medium .select__combobox {
    border-radius: var(--sl-input-border-radius-medium);
    font-size: var(--sl-input-font-size-medium);
    min-height: var(--sl-input-height-medium);
    padding-block: 0;
    padding-inline: var(--sl-input-spacing-medium);
  }

  .select--medium .select__clear {
    margin-inline-start: var(--sl-input-spacing-medium);
  }

  .select--medium .select__prefix::slotted(*) {
    margin-inline-end: var(--sl-input-spacing-medium);
  }

  .select--medium.select--multiple:not(.select--placeholder-visible) .select__prefix::slotted(*) {
    margin-inline-start: var(--sl-input-spacing-medium);
  }

  .select--medium.select--multiple:not(.select--placeholder-visible) .select__combobox {
    padding-inline-start: 0;
    padding-block: 3px;
  }

  .select--medium .select__tags {
    gap: 3px;
  }

  .select--large .select__combobox {
    border-radius: var(--sl-input-border-radius-large);
    font-size: var(--sl-input-font-size-large);
    min-height: var(--sl-input-height-large);
    padding-block: 0;
    padding-inline: var(--sl-input-spacing-large);
  }

  .select--large .select__clear {
    margin-inline-start: var(--sl-input-spacing-large);
  }

  .select--large .select__prefix::slotted(*) {
    margin-inline-end: var(--sl-input-spacing-large);
  }

  .select--large.select--multiple:not(.select--placeholder-visible) .select__prefix::slotted(*) {
    margin-inline-start: var(--sl-input-spacing-large);
  }

  .select--large.select--multiple:not(.select--placeholder-visible) .select__combobox {
    padding-inline-start: 0;
    padding-block: 4px;
  }

  .select--large .select__tags {
    gap: 4px;
  }

  /* Pills */
  .select--pill.select--small .select__combobox {
    border-radius: var(--sl-input-height-small);
  }

  .select--pill.select--medium .select__combobox {
    border-radius: var(--sl-input-height-medium);
  }

  .select--pill.select--large .select__combobox {
    border-radius: var(--sl-input-height-large);
  }

  /* Prefix and Suffix */
  .select__prefix,
  .select__suffix {
    flex: 0;
    display: inline-flex;
    align-items: center;
    color: var(--sl-input-placeholder-color);
  }

  .select__suffix::slotted(*) {
    margin-inline-start: var(--sl-spacing-small);
  }

  /* Clear button */
  .select__clear {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: inherit;
    color: var(--sl-input-icon-color);
    border: none;
    background: none;
    padding: 0;
    transition: var(--sl-transition-fast) color;
    cursor: pointer;
  }

  .select__clear:hover {
    color: var(--sl-input-icon-color-hover);
  }

  .select__clear:focus {
    outline: none;
  }

  /* Expand icon */
  .select__expand-icon {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    transition: var(--sl-transition-medium) rotate ease;
    rotate: 0;
    margin-inline-start: var(--sl-spacing-small);
  }

  .select--open .select__expand-icon {
    rotate: -180deg;
  }

  /* Listbox */
  .select__listbox {
    display: block;
    position: relative;
    font-family: var(--sl-font-sans);
    font-size: var(--sl-font-size-medium);
    font-weight: var(--sl-font-weight-normal);
    box-shadow: var(--sl-shadow-large);
    background: var(--sl-panel-background-color);
    border: solid var(--sl-panel-border-width) var(--sl-panel-border-color);
    border-radius: var(--sl-border-radius-medium);
    padding-block: var(--sl-spacing-x-small);
    padding-inline: 0;
    overflow: auto;
    overscroll-behavior: none;

    /* Make sure it adheres to the popup's auto size */
    max-width: var(--auto-size-available-width);
    max-height: var(--auto-size-available-height);
  }

  .select__listbox ::slotted(sl-divider) {
    --spacing: var(--sl-spacing-x-small);
  }

  .select__listbox ::slotted(small) {
    display: block;
    font-size: var(--sl-font-size-small);
    font-weight: var(--sl-font-weight-semibold);
    color: var(--sl-color-neutral-500);
    padding-block: var(--sl-spacing-2x-small);
    padding-inline: var(--sl-spacing-x-large);
  }
`;function hI(t,e){return{top:Math.round(t.getBoundingClientRect().top-e.getBoundingClientRect().top),left:Math.round(t.getBoundingClientRect().left-e.getBoundingClientRect().left)}}var kl=new Set;function fI(){let t=document.documentElement.clientWidth;return Math.abs(window.innerWidth-t)}function mI(){let t=Number(getComputedStyle(document.body).paddingRight.replace(/px/,""));return isNaN(t)||!t?0:t}function xl(t){if(kl.add(t),!document.documentElement.classList.contains("sl-scroll-lock")){let e=fI()+mI(),i=getComputedStyle(document.documentElement).scrollbarGutter;(!i||i==="auto")&&(i="stable"),e<2&&(i=""),document.documentElement.style.setProperty("--sl-scroll-lock-gutter",i),document.documentElement.classList.add("sl-scroll-lock"),document.documentElement.style.setProperty("--sl-scroll-lock-size",`${e}px`)}}function _l(t){kl.delete(t),kl.size===0&&(document.documentElement.classList.remove("sl-scroll-lock"),document.documentElement.style.removeProperty("--sl-scroll-lock-size"))}function Ts(t,e,i="vertical",o="smooth"){let s=hI(t,e),n=s.top+e.scrollTop,r=s.left+e.scrollLeft,a=e.scrollLeft,l=e.scrollLeft+e.offsetWidth,c=e.scrollTop,u=e.scrollTop+e.offsetHeight;(i==="horizontal"||i==="both")&&(r<a?e.scrollTo({left:r,behavior:o}):r+t.clientWidth>l&&e.scrollTo({left:r-e.offsetWidth+t.clientWidth,behavior:o})),(i==="vertical"||i==="both")&&(n<c?e.scrollTo({top:n,behavior:o}):n+t.clientHeight>u&&e.scrollTo({top:n-e.offsetHeight+t.clientHeight,behavior:o}))}O();qt();var Cs=class extends Mt{constructor(e){if(super(e),this.it=M,e.type!==It.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===M||e==null)return this._t=void 0,this.it=e;if(e===wt)return e;if(typeof e!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.it)return this._t;this.it=e;let i=[e];return i.raw=i,this._t={_$litType$:this.constructor.resultType,strings:i,values:[]}}};Cs.directiveName="unsafeHTML",Cs.resultType=1;var M1=Rt(Cs);var Q=class extends V{constructor(){super(...arguments),this.formControlController=new Ie(this,{assumeInteractionOn:["sl-blur","sl-input"]}),this.hasSlotController=new Qt(this,"help-text","label"),this.localize=new ft(this),this.typeToSelectString="",this.hasFocus=!1,this.displayLabel="",this.selectedOptions=[],this.valueHasChanged=!1,this.name="",this._value="",this.defaultValue="",this.size="medium",this.placeholder="",this.multiple=!1,this.maxOptionsVisible=3,this.disabled=!1,this.clearable=!1,this.open=!1,this.hoist=!1,this.filled=!1,this.pill=!1,this.label="",this.placement="bottom",this.helpText="",this.form="",this.required=!1,this.getTag=t=>v`
      <sl-tag
        part="tag"
        exportparts="
              base:tag__base,
              content:tag__content,
              remove-button:tag__remove-button,
              remove-button__base:tag__remove-button__base
            "
        ?pill=${this.pill}
        size=${this.size}
        removable
        @sl-remove=${e=>this.handleTagRemove(e,t)}
      >
        ${t.getTextLabel()}
      </sl-tag>
    `,this.handleDocumentFocusIn=t=>{let e=t.composedPath();this&&!e.includes(this)&&this.hide()},this.handleDocumentKeyDown=t=>{let e=t.target,i=e.closest(".select__clear")!==null,o=e.closest("sl-icon-button")!==null;if(!(i||o)){if(t.key==="Escape"&&this.open&&!this.closeWatcher&&(t.preventDefault(),t.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),t.key==="Enter"||t.key===" "&&this.typeToSelectString===""){if(t.preventDefault(),t.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.emit("sl-input"),this.emit("sl-change")}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if(["ArrowUp","ArrowDown","Home","End"].includes(t.key)){let s=this.getAllOptions(),n=s.indexOf(this.currentOption),r=Math.max(0,n);if(t.preventDefault(),!this.open&&(this.show(),this.currentOption))return;t.key==="ArrowDown"?(r=n+1,r>s.length-1&&(r=0)):t.key==="ArrowUp"?(r=n-1,r<0&&(r=s.length-1)):t.key==="Home"?r=0:t.key==="End"&&(r=s.length-1),this.setCurrentOption(s[r])}if(t.key&&t.key.length===1||t.key==="Backspace"){let s=this.getAllOptions();if(t.metaKey||t.ctrlKey||t.altKey)return;if(!this.open){if(t.key==="Backspace")return;this.show()}t.stopPropagation(),t.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString="",1e3),t.key==="Backspace"?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=t.key.toLowerCase();for(let n of s)if(n.getTextLabel().toLowerCase().startsWith(this.typeToSelectString)){this.setCurrentOption(n);break}}}},this.handleDocumentMouseDown=t=>{let e=t.composedPath();this&&!e.includes(this)&&this.hide()}}get value(){return this._value}set value(t){this.multiple?t=Array.isArray(t)?t:t.split(" "):t=Array.isArray(t)?t.join(" "):t,this._value!==t&&(this.valueHasChanged=!0,this._value=t)}get validity(){return this.valueInput.validity}get validationMessage(){return this.valueInput.validationMessage}connectedCallback(){super.connectedCallback(),setTimeout(()=>{this.handleDefaultSlotChange()}),this.open=!1}addOpenListeners(){var t;document.addEventListener("focusin",this.handleDocumentFocusIn),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("mousedown",this.handleDocumentMouseDown),this.getRootNode()!==document&&this.getRootNode().addEventListener("focusin",this.handleDocumentFocusIn),"CloseWatcher"in window&&((t=this.closeWatcher)==null||t.destroy(),this.closeWatcher=new CloseWatcher,this.closeWatcher.onclose=()=>{this.open&&(this.hide(),this.displayInput.focus({preventScroll:!0}))})}removeOpenListeners(){var t;document.removeEventListener("focusin",this.handleDocumentFocusIn),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("mousedown",this.handleDocumentMouseDown),this.getRootNode()!==document&&this.getRootNode().removeEventListener("focusin",this.handleDocumentFocusIn),(t=this.closeWatcher)==null||t.destroy()}handleFocus(){this.hasFocus=!0,this.displayInput.setSelectionRange(0,0),this.emit("sl-focus")}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleLabelClick(){this.displayInput.focus()}handleComboboxMouseDown(t){let i=t.composedPath().some(o=>o instanceof Element&&o.tagName.toLowerCase()==="sl-icon-button");this.disabled||i||(t.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(t){t.key!=="Tab"&&(t.stopPropagation(),this.handleDocumentKeyDown(t))}handleClearClick(t){t.stopPropagation(),this.valueHasChanged=!0,this.value!==""&&(this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.emit("sl-clear"),this.emit("sl-input"),this.emit("sl-change")}))}handleClearMouseDown(t){t.stopPropagation(),t.preventDefault()}handleOptionClick(t){let i=t.target.closest("sl-option"),o=this.value;i&&!i.disabled&&(this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(i):this.setSelectedOptions(i),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.value!==o&&this.updateComplete.then(()=>{this.emit("sl-input"),this.emit("sl-change")}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){customElements.get("sl-option")||customElements.whenDefined("sl-option").then(()=>this.handleDefaultSlotChange());let t=this.getAllOptions(),e=this.valueHasChanged?this.value:this.defaultValue,i=Array.isArray(e)?e:[e],o=[];t.forEach(s=>o.push(s.value)),this.setSelectedOptions(t.filter(s=>i.includes(s.value)))}handleTagRemove(t,e){t.stopPropagation(),this.valueHasChanged=!0,this.disabled||(this.toggleOptionSelection(e,!1),this.updateComplete.then(()=>{this.emit("sl-input"),this.emit("sl-change")}))}getAllOptions(){return[...this.querySelectorAll("sl-option")]}getFirstOption(){return this.querySelector("sl-option")}setCurrentOption(t){this.getAllOptions().forEach(i=>{i.current=!1,i.tabIndex=-1}),t&&(this.currentOption=t,t.current=!0,t.tabIndex=0,t.focus())}setSelectedOptions(t){let e=this.getAllOptions(),i=Array.isArray(t)?t:[t];e.forEach(o=>o.selected=!1),i.length&&i.forEach(o=>o.selected=!0),this.selectionChanged()}toggleOptionSelection(t,e){e===!0||e===!1?t.selected=e:t.selected=!t.selected,this.selectionChanged()}selectionChanged(){var t,e,i;let o=this.getAllOptions();this.selectedOptions=o.filter(n=>n.selected);let s=this.valueHasChanged;if(this.multiple)this.value=this.selectedOptions.map(n=>n.value),this.placeholder&&this.value.length===0?this.displayLabel="":this.displayLabel=this.localize.term("numOptionsSelected",this.selectedOptions.length);else{let n=this.selectedOptions[0];this.value=(t=n?.value)!=null?t:"",this.displayLabel=(i=(e=n?.getTextLabel)==null?void 0:e.call(n))!=null?i:""}this.valueHasChanged=s,this.updateComplete.then(()=>{this.formControlController.updateValidity()})}get tags(){return this.selectedOptions.map((t,e)=>{if(e<this.maxOptionsVisible||this.maxOptionsVisible<=0){let i=this.getTag(t,e);return v`<div @sl-remove=${o=>this.handleTagRemove(o,t)}>
          ${typeof i=="string"?M1(i):i}
        </div>`}else if(e===this.maxOptionsVisible)return v`<sl-tag size=${this.size}>+${this.selectedOptions.length-e}</sl-tag>`;return v``})}handleInvalid(t){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(t)}handleDisabledChange(){this.disabled&&(this.open=!1,this.handleOpenChange())}attributeChangedCallback(t,e,i){if(super.attributeChangedCallback(t,e,i),t==="value"){let o=this.valueHasChanged;this.value=this.defaultValue,this.valueHasChanged=o}}handleValueChange(){if(!this.valueHasChanged){let i=this.valueHasChanged;this.value=this.defaultValue,this.valueHasChanged=i}let t=this.getAllOptions(),e=Array.isArray(this.value)?this.value:[this.value];this.setSelectedOptions(t.filter(i=>e.includes(i.value)))}async handleOpenChange(){if(this.open&&!this.disabled){this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption()),this.emit("sl-show"),this.addOpenListeners(),await te(this),this.listbox.hidden=!1,this.popup.active=!0,requestAnimationFrame(()=>{this.setCurrentOption(this.currentOption)});let{keyframes:t,options:e}=Zt(this,"select.show",{dir:this.localize.dir()});await Yt(this.popup.popup,t,e),this.currentOption&&Ts(this.currentOption,this.listbox,"vertical","auto"),this.emit("sl-after-show")}else{this.emit("sl-hide"),this.removeOpenListeners(),await te(this);let{keyframes:t,options:e}=Zt(this,"select.hide",{dir:this.localize.dir()});await Yt(this.popup.popup,t,e),this.listbox.hidden=!0,this.popup.active=!1,this.emit("sl-after-hide")}}async show(){if(this.open||this.disabled){this.open=!1;return}return this.open=!0,ge(this,"sl-after-show")}async hide(){if(!this.open||this.disabled){this.open=!1;return}return this.open=!1,ge(this,"sl-after-hide")}checkValidity(){return this.valueInput.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return this.valueInput.reportValidity()}setCustomValidity(t){this.valueInput.setCustomValidity(t),this.formControlController.updateValidity()}focus(t){this.displayInput.focus(t)}blur(){this.displayInput.blur()}render(){let t=this.hasSlotController.test("label"),e=this.hasSlotController.test("help-text"),i=this.label?!0:!!t,o=this.helpText?!0:!!e,s=this.clearable&&!this.disabled&&this.value.length>0,n=this.placeholder&&this.value&&this.value.length<=0;return v`
      <div
        part="form-control"
        class=${J({"form-control":!0,"form-control--small":this.size==="small","form-control--medium":this.size==="medium","form-control--large":this.size==="large","form-control--has-label":i,"form-control--has-help-text":o})}
      >
        <label
          id="label"
          part="form-control-label"
          class="form-control__label"
          aria-hidden=${i?"false":"true"}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <sl-popup
            class=${J({select:!0,"select--standard":!0,"select--filled":this.filled,"select--pill":this.pill,"select--open":this.open,"select--disabled":this.disabled,"select--multiple":this.multiple,"select--focused":this.hasFocus,"select--placeholder-visible":n,"select--top":this.placement==="top","select--bottom":this.placement==="bottom","select--small":this.size==="small","select--medium":this.size==="medium","select--large":this.size==="large"})}
            placement=${this.placement}
            strategy=${this.hoist?"fixed":"absolute"}
            flip
            shift
            sync="width"
            auto-size="vertical"
            auto-size-padding="10"
          >
            <div
              part="combobox"
              class="select__combobox"
              slot="anchor"
              @keydown=${this.handleComboboxKeyDown}
              @mousedown=${this.handleComboboxMouseDown}
            >
              <slot part="prefix" name="prefix" class="select__prefix"></slot>

              <input
                part="display-input"
                class="select__display-input"
                type="text"
                placeholder=${this.placeholder}
                .disabled=${this.disabled}
                .value=${this.displayLabel}
                autocomplete="off"
                spellcheck="false"
                autocapitalize="off"
                readonly
                aria-controls="listbox"
                aria-expanded=${this.open?"true":"false"}
                aria-haspopup="listbox"
                aria-labelledby="label"
                aria-disabled=${this.disabled?"true":"false"}
                aria-describedby="help-text"
                role="combobox"
                tabindex="0"
                @focus=${this.handleFocus}
                @blur=${this.handleBlur}
              />

              ${this.multiple?v`<div part="tags" class="select__tags">${this.tags}</div>`:""}

              <input
                class="select__value-input"
                type="text"
                ?disabled=${this.disabled}
                ?required=${this.required}
                .value=${Array.isArray(this.value)?this.value.join(", "):this.value}
                tabindex="-1"
                aria-hidden="true"
                @focus=${()=>this.focus()}
                @invalid=${this.handleInvalid}
              />

              ${s?v`
                    <button
                      part="clear-button"
                      class="select__clear"
                      type="button"
                      aria-label=${this.localize.term("clearEntry")}
                      @mousedown=${this.handleClearMouseDown}
                      @click=${this.handleClearClick}
                      tabindex="-1"
                    >
                      <slot name="clear-icon">
                        <sl-icon name="x-circle-fill" library="system"></sl-icon>
                      </slot>
                    </button>
                  `:""}

              <slot name="suffix" part="suffix" class="select__suffix"></slot>

              <slot name="expand-icon" part="expand-icon" class="select__expand-icon">
                <sl-icon library="system" name="chevron-down"></sl-icon>
              </slot>
            </div>

            <div
              id="listbox"
              role="listbox"
              aria-expanded=${this.open?"true":"false"}
              aria-multiselectable=${this.multiple?"true":"false"}
              aria-labelledby="label"
              part="listbox"
              class="select__listbox"
              tabindex="-1"
              @mouseup=${this.handleOptionClick}
              @slotchange=${this.handleDefaultSlotChange}
            >
              <slot></slot>
            </div>
          </sl-popup>
        </div>

        <div
          part="form-control-help-text"
          id="help-text"
          class="form-control__help-text"
          aria-hidden=${o?"false":"true"}
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
      </div>
    `}};Q.styles=[Z,$i,z1];Q.dependencies={"sl-icon":rt,"sl-popup":it,"sl-tag":re};g([W(".select")],Q.prototype,"popup",2);g([W(".select__combobox")],Q.prototype,"combobox",2);g([W(".select__display-input")],Q.prototype,"displayInput",2);g([W(".select__value-input")],Q.prototype,"valueInput",2);g([W(".select__listbox")],Q.prototype,"listbox",2);g([B()],Q.prototype,"hasFocus",2);g([B()],Q.prototype,"displayLabel",2);g([B()],Q.prototype,"currentOption",2);g([B()],Q.prototype,"selectedOptions",2);g([B()],Q.prototype,"valueHasChanged",2);g([$()],Q.prototype,"name",2);g([B()],Q.prototype,"value",1);g([$({attribute:"value"})],Q.prototype,"defaultValue",2);g([$({reflect:!0})],Q.prototype,"size",2);g([$()],Q.prototype,"placeholder",2);g([$({type:Boolean,reflect:!0})],Q.prototype,"multiple",2);g([$({attribute:"max-options-visible",type:Number})],Q.prototype,"maxOptionsVisible",2);g([$({type:Boolean,reflect:!0})],Q.prototype,"disabled",2);g([$({type:Boolean})],Q.prototype,"clearable",2);g([$({type:Boolean,reflect:!0})],Q.prototype,"open",2);g([$({type:Boolean})],Q.prototype,"hoist",2);g([$({type:Boolean,reflect:!0})],Q.prototype,"filled",2);g([$({type:Boolean,reflect:!0})],Q.prototype,"pill",2);g([$()],Q.prototype,"label",2);g([$({reflect:!0})],Q.prototype,"placement",2);g([$({attribute:"help-text"})],Q.prototype,"helpText",2);g([$({reflect:!0})],Q.prototype,"form",2);g([$({type:Boolean,reflect:!0})],Q.prototype,"required",2);g([$()],Q.prototype,"getTag",2);g([K("disabled",{waitUntilFirstUpdate:!0})],Q.prototype,"handleDisabledChange",1);g([K(["defaultValue","value"],{waitUntilFirstUpdate:!0})],Q.prototype,"handleValueChange",1);g([K("open",{waitUntilFirstUpdate:!0})],Q.prototype,"handleOpenChange",1);Gt("select.show",{keyframes:[{opacity:0,scale:.9},{opacity:1,scale:1}],options:{duration:100,easing:"ease"}});Gt("select.hide",{keyframes:[{opacity:1,scale:1},{opacity:0,scale:.9}],options:{duration:100,easing:"ease"}});O();var O1=P`
  :host {
    display: block;
    user-select: none;
    -webkit-user-select: none;
  }

  :host(:focus) {
    outline: none;
  }

  .option {
    position: relative;
    display: flex;
    align-items: center;
    font-family: var(--sl-font-sans);
    font-size: var(--sl-font-size-medium);
    font-weight: var(--sl-font-weight-normal);
    line-height: var(--sl-line-height-normal);
    letter-spacing: var(--sl-letter-spacing-normal);
    color: var(--sl-color-neutral-700);
    padding: var(--sl-spacing-x-small) var(--sl-spacing-medium) var(--sl-spacing-x-small) var(--sl-spacing-x-small);
    transition: var(--sl-transition-fast) fill;
    cursor: pointer;
  }

  .option--hover:not(.option--current):not(.option--disabled) {
    background-color: var(--sl-color-neutral-100);
    color: var(--sl-color-neutral-1000);
  }

  .option--current,
  .option--current.option--disabled {
    background-color: var(--sl-color-primary-600);
    color: var(--sl-color-neutral-0);
    opacity: 1;
  }

  .option--disabled {
    outline: none;
    opacity: 0.5;
    cursor: not-allowed;
  }

  .option__label {
    flex: 1 1 auto;
    display: inline-block;
    line-height: var(--sl-line-height-dense);
  }

  .option .option__check {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    visibility: hidden;
    padding-inline-end: var(--sl-spacing-2x-small);
  }

  .option--selected .option__check {
    visibility: visible;
  }

  .option__prefix,
  .option__suffix {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
  }

  .option__prefix::slotted(*) {
    margin-inline-end: var(--sl-spacing-x-small);
  }

  .option__suffix::slotted(*) {
    margin-inline-start: var(--sl-spacing-x-small);
  }

  @media (forced-colors: active) {
    :host(:hover:not([aria-disabled='true'])) .option {
      outline: dashed 1px SelectedItem;
      outline-offset: -1px;
    }
  }
`;O();var ee=class extends V{constructor(){super(...arguments),this.localize=new ft(this),this.isInitialized=!1,this.current=!1,this.selected=!1,this.hasHover=!1,this.value="",this.disabled=!1}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option"),this.setAttribute("aria-selected","false")}handleDefaultSlotChange(){this.isInitialized?customElements.whenDefined("sl-select").then(()=>{let t=this.closest("sl-select");t&&t.handleDefaultSlotChange()}):this.isInitialized=!0}handleMouseEnter(){this.hasHover=!0}handleMouseLeave(){this.hasHover=!1}handleDisabledChange(){this.setAttribute("aria-disabled",this.disabled?"true":"false")}handleSelectedChange(){this.setAttribute("aria-selected",this.selected?"true":"false")}handleValueChange(){typeof this.value!="string"&&(this.value=String(this.value)),this.value.includes(" ")&&(console.error("Option values cannot include a space. All spaces have been replaced with underscores.",this),this.value=this.value.replace(/ /g,"_"))}getTextLabel(){let t=this.childNodes,e="";return[...t].forEach(i=>{i.nodeType===Node.ELEMENT_NODE&&(i.hasAttribute("slot")||(e+=i.textContent)),i.nodeType===Node.TEXT_NODE&&(e+=i.textContent)}),e.trim()}render(){return v`
      <div
        part="base"
        class=${J({option:!0,"option--current":this.current,"option--disabled":this.disabled,"option--selected":this.selected,"option--hover":this.hasHover})}
        @mouseenter=${this.handleMouseEnter}
        @mouseleave=${this.handleMouseLeave}
      >
        <sl-icon part="checked-icon" class="option__check" name="check" library="system" aria-hidden="true"></sl-icon>
        <slot part="prefix" name="prefix" class="option__prefix"></slot>
        <slot part="label" class="option__label" @slotchange=${this.handleDefaultSlotChange}></slot>
        <slot part="suffix" name="suffix" class="option__suffix"></slot>
      </div>
    `}};ee.styles=[Z,O1];ee.dependencies={"sl-icon":rt};g([W(".option__label")],ee.prototype,"defaultSlot",2);g([B()],ee.prototype,"current",2);g([B()],ee.prototype,"selected",2);g([B()],ee.prototype,"hasHover",2);g([$({reflect:!0})],ee.prototype,"value",2);g([$({type:Boolean,reflect:!0})],ee.prototype,"disabled",2);g([K("disabled")],ee.prototype,"handleDisabledChange",1);g([K("selected")],ee.prototype,"handleSelectedChange",1);g([K("value")],ee.prototype,"handleValueChange",1);function*Xn(t=document.activeElement){t!=null&&(yield t,"shadowRoot"in t&&t.shadowRoot&&t.shadowRoot.mode!=="closed"&&(yield*Ox(Xn(t.shadowRoot.activeElement))))}function N1(){return[...Xn()].pop()}var P1=new WeakMap;function L1(t){let e=P1.get(t);return e||(e=window.getComputedStyle(t,null),P1.set(t,e)),e}function gI(t){if(typeof t.checkVisibility=="function")return t.checkVisibility({checkOpacity:!1,checkVisibilityCSS:!0});let e=L1(t);return e.visibility!=="hidden"&&e.display!=="none"}function bI(t){let e=L1(t),{overflowY:i,overflowX:o}=e;return i==="scroll"||o==="scroll"?!0:i!=="auto"||o!=="auto"?!1:t.scrollHeight>t.clientHeight&&i==="auto"||t.scrollWidth>t.clientWidth&&o==="auto"}function vI(t){let e=t.tagName.toLowerCase(),i=Number(t.getAttribute("tabindex"));if(t.hasAttribute("tabindex")&&(isNaN(i)||i<=-1)||t.hasAttribute("disabled")||t.closest("[inert]"))return!1;if(e==="input"&&t.getAttribute("type")==="radio"){let n=t.getRootNode(),r=`input[type='radio'][name="${t.getAttribute("name")}"]`,a=n.querySelector(`${r}:checked`);return a?a===t:n.querySelector(r)===t}return gI(t)?(e==="audio"||e==="video")&&t.hasAttribute("controls")||t.hasAttribute("tabindex")||t.hasAttribute("contenteditable")&&t.getAttribute("contenteditable")!=="false"||["button","input","select","textarea","a","audio","video","summary","iframe"].includes(e)?!0:bI(t):!1}function yI(t,e){var i;return((i=t.getRootNode({composed:!0}))==null?void 0:i.host)!==e}function Sl(t){let e=new WeakMap,i=[];function o(s){if(s instanceof Element){if(s.hasAttribute("inert")||s.closest("[inert]")||e.has(s))return;e.set(s,!0),!i.includes(s)&&vI(s)&&i.push(s),s instanceof HTMLSlotElement&&yI(s,t)&&s.assignedElements({flatten:!0}).forEach(n=>{o(n)}),s.shadowRoot!==null&&s.shadowRoot.mode==="open"&&o(s.shadowRoot)}for(let n of s.children)o(n)}return o(t),i.sort((s,n)=>{let r=Number(s.getAttribute("tabindex"))||0;return(Number(n.getAttribute("tabindex"))||0)-r})}var zs=[],I1=class{constructor(t){this.tabDirection="forward",this.handleFocusIn=()=>{this.isActive()&&this.checkFocus()},this.handleKeyDown=e=>{var i;if(e.key!=="Tab"||this.isExternalActivated||!this.isActive())return;let o=N1();if(this.previousFocus=o,this.previousFocus&&this.possiblyHasTabbableChildren(this.previousFocus))return;e.shiftKey?this.tabDirection="backward":this.tabDirection="forward";let s=Sl(this.element),n=s.findIndex(a=>a===o);this.previousFocus=this.currentFocus;let r=this.tabDirection==="forward"?1:-1;for(;;){n+r>=s.length?n=0:n+r<0?n=s.length-1:n+=r,this.previousFocus=this.currentFocus;let a=s[n];if(this.tabDirection==="backward"&&this.previousFocus&&this.possiblyHasTabbableChildren(this.previousFocus)||a&&this.possiblyHasTabbableChildren(a))return;e.preventDefault(),this.currentFocus=a,(i=this.currentFocus)==null||i.focus({preventScroll:!1});let l=[...Xn()];if(l.includes(this.currentFocus)||!l.includes(this.previousFocus))break}setTimeout(()=>this.checkFocus())},this.handleKeyUp=()=>{this.tabDirection="forward"},this.element=t,this.elementsWithTabbableControls=["iframe"]}activate(){zs.push(this.element),document.addEventListener("focusin",this.handleFocusIn),document.addEventListener("keydown",this.handleKeyDown),document.addEventListener("keyup",this.handleKeyUp)}deactivate(){zs=zs.filter(t=>t!==this.element),this.currentFocus=null,document.removeEventListener("focusin",this.handleFocusIn),document.removeEventListener("keydown",this.handleKeyDown),document.removeEventListener("keyup",this.handleKeyUp)}isActive(){return zs[zs.length-1]===this.element}activateExternal(){this.isExternalActivated=!0}deactivateExternal(){this.isExternalActivated=!1}checkFocus(){if(this.isActive()&&!this.isExternalActivated){let t=Sl(this.element);if(!this.element.matches(":focus-within")){let e=t[0],i=t[t.length-1],o=this.tabDirection==="forward"?e:i;typeof o?.focus=="function"&&(this.currentFocus=o,o.focus({preventScroll:!1}))}}}possiblyHasTabbableChildren(t){return this.elementsWithTabbableControls.includes(t.tagName.toLowerCase())||t.hasAttribute("controls")}};O();var R1=P`
  :host {
    --width: 31rem;
    --header-spacing: var(--sl-spacing-large);
    --body-spacing: var(--sl-spacing-large);
    --footer-spacing: var(--sl-spacing-large);

    display: contents;
  }

  .dialog {
    display: flex;
    align-items: center;
    justify-content: center;
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: var(--sl-z-index-dialog);
  }

  .dialog__panel {
    display: flex;
    flex-direction: column;
    z-index: 2;
    width: var(--width);
    max-width: calc(100% - var(--sl-spacing-2x-large));
    max-height: calc(100% - var(--sl-spacing-2x-large));
    background-color: var(--sl-panel-background-color);
    border-radius: var(--sl-border-radius-medium);
    box-shadow: var(--sl-shadow-x-large);
  }

  .dialog__panel:focus {
    outline: none;
  }

  /* Ensure there's enough vertical padding for phones that don't update vh when chrome appears (e.g. iPhone) */
  @media screen and (max-width: 420px) {
    .dialog__panel {
      max-height: 80vh;
    }
  }

  .dialog--open .dialog__panel {
    display: flex;
    opacity: 1;
  }

  .dialog__header {
    flex: 0 0 auto;
    display: flex;
  }

  .dialog__title {
    flex: 1 1 auto;
    font: inherit;
    font-size: var(--sl-font-size-large);
    line-height: var(--sl-line-height-dense);
    padding: var(--header-spacing);
    margin: 0;
  }

  .dialog__header-actions {
    flex-shrink: 0;
    display: flex;
    flex-wrap: wrap;
    justify-content: end;
    gap: var(--sl-spacing-2x-small);
    padding: 0 var(--header-spacing);
  }

  .dialog__header-actions sl-icon-button,
  .dialog__header-actions ::slotted(sl-icon-button) {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    font-size: var(--sl-font-size-medium);
  }

  .dialog__body {
    flex: 1 1 auto;
    display: block;
    padding: var(--body-spacing);
    overflow: auto;
    -webkit-overflow-scrolling: touch;
  }

  .dialog__footer {
    flex: 0 0 auto;
    text-align: right;
    padding: var(--footer-spacing);
  }

  .dialog__footer ::slotted(sl-button:not(:first-of-type)) {
    margin-inline-start: var(--sl-spacing-x-small);
  }

  .dialog:not(.dialog--has-footer) .dialog__footer {
    display: none;
  }

  .dialog__overlay {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    background-color: var(--sl-overlay-background-color);
  }

  @media (forced-colors: active) {
    .dialog__panel {
      border: solid 1px var(--sl-color-neutral-0);
    }
  }
`;O();var be=class extends V{constructor(){super(...arguments),this.hasSlotController=new Qt(this,"footer"),this.localize=new ft(this),this.modal=new I1(this),this.open=!1,this.label="",this.noHeader=!1,this.handleDocumentKeyDown=t=>{t.key==="Escape"&&this.modal.isActive()&&this.open&&(t.stopPropagation(),this.requestClose("keyboard"))}}firstUpdated(){this.dialog.hidden=!this.open,this.open&&(this.addOpenListeners(),this.modal.activate(),xl(this))}disconnectedCallback(){super.disconnectedCallback(),this.modal.deactivate(),_l(this),this.removeOpenListeners()}requestClose(t){if(this.emit("sl-request-close",{cancelable:!0,detail:{source:t}}).defaultPrevented){let i=Zt(this,"dialog.denyClose",{dir:this.localize.dir()});Yt(this.panel,i.keyframes,i.options);return}this.hide()}addOpenListeners(){var t;"CloseWatcher"in window?((t=this.closeWatcher)==null||t.destroy(),this.closeWatcher=new CloseWatcher,this.closeWatcher.onclose=()=>this.requestClose("keyboard")):document.addEventListener("keydown",this.handleDocumentKeyDown)}removeOpenListeners(){var t;(t=this.closeWatcher)==null||t.destroy(),document.removeEventListener("keydown",this.handleDocumentKeyDown)}async handleOpenChange(){if(this.open){this.emit("sl-show"),this.addOpenListeners(),this.originalTrigger=document.activeElement,this.modal.activate(),xl(this);let t=this.querySelector("[autofocus]");t&&t.removeAttribute("autofocus"),await Promise.all([te(this.dialog),te(this.overlay)]),this.dialog.hidden=!1,requestAnimationFrame(()=>{this.emit("sl-initial-focus",{cancelable:!0}).defaultPrevented||(t?t.focus({preventScroll:!0}):this.panel.focus({preventScroll:!0})),t&&t.setAttribute("autofocus","")});let e=Zt(this,"dialog.show",{dir:this.localize.dir()}),i=Zt(this,"dialog.overlay.show",{dir:this.localize.dir()});await Promise.all([Yt(this.panel,e.keyframes,e.options),Yt(this.overlay,i.keyframes,i.options)]),this.emit("sl-after-show")}else{Jn(this),this.emit("sl-hide"),this.removeOpenListeners(),this.modal.deactivate(),await Promise.all([te(this.dialog),te(this.overlay)]);let t=Zt(this,"dialog.hide",{dir:this.localize.dir()}),e=Zt(this,"dialog.overlay.hide",{dir:this.localize.dir()});await Promise.all([Yt(this.overlay,e.keyframes,e.options).then(()=>{this.overlay.hidden=!0}),Yt(this.panel,t.keyframes,t.options).then(()=>{this.panel.hidden=!0})]),this.dialog.hidden=!0,this.overlay.hidden=!1,this.panel.hidden=!1,_l(this);let i=this.originalTrigger;typeof i?.focus=="function"&&setTimeout(()=>i.focus()),this.emit("sl-after-hide")}}async show(){if(!this.open)return this.open=!0,ge(this,"sl-after-show")}async hide(){if(this.open)return this.open=!1,ge(this,"sl-after-hide")}render(){return v`
      <div
        part="base"
        class=${J({dialog:!0,"dialog--open":this.open,"dialog--has-footer":this.hasSlotController.test("footer")})}
      >
        <div part="overlay" class="dialog__overlay" @click=${()=>this.requestClose("overlay")} tabindex="-1"></div>

        <div
          part="panel"
          class="dialog__panel"
          role="dialog"
          aria-modal="true"
          aria-hidden=${this.open?"false":"true"}
          aria-label=${q(this.noHeader?this.label:void 0)}
          aria-labelledby=${q(this.noHeader?void 0:"title")}
          tabindex="-1"
        >
          ${this.noHeader?"":v`
                <header part="header" class="dialog__header">
                  <h2 part="title" class="dialog__title" id="title">
                    <slot name="label"> ${this.label.length>0?this.label:"\uFEFF"} </slot>
                  </h2>
                  <div part="header-actions" class="dialog__header-actions">
                    <slot name="header-actions"></slot>
                    <sl-icon-button
                      part="close-button"
                      exportparts="base:close-button__base"
                      class="dialog__close"
                      name="x-lg"
                      label=${this.localize.term("close")}
                      library="system"
                      @click="${()=>this.requestClose("close-button")}"
                    ></sl-icon-button>
                  </div>
                </header>
              `}
          ${""}
          <div part="body" class="dialog__body" tabindex="-1"><slot></slot></div>

          <footer part="footer" class="dialog__footer">
            <slot name="footer"></slot>
          </footer>
        </div>
      </div>
    `}};be.styles=[Z,R1];be.dependencies={"sl-icon-button":gt};g([W(".dialog")],be.prototype,"dialog",2);g([W(".dialog__panel")],be.prototype,"panel",2);g([W(".dialog__overlay")],be.prototype,"overlay",2);g([$({type:Boolean,reflect:!0})],be.prototype,"open",2);g([$({reflect:!0})],be.prototype,"label",2);g([$({attribute:"no-header",type:Boolean,reflect:!0})],be.prototype,"noHeader",2);g([K("open",{waitUntilFirstUpdate:!0})],be.prototype,"handleOpenChange",1);Gt("dialog.show",{keyframes:[{opacity:0,scale:.8},{opacity:1,scale:1}],options:{duration:250,easing:"ease"}});Gt("dialog.hide",{keyframes:[{opacity:1,scale:1},{opacity:0,scale:.8}],options:{duration:250,easing:"ease"}});Gt("dialog.denyClose",{keyframes:[{scale:1},{scale:1.02},{scale:1}],options:{duration:250}});Gt("dialog.overlay.show",{keyframes:[{opacity:0},{opacity:1}],options:{duration:250}});Gt("dialog.overlay.hide",{keyframes:[{opacity:1},{opacity:0}],options:{duration:250}});O();var D1=P`
  :host {
    --thumb-size: 20px;
    --tooltip-offset: 10px;
    --track-color-active: var(--sl-color-neutral-200);
    --track-color-inactive: var(--sl-color-neutral-200);
    --track-active-offset: 0%;
    --track-height: 6px;

    display: block;
  }

  .range {
    position: relative;
  }

  .range__control {
    --percent: 0%;
    -webkit-appearance: none;
    border-radius: 3px;
    width: 100%;
    height: var(--track-height);
    background: transparent;
    line-height: var(--sl-input-height-medium);
    vertical-align: middle;
    margin: 0;

    background-image: linear-gradient(
      to right,
      var(--track-color-inactive) 0%,
      var(--track-color-inactive) min(var(--percent), var(--track-active-offset)),
      var(--track-color-active) min(var(--percent), var(--track-active-offset)),
      var(--track-color-active) max(var(--percent), var(--track-active-offset)),
      var(--track-color-inactive) max(var(--percent), var(--track-active-offset)),
      var(--track-color-inactive) 100%
    );
  }

  .range--rtl .range__control {
    background-image: linear-gradient(
      to left,
      var(--track-color-inactive) 0%,
      var(--track-color-inactive) min(var(--percent), var(--track-active-offset)),
      var(--track-color-active) min(var(--percent), var(--track-active-offset)),
      var(--track-color-active) max(var(--percent), var(--track-active-offset)),
      var(--track-color-inactive) max(var(--percent), var(--track-active-offset)),
      var(--track-color-inactive) 100%
    );
  }

  /* Webkit */
  .range__control::-webkit-slider-runnable-track {
    width: 100%;
    height: var(--track-height);
    border-radius: 3px;
    border: none;
  }

  .range__control::-webkit-slider-thumb {
    border: none;
    width: var(--thumb-size);
    height: var(--thumb-size);
    border-radius: 50%;
    background-color: var(--sl-color-primary-600);
    border: solid var(--sl-input-border-width) var(--sl-color-primary-600);
    -webkit-appearance: none;
    margin-top: calc(var(--thumb-size) / -2 + var(--track-height) / 2);
    cursor: pointer;
  }

  .range__control:enabled::-webkit-slider-thumb:hover {
    background-color: var(--sl-color-primary-500);
    border-color: var(--sl-color-primary-500);
  }

  .range__control:enabled:focus-visible::-webkit-slider-thumb {
    outline: var(--sl-focus-ring);
    outline-offset: var(--sl-focus-ring-offset);
  }

  .range__control:enabled::-webkit-slider-thumb:active {
    background-color: var(--sl-color-primary-500);
    border-color: var(--sl-color-primary-500);
    cursor: grabbing;
  }

  /* Firefox */
  .range__control::-moz-focus-outer {
    border: 0;
  }

  .range__control::-moz-range-progress {
    background-color: var(--track-color-active);
    border-radius: 3px;
    height: var(--track-height);
  }

  .range__control::-moz-range-track {
    width: 100%;
    height: var(--track-height);
    background-color: var(--track-color-inactive);
    border-radius: 3px;
    border: none;
  }

  .range__control::-moz-range-thumb {
    border: none;
    height: var(--thumb-size);
    width: var(--thumb-size);
    border-radius: 50%;
    background-color: var(--sl-color-primary-600);
    border-color: var(--sl-color-primary-600);
    transition:
      var(--sl-transition-fast) border-color,
      var(--sl-transition-fast) background-color,
      var(--sl-transition-fast) color,
      var(--sl-transition-fast) box-shadow;
    cursor: pointer;
  }

  .range__control:enabled::-moz-range-thumb:hover {
    background-color: var(--sl-color-primary-500);
    border-color: var(--sl-color-primary-500);
  }

  .range__control:enabled:focus-visible::-moz-range-thumb {
    outline: var(--sl-focus-ring);
    outline-offset: var(--sl-focus-ring-offset);
  }

  .range__control:enabled::-moz-range-thumb:active {
    background-color: var(--sl-color-primary-500);
    border-color: var(--sl-color-primary-500);
    cursor: grabbing;
  }

  /* States */
  .range__control:focus-visible {
    outline: none;
  }

  .range__control:disabled {
    opacity: 0.5;
  }

  .range__control:disabled::-webkit-slider-thumb {
    cursor: not-allowed;
  }

  .range__control:disabled::-moz-range-thumb {
    cursor: not-allowed;
  }

  /* Tooltip output */
  .range__tooltip {
    position: absolute;
    z-index: var(--sl-z-index-tooltip);
    left: 0;
    border-radius: var(--sl-tooltip-border-radius);
    background-color: var(--sl-tooltip-background-color);
    font-family: var(--sl-tooltip-font-family);
    font-size: var(--sl-tooltip-font-size);
    font-weight: var(--sl-tooltip-font-weight);
    line-height: var(--sl-tooltip-line-height);
    color: var(--sl-tooltip-color);
    opacity: 0;
    padding: var(--sl-tooltip-padding);
    transition: var(--sl-transition-fast) opacity;
    pointer-events: none;
  }

  .range__tooltip:after {
    content: '';
    position: absolute;
    width: 0;
    height: 0;
    left: 50%;
    translate: calc(-1 * var(--sl-tooltip-arrow-size));
  }

  .range--tooltip-visible .range__tooltip {
    opacity: 1;
  }

  /* Tooltip on top */
  .range--tooltip-top .range__tooltip {
    top: calc(-1 * var(--thumb-size) - var(--tooltip-offset));
  }

  .range--tooltip-top .range__tooltip:after {
    border-top: var(--sl-tooltip-arrow-size) solid var(--sl-tooltip-background-color);
    border-left: var(--sl-tooltip-arrow-size) solid transparent;
    border-right: var(--sl-tooltip-arrow-size) solid transparent;
    top: 100%;
  }

  /* Tooltip on bottom */
  .range--tooltip-bottom .range__tooltip {
    bottom: calc(-1 * var(--thumb-size) - var(--tooltip-offset));
  }

  .range--tooltip-bottom .range__tooltip:after {
    border-bottom: var(--sl-tooltip-arrow-size) solid var(--sl-tooltip-background-color);
    border-left: var(--sl-tooltip-arrow-size) solid transparent;
    border-right: var(--sl-tooltip-arrow-size) solid transparent;
    bottom: 100%;
  }

  @media (forced-colors: active) {
    .range__control,
    .range__tooltip {
      border: solid 1px transparent;
    }

    .range__control::-webkit-slider-thumb {
      border: solid 1px transparent;
    }

    .range__control::-moz-range-thumb {
      border: solid 1px transparent;
    }

    .range__tooltip:after {
      display: none;
    }
  }
`;O();var bt=class extends V{constructor(){super(...arguments),this.formControlController=new Ie(this),this.hasSlotController=new Qt(this,"help-text","label"),this.localize=new ft(this),this.hasFocus=!1,this.hasTooltip=!1,this.title="",this.name="",this.value=0,this.label="",this.helpText="",this.disabled=!1,this.min=0,this.max=100,this.step=1,this.tooltip="top",this.tooltipFormatter=t=>t.toString(),this.form="",this.defaultValue=0}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}connectedCallback(){super.connectedCallback(),this.resizeObserver=new ResizeObserver(()=>this.syncRange()),this.value<this.min&&(this.value=this.min),this.value>this.max&&(this.value=this.max),this.updateComplete.then(()=>{this.syncRange(),this.resizeObserver.observe(this.input)})}disconnectedCallback(){var t;super.disconnectedCallback(),(t=this.resizeObserver)==null||t.unobserve(this.input)}handleChange(){this.emit("sl-change")}handleInput(){this.value=parseFloat(this.input.value),this.emit("sl-input"),this.syncRange()}handleBlur(){this.hasFocus=!1,this.hasTooltip=!1,this.emit("sl-blur")}handleFocus(){this.hasFocus=!0,this.hasTooltip=!0,this.emit("sl-focus")}handleThumbDragStart(){this.hasTooltip=!0}handleThumbDragEnd(){this.hasTooltip=!1}syncProgress(t){this.input.style.setProperty("--percent",`${t*100}%`)}syncTooltip(t){if(this.output!==null){let e=this.input.offsetWidth,i=this.output.offsetWidth,o=getComputedStyle(this.input).getPropertyValue("--thumb-size"),s=this.localize.dir()==="rtl",n=e*t;if(s){let r=`${e-n}px + ${t} * ${o}`;this.output.style.translate=`calc((${r} - ${i/2}px - ${o} / 2))`}else{let r=`${n}px - ${t} * ${o}`;this.output.style.translate=`calc(${r} - ${i/2}px + ${o} / 2)`}}}handleValueChange(){this.formControlController.updateValidity(),this.input.value=this.value.toString(),this.value=parseFloat(this.input.value),this.syncRange()}handleDisabledChange(){this.formControlController.setValidity(this.disabled)}syncRange(){let t=Math.max(0,(this.value-this.min)/(this.max-this.min));this.syncProgress(t),this.tooltip!=="none"&&this.hasTooltip&&this.updateComplete.then(()=>this.syncTooltip(t))}handleInvalid(t){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(t)}focus(t){this.input.focus(t)}blur(){this.input.blur()}stepUp(){this.input.stepUp(),this.value!==Number(this.input.value)&&(this.value=Number(this.input.value))}stepDown(){this.input.stepDown(),this.value!==Number(this.input.value)&&(this.value=Number(this.input.value))}checkValidity(){return this.input.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return this.input.reportValidity()}setCustomValidity(t){this.input.setCustomValidity(t),this.formControlController.updateValidity()}render(){let t=this.hasSlotController.test("label"),e=this.hasSlotController.test("help-text"),i=this.label?!0:!!t,o=this.helpText?!0:!!e;return v`
      <div
        part="form-control"
        class=${J({"form-control":!0,"form-control--medium":!0,"form-control--has-label":i,"form-control--has-help-text":o})}
      >
        <label
          part="form-control-label"
          class="form-control__label"
          for="input"
          aria-hidden=${i?"false":"true"}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <div
            part="base"
            class=${J({range:!0,"range--disabled":this.disabled,"range--focused":this.hasFocus,"range--rtl":this.localize.dir()==="rtl","range--tooltip-visible":this.hasTooltip,"range--tooltip-top":this.tooltip==="top","range--tooltip-bottom":this.tooltip==="bottom"})}
            @mousedown=${this.handleThumbDragStart}
            @mouseup=${this.handleThumbDragEnd}
            @touchstart=${this.handleThumbDragStart}
            @touchend=${this.handleThumbDragEnd}
          >
            <input
              part="input"
              id="input"
              class="range__control"
              title=${this.title}
              type="range"
              name=${q(this.name)}
              ?disabled=${this.disabled}
              min=${q(this.min)}
              max=${q(this.max)}
              step=${q(this.step)}
              .value=${Pi(this.value.toString())}
              aria-describedby="help-text"
              @change=${this.handleChange}
              @focus=${this.handleFocus}
              @input=${this.handleInput}
              @invalid=${this.handleInvalid}
              @blur=${this.handleBlur}
            />
            ${this.tooltip!=="none"&&!this.disabled?v`
                  <output part="tooltip" class="range__tooltip">
                    ${typeof this.tooltipFormatter=="function"?this.tooltipFormatter(this.value):this.value}
                  </output>
                `:""}
          </div>
        </div>

        <div
          part="form-control-help-text"
          id="help-text"
          class="form-control__help-text"
          aria-hidden=${o?"false":"true"}
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
      </div>
    `}};bt.styles=[Z,$i,D1];g([W(".range__control")],bt.prototype,"input",2);g([W(".range__tooltip")],bt.prototype,"output",2);g([B()],bt.prototype,"hasFocus",2);g([B()],bt.prototype,"hasTooltip",2);g([$()],bt.prototype,"title",2);g([$()],bt.prototype,"name",2);g([$({type:Number})],bt.prototype,"value",2);g([$()],bt.prototype,"label",2);g([$({attribute:"help-text"})],bt.prototype,"helpText",2);g([$({type:Boolean,reflect:!0})],bt.prototype,"disabled",2);g([$({type:Number})],bt.prototype,"min",2);g([$({type:Number})],bt.prototype,"max",2);g([$({type:Number})],bt.prototype,"step",2);g([$()],bt.prototype,"tooltip",2);g([$({attribute:!1})],bt.prototype,"tooltipFormatter",2);g([$({reflect:!0})],bt.prototype,"form",2);g([yo()],bt.prototype,"defaultValue",2);g([rn({passive:!0})],bt.prototype,"handleThumbDragStart",1);g([K("value",{waitUntilFirstUpdate:!0})],bt.prototype,"handleValueChange",1);g([K("disabled",{waitUntilFirstUpdate:!0})],bt.prototype,"handleDisabledChange",1);g([K("hasTooltip",{waitUntilFirstUpdate:!0})],bt.prototype,"syncRange",1);O();var j1=P`
  :host {
    --color: var(--sl-panel-border-color);
    --width: var(--sl-panel-border-width);
    --spacing: var(--sl-spacing-medium);
  }

  :host(:not([vertical])) {
    display: block;
    border-top: solid var(--width) var(--color);
    margin: var(--spacing) 0;
  }

  :host([vertical]) {
    display: inline-block;
    height: 100%;
    border-left: solid var(--width) var(--color);
    margin: 0 var(--spacing);
  }
`;var ko=class extends V{constructor(){super(...arguments),this.vertical=!1}connectedCallback(){super.connectedCallback(),this.setAttribute("role","separator")}handleVerticalChange(){this.setAttribute("aria-orientation",this.vertical?"vertical":"horizontal")}};ko.styles=[Z,j1];g([$({type:Boolean,reflect:!0})],ko.prototype,"vertical",2);g([K("vertical")],ko.prototype,"handleVerticalChange",1);var F1={"sl-button":X,"sl-button-group":si,"sl-input":U,"sl-checkbox":St,"sl-tooltip":mt,"sl-alert":wl,"sl-select":Q,"sl-option":ee,"sl-dialog":be,"sl-icon":rt,"sl-icon-button":gt,"sl-popup":it,"sl-tag":re,"sl-range":bt,"sl-divider":ko};var Hi=class{constructor(){this.stored=new Map;this.listeners=new Set}get length(){return this.stored.size}get(e){if(typeof e=="number")return this.stored.get(e)??null;let i=[...this.stored.values()];return e?i.filter(e.filter):i}getIds(e){return this.get(e??{filter:()=>!0}).map(i=>i.id)}add(e){let i=Array.isArray(e)?e:[e];for(let o of i){if(this.stored.has(o.id))throw new Error(`Cannot add item: id ${o.id} already exists`);this.stored.set(o.id,o)}this.emit("add",i.map(o=>o.id),[])}update(e){let i=[],o=[],s=[];for(let n of Array.isArray(e)?e:[e]){let r=this.stored.get(n.id);r?(s.push(r),o.push(n.id),this.stored.set(n.id,{...r,...n})):(i.push(n.id),this.stored.set(n.id,n))}i.length&&this.emit("add",i,[]),o.length&&this.emit("update",o,s)}remove(e){let i=[];for(let o of Array.isArray(e)?e:[e]){let s=this.stored.get(o);s&&this.stored.delete(o)&&i.push(s)}i.length&&this.emit("remove",i.map(o=>o.id),i)}clear(){this.remove([...this.stored.keys()])}on(e){return this.listeners.add(e),()=>this.listeners.delete(e)}emit(e,i,o){for(let s of[...this.listeners])s(e,{items:i,oldData:o})}};function Qn(t){return{id:t.id,label:t.label,x:t.x,y:t.y,initial:t.initial,final:t.final}}function tr(t){return{id:t.id,from:t.from,to:t.to,symbols:t.symbols,label:t.label,bend:t.bend,loopAngle:t.loopAngle,stackOperations:t.stackOperations}}function B1(t,e){return t.map(({stackOperations:i,...o})=>e==="pda"?{...o,stackOperations:o.symbols.map((s,n)=>i?.[n]??{operation:"none",symbol:"",condition:""})}:{...o,stackOperations:void 0})}O();var ae=class{constructor(e,i,o,s){this.type=e,this.node=i,this.transition=o,this.letter=s}message(e){switch(this.type){case"missing-transition":return v`${e(v`Missing transition for <b>${this.letter}</b>`)}`;case"multiple-transitions":return v`${e(v`Multiple transitions for <b>${this.letter}</b>`)}`;case"empty-transition":return v`${e("Transition with empty symbol")}`;case"no-initial-state":return v`${e("No initial state defined")}`;case"multiple-initial-states":return v`${e("Multiple initial states defined")}`;case"configuration-limit":return v`${e("The run stopped after too many configurations without a result. Check for an ε-cycle that keeps pushing onto the stack.")}`;default:return v`<b>${e("Unknown error")}</b>`}}};var ki=class t{constructor(e,i){this.nodes=new Hi;this.transitions=new Hi;this.showErrors=!0;this.extension=null;this.setupListeners(),this.nodes.update(e),this.transitions.update(i)}subscribe(e){let i=[this.nodes.on(e),this.transitions.on(e)];return()=>i.forEach(o=>o())}checkAutomaton(){let e=[],i=this.nodes.get().filter(o=>o.initial);return i.length===0?e.push(new ae("no-initial-state")):i.length>1&&e.push(new ae("multiple-initial-states")),e}loadAutomaton(e){this.nodes.clear(),this.transitions.clear(),this.nodes.update(e.nodes),this.transitions.update(e.transitions)}getNodes(){return this.nodes.get()}getTransitions(){return this.transitions.get()}getAlphabet(){return[...new Set(this.transitions.get().filter(e=>e.symbols?.length>0).map(e=>e.symbols).flat().filter(e=>e!==""))]}getFinalNodes(){return this.nodes.get().filter(e=>e.final).map(e=>e.label)}updateAutomaton(e,i){e&&this.nodes.update(e),i&&this.transitions.update(i);for(let o of this.nodes.get())o.final&&this.updateNode(o.id,{final:!0}),o.initial&&this.updateNode(o.id,{initial:!0})}getInitialNode(){return this.nodes.get().find(e=>e.initial)}getNodeLabel(e){return this.nodes.get().find(i=>i.id===e).label}getTransitionsFromNode(e){return this.transitions.get().filter(i=>i.from===e.id)}getFormalDefinition(){return{nodes:this.getNodes().filter(e=>e.label!=="").map(e=>e.label).join(", "),alphabet:this.getAlphabet().sort().join(", "),transitions:this.getTransitions().filter(e=>e.label!=="").map(e=>e.symbols.map(i=>`(${this.getNodeLabel(e.from)},${i||"ε"}): ${this.getNodeLabel(e.to)}`)).flat().join("; "),initialNode:this.getInitialNode()?.label,finalNodes:this.getFinalNodes().join(", ")}}setFinalNode(e,i){this.nodes.update({id:e,final:i})}hasTransitionSymbol(e,i){return this.getTransitionsFromNode(e).some(s=>s.symbols.includes(i))}getNode(e){return this.nodes.get(e)}getTransition(e){return this.transitions.get(e)}addNode(e){this.nodes.add(e)}removeNode(e){let i=this.transitions.get().filter(o=>o.from===e||o.to===e);for(let o of i)this.transitions.remove(o.id);this.nodes.remove(e)}updateNode(e,i){this.nodes.update({id:e,...i})}addTransition(e){this.transitions.add(e)}removeTransition(e){this.transitions.remove(e)}removeTransitionsFromNode(e){this.transitions.remove(this.transitions.getIds({filter:i=>i.from===e}))}updateTransition(e,i){this.transitions.update({id:e,...i})}highlightNode(e){this.nodes.get(e.id)&&this.nodes.update({id:e.id,highlight:"active"})}flashHighlightNode(e,i){this.highlightNode(e),setTimeout(()=>{this.nodes.get(e.id)&&this.nodes.update({id:e.id,highlight:void 0})},i)}highlightTransition(e){this.transitions.get(e.id)&&this.transitions.update({id:e.id,highlight:!0})}flashHighlightTransition(e,i){this.highlightTransition(e),setTimeout(()=>{this.transitions.get(e.id)&&this.transitions.update({id:e.id,highlight:void 0})},i)}clearHighlights(){this.nodes.update(this.nodes.get({filter:e=>e.highlight!==void 0}).map(e=>({id:e.id,highlight:void 0}))),this.transitions.update(this.transitions.get({filter:e=>e.highlight!==void 0}).map(e=>({id:e.id,highlight:void 0})))}static toNumber(e){return typeof e=="number"?e:parseInt(e)}getNewNodeId(){return this.nodes.get().length>0?Math.max(...this.nodes.getIds().map(t.toNumber))+1:0}getNewNodeLabel(){return"q"+this.getNewNodeId()}getNewTransitionId(){return this.transitions.get().length>0?Math.max(...this.transitions.getIds().map(t.toNumber))+1:0}export(){return JSON.stringify({nodes:this.nodes.get().map(Qn),transitions:this.transitions.get().map(tr)})}import(e){let i=JSON.parse(e);this.updateAutomaton(i.nodes,i.transitions)}setupListeners(){this.nodes.on((e,{items:i,oldData:o})=>{if(e==="add"){let s=i.map(n=>this.nodes.get(n)).find(n=>n?.initial);s&&this.updateInitialNode(s)}else if(e==="update")for(let s of i){let n=this.nodes.get(s);n.initial&&!o.find(r=>r.id===s)?.initial&&this.updateInitialNode(n)}}),this.transitions.on((e,{items:i})=>{if(e!=="remove")for(let o of i){let s=this.transitions.get(o),n=this.getTransitionLabel(s);s.label!==n&&this.updateTransition(o,{label:n})}})}updateInitialNode(e){this.nodes.update(this.nodes.get({filter:i=>i.initial&&i.id!==e.id}).map(i=>({id:i.id,initial:!1})))}},Y=Object.freeze({IDLE:"idle",ERROR:"error",NO_PATH:"no_path",RUNNING:"running",PAUSED:"paused",ACCEPTED:"accepted",REJECTED:"rejected",NO_MOVES:"no_moves",STOPPED:"stopped"}),er=class{constructor(e){this._errors=[];this._word=[];this._a=e,this._errors=this._a.checkAutomaton()}get word(){return this._word.join("")}set word(e){e.includes(";")?this._word=e.split(";"):this._word=e.split(""),this.reset()}get wordArray(){return this._word}};var vt=class t{static{this._verbose=!1}static set verbose(e){t._verbose=e}static get verbose(){return t._verbose}static log(...e){t._verbose&&console.log("[webwriter-automaton]",...e)}static error(...e){console.error("[webwriter-automaton]",...e)}static time(e){t._verbose&&console.time(`[webwriter-automaton] ${e}`)}static timeEnd(e){t._verbose&&console.timeEnd(`[webwriter-automaton] ${e}`)}};var xo=class extends er{constructor(i){super(i);this._currentStep=0;this._currentWordPosition=0;this._interval=void 0;this._speed=1e3;this._stepByStepPath=void 0;this._stepByStepHighlightTimeouts=[];this._currentNode=this._a.getInitialNode()}init(){}simulate(){let i=this.getPath();if(i.errors&&i.errors.length>0)return{status:Y.ERROR,simulationResult:i};if(i.path.nodes.length===0)return{status:Y.NO_PATH,simulationResult:i};let o=i.path.nodes[i.path.nodes.length-1];if(this._a.highlightNode(o),this._a.type==="pda"&&"displayStack"in this._a){let s=i.path.stacks[i.path.stacks.length-1];this._a.displayStack(s)}return{status:i.accepted?Y.ACCEPTED:Y.REJECTED,simulationResult:i}}startAnimation(i){let o=this.getPath();if(this._stepByStepPath=o,o.errors&&o.errors.length>0){i({status:Y.ERROR,wordPosition:0,simulationResult:o});return}if(o.path.nodes.length===0){i({status:Y.NO_PATH,wordPosition:0,simulationResult:o});return}let s=()=>{let n=o.path.nodes[this._currentStep];if(this._a.type==="pda"&&"displayStack"in this._a){let a=o.path.stacks[this._currentStep];this._a.displayStack(a)}if(this._currentStep>=o.path.nodes.length-1){clearInterval(this._interval),n&&this._a.highlightNode(n),i({status:o.accepted?Y.ACCEPTED:Y.REJECTED,wordPosition:this._word.length,step:this._currentStep,simulationResult:o});return}let r=o.path.transitions[this._currentStep];this._a.flashHighlightNode(n,this._speed/2),setTimeout(()=>this._a.flashHighlightTransition(r.transition,this._speed/2),this._speed/2),i({status:Y.RUNNING,wordPosition:this._currentWordPosition,step:this._currentStep,simulationResult:o}),this._currentNode=n,this._currentStep++,r.symbol!==""&&this._currentWordPosition++};s(),this._interval=setInterval(s,this._speed)}pauseAnimation(i){clearInterval(this._interval),i({status:Y.PAUSED,wordPosition:this._currentWordPosition,step:this._currentStep,simulationResult:this._stepByStepPath})}stopAnimation(i){clearInterval(this._interval),i({status:Y.STOPPED,wordPosition:this._currentWordPosition,step:this._currentStep,simulationResult:this._stepByStepPath})}initStepByStep(i,o){if(vt.log("Initializing step-by-step mode"),this._stepByStepPath=this.getPath(),this._currentStep=0,this._currentNode=this._a.getInitialNode(),this._stepByStepPath.errors&&this._stepByStepPath.errors.length>0){o({status:Y.ERROR,step:0,wordPosition:0,simulationResult:this._stepByStepPath});return}o({status:this._stepByStepPath.path.transitions.length===0?Y.NO_PATH:Y.RUNNING,wordPosition:this._stepByStepPath.path.nodes.length===0?this.word.length:this._currentWordPosition,step:this._currentStep,simulationResult:this._stepByStepPath})}goToStep(i){if(!this._stepByStepPath)return{status:Y.ERROR,wordPosition:this._currentWordPosition,step:this._currentStep,simulationResult:this._stepByStepPath};if(this._stepByStepPath.errors&&this._stepByStepPath.errors.length>0)return{status:Y.ERROR,wordPosition:this._currentWordPosition,step:this._currentStep};let o=this._currentStep;this._currentStep=i;let s=this._currentStep===o+1,n=this._currentStep===o-1;if(this._currentNode=this._stepByStepPath.path.nodes[this._currentStep],this._currentWordPosition=this._stepByStepPath.path.transitions.slice(0,this._currentStep).reduce((r,a)=>a.symbol!==""?r+1:r,0),this._a.type==="pda"&&"displayStack"in this._a){let r=this._stepByStepPath.path.stacks[this._currentStep];this._a.displayStack(r)}if(this._stepByStepHighlightTimeouts.forEach(r=>clearTimeout(r)),this._stepByStepHighlightTimeouts=[],this._a.clearHighlights(),s||n){let r=this._stepByStepPath.path.transitions[this._currentStep-(s?1:0)];this._a.flashHighlightTransition(r.transition,this._speed/2),this._stepByStepHighlightTimeouts.push(setTimeout(()=>{this._a.highlightNode(this._currentNode)},this._speed/2))}else this._a.highlightNode(this._currentNode);return this._currentStep>=this._stepByStepPath.path.nodes.length-1?{status:this._stepByStepPath.accepted?Y.ACCEPTED:Y.REJECTED,firstStep:this._currentStep===0,finalStep:!0,wordPosition:this._currentWordPosition,step:this._currentStep,simulationResult:this._stepByStepPath}:{status:Y.RUNNING,firstStep:this._currentStep===0,finalStep:!1,wordPosition:this._currentWordPosition,step:this._currentStep,simulationResult:this._stepByStepPath}}stepForward(){return this.goToStep(this._currentStep+1)}stepBackward(){return this.goToStep(this._currentStep-1)}reset(){this._currentStep=0,this._currentWordPosition=0,this._currentNode=this._a.getInitialNode(),this._a.clearHighlights(),this._errors=this._a.checkAutomaton(),this._stepByStepPath=void 0,this._stepByStepHighlightTimeouts.forEach(i=>clearTimeout(i)),this._stepByStepHighlightTimeouts=[],this.stopAnimation(()=>{})}};var ze=class extends ki{constructor(i,o){super(i,o);this.type="dfa";this.requiredAlphabet=[];this.simulator=new El(this)}getAlphabet(){return[...new Set([...this.requiredAlphabet,...super.getAlphabet()])].filter(i=>i!=="")}checkAutomaton(){let i=super.checkAutomaton(),o=this.getAlphabet();for(let s of this.nodes.get()){let n=this.getTransitionsFromNode(s);for(let r of o)n.some(a=>a.symbols.includes(r))||i.push(new ae("missing-transition",s,void 0,r)),n.map(a=>a.symbols).flat().filter(a=>a===r).length>1&&i.push(new ae("multiple-transitions",s,void 0,r));n.some(r=>r.symbols.includes(""))&&i.push(new ae("empty-transition",s))}return i}saveAutomaton(){return""}getTransitionLabel(i){return i.symbols.length===1?i.symbols[0]===""?" ":i.symbols[0]:i.symbols.join(", ")}},El=class extends xo{constructor(e){super(e),this._currentNode=this._a.getInitialNode()}getPath(){if(this._errors=this._a.checkAutomaton(),this._errors.length>0)return{accepted:!1,path:{nodes:[],transitions:[]},errors:this._errors};let e=[],i=this._a.getInitialNode();e.push(i);let o=[];for(let s of this._word){let n=this._a.getTransitionsFromNode(i).find(r=>r.symbols.includes(s));if(!n)return{accepted:!1,path:{nodes:e,transitions:o}};i=this._a.getNode(n.to),e.push(i),o.push({transition:n,symbol:s})}return{accepted:!!i.final,path:{nodes:e,transitions:o}}}};O();qt();var ir=Rt(class extends Mt{constructor(){super(...arguments),this.key=M}render(t,e){return this.key=t,e}update(t,[e,i]){return e!==this.key&&(so(t),this.key=e),i}});O();var H1='data:image/svg+xml,<svg%0A  xmlns="http://www.w3.org/2000/svg"%0A  width="24"%0A  height="24"%0A  viewBox="0 0 24 24"%0A  fill="none"%0A  stroke="currentColor"%0A  stroke-width="2"%0A  stroke-linecap="round"%0A  stroke-linejoin="round"%0A  class="icon icon-tabler icons-tabler-outline icon-tabler-plus"%0A>%0A  <path stroke="none" d="M0 0h24v24H0z" fill="none" />%0A  <path d="M12 5l0 14" />%0A  <path d="M5 12l14 0" />%0A</svg>';var W1='data:image/svg+xml,<svg%0A  xmlns="http://www.w3.org/2000/svg"%0A  width="24"%0A  height="24"%0A  viewBox="0 0 24 24"%0A  fill="none"%0A  stroke="currentColor"%0A  stroke-width="2"%0A  stroke-linecap="round"%0A  stroke-linejoin="round"%0A  class="icon icon-tabler icons-tabler-outline icon-tabler-lock"%0A>%0A  <path stroke="none" d="M0 0h24v24H0z" fill="none" />%0A  <path d="M5 13a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-6" />%0A  <path d="M11 16a1 1 0 1 0 2 0a1 1 0 0 0 -2 0" />%0A  <path d="M8 11v-4a4 4 0 1 1 8 0v4" />%0A</svg>';var q1='data:image/svg+xml,<svg%0A  xmlns="http://www.w3.org/2000/svg"%0A  width="24"%0A  height="24"%0A  viewBox="0 0 24 24"%0A  fill="none"%0A  stroke="currentColor"%0A  stroke-width="2"%0A  stroke-linecap="round"%0A  stroke-linejoin="round"%0A  class="icon icon-tabler icons-tabler-outline icon-tabler-lock-open"%0A>%0A  <path stroke="none" d="M0 0h24v24H0z" fill="none" />%0A  <path d="M5 13a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2l0 -6" />%0A  <path d="M11 16a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />%0A  <path d="M8 11v-5a4 4 0 0 1 8 0" />%0A</svg>';var V1='data:image/svg+xml,<svg%0A  xmlns="http://www.w3.org/2000/svg"%0A  width="24"%0A  height="24"%0A  viewBox="0 0 24 24"%0A  fill="none"%0A  stroke="currentColor"%0A  stroke-width="2"%0A  stroke-linecap="round"%0A  stroke-linejoin="round"%0A  class="icon icon-tabler icons-tabler-outline icon-tabler-pencil"%0A>%0A  <path stroke="none" d="M0 0h24v24H0z" fill="none" />%0A  <path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4" />%0A  <path d="M13.5 6.5l4 4" />%0A</svg>';var U1='data:image/svg+xml,<svg%0A  xmlns="http://www.w3.org/2000/svg"%0A  width="24"%0A  height="24"%0A  viewBox="0 0 24 24"%0A  fill="none"%0A  stroke="currentColor"%0A  stroke-width="2"%0A  stroke-linecap="round"%0A  stroke-linejoin="round"%0A  class="icon icon-tabler icons-tabler-outline icon-tabler-stack-2"%0A>%0A  <path stroke="none" d="M0 0h24v24H0z" fill="none" />%0A  <path d="M12 4l-8 4l8 4l8 -4l-8 -4" />%0A  <path d="M4 12l8 4l8 -4" />%0A  <path d="M4 16l8 4l8 -4" />%0A</svg>';var K1='data:image/svg+xml,<svg%0A  xmlns="http://www.w3.org/2000/svg"%0A  width="24"%0A  height="24"%0A  viewBox="0 0 24 24"%0A  fill="none"%0A  stroke="currentColor"%0A  stroke-width="2"%0A  stroke-linecap="round"%0A  stroke-linejoin="round"%0A  class="icon icon-tabler icons-tabler-outline icon-tabler-player-skip-forward"%0A>%0A  <path stroke="none" d="M0 0h24v24H0z" fill="none" />%0A  <path d="M4 5v14l12 -7l-12 -7" />%0A  <path d="M20 5l0 14" />%0A</svg>';var G1='data:image/svg+xml,<svg%0A  xmlns="http://www.w3.org/2000/svg"%0A  width="24"%0A  height="24"%0A  viewBox="0 0 24 24"%0A  fill="none"%0A  stroke="currentColor"%0A  stroke-width="2"%0A  stroke-linecap="round"%0A  stroke-linejoin="round"%0A  class="icon icon-tabler icons-tabler-outline icon-tabler-player-skip-back"%0A>%0A  <path stroke="none" d="M0 0h24v24H0z" fill="none" />%0A  <path d="M20 5v14l-12 -7l12 -7" />%0A  <path d="M4 5l0 14" />%0A</svg>';var Z1='data:image/svg+xml,<svg%0A  xmlns="http://www.w3.org/2000/svg"%0A  width="24"%0A  height="24"%0A  viewBox="0 0 24 24"%0A  fill="none"%0A  stroke="currentColor"%0A  stroke-width="2"%0A  stroke-linecap="round"%0A  stroke-linejoin="round"%0A  class="icon icon-tabler icons-tabler-outline icon-tabler-player-track-next"%0A>%0A  <path stroke="none" d="M0 0h24v24H0z" fill="none" />%0A  <path d="M3 5v14l8 -7l-8 -7" />%0A  <path d="M14 5v14l8 -7l-8 -7" />%0A</svg>';var Y1='data:image/svg+xml,<svg%0A  xmlns="http://www.w3.org/2000/svg"%0A  width="24"%0A  height="24"%0A  viewBox="0 0 24 24"%0A  fill="none"%0A  stroke="currentColor"%0A  stroke-width="2"%0A  stroke-linecap="round"%0A  stroke-linejoin="round"%0A  class="icon icon-tabler icons-tabler-outline icon-tabler-player-play"%0A>%0A  <path stroke="none" d="M0 0h24v24H0z" fill="none" />%0A  <path d="M7 4v16l13 -8l-13 -8" />%0A</svg>';var J1='data:image/svg+xml,<svg%0A  xmlns="http://www.w3.org/2000/svg"%0A  width="24"%0A  height="24"%0A  viewBox="0 0 24 24"%0A  fill="none"%0A  stroke="currentColor"%0A  stroke-width="2"%0A  stroke-linecap="round"%0A  stroke-linejoin="round"%0A  class="icon icon-tabler icons-tabler-outline icon-tabler-player-pause"%0A>%0A  <path stroke="none" d="M0 0h24v24H0z" fill="none" />%0A  <path d="M6 6a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -12" />%0A  <path d="M14 6a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -12" />%0A</svg>';var X1='data:image/svg+xml,<svg%0A  xmlns="http://www.w3.org/2000/svg"%0A  width="24"%0A  height="24"%0A  viewBox="0 0 24 24"%0A  fill="none"%0A  stroke="currentColor"%0A  stroke-width="2"%0A  stroke-linecap="round"%0A  stroke-linejoin="round"%0A  class="icon icon-tabler icons-tabler-outline icon-tabler-player-stop"%0A>%0A  <path stroke="none" d="M0 0h24v24H0z" fill="none" />%0A  <path d="M5 7a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2l0 -10" />%0A</svg>';var Q1='data:image/svg+xml,<svg%0A  xmlns="http://www.w3.org/2000/svg"%0A  width="24"%0A  height="24"%0A  viewBox="0 0 24 24"%0A  fill="none"%0A  stroke="currentColor"%0A  stroke-width="2"%0A  stroke-linecap="round"%0A  stroke-linejoin="round"%0A  class="icon icon-tabler icons-tabler-outline icon-tabler-hand-finger"%0A>%0A  <path stroke="none" d="M0 0h24v24H0z" fill="none" />%0A  <path d="M8 13v-8.5a1.5 1.5 0 0 1 3 0v7.5" />%0A  <path d="M11 11.5v-2a1.5 1.5 0 1 1 3 0v2.5" />%0A  <path d="M14 10.5a1.5 1.5 0 0 1 3 0v1.5" />%0A  <path d="M17 11.5a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1 -6 6h-2h.208a6 6 0 0 1 -5.012 -2.7a69.74 69.74 0 0 1 -.196 -.3c-.312 -.479 -1.407 -2.388 -3.286 -5.728a1.5 1.5 0 0 1 .536 -2.022a1.867 1.867 0 0 1 2.28 .28l1.47 1.47" />%0A</svg>';var t_='data:image/svg+xml,<svg%0A  xmlns="http://www.w3.org/2000/svg"%0A  width="24"%0A  height="24"%0A  viewBox="0 0 24 24"%0A  fill="none"%0A  stroke="currentColor"%0A  stroke-width="2"%0A  stroke-linecap="round"%0A  stroke-linejoin="round"%0A  class="icon icon-tabler icons-tabler-outline icon-tabler-trash"%0A>%0A  <path stroke="none" d="M0 0h24v24H0z" fill="none" />%0A  <path d="M4 7l16 0" />%0A  <path d="M10 11l0 6" />%0A  <path d="M14 11l0 6" />%0A  <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" />%0A  <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" />%0A</svg>';var e_='data:image/svg+xml,<svg%0A  xmlns="http://www.w3.org/2000/svg"%0A  width="24"%0A  height="24"%0A  viewBox="0 0 24 24"%0A  fill="none"%0A  stroke="currentColor"%0A  stroke-width="2"%0A  stroke-linecap="round"%0A  stroke-linejoin="round"%0A  class="icon icon-tabler icons-tabler-outline icon-tabler-alert-octagon"%0A>%0A  <path stroke="none" d="M0 0h24v24H0z" fill="none" />%0A  <path d="M3 9.101v5.798c0 .53 .211 1.039 .586 1.415l4.1 4.1c.375 .375 .884 .586 1.415 .586h5.799c.53 0 1.039 -.211 1.414 -.586l4.1 -4.1c.375 -.375 .586 -.884 .586 -1.415v-5.798c0 -.53 -.211 -1.039 -.586 -1.415l-4.1 -4.1c-.375 -.375 -.884 -.586 -1.414 -.586l-5.799 0c-.53 0 -1.039 .211 -1.415 .586l-4.1 4.1c-.375 .375 -.586 .884 -.586 1.415" />%0A  <path d="M12 8v4" />%0A  <path d="M12 16h.01" />%0A</svg>';var i_='data:image/svg+xml,<svg%0A  xmlns="http://www.w3.org/2000/svg"%0A  width="24"%0A  height="24"%0A  viewBox="0 0 24 24"%0A  fill="none"%0A  stroke="currentColor"%0A  stroke-width="2"%0A  stroke-linecap="round"%0A  stroke-linejoin="round"%0A  class="icon icon-tabler icons-tabler-outline icon-tabler-info-circle"%0A>%0A  <path stroke="none" d="M0 0h24v24H0z" fill="none" />%0A  <path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" />%0A  <path d="M12 9h.01" />%0A  <path d="M11 12h1v4h1" />%0A</svg>';var o_='data:image/svg+xml,<svg%0A  xmlns="http://www.w3.org/2000/svg"%0A  width="24"%0A  height="24"%0A  viewBox="0 0 24 24"%0A  fill="none"%0A  stroke="currentColor"%0A  stroke-width="2"%0A  stroke-linecap="round"%0A  stroke-linejoin="round"%0A  class="icon icon-tabler icons-tabler-outline icon-tabler-abc"%0A>%0A  <path stroke="none" d="M0 0h24v24H0z" fill="none" />%0A  <path d="M3 16v-6a2 2 0 1 1 4 0v6" />%0A  <path d="M3 13h4" />%0A  <path d="M10 8v6a2 2 0 1 0 4 0v-1a2 2 0 1 0 -4 0v1" />%0A  <path d="M20.732 12a2 2 0 0 0 -3.732 1v1a2 2 0 0 0 3.726 1.01" />%0A</svg>';var s_='data:image/svg+xml,<svg%0A  xmlns="http://www.w3.org/2000/svg"%0A  width="24"%0A  height="24"%0A  viewBox="0 0 24 24"%0A  fill="none"%0A  stroke="currentColor"%0A  stroke-width="2"%0A  stroke-linecap="round"%0A  stroke-linejoin="round"%0A  class="icon icon-tabler icons-tabler-outline icon-tabler-alert-triangle"%0A>%0A  <path stroke="none" d="M0 0h24v24H0z" fill="none" />%0A  <path d="M12 9v4" />%0A  <path d="M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0" />%0A  <path d="M12 16h.01" />%0A</svg>';var n_='data:image/svg+xml,<svg%0A  xmlns="http://www.w3.org/2000/svg"%0A  width="24"%0A  height="24"%0A  viewBox="0 0 24 24"%0A  fill="none"%0A  stroke="currentColor"%0A  stroke-width="2"%0A  stroke-linecap="round"%0A  stroke-linejoin="round"%0A  class="icon icon-tabler icons-tabler-outline icon-tabler-arrow-back-up"%0A>%0A  <path stroke="none" d="M0 0h24v24H0z" fill="none" />%0A  <path d="M9 14l-4 -4l4 -4" />%0A  <path d="M5 10h11a4 4 0 1 1 0 8h-1" />%0A</svg>';var r_='data:image/svg+xml,<svg%0A  xmlns="http://www.w3.org/2000/svg"%0A  width="24"%0A  height="24"%0A  viewBox="0 0 24 24"%0A  fill="none"%0A  stroke="currentColor"%0A  stroke-width="2"%0A  stroke-linecap="round"%0A  stroke-linejoin="round"%0A  class="icon icon-tabler icons-tabler-outline icon-tabler-maximize"%0A>%0A  <path stroke="none" d="M0 0h24v24H0z" fill="none" />%0A  <path d="M4 8v-2a2 2 0 0 1 2 -2h2" />%0A  <path d="M4 16v2a2 2 0 0 0 2 2h2" />%0A  <path d="M16 4h2a2 2 0 0 1 2 2v2" />%0A  <path d="M16 20h2a2 2 0 0 0 2 -2v-2" />%0A</svg>';var a_='data:image/svg+xml,<svg%0A  xmlns="http://www.w3.org/2000/svg"%0A  width="24"%0A  height="24"%0A  viewBox="0 0 24 24"%0A  fill="none"%0A  stroke="currentColor"%0A  stroke-width="2"%0A  stroke-linecap="round"%0A  stroke-linejoin="round"%0A  class="icon icon-tabler icons-tabler-outline icon-tabler-minimize"%0A>%0A  <path stroke="none" d="M0 0h24v24H0z" fill="none" />%0A  <path d="M15 19v-2a2 2 0 0 1 2 -2h2" />%0A  <path d="M15 5v2a2 2 0 0 0 2 2h2" />%0A  <path d="M5 15h2a2 2 0 0 1 2 2v2" />%0A  <path d="M5 9h2a2 2 0 0 0 2 -2v-2" />%0A</svg>';var l_='data:image/svg+xml,<svg%0A  xmlns="http://www.w3.org/2000/svg"%0A  width="24"%0A  height="24"%0A  viewBox="0 0 24 24"%0A  fill="none"%0A  stroke="currentColor"%0A  stroke-width="2"%0A  stroke-linecap="round"%0A  stroke-linejoin="round"%0A  class="icon icon-tabler icons-tabler-outline icon-tabler-arrow-right"%0A>%0A  <path stroke="none" d="M0 0h24v24H0z" fill="none" />%0A  <path d="M5 12l14 0" />%0A  <path d="M13 18l6 -6" />%0A  <path d="M13 6l6 6" />%0A</svg>';var c_='data:image/svg+xml,<svg%0A  xmlns="http://www.w3.org/2000/svg"%0A  width="24"%0A  height="24"%0A  viewBox="0 0 24 24"%0A  fill="none"%0A  stroke="currentColor"%0A  stroke-width="2"%0A  stroke-linecap="round"%0A  stroke-linejoin="round"%0A  class="icon icon-tabler icons-tabler-outline icon-tabler-arrows-left-right"%0A>%0A  <path stroke="none" d="M0 0h24v24H0z" fill="none" />%0A  <path d="M21 17l-18 0" />%0A  <path d="M6 10l-3 -3l3 -3" />%0A  <path d="M3 7l18 0" />%0A  <path d="M18 20l3 -3l-3 -3" />%0A</svg>';var d_='data:image/svg+xml,<svg%0A  xmlns="http://www.w3.org/2000/svg"%0A  width="24"%0A  height="24"%0A  viewBox="0 0 24 24"%0A  fill="none"%0A  stroke="currentColor"%0A  stroke-width="2"%0A  stroke-linecap="round"%0A  stroke-linejoin="round"%0A  class="icon icon-tabler icons-tabler-outline icon-tabler-code"%0A>%0A  <path stroke="none" d="M0 0h24v24H0z" fill="none" />%0A  <path d="M7 8l-4 4l4 4" />%0A  <path d="M17 8l4 4l-4 4" />%0A  <path d="M14 4l-4 16" />%0A</svg>';var u_='data:image/svg+xml,<svg%0A  xmlns="http://www.w3.org/2000/svg"%0A  width="24"%0A  height="24"%0A  viewBox="0 0 24 24"%0A  fill="none"%0A  stroke="currentColor"%0A  stroke-width="2"%0A  stroke-linecap="round"%0A  stroke-linejoin="round"%0A  class="icon icon-tabler icons-tabler-outline icon-tabler-database"%0A>%0A  <path stroke="none" d="M0 0h24v24H0z" fill="none" />%0A  <path d="M4 6a8 3 0 1 0 16 0a8 3 0 1 0 -16 0" />%0A  <path d="M4 6v6a8 3 0 0 0 16 0v-6" />%0A  <path d="M4 12v6a8 3 0 0 0 16 0v-6" />%0A</svg>';var p_='data:image/svg+xml,<svg%0A  xmlns="http://www.w3.org/2000/svg"%0A  width="24"%0A  height="24"%0A  viewBox="0 0 24 24"%0A  fill="none"%0A  stroke="currentColor"%0A  stroke-width="2"%0A  stroke-linecap="round"%0A  stroke-linejoin="round"%0A  class="icon icon-tabler icons-tabler-outline icon-tabler-database-plus"%0A>%0A  <path stroke="none" d="M0 0h24v24H0z" fill="none" />%0A  <path d="M4 6c0 1.657 3.582 3 8 3s8 -1.343 8 -3s-3.582 -3 -8 -3s-8 1.343 -8 3" />%0A  <path d="M4 6v6c0 1.657 3.582 3 8 3c1.075 0 2.1 -.08 3.037 -.224" />%0A  <path d="M20 12v-6" />%0A  <path d="M4 12v6c0 1.657 3.582 3 8 3c.166 0 .331 -.002 .495 -.006" />%0A  <path d="M16 19h6" />%0A  <path d="M19 16v6" />%0A</svg>';var h_='data:image/svg+xml,<svg%0A  xmlns="http://www.w3.org/2000/svg"%0A  width="24"%0A  height="24"%0A  viewBox="0 0 24 24"%0A  fill="none"%0A  stroke="currentColor"%0A  stroke-width="2"%0A  stroke-linecap="round"%0A  stroke-linejoin="round"%0A  class="icon icon-tabler icons-tabler-outline icon-tabler-database-minus"%0A>%0A  <path stroke="none" d="M0 0h24v24H0z" fill="none" />%0A  <path d="M4 6c0 1.657 3.582 3 8 3s8 -1.343 8 -3s-3.582 -3 -8 -3s-8 1.343 -8 3" />%0A  <path d="M4 6v6c0 1.657 3.582 3 8 3s8 -1.343 8 -3v-6" />%0A  <path d="M4 12v6c0 1.657 3.582 3 8 3c.164 0 .328 -.002 .49 -.006" />%0A  <path d="M20 15v-3" />%0A  <path d="M16 19h6" />%0A</svg>';var f_='data:image/svg+xml,<svg%0A  xmlns="http://www.w3.org/2000/svg"%0A  width="24"%0A  height="24"%0A  viewBox="0 0 24 24"%0A  fill="none"%0A  stroke="currentColor"%0A  stroke-width="2"%0A  stroke-linecap="round"%0A  stroke-linejoin="round"%0A  class="icon icon-tabler icons-tabler-outline icon-tabler-database-off"%0A>%0A  <path stroke="none" d="M0 0h24v24H0z" fill="none" />%0A  <path d="M12.983 8.978c3.955 -.182 7.017 -1.446 7.017 -2.978c0 -1.657 -3.582 -3 -8 -3c-1.661 0 -3.204 .19 -4.483 .515m-2.783 1.228c-.471 .382 -.734 .808 -.734 1.257c0 1.22 1.944 2.271 4.734 2.74" />%0A  <path d="M4 6v6c0 1.657 3.582 3 8 3c.986 0 1.93 -.067 2.802 -.19m3.187 -.82c1.251 -.53 2.011 -1.228 2.011 -1.99v-6" />%0A  <path d="M4 12v6c0 1.657 3.582 3 8 3c3.217 0 5.991 -.712 7.261 -1.74m.739 -3.26v-4" />%0A  <path d="M3 3l18 18" />%0A</svg>';var m_='data:image/svg+xml,<svg%0A  xmlns="http://www.w3.org/2000/svg"%0A  width="24"%0A  height="24"%0A  viewBox="0 0 24 24"%0A  fill="none"%0A  stroke="currentColor"%0A  stroke-width="2"%0A  stroke-linecap="round"%0A  stroke-linejoin="round"%0A  class="icon icon-tabler icons-tabler-outline icon-tabler-clipboard"%0A>%0A  <path stroke="none" d="M0 0h24v24H0z" fill="none" />%0A  <path d="M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2" />%0A  <path d="M9 5a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2" />%0A</svg>';var g_='data:image/svg+xml,<svg%0A  xmlns="http://www.w3.org/2000/svg"%0A  width="24"%0A  height="24"%0A  viewBox="0 0 24 24"%0A  fill="none"%0A  stroke="currentColor"%0A  stroke-width="2"%0A  stroke-linecap="round"%0A  stroke-linejoin="round"%0A  class="icon icon-tabler icons-tabler-outline icon-tabler-question-mark"%0A>%0A  <path stroke="none" d="M0 0h24v24H0z" fill="none" />%0A  <path d="M8 8a3.5 3 0 0 1 3.5 -3h1a3.5 3 0 0 1 3.5 3a3 3 0 0 1 -2 3a3 4 0 0 0 -2 4" />%0A  <path d="M12 19l0 .01" />%0A</svg>';var b_='data:image/svg+xml,<svg%0A  xmlns="http://www.w3.org/2000/svg"%0A  width="24"%0A  height="24"%0A  viewBox="0 0 24 24"%0A  fill="none"%0A  stroke="currentColor"%0A  stroke-width="2"%0A  stroke-linecap="round"%0A  stroke-linejoin="round"%0A  class="icon icon-tabler icons-tabler-outline icon-tabler-list"%0A>%0A  <path stroke="none" d="M0 0h24v24H0z" fill="none" />%0A  <path d="M9 6l11 0" />%0A  <path d="M9 12l11 0" />%0A  <path d="M9 18l11 0" />%0A  <path d="M5 6l0 .01" />%0A  <path d="M5 12l0 .01" />%0A  <path d="M5 18l0 .01" />%0A</svg>';var v_='data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">%0A  <circle cx="12" cy="12" r="10" />%0A  <circle cx="12" cy="12" r="6" />%0A  <circle cx="12" cy="12" r="2" />%0A</svg>%0A';var at=t=>v`<sl-icon src=${t}></sl-icon>`,or=at(H1),Gst=at(W1),Zst=at(q1),y_=at(V1),$_=at(U1),Al=at(K1),w_=at(G1),k_=at(Z1),Tl=at(Y1),x_=at(J1),__=at(X1),S_=at(Q1),Ms=at(t_),Yst=at(e_),Jst=at(i_),Cl=at(o_),E_=at(s_),sr=at(n_),A_=at(r_),T_=at(a_),C_=at(l_),Xst=at(c_),z_=at(d_),M_=at(u_),O_=at(p_),P_=at(h_),N_=at(f_),L_=at(m_),I_=at(g_),R_=at(b_),D_=at(v_);var JI=[["push",O_,t=>t("Push")],["pop",P_,t=>t("Pop")],["empty",N_,t=>t("Empty Check")],["none",M_,t=>t("Keep")]],nr=class{constructor(e){this.parentComponent=e}render(e,i,o){let{type:s,data:n}=e,{msg:r}=this.parentComponent,a=this.parentComponent.settings.permissions[s],l=r(s==="node"?"Node":"Edge"),c=(d,p,m)=>i(b=>b.type==="edge"?d(b.data):{},p,m),u=r(s==="node"?"Delete node":"Delete transition");return ir(`${s}:${n.id}`,v`
            <div class="editing-bar" role="group" aria-label=${l} contenteditable="false">
                ${s==="node"?v`
                    <sl-input
                        label=${r("Label")} placeholder=${r("Label")} size="small"
                        .value=${n.label||""} ?disabled=${!a.change}
                        @sl-input=${d=>i(()=>({label:this.value(d)}))}
                        autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"
                    ></sl-input>
                    <div class="editing-bar__checks">
                        <sl-checkbox
                            name="initial" size="small" ?checked=${n.initial} ?disabled=${n.initial||!a.change}
                            @sl-change=${d=>i(()=>({initial:this.checked(d)}))}
                        ><span title=${r("Initial")}>${r("Initial")}</span></sl-checkbox>
                        <sl-checkbox
                            name="final" size="small" ?checked=${n.final} ?disabled=${!a.change}
                            @sl-change=${d=>i(()=>({final:this.checked(d)}))}
                        ><span title=${r("Final")}>${r("Final")}</span></sl-checkbox>
                    </div>
                `:v`
                    ${this.edgeFields(n,c)}
                `}
                ${a.delete?v`
                    <sl-button class="editing-bar__delete" circle size="small"
                        title=${u} @click=${o}>${Ms}</sl-button>
                `:null}
            </div>
        `)}value(e){return e.currentTarget.value}checked(e){return e.currentTarget.checked}symbolInput(e,i,o){let s=this.parentComponent.forcedAlphabet,n=!this.parentComponent.settings.permissions.edge.change,r=e.symbols[i]??"",a=c=>{let u=this.value(c);o(d=>{let p=[...d.symbols];return p[i]=u,{symbols:p}})},l=this.parentComponent.msg("Symbol");return s.length?v`
            <sl-select label=${l} placeholder=${l} .value=${r} size="small" hoist
                ?disabled=${n} @sl-change=${a}>
                ${s.map(c=>v`<sl-option value=${c}>${c}</sl-option>`)}
            </sl-select>
        `:v`
            <sl-input label=${l} placeholder=${l} .value=${r} size="small" maxlength="1"
                ?disabled=${n} @sl-input=${a} autocomplete="off" autocorrect="off"
                autocapitalize="off" spellcheck="false"></sl-input>
        `}edgeFields(e,i){let{msg:o}=this.parentComponent,{add:s,change:n,delete:r}=this.parentComponent.settings.permissions.edge,a=(u,d)=>i(p=>({stackOperations:p.stackOperations?.map((b,y)=>u===y?{...b,...d}:b)})),l=e.from===e.to,c=u=>{let d=Number(this.value(u));i(()=>l?{loopAngle:d%360}:{bend:d/100},"change",u.type==="change")};return v`
            <div class="editing-bar__edge-fields">
                ${e.symbols.map((u,d)=>{let p=e.stackOperations?.[d];return v`
                        <div class="editing-bar__symbol">
                            ${this.symbolInput(e,d,i)}
                            ${r&&e.symbols.length>1?v`
                                <sl-button circle size="small" title=${o("Remove symbol")}
                                    @click=${()=>i(m=>({symbols:m.symbols.filter((b,y)=>y!==d),stackOperations:m.stackOperations?.filter((b,y)=>y!==d)}),"delete")}>${Ms}</sl-button>
                            `:null}
                            ${p?v`
                                <sl-input size="small" label=${o("Stack")} placeholder=${o("Stack")} .value=${p.symbol}
                                    ?disabled=${!n||p.operation==="empty"||p.operation==="none"}
                                    @sl-input=${m=>a(d,{symbol:this.value(m)})}></sl-input>
                                <sl-input size="small" label=${o("If")} placeholder=${o("If")} .value=${p.condition}
                                    ?disabled=${!n||p.operation==="empty"}
                                    @sl-input=${m=>a(d,{condition:this.value(m)})}></sl-input>
                                <div class="editing-bar__stack-actions" role="group" aria-label=${o("Stack Actions")}>
                                    ${JI.map(([m,b,y])=>v`
                                        <sl-button circle size="small" title=${y(o)}
                                            variant=${p.operation===m?"primary":"default"}
                                            ?disabled=${!n}
                                            @click=${()=>a(d,{operation:m,...m==="empty"||m==="none"?{symbol:""}:{},...m==="empty"?{condition:""}:{}})}>${b}</sl-button>
                                    `)}
                                </div>
                            `:null}
                        </div>
                    `})}
                ${s?v`
                    <sl-button size="small" circle title=${o("Add symbol")} @click=${()=>i(u=>({symbols:[...u.symbols,""],stackOperations:u.stackOperations&&[...u.stackOperations,{operation:"none",symbol:"",condition:""}]}),"add")}>${or}</sl-button>
                `:null}
                <label class="editing-bar__range">
                    ${o(l?"Position":"Bend")}
                    <input type="range" min=${l?0:-100} max=${l?360:100}
                        .value=${String(l?e.loopAngle??45:(e.bend??0)*100)}
                        ?disabled=${!n}
                        @input=${c} @change=${c}>
                </label>
            </div>
        `}};var _o=(t,e)=>({x:t.x-e.x,y:t.y-e.y}),Ps=t=>Math.hypot(t.x,t.y),j_=t=>{let e=Ps(t)||1;return{x:t.x/e,y:t.y/e}},Wi=(t,e,i)=>({x:t.x+e.x*i,y:t.y+e.y*i});function zl(t){let e=Math.abs(t),i=(e*.5+.5)*Math.PI;return Math.sign(t)*(e*.5+.5)*Math.abs(Math.cos(i))}function XI(t,e,i){let o=zl(i);return{x:(t.x+e.x)/2+(e.y-t.y)*o,y:(t.y+e.y)/2-(e.x-t.x)*o}}var QI=(t,e,i,o)=>{let s=1-o;return{x:s*s*t.x+2*s*o*e.x+o*o*i.x,y:s*s*t.y+2*s*o*e.y+o*o*i.y}};function F_(t,e,i){let o=i===1?0:1,s=i===1?1:0;for(let n=0;n<24;n++){let r=(o+s)/2;Ps(_o(t(r),e))<25?o=r:s=r}return s}function tR(t){return t===""?[]:t.split(`
`)}function B_(t){let e={x:-t.y,y:t.x};return e.y>1e-6||Math.abs(e.y)<=1e-6&&e.x<0?{x:-e.x,y:-e.y}:e}function eR(t,e,i){let s=(450-(e%360+360)%360)*Math.PI/180,n={x:Math.cos(s),y:-Math.sin(s)},r=Wi(t,n,25),a=Math.atan2(Math.sqrt(25**2-((25**2+25**2-20**2)/50)**2),(25**2+25**2-20**2)/50-25),l=Math.atan2(n.y,n.x)-a,c=Math.atan2(n.y,n.x)+a,u=p=>({x:r.x+20*Math.cos(p),y:r.y+20*Math.sin(p)}),d=[];for(let p=0;p<=24;p++)d.push(u(l+(c-l)*p/24));return{points:d,lines:i,labelOn:Wi(r,n,20),labelSide:n}}function iR(t,e,i,o){let s={points:[],lines:o,labelOn:t,labelSide:{x:0,y:-1}};if(Ps(_o(e,t))<=50)return s;if(!i){let d=j_(_o(e,t)),p=Wi(t,d,25),m=Wi(e,d,-25);return{points:[p,m],lines:o,labelOn:{x:(t.x+e.x)/2,y:(t.y+e.y)/2},labelSide:B_(d)}}let n=XI(t,e,i),r=d=>QI(t,n,e,d),a=F_(r,t,1),l=F_(r,e,-1);if(a>=l)return s;let c=[];for(let d=0;d<=24;d++)c.push(r(a+(l-a)*d/24));let u=j_(_o(r(.52),r(.48)));return{points:c,lines:o,labelOn:r(.5),labelSide:B_(u)}}function oR(t,e){let i=1/0;for(let o=0;o<t.length-1;o++){let s=t[o],n=t[o+1].x-s.x,r=t[o+1].y-s.y,a=n*n+r*r,l=a?Math.min(1,Math.max(0,((e.x-s.x)*n+(e.y-s.y)*r)/a)):0;i=Math.min(i,Math.hypot(e.x-s.x-l*n,e.y-s.y-l*r))}return i}function sR(t,e,i,o){let s=[...e].filter(([c,u])=>c!==i&&Ps(_o(u,t))<=131),n={x:-1,y:0},r=1/0;for(let c=0;c<16;c++){let u=Math.ceil(c/2)*(c%2?1:-1),d=Math.PI+u*Math.PI/8,p={x:Math.cos(d),y:Math.sin(d)},m=0;for(let b=29;b<=100;b+=8){let y=Wi(t,p,b);if(s.some(([,x])=>Ps(_o(y,x))<31)&&(m+=2),o.some(x=>x.points.length>1&&oR(x.points,y)<9)&&m++,m>=r)break}if(m<r&&(n=p,r=m,m===0))break}let a=Wi(t,n,100),l=Wi(t,n,25);return[a,l]}function Os(t,e,i){t.left=Math.min(t.left,e),t.right=Math.max(t.right,e),t.top=Math.min(t.top,i),t.bottom=Math.max(t.bottom,i)}function Ml(t,e,i){let o=new Map(t.map(c=>[c.id,i?.get(c.id)??{x:c.x??0,y:c.y??0}])),s=new Map;for(let c of e){let u=o.get(c.from),d=o.get(c.to);if(!u||!d)continue;let p=tR(c.label);s.set(c.id,c.from===c.to?eR(u,c.loopAngle??45,p):iR(u,d,c.bend,p))}let n=t.find(c=>c.initial),r=n&&sR(o.get(n.id),o,n.id,[...s.values()]),a={left:1/0,top:1/0,right:-1/0,bottom:-1/0};for(let{x:c,y:u}of o.values())Os(a,c-25,u-25),Os(a,c+25,u+25);for(let c of s.values()){for(let{x:u,y:d}of c.points)Os(a,u,d);Os(a,c.labelOn.x,c.labelOn.y)}for(let{x:c,y:u}of r??[])Os(a,c,u);let l=a.left>a.right?{x:0,y:0,width:0,height:0}:{x:a.left,y:a.top,width:a.right-a.left,height:a.bottom-a.top};return{centres:o,edges:s,initial:r,bounds:l}}var H_=t=>t.map(({x:e,y:i})=>`${e},${i}`).join(" ");var qi=t=>`n${t}`,W_=t=>`e${t}`,ni=t=>Number(t.slice(1)),nR=.2,rr=class extends EventTarget{constructor(i,o){super();this.lifetime=new AbortController;this.stopWatching=()=>{};this._interactive=!0;this.mode="idle";this.lockNodeAdd=!1;this.lockEdgeAdd=!1;this.selection=new Set;this.toggleMode=()=>{};this.hasFitted=!1;this.can=i=>i==="move"?this.canMoveNodes:i==="connect"?this.canConnect:i==="select";this.select=i=>{if(i.defaultPrevented)return;let{keys:o}=i.detail;if(this._ac.mode==="simulate"){let s=o.find(n=>n.startsWith("e"));s&&this.dispatchEvent(new CustomEvent("edge-select",{detail:ni(s)}));return}this.editing&&(this.selection=new Set(o),this._ac.requestUpdate())};this.move=i=>{let o=i.detail.items.filter(({key:s})=>s.startsWith("n")&&this._a.getNode(ni(s)));if(!this.canMoveNodes||!o.length)return i.preventDefault();this._a.nodes.update(o.map(({key:s,x:n,y:r})=>({id:ni(s),x:Math.round(n+25),y:Math.round(r+25)}))),this.commitEdit()};this.moving=i=>{let{items:o,state:s}=i.detail,n=this._a.nodes.get().find(a=>a.initial),r=n&&o.find(({key:a})=>a===qi(n.id));r&&(this.moved=s==="move"?new Map([[n.id,{x:r.x+25,y:r.y+25}]]):void 0,this._ac.requestUpdate())};this.connecting=i=>{let{state:o,from:s,to:n}=i.detail,r=o==="move"&&s&&n&&this.canConnect?[ni(s.split(":")[0]),ni(n.split(":")[0])]:void 0,a=r&&this._a.getNode(r[0])&&this._a.getNode(r[1])?{from:r[0],to:r[1]}:void 0;a&&i.preventDefault(),!(a?.from===this.pending?.from&&a?.to===this.pending?.to)&&(this.pending=a,this._ac.requestUpdate())};this.connect=i=>{this.pending=void 0;let o=ni(i.detail.from.split(":")[0]),s=ni(i.detail.to.split(":")[0]);if(!this.canConnect||!this._a.getNode(o)||!this._a.getNode(s))return i.preventDefault();this.insertTransition(o,s),this.selection=new Set([qi(s)]),this.mode==="addEdge"&&!this.lockEdgeAdd&&(this.mode="idle"),this.commitEdit()};this.background=i=>{if(!this.canAddNode)return;let{gesture:o,point:s,pointerType:n}=i.detail;o==="longpress"&&n!=="touch"||o==="click"&&this.mode!=="addNode"||(o==="click"&&!this.lockNodeAdd&&(this.mode="idle"),this.insertAndSelectNode({x:s.x,y:s.y}))};this._a=i,this._ac=o,this.editingBar=new nr(o),this.watch(i),this.signal.addEventListener("abort",()=>{this.stopWatching()}),this.listenToKeys()}get signal(){return this.lifetime.signal}get automaton(){return this._a}get component(){return this._ac}get interactive(){return this._interactive}watch(i){this.stopWatching(),this.stopWatching=i.subscribe(()=>{this.cachedErrors=void 0,this.cachedLayout=void 0,this._ac.requestUpdate()})}destroy(){this.signal.aborted||(this.lifetime.abort(),this.mode="idle")}loaded(){this.selection=new Set,this.dropPreview=void 0,this.invalidate(),!this.hasFitted&&(this.hasFitted=!0,this._ac.updateComplete.then(()=>this._ac.viewport.fit({follow:"none"})))}invalidate(){this.cachedErrors=void 0,this.cachedLayout=void 0,this._ac.requestUpdate()}setInteractive(i){this._interactive=i,i||(this.mode="idle",this.dropPreview=void 0)}setAutomaton(i){this.mode="idle",this.selection=new Set,this.hoveredNodeId=void 0,this._a=i,this.watch(i),this.invalidate()}get errors(){return this.cachedErrors??=this._a.checkAutomaton()}get nodeWarnings(){return this.hoveredNodeId===void 0?[]:this.errors.filter(i=>i.node?.id===this.hoveredNodeId)}get layout(){return this.cachedLayout??=Ml(this._a.nodes.get(),this._a.transitions.get())}get initialArrow(){return(this.moved?Ml(this._a.nodes.get(),this._a.transitions.get(),this.moved):this.layout).initial}hasError(i){return this._a.showErrors&&this.errors.some(o=>o.node?.id===i)}hoverNode(i){let o=i!==void 0&&this.errors.some(s=>s.node?.id===i)?i:void 0;o!==this.hoveredNodeId&&(this.hoveredNodeId=o,this._ac.requestUpdate())}get multipleSelection(){return this.editing&&!matchMedia("(pointer: coarse)").matches}get editing(){return this._interactive&&this._ac.mode==="edit"}get canAddNode(){return this.editing&&this._ac.settings.permissions.node.add}get canMoveNodes(){return this.editing&&this._ac.settings.permissions.node.change}get canConnect(){return this.editing&&this._ac.settings.permissions.edge.add}get canvas(){return this._ac.shadowRoot?.querySelector("#graphCanvas")??null}scenePoint(i){let o=this.canvas?.getBoundingClientRect();if(!(!o||i.x<o.left||i.x>=o.right||i.y<o.top||i.y>=o.bottom))return this._ac.scene.toScene(i.x,i.y)}clearSelection(){this.selection.size&&(this.selection=new Set,this._ac.requestUpdate())}get selected(){let i=[],o=[];for(let s of this.selection){let n=s.startsWith("n")?this._a.getNode(ni(s)):this._a.getTransition(ni(s));n&&(s.startsWith("n")?i.push(n):o.push(n))}return{nodes:i,edges:o}}get editableSelection(){if(!this.editing)return;let{nodes:i,edges:o}=this.selected;if(i.length+o.length===1)return i.length?{type:"node",data:i[0]}:{type:"edge",data:o[0]}}commitEdit(){this._ac.commitGraphEdit(),this._ac.requestUpdate()}insertAndSelectNode(i){let o=this._a,s={x:Math.round(i.x),y:Math.round(i.y),id:o.getNewNodeId(),label:o.getNewNodeLabel(),initial:o.nodes.length===0,final:!1};o.addNode(s),this.selection=new Set([qi(s.id)]),this.commitEdit()}insertNodeFromButton(i){if(!this.canAddNode)return;let o=this.canvas,s=i?this.scenePoint(i):o&&(()=>{let{left:n,top:r,width:a,height:l}=o.getBoundingClientRect();return this._ac.scene.toScene(n+a/2,r+l/2)})();s&&(this.mode="idle",this.insertAndSelectNode(s))}previewNodeDrop(i){let o=i&&this.canAddNode?this.scenePoint(i):void 0;!this.dropPreview&&!o||(this.dropPreview=o,this._ac.requestUpdate())}planTransition(i,o){let s=this._a,n=s.transitions.get(),r=n.find(d=>d.from===i&&d.to===o),a=i===o?void 0:n.find(d=>d.from===o&&d.to===i),l=a?nR:void 0,c=this._ac.forcedAlphabet[0]||"a",u={from:i,to:o,...r,...l?{bend:l}:{},id:r?.id??s.getNewTransitionId(),label:"",symbols:[...r?.symbols??[],c]};if(s.type==="pda"){let d=r?.symbols.map((p,m)=>r.stackOperations?.[m]??{operation:"none",symbol:p,condition:""})??[];u.stackOperations=[...d,{operation:"none",symbol:c,condition:""}]}return u.label=s.getTransitionLabel(u),{transition:u,existing:r,reverse:a,bend:l}}insertTransition(i,o){let{transition:s,existing:n,reverse:r,bend:a}=this.planTransition(i,o);r&&this._a.transitions.update({id:r.id,bend:a}),n?this._a.transitions.update(s):this._a.addTransition(s)}deleteSelection(){let{permissions:i}=this._ac.settings,{nodes:o,edges:s}=this.selected,n=i.node.delete?o:[],r=i.edge.delete?s:[];if(!(!this.editing||!n.length&&!r.length)){for(let a of r)this._a.removeTransition(a.id);for(let a of n)this._a.removeNode(a.id);this.selection=new Set,this.commitEdit()}}renderEditingBar(){let i=this.editableSelection;if(!i)return;let o=()=>{let s=this.editableSelection;return s?.type===i.type&&s.data.id===i.data.id?s:void 0};return this.editingBar.render(i,(s,n="change",r=!0)=>{let a=o();if(!a||!this._ac.settings.permissions[a.type][n])return;let l=s(a);a.type==="node"?this._a.updateNode(a.data.id,l):this._a.updateTransition(a.data.id,l),r?this.commitEdit():this._ac.requestUpdate()},()=>{o()&&this.deleteSelection()})}toggleTool(i){this.mode=this.mode===i?"idle":i,this._ac.requestUpdate()}listenToKeys(){this._ac.addEventListener("keydown",i=>{i.key==="m"&&i.ctrlKey&&(i.preventDefault(),this.toggleMode()),!(!this._interactive||i.composedPath().some(s=>s instanceof HTMLElement&&(s.classList.contains("editing-bar")||s.classList.contains("definition-pane")||s.localName==="stack-extension")))&&((i.key==="Delete"||i.key==="Backspace")&&this.selection.size&&(i.preventDefault(),this.deleteSelection()),i.key==="Escape"&&(i.preventDefault(),this.mode="idle",this.dropPreview=void 0,this.selection=new Set,this._a.clearHighlights(),this._ac.requestUpdate()),i.key==="q"&&i.ctrlKey&&!i.shiftKey&&this.canAddNode&&(i.preventDefault(),this.toggleTool("addNode")),i.key==="Q"&&i.ctrlKey&&i.shiftKey&&(i.preventDefault(),this.lockNodeAdd=!this.lockNodeAdd,this._ac.requestUpdate()),i.key==="e"&&i.ctrlKey&&!i.shiftKey&&this._ac.settings.permissions.edge.add&&(i.preventDefault(),this.toggleTool("addEdge")),i.key==="E"&&i.ctrlKey&&i.shiftKey&&(i.preventDefault(),this.lockEdgeAdd=!this.lockEdgeAdd,this._ac.requestUpdate()))},{signal:this.signal})}};O();var rR=["top","right","bottom","left"],ar=50,aR=t=>["above","right","below","left"][Math.round((t%360+360)%360/90)%4];function V_(t,e,i){let o=t.from===t.to;return v`
        <ww-path class=${i.class} data-ww-key=${q(i.key)} from=${qi(t.from)} to=${qi(t.to)} marker-end="arrow"
            loop=${q(o?t.loopAngle??45:void 0)}
            bend=${q(!o&&t.bend?zl(t.bend):void 0)}
            ?selectable=${i.key!==void 0} ?selected=${i.selected}
            aria-label=${q(i.key===void 0?void 0:e.replace(/\s+/g," ").trim())}>
            ${e.trim()===""?M:v`<ww-text class="label" side=${o?aR(t.loopAngle??45):"above"}>${e}</ww-text>`}
        </ww-path>`}function U_(t){let{automaton:e,layout:i,selection:o,editing:s}=t,{msg:n}=t.component,r={top:n("Connect from top"),left:n("Connect from left"),bottom:n("Connect from bottom"),right:n("Connect from right")},a=t.canConnect,l=t.mode==="addEdge",c=o.size===1,u=t.pending&&t.planTransition(t.pending.from,t.pending.to),d=t.initialArrow;return v`<ww-scene id="graphCanvas" part="canvas" contenteditable="false"
        class=${J({"node-drop-preview":!!t.dropPreview,"scene--adding":t.mode==="addNode"})}
        select=${t.multipleSelection?"multiple":"single"} move-step="10" connect-click
        data-ww-viewport="canvas" data-ww-viewport-zoom="0.5 5" data-ww-viewport-wheel="zoom" data-ww-viewport-resize="centre"
        data-ww-viewport-fit-padding="40" data-ww-viewport-fit-max="1" data-ww-viewport-follow="none"
        @ww-select=${t.select} @ww-move=${t.move} @ww-moving=${t.moving} @ww-connect=${t.connect}
        @ww-connecting=${t.connecting} @ww-background=${t.background} @pointerdown=${()=>t.hoverNode()}
        @contextmenu=${p=>p.preventDefault()}>
        ${Qo(e.transitions.get(),p=>p.id,p=>{let m=W_(p.id),b=u?.existing?.id===p.id?u.transition:p,y=u?.reverse?.id===p.id?u.bend:b.bend;return V_({...b,bend:y},b.label,{class:`edge${p.highlight?" active":""}${b!==p?" planned":""}`,key:m,selected:o.has(m)})})}
        ${u&&!u.existing?V_({from:u.transition.from,to:u.transition.to,bend:u.bend,loopAngle:u.transition.loopAngle},u.transition.label,{class:"edge planned"}):M}
        ${d?v`<ww-path class="edge" .points=${d} marker-end="arrow"></ww-path>`:M}
        ${Qo(e.nodes.get(),p=>p.id,p=>{let m=qi(p.id),{x:b,y}=i.centres.get(p.id),x=o.has(m),w=J({state:!0,final:p.final,active:p.highlight==="active",error:p.highlight!=="active"&&t.hasError(p.id)});return v`
                <ww-node class=${w} part="state" data-ww-key=${m} outline="circle" x=${b-25} y=${y-25} width=${ar} height=${ar}
                    aria-label=${p.label} ?selectable=${s} ?movable=${t.canMoveNodes} ?selected=${x}
                    @pointerenter=${()=>t.hoverNode(p.id)} @pointerleave=${()=>t.hoverNode()}>
                    <span class="state__ring"></span>
                    <span class="state__label">${p.label}</span>
                    <span class="state__target" data-ww-port="in" data-ww-accept="wire"></span>
                    ${a&&(l||x&&c)?rR.map(k=>v`
                        <span class="state__port state__port--${k}" data-ww-port=${k} data-ww-side=${k} data-ww-link="wire"
                            aria-label=${r[k]} title=${r[k]}></span>`):M}
                </ww-node>`})}
        ${t.dropPreview?v`
            <ww-node class="state state--preview" x=${t.dropPreview.x-25} y=${t.dropPreview.y-25}
                width=${ar} height=${ar}>
                <span class="state__ring"></span>
                <span class="state__label">${e.getNewNodeLabel()}</span>
            </ww-node>`:M}
    </ww-scene>`}O();O();var K_=P`
  :host(:not(:focus-within)) {
    position: absolute !important;
    width: 1px !important;
    height: 1px !important;
    clip: rect(0 0 0 0) !important;
    clip-path: inset(50%) !important;
    border: none !important;
    overflow: hidden !important;
    white-space: nowrap !important;
    padding: 0 !important;
  }
`;O();var lr=class extends V{render(){return v` <slot></slot> `}};lr.styles=[Z,K_];O();var G_=P`
  :host {
    display: inline-flex;
  }

  .badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: max(12px, 0.75em);
    font-weight: var(--sl-font-weight-semibold);
    letter-spacing: var(--sl-letter-spacing-normal);
    line-height: 1;
    border-radius: var(--sl-border-radius-small);
    border: solid 1px var(--sl-color-neutral-0);
    white-space: nowrap;
    padding: 0.35em 0.6em;
    user-select: none;
    -webkit-user-select: none;
    cursor: inherit;
  }

  /* Variant modifiers */
  .badge--primary {
    background-color: var(--sl-color-primary-600);
    color: var(--sl-color-neutral-0);
  }

  .badge--success {
    background-color: var(--sl-color-success-600);
    color: var(--sl-color-neutral-0);
  }

  .badge--neutral {
    background-color: var(--sl-color-neutral-600);
    color: var(--sl-color-neutral-0);
  }

  .badge--warning {
    background-color: var(--sl-color-warning-600);
    color: var(--sl-color-neutral-0);
  }

  .badge--danger {
    background-color: var(--sl-color-danger-600);
    color: var(--sl-color-neutral-0);
  }

  /* Pill modifier */
  .badge--pill {
    border-radius: var(--sl-border-radius-pill);
  }

  /* Pulse modifier */
  .badge--pulse {
    animation: pulse 1.5s infinite;
  }

  .badge--pulse.badge--primary {
    --pulse-color: var(--sl-color-primary-600);
  }

  .badge--pulse.badge--success {
    --pulse-color: var(--sl-color-success-600);
  }

  .badge--pulse.badge--neutral {
    --pulse-color: var(--sl-color-neutral-600);
  }

  .badge--pulse.badge--warning {
    --pulse-color: var(--sl-color-warning-600);
  }

  .badge--pulse.badge--danger {
    --pulse-color: var(--sl-color-danger-600);
  }

  @keyframes pulse {
    0% {
      box-shadow: 0 0 0 0 var(--pulse-color);
    }
    70% {
      box-shadow: 0 0 0 0.5rem transparent;
    }
    100% {
      box-shadow: 0 0 0 0 transparent;
    }
  }
`;O();var ri=class extends V{constructor(){super(...arguments),this.variant="primary",this.pill=!1,this.pulse=!1}render(){return v`
      <span
        part="base"
        class=${J({badge:!0,"badge--primary":this.variant==="primary","badge--success":this.variant==="success","badge--neutral":this.variant==="neutral","badge--warning":this.variant==="warning","badge--danger":this.variant==="danger","badge--pill":this.pill,"badge--pulse":this.pulse})}
        role="status"
      >
        <slot></slot>
      </span>
    `}};ri.styles=[Z,G_];g([$({reflect:!0})],ri.prototype,"variant",2);g([$({type:Boolean,reflect:!0})],ri.prototype,"pill",2);g([$({type:Boolean,reflect:!0})],ri.prototype,"pulse",2);O();var Z_=P`
  :host {
    display: inline-block;
  }

  .tab {
    display: inline-flex;
    align-items: center;
    font-family: var(--sl-font-sans);
    font-size: var(--sl-font-size-small);
    font-weight: var(--sl-font-weight-semibold);
    border-radius: var(--sl-border-radius-medium);
    color: var(--sl-color-neutral-600);
    padding: var(--sl-spacing-medium) var(--sl-spacing-large);
    white-space: nowrap;
    user-select: none;
    -webkit-user-select: none;
    cursor: pointer;
    transition:
      var(--transition-speed) box-shadow,
      var(--transition-speed) color;
  }

  .tab:hover:not(.tab--disabled) {
    color: var(--sl-color-primary-600);
  }

  :host(:focus) {
    outline: transparent;
  }

  :host(:focus-visible) {
    color: var(--sl-color-primary-600);
    outline: var(--sl-focus-ring);
    outline-offset: calc(-1 * var(--sl-focus-ring-width) - var(--sl-focus-ring-offset));
  }

  .tab.tab--active:not(.tab--disabled) {
    color: var(--sl-color-primary-600);
  }

  .tab.tab--closable {
    padding-inline-end: var(--sl-spacing-small);
  }

  .tab.tab--disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .tab__close-button {
    font-size: var(--sl-font-size-small);
    margin-inline-start: var(--sl-spacing-small);
  }

  .tab__close-button::part(base) {
    padding: var(--sl-spacing-3x-small);
  }

  @media (forced-colors: active) {
    .tab.tab--active:not(.tab--disabled) {
      outline: solid 1px transparent;
      outline-offset: -3px;
    }
  }
`;O();var lR=0,ce=class extends V{constructor(){super(...arguments),this.localize=new ft(this),this.attrId=++lR,this.componentId=`sl-tab-${this.attrId}`,this.panel="",this.active=!1,this.closable=!1,this.disabled=!1,this.tabIndex=0}connectedCallback(){super.connectedCallback(),this.setAttribute("role","tab")}handleCloseClick(t){t.stopPropagation(),this.emit("sl-close")}handleActiveChange(){this.setAttribute("aria-selected",this.active?"true":"false")}handleDisabledChange(){this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.disabled&&!this.active?this.tabIndex=-1:this.tabIndex=0}render(){return this.id=this.id.length>0?this.id:this.componentId,v`
      <div
        part="base"
        class=${J({tab:!0,"tab--active":this.active,"tab--closable":this.closable,"tab--disabled":this.disabled})}
      >
        <slot></slot>
        ${this.closable?v`
              <sl-icon-button
                part="close-button"
                exportparts="base:close-button__base"
                name="x-lg"
                library="system"
                label=${this.localize.term("close")}
                class="tab__close-button"
                @click=${this.handleCloseClick}
                tabindex="-1"
              ></sl-icon-button>
            `:""}
      </div>
    `}};ce.styles=[Z,Z_];ce.dependencies={"sl-icon-button":gt};g([W(".tab")],ce.prototype,"tab",2);g([$({reflect:!0})],ce.prototype,"panel",2);g([$({type:Boolean,reflect:!0})],ce.prototype,"active",2);g([$({type:Boolean,reflect:!0})],ce.prototype,"closable",2);g([$({type:Boolean,reflect:!0})],ce.prototype,"disabled",2);g([$({type:Number,reflect:!0})],ce.prototype,"tabIndex",2);g([K("active")],ce.prototype,"handleActiveChange",1);g([K("disabled")],ce.prototype,"handleDisabledChange",1);O();var Y_=P`
  :host {
    --indicator-color: var(--sl-color-primary-600);
    --track-color: var(--sl-color-neutral-200);
    --track-width: 2px;

    display: block;
  }

  .tab-group {
    display: flex;
    border-radius: 0;
  }

  .tab-group__tabs {
    display: flex;
    position: relative;
  }

  .tab-group__indicator {
    position: absolute;
    transition:
      var(--sl-transition-fast) translate ease,
      var(--sl-transition-fast) width ease;
  }

  .tab-group--has-scroll-controls .tab-group__nav-container {
    position: relative;
    padding: 0 var(--sl-spacing-x-large);
  }

  .tab-group--has-scroll-controls .tab-group__scroll-button--start--hidden,
  .tab-group--has-scroll-controls .tab-group__scroll-button--end--hidden {
    visibility: hidden;
  }

  .tab-group__body {
    display: block;
    overflow: auto;
  }

  .tab-group__scroll-button {
    display: flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    top: 0;
    bottom: 0;
    width: var(--sl-spacing-x-large);
  }

  .tab-group__scroll-button--start {
    left: 0;
  }

  .tab-group__scroll-button--end {
    right: 0;
  }

  .tab-group--rtl .tab-group__scroll-button--start {
    left: auto;
    right: 0;
  }

  .tab-group--rtl .tab-group__scroll-button--end {
    left: 0;
    right: auto;
  }

  /*
   * Top
   */

  .tab-group--top {
    flex-direction: column;
  }

  .tab-group--top .tab-group__nav-container {
    order: 1;
  }

  .tab-group--top .tab-group__nav {
    display: flex;
    overflow-x: auto;

    /* Hide scrollbar in Firefox */
    scrollbar-width: none;
  }

  /* Hide scrollbar in Chrome/Safari */
  .tab-group--top .tab-group__nav::-webkit-scrollbar {
    width: 0;
    height: 0;
  }

  .tab-group--top .tab-group__tabs {
    flex: 1 1 auto;
    position: relative;
    flex-direction: row;
    border-bottom: solid var(--track-width) var(--track-color);
  }

  .tab-group--top .tab-group__indicator {
    bottom: calc(-1 * var(--track-width));
    border-bottom: solid var(--track-width) var(--indicator-color);
  }

  .tab-group--top .tab-group__body {
    order: 2;
  }

  .tab-group--top ::slotted(sl-tab-panel) {
    --padding: var(--sl-spacing-medium) 0;
  }

  /*
   * Bottom
   */

  .tab-group--bottom {
    flex-direction: column;
  }

  .tab-group--bottom .tab-group__nav-container {
    order: 2;
  }

  .tab-group--bottom .tab-group__nav {
    display: flex;
    overflow-x: auto;

    /* Hide scrollbar in Firefox */
    scrollbar-width: none;
  }

  /* Hide scrollbar in Chrome/Safari */
  .tab-group--bottom .tab-group__nav::-webkit-scrollbar {
    width: 0;
    height: 0;
  }

  .tab-group--bottom .tab-group__tabs {
    flex: 1 1 auto;
    position: relative;
    flex-direction: row;
    border-top: solid var(--track-width) var(--track-color);
  }

  .tab-group--bottom .tab-group__indicator {
    top: calc(-1 * var(--track-width));
    border-top: solid var(--track-width) var(--indicator-color);
  }

  .tab-group--bottom .tab-group__body {
    order: 1;
  }

  .tab-group--bottom ::slotted(sl-tab-panel) {
    --padding: var(--sl-spacing-medium) 0;
  }

  /*
   * Start
   */

  .tab-group--start {
    flex-direction: row;
  }

  .tab-group--start .tab-group__nav-container {
    order: 1;
  }

  .tab-group--start .tab-group__tabs {
    flex: 0 0 auto;
    flex-direction: column;
    border-inline-end: solid var(--track-width) var(--track-color);
  }

  .tab-group--start .tab-group__indicator {
    right: calc(-1 * var(--track-width));
    border-right: solid var(--track-width) var(--indicator-color);
  }

  .tab-group--start.tab-group--rtl .tab-group__indicator {
    right: auto;
    left: calc(-1 * var(--track-width));
  }

  .tab-group--start .tab-group__body {
    flex: 1 1 auto;
    order: 2;
  }

  .tab-group--start ::slotted(sl-tab-panel) {
    --padding: 0 var(--sl-spacing-medium);
  }

  /*
   * End
   */

  .tab-group--end {
    flex-direction: row;
  }

  .tab-group--end .tab-group__nav-container {
    order: 2;
  }

  .tab-group--end .tab-group__tabs {
    flex: 0 0 auto;
    flex-direction: column;
    border-left: solid var(--track-width) var(--track-color);
  }

  .tab-group--end .tab-group__indicator {
    left: calc(-1 * var(--track-width));
    border-inline-start: solid var(--track-width) var(--indicator-color);
  }

  .tab-group--end.tab-group--rtl .tab-group__indicator {
    right: calc(-1 * var(--track-width));
    left: auto;
  }

  .tab-group--end .tab-group__body {
    flex: 1 1 auto;
    order: 1;
  }

  .tab-group--end ::slotted(sl-tab-panel) {
    --padding: 0 var(--sl-spacing-medium);
  }
`;O();var J_=P`
  :host {
    display: contents;
  }
`;O();var Ns=class extends V{constructor(){super(...arguments),this.observedElements=[],this.disabled=!1}connectedCallback(){super.connectedCallback(),this.resizeObserver=new ResizeObserver(t=>{this.emit("sl-resize",{detail:{entries:t}})}),this.disabled||this.startObserver()}disconnectedCallback(){super.disconnectedCallback(),this.stopObserver()}handleSlotChange(){this.disabled||this.startObserver()}startObserver(){let t=this.shadowRoot.querySelector("slot");if(t!==null){let e=t.assignedElements({flatten:!0});this.observedElements.forEach(i=>this.resizeObserver.unobserve(i)),this.observedElements=[],e.forEach(i=>{this.resizeObserver.observe(i),this.observedElements.push(i)})}}stopObserver(){this.resizeObserver.disconnect()}handleDisabledChange(){this.disabled?this.stopObserver():this.startObserver()}render(){return v` <slot @slotchange=${this.handleSlotChange}></slot> `}};Ns.styles=[Z,J_];g([$({type:Boolean,reflect:!0})],Ns.prototype,"disabled",2);g([K("disabled",{waitUntilFirstUpdate:!0})],Ns.prototype,"handleDisabledChange",1);O();var Tt=class extends V{constructor(){super(...arguments),this.tabs=[],this.focusableTabs=[],this.panels=[],this.localize=new ft(this),this.hasScrollControls=!1,this.shouldHideScrollStartButton=!1,this.shouldHideScrollEndButton=!1,this.placement="top",this.activation="auto",this.noScrollControls=!1,this.fixedScrollControls=!1,this.scrollOffset=1}connectedCallback(){let t=Promise.all([customElements.whenDefined("sl-tab"),customElements.whenDefined("sl-tab-panel")]);super.connectedCallback(),this.resizeObserver=new ResizeObserver(()=>{this.repositionIndicator(),this.updateScrollControls()}),this.mutationObserver=new MutationObserver(e=>{let i=e.filter(({target:o})=>{if(o===this)return!0;if(o.closest("sl-tab-group")!==this)return!1;let s=o.tagName.toLowerCase();return s==="sl-tab"||s==="sl-tab-panel"});if(i.length!==0){if(i.some(o=>!["aria-labelledby","aria-controls"].includes(o.attributeName))&&setTimeout(()=>this.setAriaLabels()),i.some(o=>o.attributeName==="disabled"))this.syncTabsAndPanels();else if(i.some(o=>o.attributeName==="active")){let s=i.filter(n=>n.attributeName==="active"&&n.target.tagName.toLowerCase()==="sl-tab").map(n=>n.target).find(n=>n.active);s&&this.setActiveTab(s)}}}),this.updateComplete.then(()=>{this.syncTabsAndPanels(),this.mutationObserver.observe(this,{attributes:!0,attributeFilter:["active","disabled","name","panel"],childList:!0,subtree:!0}),this.resizeObserver.observe(this.nav),t.then(()=>{new IntersectionObserver((i,o)=>{var s;i[0].intersectionRatio>0&&(this.setAriaLabels(),this.setActiveTab((s=this.getActiveTab())!=null?s:this.tabs[0],{emitEvents:!1}),o.unobserve(i[0].target))}).observe(this.tabGroup)})})}disconnectedCallback(){var t,e;super.disconnectedCallback(),(t=this.mutationObserver)==null||t.disconnect(),this.nav&&((e=this.resizeObserver)==null||e.unobserve(this.nav))}getAllTabs(){return this.shadowRoot.querySelector('slot[name="nav"]').assignedElements()}getAllPanels(){return[...this.body.assignedElements()].filter(t=>t.tagName.toLowerCase()==="sl-tab-panel")}getActiveTab(){return this.tabs.find(t=>t.active)}handleClick(t){let i=t.target.closest("sl-tab");i?.closest("sl-tab-group")===this&&i!==null&&this.setActiveTab(i,{scrollBehavior:"smooth"})}handleKeyDown(t){let i=t.target.closest("sl-tab");if(i?.closest("sl-tab-group")===this&&(["Enter"," "].includes(t.key)&&i!==null&&(this.setActiveTab(i,{scrollBehavior:"smooth"}),t.preventDefault()),["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(t.key))){let s=this.tabs.find(a=>a.matches(":focus")),n=this.localize.dir()==="rtl",r=null;if(s?.tagName.toLowerCase()==="sl-tab"){if(t.key==="Home")r=this.focusableTabs[0];else if(t.key==="End")r=this.focusableTabs[this.focusableTabs.length-1];else if(["top","bottom"].includes(this.placement)&&t.key===(n?"ArrowRight":"ArrowLeft")||["start","end"].includes(this.placement)&&t.key==="ArrowUp"){let a=this.tabs.findIndex(l=>l===s);r=this.findNextFocusableTab(a,"backward")}else if(["top","bottom"].includes(this.placement)&&t.key===(n?"ArrowLeft":"ArrowRight")||["start","end"].includes(this.placement)&&t.key==="ArrowDown"){let a=this.tabs.findIndex(l=>l===s);r=this.findNextFocusableTab(a,"forward")}if(!r)return;r.tabIndex=0,r.focus({preventScroll:!0}),this.activation==="auto"?this.setActiveTab(r,{scrollBehavior:"smooth"}):this.tabs.forEach(a=>{a.tabIndex=a===r?0:-1}),["top","bottom"].includes(this.placement)&&Ts(r,this.nav,"horizontal"),t.preventDefault()}}}handleScrollToStart(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft+this.nav.clientWidth:this.nav.scrollLeft-this.nav.clientWidth,behavior:"smooth"})}handleScrollToEnd(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft-this.nav.clientWidth:this.nav.scrollLeft+this.nav.clientWidth,behavior:"smooth"})}setActiveTab(t,e){if(e=Ut({emitEvents:!0,scrollBehavior:"auto"},e),t!==this.activeTab&&!t.disabled){let i=this.activeTab;this.activeTab=t,this.tabs.forEach(o=>{o.active=o===this.activeTab,o.tabIndex=o===this.activeTab?0:-1}),this.panels.forEach(o=>{var s;return o.active=o.name===((s=this.activeTab)==null?void 0:s.panel)}),this.syncIndicator(),["top","bottom"].includes(this.placement)&&Ts(this.activeTab,this.nav,"horizontal",e.scrollBehavior),e.emitEvents&&(i&&this.emit("sl-tab-hide",{detail:{name:i.panel}}),this.emit("sl-tab-show",{detail:{name:this.activeTab.panel}}))}}setAriaLabels(){this.tabs.forEach(t=>{let e=this.panels.find(i=>i.name===t.panel);e&&(t.setAttribute("aria-controls",e.getAttribute("id")),e.setAttribute("aria-labelledby",t.getAttribute("id")))})}repositionIndicator(){let t=this.getActiveTab();if(!t)return;let e=t.clientWidth,i=t.clientHeight,o=this.localize.dir()==="rtl",s=this.getAllTabs(),r=s.slice(0,s.indexOf(t)).reduce((a,l)=>({left:a.left+l.clientWidth,top:a.top+l.clientHeight}),{left:0,top:0});switch(this.placement){case"top":case"bottom":this.indicator.style.width=`${e}px`,this.indicator.style.height="auto",this.indicator.style.translate=o?`${-1*r.left}px`:`${r.left}px`;break;case"start":case"end":this.indicator.style.width="auto",this.indicator.style.height=`${i}px`,this.indicator.style.translate=`0 ${r.top}px`;break}}syncTabsAndPanels(){this.tabs=this.getAllTabs(),this.focusableTabs=this.tabs.filter(t=>!t.disabled),this.panels=this.getAllPanels(),this.syncIndicator(),this.updateComplete.then(()=>this.updateScrollControls())}findNextFocusableTab(t,e){let i=null,o=e==="forward"?1:-1,s=t+o;for(;t<this.tabs.length;){if(i=this.tabs[s]||null,i===null){e==="forward"?i=this.focusableTabs[0]:i=this.focusableTabs[this.focusableTabs.length-1];break}if(!i.disabled)break;s+=o}return i}updateScrollButtons(){this.hasScrollControls&&!this.fixedScrollControls&&(this.shouldHideScrollStartButton=this.scrollFromStart()<=this.scrollOffset,this.shouldHideScrollEndButton=this.isScrolledToEnd())}isScrolledToEnd(){return this.scrollFromStart()+this.nav.clientWidth>=this.nav.scrollWidth-this.scrollOffset}scrollFromStart(){return this.localize.dir()==="rtl"?-this.nav.scrollLeft:this.nav.scrollLeft}updateScrollControls(){this.noScrollControls?this.hasScrollControls=!1:this.hasScrollControls=["top","bottom"].includes(this.placement)&&this.nav.scrollWidth>this.nav.clientWidth+1,this.updateScrollButtons()}syncIndicator(){this.getActiveTab()?(this.indicator.style.display="block",this.repositionIndicator()):this.indicator.style.display="none"}show(t){let e=this.tabs.find(i=>i.panel===t);e&&this.setActiveTab(e,{scrollBehavior:"smooth"})}render(){let t=this.localize.dir()==="rtl";return v`
      <div
        part="base"
        class=${J({"tab-group":!0,"tab-group--top":this.placement==="top","tab-group--bottom":this.placement==="bottom","tab-group--start":this.placement==="start","tab-group--end":this.placement==="end","tab-group--rtl":this.localize.dir()==="rtl","tab-group--has-scroll-controls":this.hasScrollControls})}
        @click=${this.handleClick}
        @keydown=${this.handleKeyDown}
      >
        <div class="tab-group__nav-container" part="nav">
          ${this.hasScrollControls?v`
                <sl-icon-button
                  part="scroll-button scroll-button--start"
                  exportparts="base:scroll-button__base"
                  class=${J({"tab-group__scroll-button":!0,"tab-group__scroll-button--start":!0,"tab-group__scroll-button--start--hidden":this.shouldHideScrollStartButton})}
                  name=${t?"chevron-right":"chevron-left"}
                  library="system"
                  tabindex="-1"
                  aria-hidden="true"
                  label=${this.localize.term("scrollToStart")}
                  @click=${this.handleScrollToStart}
                ></sl-icon-button>
              `:""}

          <div class="tab-group__nav" @scrollend=${this.updateScrollButtons}>
            <div part="tabs" class="tab-group__tabs" role="tablist">
              <div part="active-tab-indicator" class="tab-group__indicator"></div>
              <sl-resize-observer @sl-resize=${this.syncIndicator}>
                <slot name="nav" @slotchange=${this.syncTabsAndPanels}></slot>
              </sl-resize-observer>
            </div>
          </div>

          ${this.hasScrollControls?v`
                <sl-icon-button
                  part="scroll-button scroll-button--end"
                  exportparts="base:scroll-button__base"
                  class=${J({"tab-group__scroll-button":!0,"tab-group__scroll-button--end":!0,"tab-group__scroll-button--end--hidden":this.shouldHideScrollEndButton})}
                  name=${t?"chevron-left":"chevron-right"}
                  library="system"
                  tabindex="-1"
                  aria-hidden="true"
                  label=${this.localize.term("scrollToEnd")}
                  @click=${this.handleScrollToEnd}
                ></sl-icon-button>
              `:""}
        </div>

        <slot part="body" class="tab-group__body" @slotchange=${this.syncTabsAndPanels}></slot>
      </div>
    `}};Tt.styles=[Z,Y_];Tt.dependencies={"sl-icon-button":gt,"sl-resize-observer":Ns};g([W(".tab-group")],Tt.prototype,"tabGroup",2);g([W(".tab-group__body")],Tt.prototype,"body",2);g([W(".tab-group__nav")],Tt.prototype,"nav",2);g([W(".tab-group__indicator")],Tt.prototype,"indicator",2);g([B()],Tt.prototype,"hasScrollControls",2);g([B()],Tt.prototype,"shouldHideScrollStartButton",2);g([B()],Tt.prototype,"shouldHideScrollEndButton",2);g([$()],Tt.prototype,"placement",2);g([$()],Tt.prototype,"activation",2);g([$({attribute:"no-scroll-controls",type:Boolean})],Tt.prototype,"noScrollControls",2);g([$({attribute:"fixed-scroll-controls",type:Boolean})],Tt.prototype,"fixedScrollControls",2);g([rn({passive:!0})],Tt.prototype,"updateScrollButtons",1);g([K("noScrollControls",{waitUntilFirstUpdate:!0})],Tt.prototype,"updateScrollControls",1);g([K("placement",{waitUntilFirstUpdate:!0})],Tt.prototype,"syncIndicator",1);var cR=(t,e)=>{let i=0;return function(...o){window.clearTimeout(i),i=window.setTimeout(()=>{t.call(this,...o)},e)}},X_=(t,e,i)=>{let o=t[e];t[e]=function(...s){o.call(this,...s),i.call(this,o,...s)}};(()=>{if(typeof window>"u")return;if(!("onscrollend"in window)){let e=new Set,i=new WeakMap,o=n=>{for(let r of n.changedTouches)e.add(r.identifier)},s=n=>{for(let r of n.changedTouches)e.delete(r.identifier)};document.addEventListener("touchstart",o,!0),document.addEventListener("touchend",s,!0),document.addEventListener("touchcancel",s,!0),X_(EventTarget.prototype,"addEventListener",function(n,r){if(r!=="scrollend")return;let a=cR(()=>{e.size?a():this.dispatchEvent(new Event("scrollend"))},100);n.call(this,"scroll",a,{passive:!0}),i.set(this,a)}),X_(EventTarget.prototype,"removeEventListener",function(n,r){if(r!=="scrollend")return;let a=i.get(this);a&&n.call(this,"scroll",a,{passive:!0})})}})();O();var Q_=P`
  :host {
    --padding: 0;

    display: none;
  }

  :host([active]) {
    display: block;
  }

  .tab-panel {
    display: block;
    padding: var(--padding);
  }
`;O();var dR=0,Vi=class extends V{constructor(){super(...arguments),this.attrId=++dR,this.componentId=`sl-tab-panel-${this.attrId}`,this.name="",this.active=!1}connectedCallback(){super.connectedCallback(),this.id=this.id.length>0?this.id:this.componentId,this.setAttribute("role","tabpanel")}handleActiveChange(){this.setAttribute("aria-hidden",this.active?"false":"true")}render(){return v`
      <slot
        part="base"
        class=${J({"tab-panel":!0,"tab-panel--active":this.active})}
      ></slot>
    `}};Vi.styles=[Z,Q_];g([$({reflect:!0})],Vi.prototype,"name",2);g([$({type:Boolean,reflect:!0})],Vi.prototype,"active",2);g([K("active")],Vi.prototype,"handleActiveChange",1);O();var t2=P`
    .topmenu__button_group:nth-child(1), .topmenu__button_group:nth-child(3) { display: none; }

    .topmenu {
        position: absolute;

        display: flex;
        flex-direction: row-reverse;
        gap: 10px;

        align-items: flex-start;

        right: 10px;
        top: 10px;
    }

    @container automaton (500px <= width < 560px) {
        .topmenu {
            gap: 2px;
        }
    }

    .topmenu sl-button::part(base),
    .topmenu sl-button::part(label) {
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .topmenu__choices {
        display: flex;
        gap: 6px;
        padding: 6px;
        border: 1px solid var(--sl-panel-border-color);
        border-radius: var(--sl-border-radius-medium);
        background: white;
    }

    .topmenu__button_group {
        display: flex;
        gap: 10px;
        flex-direction: column;
        position: relative;
        cursor: pointer;
        touch-action: manipulation;
    }

    .topmenu__button {
        position: relative;
        z-index: 1500;
    }

    .topmenu__button sl-button {
        position: absolute;
        top: -15px;
        right: -15px;
    }

    .topmenu--hamburger {
        z-index: 2500;
    }

    .topmenu__collapsed_panel {
        position: absolute;
        top: calc(100% + 8px);
        right: 0;
        display: flex;
        gap: 6px;
        padding: 8px;
        background-color: white;
        outline: 1px solid var(--sl-panel-border-color);
        border-radius: var(--sl-border-radius-medium);
    }

    .topmenu__collapsed_panel .topmenu__button_group {
        flex-direction: row;
    }

    .topmenu__collapsed_panel sl-tooltip::part(base__popup) {
        z-index: 2000;
    }

    .topmenu__popup {
        max-width: min(400px, var(--auto-size-available-width, 60vw));
        max-height: min(350px, var(--auto-size-available-height, 350px));
        background-color: white;
        outline: 1px solid var(--sl-panel-border-color);
        border-radius: var(--sl-border-radius-medium);
        font-size: 1rem;
        overflow: auto;
        overflow-wrap: anywhere;
    }

    .topmenu__popup label {
        font-weight: var(--sl-font-weight-semibold);
    }

    .topmenu__note {
        margin-block-start: var(--sl-spacing-x-small);
        color: var(--sl-color-warning-700);
    }

    .definition-pane {
        position: absolute;
        inset-block-start: 58px;
        inset-inline-end: 10px;
        z-index: 2600;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        inline-size: min(400px, calc(100% - 20px));
        max-block-size: min(420px, calc(100% - 68px));
        overflow: hidden;
        border: 1px solid var(--sl-panel-border-color);
        border-radius: var(--sl-border-radius-large);
        background: var(--sl-panel-background-color, white);
        color: var(--sl-color-neutral-900);
        box-shadow: var(--sl-shadow-medium);
        font-family: var(--sl-font-sans);
        font-size: var(--sl-font-size-small);
        overflow-wrap: anywhere;
        user-select: text;
    }

    @container automaton (width < 500px) {
        .definition-pane {
            inset: auto 8px 8px;
            inline-size: auto;
            block-size: min(420px, calc(100% - 68px));
        }
    }

    .definition-pane__close {
        position: absolute;
        inset-block-start: 6px;
        inset-inline-end: 6px;
        z-index: 1;
        display: grid;
        place-items: center;
        inline-size: 32px;
        block-size: 32px;
        padding: 0;
        border: 0;
        border-radius: var(--sl-border-radius-medium);
        background: transparent;
        color: var(--sl-color-neutral-700);
        font: inherit;
        font-size: var(--sl-font-size-x-large);
        cursor: pointer;
    }

    .definition-pane__close:hover {
        background: var(--sl-color-neutral-100);
    }

    .definition-pane sl-tab-group {
        --track-color: transparent;
        display: flex;
        flex: 1;
        flex-direction: column;
        min-block-size: 0;
    }

    .definition-pane sl-tab-group::part(base) {
        flex: 1;
        min-block-size: 0;
    }

    .definition-pane sl-tab-group::part(nav) {
        flex: none;
        padding-inline-end: 44px;
        border-block-end: 1px solid var(--sl-panel-border-color);
    }

    .definition-pane sl-tab-group::part(body) {
        min-block-size: 0;
        overscroll-behavior: contain;
    }

    .definition-pane sl-tab-panel {
        --padding: 12px;
    }

    .definition-pane sl-tab-panel:focus-visible {
        outline: 2px solid var(--sl-color-primary-600);
        outline-offset: -2px;
    }

    .definition-pane sl-tab-panel[name="table"] {
        --padding: 0;
    }

    .definition-summary {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
        margin: 0 0 14px;
    }

    .definition-summary > div {
        padding: 6px 8px;
        border-radius: var(--sl-border-radius-medium);
        background: var(--sl-color-neutral-50);
    }

    .definition-summary dt {
        color: var(--sl-color-neutral-700);
        font-size: var(--sl-font-size-x-small);
        font-weight: var(--sl-font-weight-semibold);
    }

    .definition-summary dd {
        margin: 3px 0 0;
    }

    .definition-transitions-title {
        margin: 0 0 8px;
        font-size: inherit;
        font-weight: var(--sl-font-weight-semibold);
    }

    .definition-transitions {
        border-block-start: 1px solid var(--sl-panel-border-color);
        padding: 5px 0;
    }

    .definition-transitions:last-child {
        padding-block-end: 0;
    }

    .definition-transitions h4 {
        display: inline;
        margin: 0;
        font-size: inherit;
    }

    .definition-transitions ul {
        display: inline;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    .definition-transitions li {
        display: inline;
    }

    .definition-transitions li > code {
        display: inline-block;
        box-sizing: border-box;
        max-inline-size: 100%;
        border-inline-start: 1px solid var(--sl-panel-border-color);
        padding-inline-start: 6px;
    }

    .definition-stack-operation, .definition-empty {
        color: var(--sl-color-neutral-700);
    }

    .definition-empty {
        margin: 0;
    }

    .definition-table {
        width: 100%;
        border-collapse: collapse;
    }

    .definition-table th, .definition-table td {
        padding: 0.25em 0.5em;
        border: 1px solid var(--sl-panel-border-color);
        text-align: center;
    }

    .definition-table th {
        background: var(--sl-color-neutral-50);
    }
`;var So=class extends xo{constructor(i){super(i);this._manualMode=!1;this._mode="simulation";this._previousTransitions={accepted:!1,path:{nodes:[],transitions:[]}};this._currentNode=this._a.getInitialNode(),this._previousTransitions={accepted:this._currentNode?.final??!1,path:{nodes:this._currentNode?[this._currentNode]:[],transitions:[]}}}setManualMode(i){this._manualMode=i}reset(){super.reset(),this._manualMode=!1,this._mode="simulation",this._currentNode=this._a.getInitialNode(),this._previousTransitions={accepted:this._currentNode?.final??!1,path:{nodes:this._currentNode?[this._currentNode]:[],transitions:[]}}}initStepByStep(i,o){if(this._manualMode){this._currentNode=this._a.getInitialNode(),this._currentStep=0,this._currentWordPosition=0,this._previousTransitions.path||(this._previousTransitions.path={nodes:[],transitions:[]}),this._previousTransitions.path.nodes=[this._currentNode],this._previousTransitions.path.transitions=[],this._previousTransitions.accepted=this._currentNode.final,this._previousTransitions.path.stacks&&(this._previousTransitions.path.stacks=[this._previousTransitions.path.stacks[0]]),this._mode="stepByStep",this._graph!==i&&(this._graph=i,i.signal.addEventListener("abort",()=>{this._graph===i&&(this._graph=void 0)},{once:!0}),i.addEventListener("edge-select",async n=>{if(this._mode!=="stepByStep")return;let r=this._a.getTransition(n.detail);if(!r||!this.isValidTransition(r))return;let a=await this.getManualMove(r);if(!a||i.signal.aborted)return;this._previousTransitions.path.nodes.push(a.to),this._previousTransitions.path.transitions.push({transition:r,symbol:a.symbol}),this._previousTransitions.accepted=a.to.final,this._currentNode=a.to,this._currentStep++,this._currentWordPosition+=a.symbol===""?0:1,this.updateStateAfterManualMove(a),this._a.clearHighlights(),this._a.highlightNode(this._currentNode);let l=this.highlightPossibleTransitions(this._currentNode);this._sendStepByStepFeedback(l,o)},{signal:i.signal}));let s=this.highlightPossibleTransitions(this._currentNode);this._sendStepByStepFeedback(s,o,!0)}else super.initStepByStep(i,o)}showMoveDialog(i,o){let s=this._graph;if(!s||s.signal.aborted){o();return}let n=()=>{s.signal.removeEventListener("abort",n),i.removeEventListener("close",n),i.open&&i.close(),i.remove(),o()};s.signal.addEventListener("abort",n,{once:!0}),i.addEventListener("close",n,{once:!0}),s.component.shadowRoot.appendChild(i),i.showModal()}_sendStepByStepFeedback(i,o,s=!1){return this._currentNode.final&&this._currentWordPosition>=this._word.length?(this._graph?.clearSelection(),o({status:Y.ACCEPTED,wordPosition:this._currentWordPosition,step:this._currentStep,simulationResult:this._previousTransitions}),!0):(o({status:i?Y.RUNNING:Y.NO_MOVES,wordPosition:s?0:this._currentWordPosition,step:s?0:this._currentStep,simulationResult:this._previousTransitions}),!1)}goToStep(i){if(!this._manualMode)return super.goToStep(i);if(i<0||i>this._currentStep)return{status:Y.RUNNING,wordPosition:this._currentWordPosition,step:this._currentStep,simulationResult:this._previousTransitions,firstStep:this._currentStep===0,finalStep:!0};this._currentStep=i,this._previousTransitions.path.nodes=this._previousTransitions.path.nodes.slice(0,this._currentStep+1),this._previousTransitions.path.transitions=this._previousTransitions.path.transitions.slice(0,this._currentStep),this._previousTransitions.path.stacks&&(this._previousTransitions.path.stacks=this._previousTransitions.path.stacks.slice(0,this._currentStep+1)),this._currentNode=this._previousTransitions.path.nodes[this._currentStep],this.updateStateAfterGoToStep(this._currentStep),this._currentWordPosition=this._previousTransitions.path.transitions.reduce((s,n)=>s+(n.symbol!==""?1:0),0),this._previousTransitions.accepted=this._currentNode.final,this._a.clearHighlights(),this._a.highlightNode(this._currentNode);let o=this.highlightPossibleTransitions(this._currentNode);return this._currentNode.final&&this._currentWordPosition>=this._word.length?(this._graph?.clearSelection(),{status:Y.ACCEPTED,wordPosition:this._currentWordPosition,step:this._currentStep,simulationResult:this._previousTransitions,firstStep:this._currentStep===0,finalStep:!0}):{status:o?Y.RUNNING:Y.NO_MOVES,wordPosition:this._currentWordPosition,step:this._currentStep,simulationResult:this._previousTransitions,firstStep:this._currentStep===0,finalStep:!0}}};hr();var fr=((t,e)=>Ls(void 0,t,e));var l2=5e4,gR=1e3,li=class extends ki{constructor(i,o,s){super(i,o);this.type="pda";this.startingStack=[];this.extension=document.createElement("stack-extension",{customElementRegistry:s}),this.simulator=new Ol(this),vt.log("Created PDA",this.nodes.get(),this.transitions.get())}saveAutomaton(){throw new Error("Method not implemented.")}getTransitionLabel(i){if(i.stackOperations){let o=i.stackOperations;return i.symbols.map((n,r)=>{let a=o[r].condition||"X";switch(n===""&&(n="ε"),o[r].operation){case"push":return`${n},${a}|${o[r].symbol}${a}`;case"pop":return`${n},${o[r].symbol}|ε`;case"empty":return`${n},Γ₀|Γ₀`;default:return`${n},${a}|${a}`}}).join(`
`)}return i.symbols.length===1?i.symbols[0]===""?"ε":i.symbols[0]:i.symbols.join(", ")}setStartingStack(i){this.startingStack=[...i],this.extension.setStack(i)}displayStack(i){this.extension.contentEditable!=="true"&&this.extension.setStack(i)}},Ol=class extends So{constructor(i){super(i);this._a=i;this._initialStack=[];this._currentStack=[];this._currentNode=this._a.getInitialNode(),this.init(),this._previousTransitions={accepted:this._currentNode?.final??!1,path:{nodes:this._currentNode?[this._currentNode]:[],transitions:[],stacks:[this._currentStack]}}}init(){this._initialStack=[...this._a.startingStack],this._currentStack=[...this._initialStack],this._a.displayStack(this._currentStack)}getPath(){if(this._errors=this._a.checkAutomaton(),this._errors.length>0)return{accepted:!1,path:{nodes:[],transitions:[],stacks:[]},errors:this._errors};let i=new Set,o=(p,m,b)=>`${p.id}-${m}-${b.join(",")}`,s=new Map,n=0,r=!1,a=()=>({accepted:!1,path:{nodes:[],transitions:[],stacks:[]},errors:[new ae("configuration-limit")]}),l=(p,m)=>{let b=(k,T)=>`${k.id}-${T.join(",")}`;if(s.has(b(p,m)))return s.get(b(p,m));let y=new Set,x=new Set,w=[{nodes:[p],transitions:[],stacks:[m]}];for(;w.length>0;){let k=w.shift(),T=k.nodes[k.nodes.length-1],A=k.stacks[k.stacks.length-1];if(x.has(b(T,A)))continue;if(x.add(b(T,A)),y.add(k),n++,n>l2||y.size>gR)return r=!0,y;let S=this._a.getTransitionsFromNode(T).filter(E=>E.symbols.includes(""));for(let E of S){let L=this._a.getNode(E.to);if(!(!E.stackOperations||E.stackOperations.length===0))for(let I=0;I<E.stackOperations.length;I++){let C=E.stackOperations[I];if(E.symbols[I]!==""||C.condition&&C.condition!==A[A.length-1])continue;let D=[...A];if(C.operation==="push")D.push(C.symbol);else if(C.operation==="pop")if(D.length>0&&D[D.length-1]===C.symbol)D.pop();else continue;else if(C.operation==="empty"&&D.length!==0)continue;let nt=[...k.stacks,D];L&&!x.has(b(L,D))&&w.push({nodes:[...k.nodes,L],transitions:[...k.transitions,{transition:E,symbol:""}],stacks:nt})}}}return s.set(b(p,m),y),y},c=this._a.getInitialNode();if(!c)return{accepted:!1,path:{nodes:[],transitions:[],stacks:[]}};let u=l(c,this._initialStack);if(r)return a();let d=Array.from(u).map(p=>({node:p.nodes[p.nodes.length-1],wordIndex:0,stack:p.stacks[p.stacks.length-1],path:p}));for(;d.length>0;){let{node:p,wordIndex:m,stack:b,path:y}=d.shift(),x=o(p,m,b);if(i.has(x))continue;if(i.add(x),++n>l2)return a();if(m>=this._word.length){if(p.final)return{accepted:!0,path:y};continue}let w=this._word[m],k=this._a.getTransitionsFromNode(p);for(let T of k){if(!T.symbols.includes(w))continue;let A=this._a.getNode(T.to);if(A&&!(!T.stackOperations||T.stackOperations.length!==T.symbols.length))for(let S=0;S<T.stackOperations.length;S++){let E=T.stackOperations[S];if(T.symbols[S]!==w||E.condition&&E.condition!==b[b.length-1])continue;let I=[...b];if(E.operation==="push")I.push(E.symbol);else if(E.operation==="pop")if(I.length>0&&I[I.length-1]===E.symbol)I.pop();else continue;else if(E.operation==="empty"&&I.length!==0)continue;let C=l(A,[...I]);if(r)return a();for(let R of C){let D=[...y.nodes,...R.nodes],nt=[...y.transitions,{transition:T,symbol:w},...R.transitions],Pt=[...y.stacks,...R.stacks];d.push({node:R.nodes[R.nodes.length-1],wordIndex:m+1,stack:R.stacks[R.stacks.length-1],path:{nodes:D,transitions:nt,stacks:Pt}})}}}}return{accepted:!1,path:{nodes:[],transitions:[],stacks:[]}}}reset(){super.reset(),this.init(),this._previousTransitions={accepted:this._currentNode?.final??!1,path:{nodes:this._currentNode?[this._currentNode]:[],transitions:[],stacks:[this._currentStack]}}}isValidTransition(i){let o=this._word[this._currentWordPosition]||"";if(!(i.from===this._currentNode.id))return!1;for(let n=0;n<i.symbols.length;n++){let r=i.symbols[n];if(r!==o&&r!=="")continue;let a=i.stackOperations?.[n];if(!a)continue;let l=this._currentStack.length>0?this._currentStack[this._currentStack.length-1]:void 0;if(!(a.condition&&a.condition!==l)&&!(a.operation==="pop"&&(this._currentStack.length===0||a.symbol!==l))&&!(a.operation==="empty"&&this._currentStack.length>0))return!0}return!1}highlightPossibleTransitions(i){let o=this._a.getTransitionsFromNode(i),s=this._word[this._currentWordPosition]||"",n=o.filter(r=>{if(r.from!==i.id)return!1;for(let a=0;a<r.symbols.length;a++){let l=r.symbols[a];if(l!==s&&l!=="")continue;let c=r.stackOperations?.[a];if(!c)continue;let u=this._currentStack.length>0?this._currentStack[this._currentStack.length-1]:void 0;if(!(c.condition&&c.condition!==u)&&!(c.operation==="pop"&&(this._currentStack.length===0||c.symbol!==u))&&!(c.operation==="empty"&&this._currentStack.length>0))return!0}return!1});if(this._a.clearHighlights(),this._graph?.clearSelection(),n.length===0)return this._a.highlightNode(i),!1;for(let r of n)this._a.highlightTransition(r);return this._a.highlightNode(i),!0}async getManualMove(i){let o=this._word[this._currentWordPosition]||"",s=this._a.getNode(i.to),n=[];for(let r=0;r<i.symbols.length;r++){let a=i.symbols[r];if(a!==o&&a!=="")continue;let l=i.stackOperations?.[r];if(!l)continue;let c=this._currentStack.length>0?this._currentStack[this._currentStack.length-1]:void 0;l.condition&&l.condition!==c||l.operation==="pop"&&(this._currentStack.length===0||l.symbol!==c)||l.operation==="empty"&&this._currentStack.length>0||n.push({symbol:a,stackOpIndex:r})}return n.length===0?null:n.length===1?{to:s,symbol:n[0].symbol,stackOpIndex:n[0].stackOpIndex,transition:i}:new Promise(r=>{let a=document.createElement("dialog");a.style.position="absolute",a.style.top="50%",a.style.left="50%",a.style.transform="translate(-50%, -50%)",a.style.zIndex="1000";let l=this._graph?.component.msg??fr,c=document.createElement("p");c.innerText=l("Choose a move:"),a.appendChild(c);let u=n.map(({symbol:d,stackOpIndex:p})=>{let m=document.createElement("button"),b=i.stackOperations[p],y="";switch(b.operation){case"push":y=l("push")+" "+b.symbol;break;case"pop":y=l("pop")+" "+b.symbol;break;case"empty":y=l("empty");break;default:y=l("none");break}return m.innerHTML=`${d===""?"ε":d}, ${y}`,m.addEventListener("click",()=>{a.close(),r({to:s,symbol:d,stackOpIndex:p,transition:i})}),m});a.append(...u),this.showMoveDialog(a,()=>r(null))})}updateStateAfterManualMove(i){let o=i.transition.stackOperations[i.stackOpIndex],s=[...this._currentStack];o.operation==="push"?s.push(o.symbol):o.operation==="pop"&&s.pop(),this._previousTransitions.path.stacks.push(s),this._currentStack=s,this._a.displayStack(this._currentStack)}updateStateAfterGoToStep(i){this._currentStack=this._previousTransitions.path.stacks[i],this._a.displayStack(this._currentStack)}};var Y2=y8(N2());Ki();var F2,B2,H2,W2,q2,V2,U2,K2,G2,Z2,dt,Bl,Hl,Wl,ql,Vl,Ul,Kl,Gl,Zl,Jt=class extends(Z2=Se,G2=[$({type:Object,attribute:!1})],K2=[B()],U2=[B()],V2=[B()],q2=[B()],W2=[B()],H2=[B()],B2=[B()],F2=[$({type:Object,attribute:!1})],Z2){constructor(){super(...arguments);H(this,Bl,_(dt,8,this)),_(dt,11,this);H(this,Hl,_(dt,12,this,!1)),_(dt,15,this);H(this,Wl,_(dt,16,this,!1)),_(dt,19,this);H(this,ql,_(dt,20,this,!1)),_(dt,23,this);H(this,Vl,_(dt,24,this,!1)),_(dt,27,this);this._resizeObserver=void 0;this.fullscreenChanged=()=>{this._fullscreen=this._component?.matches(":fullscreen")??!1};H(this,Ul,_(dt,28,this,!1)),_(dt,31,this);H(this,Kl,_(dt,32,this,!1)),_(dt,35,this);H(this,Gl,_(dt,36,this,!1)),_(dt,39,this);H(this,Zl,_(dt,40,this)),_(dt,43,this);this._setCollapsed=void 0}get msg(){return this.component.msg}set component(i){this._component=i}get component(){return this._component}set setHelpOverlay(i){this._setHelpOverlay=i}set setCollapsed(i){this._setCollapsed=i}static get styles(){return t2}connectedCallback(){super.connectedCallback(),this.ownerDocument.addEventListener("fullscreenchange",this.fullscreenChanged);let i=this.getRootNode()?.host??this.parentElement;i&&(this._resizeObserver=new ResizeObserver(o=>{let n=(o[0]?.contentRect.width??1/0)<500;this._collapsed=n,this._setCollapsed?.(n),n||(this._menuOpen=!1)}),this._resizeObserver.observe(i))}disconnectedCallback(){super.disconnectedCallback(),this._resizeObserver?.disconnect(),this.ownerDocument.removeEventListener("fullscreenchange",this.fullscreenChanged)}willUpdate(i){super.willUpdate(i),this._definitionOpen&&!this._component.formalDefinitionEnabled&&!this._component.transitionsTableEnabled&&(this._definitionOpen=!1)}render(){return this._component?v`
            ${this._collapsed?v`
                <div class="topmenu topmenu--hamburger">
                    <sl-button
                        class="topmenu__button"
                        circle
                        aria-expanded=${this._menuOpen||this._helpOverlay}
                        aria-controls="compact-menu"
                        @click=${()=>{this._definitionOpen?this.setDefinitionOpen(!1):this._menuOpen=!this._menuOpen,this._typeMenuOpen=!1}}
                    >
                        ${R_}<sl-visually-hidden>${this.msg("Menu")}</sl-visually-hidden>
                    </sl-button>
                    ${this._menuOpen||this._helpOverlay?v`
                        <div class="topmenu__collapsed_panel" id="compact-menu">
                            ${this.renderButtonGroups(!0)}
                        </div>`:""}
                </div>`:v`<div class="topmenu">${this.renderButtonGroups()}</div>`}
            ${this._definitionOpen?this.renderDefinitionPane():M}
        `:M}renderButtonGroups(i=!1){let o=i?"small":"medium",s=i?this._component:void 0;return v`
            <div class="topmenu__button_group">
                <sl-button
                    class="topmenu__button"
                    size=${o}
                    @click=${async()=>{try{this._component.matches(":fullscreen")?await this.ownerDocument.exitFullscreen():await this._component.requestFullscreen()}catch(n){vt.error("Error entering/exiting fullscreen:",n)}}}
                    circle
                >
                    ${this._fullscreen?T_:A_}
                    <sl-visually-hidden>${this.msg("Fullscreen")}</sl-visually-hidden>
                </sl-button>
            </div>
            <div class="topmenu__button_group">
                <sl-button
                    class="topmenu__button topmenu__help"
                    size=${o}
                    variant=${this._helpOverlay?"primary":"default"}
                    style="z-index: 2500"
                    @click=${()=>{this._definitionOpen=!1,this._helpOverlay=!this._helpOverlay,this._setHelpOverlay(this._helpOverlay)}}
                    circle
                >
                    ${I_}<sl-visually-hidden>${this.msg("Help")}</sl-visually-hidden>
                </sl-button>
            </div>
            <div class="topmenu__button_group">
                <sl-popup placement="bottom-end" distance="8" arrow ?shift=${i} ?flip=${i}
                    auto-size="both" auto-size-padding="4"
                    .shiftBoundary=${s} .flipBoundary=${s} .autoSizeBoundary=${s}>
                    <sl-button
                        slot="anchor"
                        class="topmenu__button"
                        size=${o}
                        @click=${n=>{this._definitionOpen=!1;let r=n.target.closest("sl-popup");r.active=!r.active}}
                        circle
                        ?disabled=${this.component.testLanguage==""&&this.component.testWords.length==0}
                    >
                        ${L_}<sl-visually-hidden>${this.msg("Test Cases")}</sl-visually-hidden>
                    </sl-button>
                    <div class="topmenu__popup">
                        <b>${this.msg("Language:")} </b>${this.component.testLanguage}
                        <br />
                        <sl-button
                            @click=${n=>{let r=new RegExp(this.component.testLanguage),a=new Y2.default(r),l=!0;for(let c=0;c<10&&l;c++)l=this.testWord(a.gen());this.showTestResult(n.target,l)}}
                            >${this.msg("Check Automaton")}</sl-button
                        >

                        ${this.component.testWords.map(n=>v`<sl-button
                                @click=${r=>this.showTestResult(r.target,this.testWord(n))}
                                >${n}</sl-button
                            >`)}
                        ${this._testStopped?v`<div class="topmenu__note" role="status">${new ae("configuration-limit").message(this.msg)}</div>`:M}
                    </div>
                </sl-popup>
            </div>
            <div class="topmenu__button_group">
                <sl-button class="topmenu__button definition-trigger" size=${o} circle
                    title=${this.msg("Definition")}
                    aria-expanded=${this._definitionOpen}
                    aria-controls=${this._definitionOpen?"definition-pane":M}
                    ?disabled=${!this.component.formalDefinitionEnabled&&!this.component.transitionsTableEnabled}
                    @click=${()=>{this.setDefinitionOpen(!this._definitionOpen)}}
                    @keydown=${this.handleDefinitionKeydown}>
                    ${z_}<sl-visually-hidden>${this.msg("Definition")}</sl-visually-hidden>
                </sl-button>
            </div>
            ${this.renderTypeMenu(o,s)}`}testWord(i){let{simulator:o}=this.component.automaton;o.word=i,o.init();let s=o.simulate();if(o.word="",o.init(),!s.simulationResult?.errors?.some(n=>n.type==="configuration-limit"))return s.status===Y.ACCEPTED}showTestResult(i,o){i.variant=o===void 0?"warning":o?"success":"danger",this._testStopped=o===void 0}renderTypeMenu(i,o){let s=this.msg("Automaton Type"),{automaton:n,mode:r,allowedTypes:a,settings:l}=this._component,c=["dfa","nfa","pda"].filter(p=>a.includes(p)&&p!==n.type),u=r!=="edit"||c.length===0||!l.typeSwitchPermitted,d=p=>p==="dfa"?this.msg("DFA"):p==="nfa"?this.msg("NFA"):this.msg("PDA");return v`
            <div class="topmenu__button_group" @keydown=${p=>{p.key==="Escape"&&(this._typeMenuOpen=!1)}}>
                <sl-popup placement="bottom-end" distance="8" shift flip
                    .shiftBoundary=${o} .flipBoundary=${o}
                    ?active=${!u&&this._typeMenuOpen}>
                    <sl-button slot="anchor" class="topmenu__button" size=${i} circle title=${s}
                        aria-expanded=${!u&&this._typeMenuOpen} ?disabled=${u}
                        @click=${()=>{this._definitionOpen=!1,this._typeMenuOpen=!this._typeMenuOpen}}>
                        ${d(n.type)}
                    </sl-button>
                    <div class="topmenu__choices" role="group" aria-label=${s}>
                        ${c.map(p=>v`
                            <sl-button size="small" @click=${()=>{this._typeMenuOpen=!1,this._component.switchType(p)}}>${d(p)}</sl-button>
                        `)}
                    </div>
                </sl-popup>
            </div>`}async setDefinitionOpen(i){if(this._definitionOpen=i,this._typeMenuOpen=!1,this._collapsed&&(this._menuOpen=!i),i&&this._helpOverlay&&(this._helpOverlay=!1,this._setHelpOverlay(!1)),await this.updateComplete,!(this._definitionOpen!==i||!this.isConnected))if(i)this.renderRoot.querySelector(".definition-pane__close")?.focus();else{let o=this.renderRoot.querySelector(".definition-trigger");await o?.updateComplete,this._definitionOpen||o?.focus()}}handleDefinitionKeydown(i){i.key!=="Escape"||!this._definitionOpen||(i.preventDefault(),i.stopPropagation(),this.setDefinitionOpen(!1))}renderDefinitionPane(){let{automaton:i,formalDefinitionEnabled:o,transitionsTableEnabled:s}=this._component,n=i.nodes.get(),r=new Map(n.map(d=>[d.id,d.label])),a=i.transitions.get().filter(d=>r.has(d.from)&&r.has(d.to)),l=new Map(n.map(d=>[d.id,[]]));for(let d of a)l.get(d.from).push(d);let c=i.getAlphabet().sort(),u=a.some(d=>d.symbols.includes(""))?[...c,""]:c;return v`
            <section id="definition-pane" class="definition-pane" aria-label=${this.msg("Automaton definition")}
                contenteditable="false"
                @keydown=${this.handleDefinitionKeydown}>
                <button type="button" class="definition-pane__close"
                    aria-label=${this.msg("Close")} title=${this.msg("Close")}
                    @click=${()=>{this.setDefinitionOpen(!1)}}>×</button>
                ${ir(`${o}/${s}`,v`
                    <sl-tab-group placement="top">
                        <sl-tab slot="nav" panel="def" ?disabled=${!o}
                            ?active=${o}>${this.msg("Definition")}</sl-tab>
                        <sl-tab slot="nav" panel="table" ?disabled=${!s}
                            ?active=${!o&&s}>${this.msg("Table")}</sl-tab>
                        ${o?v`
                            <sl-tab-panel name="def" active tabindex="0">
                                ${this.renderFormalSummary(n,c,a,i instanceof li?i.startingStack:void 0)}
                                ${this.renderGroupedTransitions(n,l,r)}
                            </sl-tab-panel>`:M}
                        ${s?v`
                            <sl-tab-panel name="table" ?active=${!o} tabindex="0">
                                ${this.renderTransitionsTable(n,l,r,u)}
                            </sl-tab-panel>`:M}
                    </sl-tab-group>
                `)}
            </section>
        `}renderFormalSummary(i,o,s,n){let r=d=>d.length?`{ ${d.join(", ")} }`:"∅",a=d=>d||'""',l=new Set(n?.map(a));if(n)for(let d of s)for(let p of d.stackOperations??[])p.condition&&l.add(p.condition),(p.operation==="push"||p.operation==="pop")&&l.add(a(p.symbol));let c=i.filter(d=>d.initial).map(d=>d.label),u=[["Q",this.msg("States"),r(i.map(d=>d.label))],["Σ",this.msg("Alphabet"),r(o)],["q₀",this.msg("Initial state"),c.length>1?r(c):c[0]??"—"],["F",this.msg("Final states"),r(i.filter(d=>d.final).map(d=>d.label))]];return n&&u.push(["Γ",this.msg("Stack alphabet"),r([...l].sort())],["",this.msg("Starting stack"),`[${n.map(a).join(", ")}]`]),v`
            <dl class="definition-summary">
                ${u.map(([d,p,m])=>v`
                    <div>
                        <dt>${d?v`<code>${d}</code><span aria-hidden="true"> · </span>`:M}${p}</dt>
                        <dd><code>${m}</code></dd>
                    </div>
                `)}
            </dl>
        `}renderGroupedTransitions(i,o,s){let n=i.filter(r=>o.get(r.id).some(a=>a.symbols.length));return v`
            <h3 class="definition-transitions-title"><code>δ</code> · ${this.msg("Transitions")}</h3>
            ${n.length?n.map(r=>{let a=o.get(r.id).flatMap(l=>l.symbols.map((c,u)=>({symbol:c,to:l.to,operation:l.stackOperations?.[u]})));return a.sort((l,c)=>l.symbol.localeCompare(c.symbol)),v`
                    <section class="definition-transitions">
                        <h4><code>${r.label}</code></h4>
                        <ul role="list">
                            ${a.map(({symbol:l,to:c,operation:u})=>v`
                                <li>
                                    <code>${l||"ε"} → ${s.get(c)}</code>
                                    ${u?this.renderStackOperation(u):M}
                                </li>
                            `)}
                        </ul>
                    </section>
                `}):v`<p class="definition-empty">${this.msg("No transitions yet")}</p>`}
        `}renderStackOperation({operation:i,symbol:o,condition:s}){let n=o||'""',r={push:()=>this.msg($t`Push ${n}`),pop:()=>this.msg($t`Pop ${n}`),empty:()=>this.msg("Require an empty stack"),none:()=>this.msg("Leave stack unchanged")}[i]();return v`
            <span class="definition-stack-operation">
                ${r}${s&&!(i==="pop"&&s===o)?v` · ${this.msg($t`Top is ${s}`)}`:M}
            </span>
        `}renderTransitionsTable(i,o,s,n){return v`<table class="definition-table" aria-label=${this.msg("Transition table")}>
            <thead>
                <tr>
                    <th scope="col">${this.msg("State")}</th>
                    ${n.map(r=>v`<th scope="col">${r||"ε"}</th>`)}
                </tr>
            </thead>
            <tbody>
                ${i.map(r=>v`<tr>
                        <th scope="row">${r.label}</th>
                        ${n.map(a=>v`<td>
                                ${o.get(r.id).filter(l=>l.symbols.includes(a)).map(l=>s.get(l.to)).join(", ")}
                            </td>`)}
                    </tr>`)}
            </tbody>
        </table>`}};dt=Ne(Z2),Bl=new WeakMap,Hl=new WeakMap,Wl=new WeakMap,ql=new WeakMap,Vl=new WeakMap,Ul=new WeakMap,Kl=new WeakMap,Gl=new WeakMap,Zl=new WeakMap,F(dt,4,"_component",G2,Jt,Bl),F(dt,4,"_fullscreen",K2,Jt,Hl),F(dt,4,"_helpOverlay",U2,Jt,Wl),F(dt,4,"_collapsed",V2,Jt,ql),F(dt,4,"_menuOpen",q2,Jt,Vl),F(dt,4,"_typeMenuOpen",W2,Jt,Ul),F(dt,4,"_definitionOpen",H2,Jt,Kl),F(dt,4,"_testStopped",B2,Jt,Gl),F(dt,4,"_setHelpOverlay",F2,Jt,Zl),qe(dt,Jt),Jt.scopedElements={"sl-icon":rt,"sl-button":X,"sl-visually-hidden":lr,"sl-badge":ri,"sl-tooltip":mt,"sl-popup":it,"sl-tab":ce,"sl-tab-group":Tt,"sl-tab-panel":Vi};O();O();var J2=P`
    .toolmenu {
        position: absolute;
        left: 10px;
        bottom: 10px;
        z-index: 1500;
        width: var(--sl-input-height-large);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
    }

    .toolmenu__node {
        touch-action: none;
    }

    .toolmenu__sink:only-child {
        margin-bottom: calc(var(--sl-input-height-large) + 6px);
    }

    .toolmenu sl-button::part(base),
    .toolmenu sl-button::part(label) {
        display: flex;
        align-items: center;
        justify-content: center;
    }
`;var X2,Q2,Cr,Yl,Gi=class extends(Q2=Se,X2=[$({type:Object,attribute:!1})],Q2){constructor(){super(...arguments);this.nodeDrag=void 0;H(this,Yl,_(Cr,8,this)),_(Cr,11,this)}static get styles(){return J2}updated(){this.nodeDrag&&!this.graph?.canAddNode&&this.cancelNodeDrag()}render(){let i=this.graph?.component;if(!i)return M;let{msg:o}=i,s=i.settings.permissions.node.add,n=i.automaton.type==="dfa"&&i.sinkStateEnabled&&i.settings.sinkPermitted;if(!s&&!n)return M;let r=o("Add node"),a=o("Add sink state"),l=n?i.settings.sinkDisabledReason:void 0;return v`
            <div class="toolmenu" contenteditable="false">
                ${n?v`
                    <sl-button class="toolmenu__sink" circle size="small"
                        aria-label=${a} title=${l??a}
                        ?disabled=${l!==void 0}
                        @click=${()=>{i.completeDfaWithSink()}}>${D_}</sl-button>
                `:M}
                ${s?v`<sl-button class="toolmenu__node" circle size="large" title=${r}
                    @pointerdown=${this.startNodeDrag}
                    @pointermove=${this.moveNodeDrag}
                    @pointerup=${this.finishNodeDrag}
                    @pointercancel=${this.interruptNodeDrag}
                    @lostpointercapture=${this.interruptNodeDrag}
                    @click=${c=>{c.detail===0&&this.graph?.insertNodeFromButton()}}>${or}</sl-button>`:M}
            </div>
        `}disconnectedCallback(){this.cancelNodeDrag(),super.disconnectedCallback()}startNodeDrag(i){i.button!==0||!i.isPrimary||!this.graph?.canAddNode||(this.nodeDrag={pointerId:i.pointerId,start:{x:i.clientX,y:i.clientY},moved:!1},i.currentTarget.setPointerCapture(i.pointerId))}moveNodeDrag(i){let o=this.nodeDrag;o?.pointerId===i.pointerId&&(o.moved||=Math.hypot(i.clientX-o.start.x,i.clientY-o.start.y)>=5,o.moved&&this.graph?.previewNodeDrop(this.dropPoint(i)))}finishNodeDrag(i){let o=this.nodeDrag;if(o?.pointerId!==i.pointerId)return;let s=this.dropPoint(i);this.cancelNodeDrag(),o.moved&&s&&this.graph?.insertNodeFromButton(s),!o.moved&&!s&&this.graph?.insertNodeFromButton()}dropPoint(i){let{left:o,right:s,top:n,bottom:r}=i.currentTarget.getBoundingClientRect(),{clientX:a,clientY:l}=i;if(a<o||a>=s||l<n||l>=r)return{x:a,y:l}}interruptNodeDrag(i){this.nodeDrag?.pointerId===i.pointerId&&this.cancelNodeDrag()}cancelNodeDrag(){this.nodeDrag&&(this.nodeDrag=void 0,this.graph?.previewNodeDrop())}};Cr=Ne(Q2),Yl=new WeakMap,F(Cr,4,"graph",X2,Gi,Yl),qe(Cr,Gi),Gi.scopedElements={"sl-icon":rt,"sl-button":X};O();qt();var tS="important",eD=" !"+tS,Oe=Rt(class extends Mt{constructor(t){if(super(t),t.type!==It.ATTRIBUTE||t.name!=="style"||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,i)=>{let o=t[i];return o==null?e:e+`${i=i.includes("-")?i:i.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${o};`},"")}update(t,[e]){let{style:i}=t.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(let o of this.ft)e[o]==null&&(this.ft.delete(o),o.includes("-")?i.removeProperty(o):i[o]=null);for(let o in e){let s=e[o];if(s!=null){this.ft.add(o);let n=typeof s=="string"&&s.endsWith(eD);o.includes("-")||n?i.setProperty(o,n?s.slice(0,-11):s,n?tS:""):i[o]=s}}return wt}});O();var eS=P`
    .simulator {
        gap: 6px;
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        align-items: end;
    }

    .simulator__label {
        grid-column: 1 / -1;
        margin-inline-end: var(--simulator-feedback-end, 0);
        padding: 6px 8px;
        border: 1px solid var(--sl-panel-border-color);
        border-radius: var(--sl-border-radius-medium);
        background: var(--sl-color-neutral-0);

        font-size: var(--sl-font-size-small);

        max-height: min(120px, 25cqh);
        overflow: auto;
        overflow-wrap: anywhere;
    }

    .simulator__label__errors {
        max-height: 100px;
        overflow-y: auto;
    }

    .simulator__label__path {
        display: flex;
        align-items: center;
        gap: 5px;
        margin-top: 5px;
        overflow-x: auto;
    }

    .simulator__label__path__transition {
        display: inline-flex;
        flex-direction: column;
        align-items: center;
    }

    .simulator__label__path__transition span {
        font-size: var(--sl-font-size-small);
        margin: -6px 0;
    }

    .simulator__label__path__transition svg {
        width: 1.2em;
        height: 1.2em;
    }

    .simulator__input {
        min-width: 0;
        --sl-input-font-size-medium: var(--sl-font-size-small);
    }

    @supports (field-sizing: content) {
        .simulator__input {
            justify-self: end;
            inline-size: fit-content;
            min-inline-size: min(100%, 6rem);
            max-inline-size: 100%;
        }

        .simulator__input::part(base) {
            inline-size: auto;
            min-inline-size: 100%;
            max-inline-size: 100%;
        }

        .simulator__input::part(input) {
            field-sizing: content;
        }
    }

    .simulator__input.danger::part(base) {
        border-color: var(--sl-color-danger-600);
        background-color: var(--sl-color-danger-50);
    }

    .simulator__input.success::part(base) {
        border-color: var(--sl-color-success-600);
        background-color: var(--sl-color-success-50);
    }

    .simulator__input.danger:focus-within::part(base) {
        border-color: var(--sl-color-danger-600);
        box-shadow: 0 0 0 var(--sl-focus-ring-width) var(--sl-color-danger-300);
    }

    .simulator__input.success:focus-within::part(base) {
        border-color: var(--sl-color-success-600);
        box-shadow: 0 0 0 var(--sl-focus-ring-width) var(--sl-color-success-300);
    }

    .simulator sl-button::part(base),
    .simulator sl-button::part(label) {
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .simulator_buttons sl-button::part(label) {
        padding-inline: 10px;
    }

    .simulator__input-display {
        box-sizing: border-box;
        border: solid var(--sl-input-border-width) var(--sl-input-border-color);

        border-radius: var(--sl-input-border-radius-medium);
        font-size: var(--sl-font-size-small);
        height: var(--sl-input-height-medium);

        display: inline-flex;
        background-color: white;

        align-items: stretch;
        justify-content: start;
        position: relative;
        width: 100%;
        font-family: var(--sl-input-font-family);
        font-weight: var(--sl-input-font-weight);
        letter-spacing: var(--sl-input-letter-spacing);
        vertical-align: middle;
        overflow: visible;
        cursor: text;
        transition: var(--sl-transition-fast) color, var(--sl-transition-fast) border,
            var(--sl-transition-fast) box-shadow, var(--sl-transition-fast) background-color;
    }

    .simulator__input-display__prefix {
        display: inline-flex;
        flex: 0 0 auto;
        align-items: center;

        margin-inline-start: var(--sl-input-spacing-medium);
    }

    .simulator__input-display__input {
        height: calc(var(--sl-input-height-medium) - var(--sl-input-border-width) * 2);
        padding: 0 var(--sl-input-spacing-medium);

        flex: 1 1 auto;
        font-family: inherit;
        font-size: inherit;
        font-weight: inherit;
        min-width: 0px;
        color: var(--sl-input-color);
        border: none;
        background: transparent;
        box-shadow: none;
        margin: 0px;
        cursor: inherit;
        appearance: none;

        display: inline-flex;
        align-items: center;
        justify-content: start;
        overflow-x: auto;
    }

    .simulator__input-display.danger {
        border-color: var(--sl-color-danger-600);
        background-color: var(--sl-color-danger-50);
    }

    .simulator__input-display.success {
        border-color: var(--sl-color-success-600);
        background-color: var(--sl-color-success-50);
    }
`;var iS,oS,sS,nS,rS,aS,lS,cS,dS,uS,pS,hS,ot,Jl,Xl,Ql,tc,ec,ic,oc,sc,nc,rc,ac,Ft=class extends(hS=Se,pS=[B()],uS=[$({type:Object,attribute:!1})],dS=[B()],cS=[B()],lS=[$({type:String,attribute:!1})],aS=[B()],rS=[W("#simulator_back")],nS=[W("#simulator_next")],sS=[W("#simulator_toggle")],oS=[W("#simulator_stop")],iS=[W("#wordInput")],hS){constructor(){super(...arguments);H(this,Jl,_(ot,8,this)),_(ot,11,this);H(this,Xl,_(ot,12,this)),_(ot,15,this);H(this,Ql,_(ot,16,this)),_(ot,19,this);H(this,tc,_(ot,20,this,null)),_(ot,23,this);H(this,ec,_(ot,24,this,"idle")),_(ot,27,this);H(this,ic,_(ot,28,this,!1)),_(ot,31,this);H(this,oc,_(ot,32,this)),_(ot,35,this);H(this,sc,_(ot,36,this)),_(ot,39,this);H(this,nc,_(ot,40,this)),_(ot,43,this);H(this,rc,_(ot,44,this)),_(ot,47,this);H(this,ac,_(ot,48,this)),_(ot,51,this)}get msg(){return this.graph?.component.msg??fr}set automaton(i){this._automaton=i}set result(i){this._result={status:i.status,wordPosition:i.wordPosition,step:i.step||i.wordPosition}}updated(i){super.updated(i),i.has("_result")&&this.dispatchEvent(new CustomEvent("simulation-result",{detail:this._result?.status===Y.ACCEPTED}))}static get styles(){return eS}render(){return v`<div class="simulator">${this.renderLabel()} ${this.renderInput()} ${this.renderButtonGroup()}</div>`}renderLabel(){if(this._simulationResult)if(this._simulationResult.errors&&this._simulationResult.errors.length>0){let i=this._simulationResult.errors.find(o=>o.type==="configuration-limit");return i?v`<div class="simulator__label"><span>${i.message(this.msg)}</span></div>`:v`<div
                class="simulator__label">
                    <span>
                        ${this.msg(v`Please fix the following <sl-badge variant="danger">errors</sl-badge> to run the simulation:`)}
                        <br/>
                        <div class="simulator__label__errors">${this._simulationResult.errors.map(o=>o.node?v`${o.node?.label}: ${o.message(this.msg)}<br/>`:v`${o.message(this.msg)}<br/>`)}</div>
                    </span>
            </div>`}else{if(this._result?.status===Y.NO_PATH||!this._simulationResult.path||this._simulationResult.path.nodes.length===0)return v`<div
                class="simulator__label">
                    <span>
                        ${this.msg(v`No valid path found. The automaton <sl-badge variant="danger">rejects</sl-badge> the word <b>${this._automaton.simulator.word}</b>.`)}
                    </span>
            </div>`;{let i=[],o=(this._result?.step||0)+1;for(let s=0;s<o;s++){let n=this._simulationResult?.path.nodes[s].label||"";i.push(v`<sl-button
                    @click=${()=>{this.goToStep(s)}}
                    class="simulator__label__path__node"
                    ?circle=${n.length<=3}
                    ?pill=${n.length>3}
                    size="medium"
                    >${n}</sl-button>`),s<o-1&&i.push(v`
                    <div class="simulator__label__path__transition">
                        <span>${this._simulationResult?.path.transitions[s].symbol||"ε"}</span>
                        ${C_}
                    </div>`)}return v`<div
                    class="simulator__label">
                        ${this._result?.status&&this._result.status===Y.ACCEPTED?this.msg(v`<span>The automaton <sl-badge variant="success">accepts</sl-badge> the word <b>${this._automaton.simulator.word||"ε"}</b>.</span>`):this._result?.status&&this._result.status===Y.REJECTED?this.msg(v`<span>The automaton <sl-badge variant="danger">rejects</sl-badge> the word <b>${this._automaton.simulator.word||"ε"}</b>.</span>`):this._result?.status&&this._result.status===Y.NO_MOVES?v`<span>${this.msg("No further moves possible. Try a different path.")}</span>`:this._result?.status&&this._result.status===Y.PAUSED?v`<span>${this.msg("Simulation paused.")}</span>`:""}
                        
                        <div class="simulator__label__path">
                            ${i}
                        </div>
                </div>`}}else return null}renderInput(){return v` <sl-input
                class='simulator__input'
                style=${Oe({display:this._mode==="idle"?"block":"none"})}
                @sl-input=${i=>{this._automaton.simulator.word=i.target.value,this.reset(),this.requestUpdate()}}
                value=${this._automaton.simulator.word}
                id="wordInput"
                placeholder=${this.msg("Input Word e.g. aaabbb, step;step;stop")}
                clearable
                autocomplete="off"
                autocorrect="off"
                autocapitalize="off"
                spellcheck="false"
            >
                <span slot="prefix" class="simulator__input__prefix">${Cl}</span>
            </sl-input>
            <div
                class='simulator__input-display'
                style=${Oe({display:this._mode!=="idle"?"flex":"none"})}
                @click=${()=>{this.reset(),this._wordInput.focus()}}
            >
                <span slot="prefix" class="simulator__input-display__prefix">${Cl}</span>
                <div class="simulator__input-display__input">
                    ${this._automaton.simulator.wordArray.map((i,o)=>o===this._result?.wordPosition?v`|${i}`:i)}${this._result?.wordPosition===this._automaton.simulator.wordArray.length?"|":""}
                </div>
            </div>`}renderButtonGroup(){return v`<sl-button-group
                class="simulator_buttons"
                style=${Oe({display:this._mode==="idle"?"initial":"none"})}
            >
                ${this._automaton.type==="pda"||this._automaton.type==="nfa"?v`
                <sl-tooltip content=${this.msg("Manual")} placement="top">
                    <sl-button
                        @click=${()=>{this.startStepByStep(!0)}}
                        >${S_}</sl-button
                    >
                </sl-tooltip>
                `:""}
                <sl-tooltip content=${this.msg("Animate")} placement="top">
                    <sl-button
                        @click=${()=>{this.startAnimation()}}
                        >${Tl}</sl-button
                    >
                </sl-tooltip>
                <sl-tooltip content=${this.msg("Step by Step")} placement="top">
                    <sl-button
                        @click=${()=>{this.startStepByStep()}}
                        >${Al}</sl-button
                    >
                </sl-tooltip>
                <sl-tooltip content=${this.msg("Check")} placement="top">
                    <sl-button
                        @click=${()=>{this.run()}}
                        >${k_}</sl-button
                    >
                </sl-tooltip> </sl-button-group
            ><sl-button-group
                class="simulator_buttons"
                style=${Oe({display:this._mode==="step"?"flex":"none"})}
            >
                <sl-tooltip content=${this.msg("Back")} placement="top">
                    <sl-button
                        id="simulator_back"
                        @click=${()=>{this.stepBackward()}}
                        disabled
                        >${w_}</sl-button
                    >
                </sl-tooltip>
                <sl-tooltip content=${this.msg("Next")} placement="top">
                    <sl-button
                        id="simulator_next"
                        @click=${()=>{this.stepForward()}}
                        >${Al}</sl-button
                    >
                </sl-tooltip>
                <sl-tooltip content=${this.msg("Reset")} placement="top">
                    <sl-button
                        @click=${()=>{this.reset()}}
                        >${sr}</sl-button
                    >
                </sl-tooltip> </sl-button-group
            ><sl-button-group
                class="simulator_buttons"
                style=${Oe({display:this._mode==="run"?"flex":"none"})}
            >
                <sl-tooltip content=${this.msg("Reset")} placement="top">
                    <sl-button
                        @click=${()=>{this.reset()}}
                        >${sr}</sl-button
                    >
                </sl-tooltip>
            </sl-button-group>
            <sl-button-group
                class="simulator_buttons"
                style=${Oe({display:this._mode==="animate"?"flex":"none"})}
            >
                <sl-tooltip content=${this._animationRunning?this.msg("Pause"):this.msg("Play")} placement="top">
                    <sl-button
                        @click=${()=>{this.toggleAnimation()}}
                        id="simulator_toggle"
                        >${this._animationRunning?x_:Tl}</sl-button
                    >
                </sl-tooltip>
                <sl-tooltip content=${this.msg("Stop")} placement="top">
                    <sl-button
                        @click=${()=>{this.stopAnimation()}}
                        id="simulator_stop"
                        >${__}</sl-button
                    >
                </sl-tooltip>
                <sl-tooltip content=${this.msg("Reset")} placement="top">
                    <sl-button
                        @click=${()=>{this.reset()}}
                        >${sr}</sl-button
                    >
                </sl-tooltip>
            </sl-button-group> `}run(){this.reset(),this._mode="run",vt.time("simulation");let i=this._automaton.simulator.simulate();vt.timeEnd("simulation"),this.result={status:i.status,wordPosition:this._automaton.simulator.word.length,step:(i.simulationResult?.path?.nodes.length||1)-1},this._simulationResult=i.simulationResult||null,vt.log("Simulation Result:",this._simulationResult),this.requestUpdate()}startAnimation(){this.reset(),this._mode="animate",this._automaton.getInitialNode()&&this._automaton.highlightNode(this._automaton.getInitialNode()),this._automaton.simulator.startAnimation(i=>{vt.log("Animation Result:",i),this.result=i,this._simulationResult=i.simulationResult||null,i.status!==Y.RUNNING&&(this._toggleButton.disabled=!0,this._stopButton.disabled=!0),this.requestUpdate()}),this._animationRunning=!0,this.requestUpdate()}stopAnimation(){this._automaton.simulator.stopAnimation(i=>{this.result=i,this._simulationResult=i.simulationResult||null,this._toggleButton.disabled=!0,this._stopButton.disabled=!0,this.requestUpdate()}),this._animationRunning=!1,this.requestUpdate()}toggleAnimation(){this._animationRunning?(this._automaton.simulator.pauseAnimation(i=>{this.result=i,this._simulationResult=i.simulationResult||null,this.requestUpdate()}),this._animationRunning=!1):(this._automaton.simulator.startAnimation(i=>{this.result=i,this._simulationResult=i.simulationResult||null,i.status!==Y.RUNNING&&(this._toggleButton.disabled=!0,this._stopButton.disabled=!0),this.requestUpdate()}),this._animationRunning=!0),this.requestUpdate()}reset(){this._automaton.simulator.reset(),this._result={status:Y.IDLE,wordPosition:0,step:0},this._simulationResult=null,this._mode="idle",this._animationRunning=!1,this._nextButton&&(this._nextButton.disabled=!1),this._backButton&&(this._backButton.disabled=!0),this._toggleButton&&(this._toggleButton.disabled=!1),this._stopButton&&(this._stopButton.disabled=!1),this.requestUpdate()}init(){this._automaton.simulator.init()}startStepByStep(i=!1){this.graph&&(this.reset(),this._mode="step",i&&(this._automaton.type==="nfa"||this._automaton.type==="pda")&&this._automaton.simulator.setManualMode(!0),this._automaton.simulator.initStepByStep(this.graph,o=>{vt.log(o),this.result=o,this._simulationResult=o.simulationResult||null,this._backButton.disabled=o.step!==void 0&&o.step<=0,(o.status===Y.NO_PATH||o.status===Y.ACCEPTED||o.status===Y.REJECTED||o.status===Y.ERROR)&&(this._nextButton.disabled=!0),this.requestUpdate()}),this._automaton.getInitialNode()&&this._automaton.highlightNode(this._automaton.getInitialNode()),this.requestUpdate())}goToStep(i){this._mode!=="step"&&this.startStepByStep();let o=this._automaton.simulator.goToStep(i);this.result=o,o.simulationResult&&(this._simulationResult=o.simulationResult),this._nextButton.disabled=o.finalStep||!1,this._backButton.disabled=o.firstStep||!1,this.requestUpdate()}stepForward(){this.goToStep(this._result?.step!==void 0?this._result.step+1:0)}stepBackward(){this.goToStep(this._result?.step!==void 0?this._result.step-1:0)}};ot=Ne(hS),Jl=new WeakMap,Xl=new WeakMap,Ql=new WeakMap,tc=new WeakMap,ec=new WeakMap,ic=new WeakMap,oc=new WeakMap,sc=new WeakMap,nc=new WeakMap,rc=new WeakMap,ac=new WeakMap,F(ot,4,"_automaton",pS,Ft,Jl),F(ot,4,"graph",uS,Ft,Xl),F(ot,4,"_result",dS,Ft,Ql),F(ot,4,"_simulationResult",cS,Ft,tc),F(ot,4,"_mode",lS,Ft,ec),F(ot,4,"_animationRunning",aS,Ft,ic),F(ot,4,"_backButton",rS,Ft,oc),F(ot,4,"_nextButton",nS,Ft,sc),F(ot,4,"_toggleButton",sS,Ft,nc),F(ot,4,"_stopButton",oS,Ft,rc),F(ot,4,"_wordInput",iS,Ft,ac),qe(ot,Ft),Ft.scopedElements={"sl-icon":rt,"sl-button":X,"sl-tooltip":mt,"sl-badge":ri,"sl-input":U,"sl-button-group":si};function fS(t){let e=t.nodes.get(),i=t.getAlphabet(),o=e.map(s=>{let n=t.getTransitionsFromNode(s),r=new Set(n.flatMap(a=>a.symbols));return{node:s,transitions:n,missing:i.filter(a=>!r.has(a))}});return{nodes:e,alphabet:i,states:o}}function mS(t){let{nodes:e,alphabet:i,states:o}=fS(t);return e.length?i.length?o.some(s=>s.missing.length)?"incomplete":"complete":"no-alphabet":"empty"}function gS(t){let{nodes:e,alphabet:i,states:o}=fS(t);if(!o.some(a=>a.missing.length))return!1;let s=o.find(({node:a,transitions:l,missing:c})=>!a.final&&(a.label==="sink"||c.length===0)&&l.every(u=>u.to===a.id)),n=s?.node.id??t.getNewNodeId();if(!s){let a=e.map(c=>c.x??0),l=e.map(c=>c.y??0);t.addNode({id:n,label:"sink",initial:!1,final:!1,x:Math.round(a.reduce((c,u)=>c+u,0)/a.length),y:Math.round(Math.max(...l)+150)}),r(n,i)}for(let{node:a,transitions:l,missing:c}of o){if(!c.length)continue;let u=l.find(d=>d.to===n);u?t.updateTransition(u.id,{symbols:[...u.symbols,...c]}):r(a.id,c)}return!0;function r(a,l){let c={id:t.getNewTransitionId(),from:a,to:n,symbols:l,label:""};t.addTransition({...c,label:t.getTransitionLabel(c)})}}var lc=["node","edge","stack"],cc=[{id:"add",mask:4},{id:"delete",mask:2},{id:"change",mask:1}],zr=class{constructor(e){this.parentComponent=e}get permissions(){let e=this.parentComponent.permissions??"777",i=o=>{let s=Number(e[o]);return{add:!!(s&4),delete:!!(s&2),change:!!(s&1)}};return{node:i(0),edge:i(1),stack:i(2)}}get selectedPermissions(){let e=this.permissions;return lc.flatMap(i=>cc.filter(({id:o})=>e[i][o]).map(({id:o})=>`${i}-${o}`))}set selectedPermissions(e){if(e===null){this.parentComponent.removeAttribute("permissions");return}let i=new Set(e),o=lc.map(s=>cc.reduce((n,{id:r,mask:a})=>i.has(`${s}-${r}`)?n|a:n,0)).join("");this.parentComponent.setAttribute("permissions",o)}get typeSwitchPermitted(){return this.permissions.edge.change}get sinkPermitted(){let{node:e,edge:i}=this.permissions;return e.add&&i.add}get sinkDisabledReason(){let{automaton:e,mode:i,sinkStateEnabled:o,msg:s}=this.parentComponent;if(!(e instanceof ze))return s("Sink completion is only available for DFAs.");if(!o)return s("Sink state completion is turned off.");if(!this.sinkPermitted)return s("Adding states and transitions is not permitted.");if(i!=="edit")return s("Switch to Edit mode to complete the DFA.");switch(mS(e)){case"empty":return s("Add a state before completing the DFA.");case"no-alphabet":return s("Define an alphabet before completing the DFA.");case"complete":return s("The DFA already has a transition for every symbol at each state.");case"incomplete":return}}};function iD(t){let{msg:e}=t,i=(o,s)=>{let{automaton:n,allowedTypes:r,mode:a}=t,l=o===n.type||!r.includes(o),c=a!=="edit"?e("Switch to Edit mode to change the automaton type."):t.settings.typeSwitchPermitted?void 0:e("Changing transitions is not permitted."),d=!l&&!(c!==void 0)&&n.type==="pda"&&o!=="pda"&&n.transitions.get().some(p=>p.stackOperations?.some(m=>m.operation!=="none"||m.condition));return{type:"button",label:s,buttonGroup:"automaton-type",hidden:l,disabled:c??!1,confirm:d?{_:e("Switching away from PDA removes its stack operations. Continue?")}:void 0}};return{completeDfaWithSink:{type:"button",label:e("Complete DFA with sink"),disabled:t.settings.sinkDisabledReason??!1},switchToDfa:i("dfa",e("Switch to DFA")),switchToNfa:i("nfa",e("Switch to NFA")),switchToPda:i("pda",e("Switch to PDA"))}}function bS(t){let e={node:t.msg("Nodes"),edge:t.msg("Transitions"),stack:t.msg("Stack")},i={add:t.msg("Add"),delete:t.msg("Delete"),change:t.msg("Change")};return{editing:{label:t.msg("Editing"),open:!0,controls:{selectedPermissions:{type:"tree",attribute:!1,label:t.msg("Permissions"),options:lc.map(o=>({label:e[o],children:cc.map(({id:s})=>({value:`${o}-${s}`,label:i[s]}))}))},allowedTypeOptions:{type:"select",multiple:!0,attribute:!1,label:t.msg("Automaton Types"),options:[{value:"nfa",label:t.msg("NFA")},{value:"dfa",label:t.msg("DFA")},{value:"pda",label:t.msg("PDA")}]},sinkStateEnabled:{type:"switch",attribute:!1,label:t.msg("Enable sink state")},...iD(t)}},view:{label:t.msg("View"),open:!0,controls:{allowedModeOptions:{type:"select",multiple:!0,attribute:!1,label:t.msg("Allowed modes"),options:[{value:"edit",label:t.msg("Edit")},{value:"simulate",label:t.msg("Simulate")}]},helpEnabled:{type:"switch",attribute:!1,label:t.msg("Show Help")},formalDefinitionEnabled:{type:"switch",attribute:!1,label:t.msg("Show Formal Definition")},transitionsTableEnabled:{type:"switch",attribute:!1,label:t.msg("Show Transitions Table")}}},automation:{label:t.msg("Automation"),open:!0,controls:{testLanguage:{type:"text",label:t.msg("Test Language")},testWordsInput:{type:"text",attribute:!1,label:t.msg("Test Words")},forcedAlphabetInput:{type:"text",attribute:!1,label:t.msg("Predefined Alphabet")}}}}}O();O();var Mr=30,dc=14,vS=6,oD=720,sD=500;function yS(t,e,i){let{x:o,y:s,width:n,height:r}=e.bounds,a={x:o-Mr,y:s-Mr,width:n+2*Mr,height:r+2*Mr},l=Math.min(1,oD/a.width,sD/a.height)*a.width,c=u=>xe`<polyline points=${H_(u)} fill="none" stroke="#000" marker-end="url(#print-arrow)" />`;return xe`<svg role="img" aria-label=${i} viewBox="${a.x} ${a.y} ${a.width} ${a.height}" style="width: ${l}px; overflow: visible"
        font-family="Arial, sans-serif" font-size="12">
        <marker id="print-arrow" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="12" markerHeight="12" orient="auto" markerUnits="userSpaceOnUse">
            <polygon points="0,0 10,5 0,10" fill="#000" />
        </marker>
        ${[...e.edges.values()].filter(u=>u.points.length).map(u=>{let d=u.labelSide,p=d.y<=0,m=Math.abs(d.x)<.3?"middle":d.x>0?"start":"end",b=u.labelOn.y+d.y*vS-(p?(u.lines.length-1)*dc:-dc+3);return xe`
                ${c(u.points)}
                ${u.lines.map((y,x)=>xe`<text x=${u.labelOn.x+d.x*vS} y=${b+x*dc} text-anchor=${m}>${y}</text>`)}`})}
        ${e.initial?c(e.initial):""}
        ${t.map(u=>{let{x:d,y:p}=e.centres.get(u.id);return xe`
                <circle cx=${d} cy=${p} r=${25} fill="#fff" stroke="#000" />
                ${u.final?xe`<circle cx=${d} cy=${p} r=${20} fill="none" stroke="#000" />`:""}
                <text x=${d} y=${p} text-anchor="middle" dominant-baseline="central">${u.label}</text>`})}
    </svg>`}function $S({msg:t,type:e,invalid:i,startingStack:o,nodes:s,layout:n}){let r=t(e==="dfa"?"DFA":e==="nfa"?"NFA":"PDA");return v`
		<figure class="print-machine">
			<figcaption>
				<strong>${r}</strong>
				${e==="pda"&&!i?v`
					<span>${t("Starting stack")} <code>[${o.join(", ")}]</code></span>
				`:""}
			</figcaption>
			${i?v`<p>${t("The automaton data block is invalid or uses an unsupported format.")}</p>`:s.length&&n?yS(s,n,t("State diagram")):v`<p>${t("No states yet")}</p>`}
		</figure>
	`}function wS({msg:t,mode:e,offersSink:i,canAddNode:o}){return v`
		<div class="help-backdrop"></div>
		<div class="help-overlay">
			<sl-tag size="small" style="top:50px;left:10px"
				>${t("Mode Switch")}</sl-tag
			>

			

			<sl-tag size="small" style="top:18px;right:175px"
				>${t("Type")}</sl-tag
			>
			<div class="line" style="top:28px;right:160px;width:10px"></div>

			<sl-tag size="small" style="top: 186px;right: 275px;"
				>${t("Help")}</sl-tag
			>
			<div
				class="line"
				style="top: 55px;right: 30px;width: 240px;height: 141px;"
			></div>

			

			<sl-tag size="small" style="top: 102px;right: 275px;"
				>${t("Definition")}</sl-tag
			>
			<div
				class="line"
				style="top: 55px;right: 80px;width: 190px;height: 57px;"
			></div>
		</div>

		<div
			class="help-overlay edit-help"
			style=${Oe({display:e==="edit"?"block":"none"})}
		>
			${i?v`
				<sl-tag size="small" class="edit-help__sink">${t("Add sink state")}</sl-tag>
			`:""}
			${o?v`<sl-tag size="small" style="bottom: 26px;left: 70px;"
				>${t("Click or drag + to add a node")}</sl-tag
			>`:""}
			<sl-tag size="small" class="edit-help__transition"
				>${t("Add Transition by drag and drop")}</sl-tag
			>

			<sl-tag size="small" style="bottom: 110px;right: 30px;"
				>${t("Move the elements by drag and drop")}</sl-tag
			>
			<sl-tag size="small" style="bottom: 70px;right: 30px;"
				>${t("Select a node or transition to edit it")}</sl-tag
			>
		</div>

		${e==="simulate"?v`
			<div class="help-overlay simulator-help">
				<sl-tag size="small">${t("Input word")}</sl-tag>
				<sl-tag size="small">${t("Simulation Controls")}</sl-tag>
			</div>
		`:""}
	`}function kS({msg:t,mode:e,isPda:i,offersSink:o,canAddNode:s,canDeleteStackItems:n}){return v`
		<div class="help-backdrop"></div>
		<div class="compact-help" role="region" aria-label=${t("Help")} tabindex="0">
			<span>${t("Mode Switch")}</span>
			<span>${t("Menu")}</span>
			${i?v`
				<span>${t(e==="edit"&&n?"Remove stack items with ×":"Stack")}</span>
			`:""}
			${e==="edit"?v`
				${o?v`<span>${t("Add sink state")}</span>`:""}
				${s?v`<span>${t("Click or drag + to add a node")}</span>`:""}
				<span>${t("Add Transition by drag and drop")}</span>
				<span>${t("Select a node or transition to edit it")}</span>
			`:v`
				<span>${t("Input word")}</span>
				<span>${t("Simulation Controls")}</span>
			`}
		</div>
	`}function xS({msg:t,mode:e,canEdit:i,canSimulate:o,showWarningIndicator:s,setMode:n}){return v`<div class="mode_switch">
		<sl-tooltip
			content=${t("Switch mode (Ctrl+M)")}
			placement="bottom-start"
		>
			<div class="mode_switch__buttons" role="group" aria-label=${t("Mode Switch")} contenteditable="false">
				<button
					type="button"
					aria-pressed=${e==="edit"}
					?disabled=${!i}
					@click=${()=>{n("edit")}}
				>
					<span aria-hidden="true">${y_}</span>
					<span class="mode_switch__label">${t("Edit")}</span>
				</button>
				<button
					type="button"
					aria-pressed=${e==="simulate"}
					?disabled=${!o}
					@click=${()=>{n("simulate")}}
				>
					<span aria-hidden="true">${$_}</span>
					<span class="mode_switch__label">${t("Simulate")}</span>
				</button>
			</div>
		</sl-tooltip>
		${s?v`
			<button type="button" class="mode_switch__error_indicator" aria-label=${t("Warnings")}
				aria-describedby="automaton-warnings" contenteditable="false">
				<span aria-hidden="true">${E_}</span>
			</button>
		`:""}
	</div>`}function _S({msg:t,invalid:e,showHelp:i,graph:o}){if(e)return v`
		<sl-alert class="warning-panel" variant="warning" open>
			${t("The automaton data block is invalid or uses an unsupported format.")}
		</sl-alert>
	`;if(!i||!o?.errors.length)return;let{errors:s,nodeWarnings:n}=o;return v`
		<sl-alert id="automaton-warnings" class="warning-panel warning-panel--all" variant="warning" open>
			<ul>
				${s.map(r=>v`
					<li>${r.node?v`<b>${r.node.label}:</b> `:""}${r.message(t)}</li>
				`)}
			</ul>
		</sl-alert>
		${n.length?v`
			<sl-alert class="warning-panel warning-panel--node" variant="warning" open>
				<ul>${n.map(r=>v`<li>${r.message(t)}</li>`)}</ul>
			</sl-alert>
		`:""}
	`}qt();var nD={},SS=Rt(class extends Mt{constructor(){super(...arguments),this.ot=nD}render(t,e){return e()}update(t,[e,i]){if(Array.isArray(e)){if(Array.isArray(this.ot)&&this.ot.length===e.length&&e.every((o,s)=>o===this.ot[s]))return wt}else if(this.ot===e)return wt;return this.ot=Array.isArray(e)?Array.from(e):e,this.render(e,i)}});var AS=':scope > script[type="application/json"][slot="data"]:not([src])';function uc(){return{type:"dfa",nodes:[],transitions:[],requiredAlphabet:[],startingStack:[]}}var Rs=t=>typeof t=="object"&&t!==null&&!Array.isArray(t),Ds=t=>typeof t=="number"&&Number.isFinite(t),Or=t=>Ds(t)&&Number.isSafeInteger(t)&&t>=0;function Fe(){throw new Error("Invalid WebWriter automaton data")}function ES(t){return t===void 0?[]:((!Array.isArray(t)||!t.every(e=>typeof e=="string"))&&Fe(),t)}function rD(t){if(t===void 0)return{operation:"none",symbol:"",condition:""};Rs(t)||Fe();let{op:e,symbol:i="",ifTop:o=""}=t;return(e!=="push"&&e!=="pop"&&e!=="empty"&&e!=="none"||typeof i!="string"||typeof o!="string")&&Fe(),{operation:e,symbol:i,condition:o}}function Pr(t){if(t===null)return uc();let e=JSON.parse(t);(!Rs(e)||e.format!=="webwriter-automaton"||e.version!==1)&&Fe();let{type:i}=e;(i!=="dfa"&&i!=="nfa"&&i!=="pda"||!Array.isArray(e.states)||!Array.isArray(e.transitions))&&Fe();let o=new Set,s=e.states.map(a=>{Rs(a)||Fe();let{id:l,label:c,x:u,y:d,initial:p=!1,final:m=!1}=a;return(!Or(l)||o.has(l)||typeof c!="string"||!Ds(u)||!Ds(d)||typeof p!="boolean"||typeof m!="boolean")&&Fe(),o.add(l),{id:l,label:c,x:u,y:d,initial:p,final:m}}),n=new Set,r=e.transitions.map(a=>{Rs(a)||Fe();let{id:l,from:c,to:u,bend:d,loopAngle:p}=a;(!Or(l)||n.has(l)||!Or(c)||!Or(u)||!o.has(c)||!o.has(u)||!Array.isArray(a.rules)||d!==void 0&&!Ds(d)||p!==void 0&&!Ds(p))&&Fe(),n.add(l);let m=a.rules.map(y=>((!Rs(y)||typeof y.read!="string")&&Fe(),{read:y.read,stack:i==="pda"?rD(y.stack):void 0})),b={id:l,from:c,to:u,label:"",symbols:m.map(y=>y.read)};return i==="pda"&&(b.stackOperations=m.map(y=>y.stack)),d&&(b.bend=d),p!==void 0&&(b.loopAngle=Math.round((p%360+360)%360*1e9)/1e9),b});return{type:i,nodes:s,transitions:r,requiredAlphabet:ES(e.requiredAlphabet),startingStack:ES(e.startingStack)}}function Co({type:t,nodes:e,transitions:i,requiredAlphabet:o,startingStack:s}){let n={format:"webwriter-automaton",version:1,type:t,states:e.map(({id:r,label:a,x:l,y:c,initial:u,final:d})=>({id:r,label:a,x:l??0,y:c??0,initial:u||void 0,final:d||void 0})),transitions:i.map(r=>({id:r.id,from:r.from,to:r.to,rules:r.symbols.map((a,l)=>{let c=r.stackOperations?.[l];return{read:a,stack:t==="pda"&&c?{op:c.operation,symbol:c.symbol||void 0,ifTop:c.condition||void 0}:void 0}}),bend:r.bend||void 0,loopAngle:r.loopAngle})),requiredAlphabet:o.length?o:void 0,startingStack:s.length?s:void 0};return JSON.stringify(n).replace(/</g,"\\u003c")}var Nr=class extends ki{constructor(i,o){super(i,o);this.type="nfa";this.simulator=new pc(this)}saveAutomaton(){throw new Error("Method not implemented.")}getTransitionLabel(i){return i.symbols.length===1?i.symbols[0]===""?"ε":i.symbols[0]:i.symbols.map(o=>o===""?"ε":o).join(", ")}},pc=class extends So{constructor(e){super(e)}getPath(){if(this._errors=this._a.checkAutomaton(),this._errors.length>0)return{accepted:!1,path:{nodes:[],transitions:[]},errors:this._errors};let e=new Map,i=a=>{if(e.has(a.id))return e.get(a.id);let l=new Set,c=new Set,u=[{nodes:[a],transitions:[]}];for(;u.length>0;){let d=u.shift(),p=d.nodes[d.nodes.length-1];if(c.has(p.id))continue;c.add(p.id),l.add(d);let m=this._a.getTransitionsFromNode(p).filter(b=>b.symbols.includes(""));for(let b of m){let y=this._a.getNode(b.to);y&&!c.has(y.id)&&u.push({nodes:[...d.nodes,y],transitions:[...d.transitions,{transition:b,symbol:""}]})}}return e.set(a.id,l),l},o=this._a.getInitialNode();if(!o)return{accepted:!1,path:{nodes:[],transitions:[]}};let s=new Set,n=i(o),r=Array.from(n).map(a=>({node:a.nodes[a.nodes.length-1],wordIndex:0,path:a}));for(;r.length>0;){let{node:a,wordIndex:l,path:c}=r.shift();if(s.has(`${a.id} ${l}`))continue;if(s.add(`${a.id} ${l}`),l>=this._word.length){if(a.final)return{accepted:!0,path:c};continue}let u=this._word[l],d=this._a.getTransitionsFromNode(a);for(let p of d){if(!p.symbols.includes(u))continue;let m=this._a.getNode(p.to);if(!m)continue;let b=i(m);for(let y of b){let x=[...c.nodes,...y.nodes],w=[...c.transitions,{transition:p,symbol:u},...y.transitions];r.push({node:y.nodes[y.nodes.length-1],wordIndex:l+1,path:{nodes:x,transitions:w}})}}}return{accepted:!1,path:{nodes:[],transitions:[]}}}isValidTransition(e){let i=e.symbols.includes(this._word[this._currentWordPosition])||e.symbols.includes(""),o=e.from===this._currentNode.id;return i&&o}highlightPossibleTransitions(e){let i=this._a.getTransitionsFromNode(e),o=this._word[this._currentWordPosition],s=i.filter(n=>n.symbols.includes(o)||n.symbols.includes(""));if(this._a.clearHighlights(),this._graph?.clearSelection(),s.length===0)return!1;for(let n of s)this._a.highlightTransition(n);return this._a.highlightNode(e),!0}async getManualMove(e){let i=e.symbols.filter(s=>s===""||s===this._word[this._currentWordPosition]);if(i.length===0)return null;let o=this._a.getNode(e.to);return i.length>1?new Promise(s=>{let n=document.createElement("dialog"),r=i.map(a=>{let l=document.createElement("button");return l.innerHTML=a===""?"ε":a,l.addEventListener("click",()=>{n.close(),s({to:o,symbol:a})}),l});n.append(...r),this.showMoveDialog(n,()=>s(null))}):{to:o,symbol:i[0]}}updateStateAfterManualMove(e){}updateStateAfterGoToStep(e){}};O();O();var TS=P`
    :host {
        --ww-drop-marker-color: var(--sl-color-primary-600);
    }

    .pda__stack {
        position: relative;
        display: flex;
        flex-direction: column;
        box-sizing: border-box;
        width: 100%;
        max-inline-size: 100%;
        max-height: 100%;
        border: 1px solid lightgray;
        border-radius: 5px;
        background-color: var(--sl-color-neutral-0, Canvas);
        pointer-events: auto;
        z-index: 1400;
    }

    .pda__stack--help {
        z-index: 2000;
        pointer-events: none;
    }

    .pda__stack-help {
        position: absolute;
        right: calc(100% + 8px);
        bottom: 0;
        width: max-content;
        max-width: min(220px, 30cqw);
    }

    .pda__stack-help::part(base) {
        height: auto;
        min-height: calc(var(--sl-input-height-small) * 0.8);
        line-height: 1.2;
        white-space: normal;
        overflow-wrap: anywhere;
    }

    .pda__stack-toggle {
        display: none;
        border: 0;
        font: inherit;
        cursor: pointer;
    }

    @container automaton (width < 500px) {
        .pda__stack-title,
        .pda__stack-toggle[aria-expanded='false'] ~ .pda__stack-button,
        .pda__stack-toggle[aria-expanded='false'] ~ .pda__stack-items {
            display: none;
        }

        .pda__stack-toggle {
            display: block;
            min-height: 44px;
        }
    }

    .pda__stack sl-button::part(base),
    .pda__stack sl-button::part(label) {
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .pda__stack-button {
        align-self: center;
        margin: 8px;
    }

    .pda__stack-button[hidden] {
        display: none;
    }

    .pda__stack-button[data-ww-drop-over]::part(base) {
        background-color: var(--sl-color-danger-50);
        color: var(--sl-color-danger-700);
        border-color: var(--sl-color-danger-300);
    }

    .pda__stack-items {
        display: flex;
        flex-direction: column;
        overflow-x: hidden;
        overflow-y: auto;
        width: 100%;
    }

    .pda__stack-items::-webkit-scrollbar {
        width: 5px;
    }

    .pda__stack-items::-webkit-scrollbar-thumb {
        background-color: var(--sl-color-primary-600);
        border-radius: 5px;
    }

    .pda__stack-items::-webkit-scrollbar-track {
        background-color: var(--sl-color-primary-100);
    }

    .pda__stack-items::-webkit-scrollbar-thumb:hover,
    .pda__stack-items::-webkit-scrollbar-thumb:active {
        background-color: var(--sl-color-primary-700);
    }

    .pda__stack-item {
        display: flex;
        align-items: center;
        gap: 2px;
        width: 100%;
        margin: 0;

        padding: 5px;
        box-sizing: border-box;

        border-top: 1px solid lightgray;
    }

    .pda__stack-item__tooltip {
        display: block;
        flex: 1;
        min-width: 0;
    }

    .pda__stack-item:has(.pda__stack-remove, .pda__stack-grip) sl-input::part(input) {
        padding-inline: 4px;
    }

    @supports (field-sizing: content) {
        .pda__stack-item__tooltip {
            display: contents;
        }

        .pda__stack-item sl-input {
            flex: 0 1 auto;
            min-inline-size: 36px;
            max-inline-size: 100%;
        }

        .pda__stack-item sl-input::part(base) {
            inline-size: auto;
            min-inline-size: 100%;
            max-inline-size: 100%;
        }

        .pda__stack-item sl-input::part(input) {
            field-sizing: content;
            min-inline-size: 1ch;
        }

        .pda__stack-remove {
            margin-inline-start: auto;
        }
    }

    .pda__stack-grip,
    .pda__stack-remove {
        flex: 0 0 20px;
        height: 28px;
        padding: 0;
        border: 0;
        border-radius: var(--sl-border-radius-small);
        background: transparent;
        color: var(--sl-color-neutral-700);
        font: 16px var(--sl-font-sans, sans-serif);
        cursor: pointer;
    }

    .pda__stack-grip {
        flex-basis: 24px;
        height: 32px;
        cursor: grab;
        touch-action: none;
        user-select: none;
        -webkit-touch-callout: none;
    }

    .pda__stack-grip:hover,
    .pda__stack-item[data-ww-dragging] .pda__stack-grip {
        background: var(--sl-color-primary-100);
    }

    .pda__stack-item[data-ww-dragging] .pda__stack-grip {
        cursor: grabbing;
    }

    .pda__stack-remove:hover {
        color: var(--sl-color-danger-700);
        background: var(--sl-color-danger-50);
    }

    .pda__stack-item[data-ww-dragging] sl-input::part(base) {
        background-color: var(--sl-color-primary-50);
    }

    .pda__stack-item:hover {
        background-color: var(--sl-color-primary-50);
    }

    .pda__stack-item--empty {
        justify-content: center;
        font-size: var(--sl-font-size-small);
        color: var(--sl-color-neutral-700);
        text-align: center;
    }

    .pda__stack-title,
    .pda__stack-toggle {
        background-color: var(--sl-color-primary-700);
        text-align: center;
        color: var(--sl-color-neutral-0, Canvas);
        overflow-wrap: anywhere;
        border-top-left-radius: 5px;
        border-top-right-radius: 5px;
    }

    .pda__stack:has(.pda__stack-button[data-ww-drop-over]) .pda__stack-item[data-ww-dragging] sl-input::part(base) {
        background-color: var(--sl-color-danger-50) !important;
        color: var(--sl-color-danger-700) !important;
        border-color: var(--sl-color-danger-300) !important;

        box-shadow: 0 0 0 var(--sl-focus-ring-width) var(--sl-color-danger-300);
    }
`;hr();var hc="ww-localizerequest",CS=new WeakMap,Lr=class extends ue{#t;#o;#e;#i=0;#s=Promise.resolve();constructor(e,i){super(e),this.#t=i,this.#e=i.sourceLocale,this.#o={locale:i.sourceLocale,templates:void 0}}getSnapshot(){return this.#o}getLocale(){return this.#o.locale}get loaded(){return this.#s}setLocale(e){let{sourceLocale:i,targetLocales:o,prefer:s}=this.#t,n=Vs(e,i,o,s),r=++this.#i;return this.#e=n,this.#s=n===this.#o.locale?Promise.resolve():this.#a(n,r),this.#s}onConnect(){this.listen(this.host,hc,i=>{i.stopPropagation(),i.detail.provide(this)});let{cores:e}=this.#n;e.add(this),this.cleanup(()=>e.delete(this)),this.listen(window,"online",()=>this.#c()),this.#c()}get#n(){let e=this.host.constructor;return CS.get(e)??CS.set(e,{catalogs:new Map,cores:new Set}).get(e)}async#a(e,i){let o;try{e!==this.#t.sourceLocale&&(o=(await this.#r(e)).templates)}catch(s){if(i!==this.#i)return;let n={locale:e,error:s};this.host.dispatchEvent(new CustomEvent("localizationerror",{detail:n,bubbles:!0,composed:!0}));return}i===this.#i&&(this.#o={locale:e,templates:o},this.notify(),this.#t.drawer&&this.host.dispatchEvent(new Event("optionschange",{bubbles:!0,composed:!0})))}#c(e=this.#e){e===this.#e&&e!==this.#o.locale&&this.setLocale(e)}#r(e){let{catalogs:i,cores:o}=this.#n,s=i.get(e);return s||(s=this.#t.load(e),i.set(e,s),s.then(()=>o.forEach(n=>n!==this&&n.#c(e)),()=>i.delete(e))),s}};function zS(t,e){let{core:i}=new Le(t,()=>new Lr(t,e));return{getLocale:()=>i.getLocale(),setLocale:o=>i.setLocale(o),msg:MS(()=>i),get loaded(){return i.loaded}}}function MS(t){return((e,i)=>Ls(t()?.getSnapshot().templates,e,i))}function OS(t){let e,i;return t.addController({hostConnected(){let o={provide:s=>e=s};t.dispatchEvent(new CustomEvent(hc,{detail:o,bubbles:!0,composed:!0})),i=e?.subscribe(()=>t.requestUpdate())},hostDisconnected(){i?.(),i=e=void 0}}),MS(()=>e)}function Mo(t){if(t.assignedSlot)return t.assignedSlot;let e=t.parentNode;return e instanceof ShadowRoot?e.host:e instanceof Element?e:null}function Yi(t,e){for(;e;e=e instanceof ShadowRoot?e.host:e.parentNode)if(e===t)return!0;return!1}function Pe(t){let e=t.getBoundingClientRect();return{x:e.left+e.width/2,y:e.top+e.height/2}}function Zi(t,e){return{x:t.a*e.x+t.c*e.y,y:t.b*e.x+t.d*e.y}}function aD(t){let e=[];if(/^-?[\d.e+-]+[a-z]+$/i.test(t.rotate)&&e.push(`rotate(${t.rotate})`),t.scale&&t.scale!=="none"&&e.push(`scale(${t.scale.split(/\s+/).slice(0,2).join(", ")})`),t.transform&&t.transform!=="none"&&e.push(t.transform),e.length===0)return new DOMMatrix;let i=new DOMMatrix(e.join(" "));return i.e=i.f=0,i}function zo(t,e=!0){let i=new DOMMatrix,o=1;for(let s=t;s;s=Mo(s)){let n=getComputedStyle(s);o*=Number(n.zoom)||1,(e||s!==t)&&(i=aD(n).multiply(i))}return i.scaleSelf(o)}function mc(t){let e=1;for(let i=t;i;i=Mo(i))e*=Number(getComputedStyle(i).zoom)||1;return e}function fc(t,e){if(!(Math.abs(e.b)<1e-6&&Math.abs(e.c)<1e-6&&e.a!==0&&e.d!==0))return{width:t.offsetWidth,height:t.offsetHeight};let o=t.getBoundingClientRect();return{width:o.width/Math.abs(e.a),height:o.height/Math.abs(e.d)}}var Be=t=>Math.round(t*100)/100;function PS(t,e,i,o){let s=zo(t),n=s.inverse(),r=fc(t,s),a=Pe(t),l=zo(e),c=fc(e,l),u=Zi(n.multiply(l),{x:c.width/2,y:c.height/2}),d=getComputedStyle(t),p=(w,k)=>w-Math.round(parseFloat(k)||0)+(parseFloat(k)||0),m={x:p(t.clientLeft,d.borderLeftWidth)-t.scrollLeft,y:p(t.clientTop,d.borderTopWidth)-t.scrollTop},b=d.direction==="rtl"?t.clientWidth-i.width:0,y=w=>o>0?Math.round(w/o)*o:w,x=(w,k,T)=>{let A=k+Math.max(0,T),[S,E]=o>0?[Math.ceil(k/o)*o,Math.floor(A/o)*o]:[k,A];return Be(Math.min(Math.max(y(w),S),Math.max(S,E)))};return{pointFor(w){let k=Zi(n,{x:w.x-a.x,y:w.y-a.y});return{x:Be(r.width/2+k.x-u.x-m.x),y:Be(r.height/2+k.y-u.y-m.y)}},centreFor(w){let k=Zi(s,{x:w.x+m.x+u.x-r.width/2,y:w.y+m.y+u.y-r.height/2});return{x:a.x+k.x,y:a.y+k.y}},fit(w,k){return{x:k==="x"?Be(w.x):x(w.x,b,i.width-2*Math.abs(u.x)),y:k==="y"?Be(w.y):x(w.y,0,i.height-2*Math.abs(u.y))}}}}function NS(t,e,i){let o=zo(e),s=fc(e,o),n=Zi(o,{x:s.width/2,y:s.height/2}),r=a=>Be(i>0?Math.round(a/i)*i:a);return{pointFor(a){let l=t.toWorld(a.x-n.x,a.y-n.y);return{x:Be(l.x),y:Be(l.y)}},centreFor(a){let l=t.toClient(a.x,a.y);return{x:l.x+n.x,y:l.y+n.y}},fit(a,l){return{x:l==="x"?Be(a.x):r(a.x),y:l==="y"?Be(a.y):r(a.y)}}}}function gc(t,e){if(e.length>1){let[n,r]=e,a=r.top<n.bottom-1&&r.left!==n.left;return{inline:a,reverse:a?r.left<n.left:r.top<n.top}}let i=getComputedStyle(t),o=i.display.includes("flex")?i.flexDirection:"",s=o.startsWith("row");return{inline:s,reverse:s?i.direction==="rtl"!==o.endsWith("reverse"):o==="column-reverse"}}function LS(t,e,i,o){if(!t.inline){let s=e.findIndex(n=>o<n.top+n.height/2!==t.reverse);return{index:s<0?e.length:s,trailing:!1}}for(let s=0;s<e.length;){let n=s+1;for(;n<e.length&&!IS(t,e[n-1],e[n]);)n++;let r=Math.max(...e.slice(s,n).map(a=>a.bottom));if(o<=r||n===e.length){for(let a=s;a<n;a++){let l=e[a].left+e[a].width/2;if(i<l!==t.reverse)return{index:a,trailing:!1}}return{index:n,trailing:n<e.length}}s=n}return{index:0,trailing:!1}}function IS(t,e,i){return t.reverse?i.right>e.right+.5:i.left<e.left-.5}function RS(t,e,i,o,s,n=2){let r=e[i-1],a=o?void 0:e[i],l=a??r??s,[c,u]=t.inline?t.reverse?["right","left"]:["left","right"]:t.reverse?["bottom","top"]:["top","bottom"],p=r&&a&&(!t.inline||!IS(t,r,a))?(r[u]+a[c])/2:a?a[c]:r?r[u]:s[c];return t.inline?{left:p-n/2,top:l.top,width:n,height:l.height}:{left:l.left,top:p-n/2,width:l.width,height:n}}function js(t){return t.dataset.wwLabel??t.getAttribute("aria-label")??t.textContent?.trim().replace(/\s+/g," ")??""}function bc(t){let e=t.dataset.wwDropMax;return e===void 0||!Number.isFinite(Number(e))?null:Number(e)}function vc(t){return(t.dataset.wwDropLinked??"").split(/\s+/).filter(Boolean)}function Oo(t){let e=t.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e}function yc(t,e,i){if(i===t&&(i=t.nextSibling),t.parentNode===e&&t.nextSibling===i)return;let o=Oo(t.ownerDocument);try{e.moveBefore(t,i)}catch{e.insertBefore(t,i),o instanceof HTMLElement&&Oo(t.ownerDocument)!==o&&Yi(t,o)&&o.focus()}}function $c(t,e){(t.getAttribute("slot")??"")!==e&&(e?t.setAttribute("slot",e):t.removeAttribute("slot"))}var Po=class{#t;#o;#e;#i=0;#s=0;constructor(e,i={}){this.#t=e,this.#o=i,this.#e=e.animate([],{duration:1,fill:"both"}),this.#e.pause(),this.#a()}reach(e,i){if(!i)return e;let o=Pe(this.#t),s=Zi(zo(this.#t,!1),this.#n(e,o,i));return{x:o.x+s.x,y:o.y+s.y}}moveTo(e,i){let o=this.#n(e,Pe(this.#t),i);this.#i+=o.x,this.#s+=o.y,this.#a()}cancel(){this.#e.cancel()}#n(e,i,o){let s=Zi(zo(this.#t,!1).inverse(),{x:e.x-i.x,y:e.y-i.y});return Number.isFinite(s.x+s.y)?(o==="x"&&(s.y=0),o==="y"&&(s.x=0),s):{x:0,y:0}}#a(){let e={...this.#o,translate:`${this.#i}px ${this.#s}px`,zIndex:1e3};this.#e.effect.setKeyframes([e,e])}};var O3={"af-NA":()=>Promise.resolve().then(()=>(jS(),DS)),"af-ZA":()=>Promise.resolve().then(()=>(BS(),FS)),am:()=>Promise.resolve().then(()=>(WS(),HS)),ar:()=>Promise.resolve().then(()=>(VS(),qS)),az:()=>Promise.resolve().then(()=>(KS(),US)),be:()=>Promise.resolve().then(()=>(ZS(),GS)),bg:()=>Promise.resolve().then(()=>(JS(),YS)),bn:()=>Promise.resolve().then(()=>(QS(),XS)),bs:()=>Promise.resolve().then(()=>(eE(),tE)),ca:()=>Promise.resolve().then(()=>(oE(),iE)),"ca-ES-valencia":()=>Promise.resolve().then(()=>(nE(),sE)),ckb:()=>Promise.resolve().then(()=>(aE(),rE)),"ckb-Arab":()=>Promise.resolve().then(()=>(cE(),lE)),cs:()=>Promise.resolve().then(()=>(uE(),dE)),cy:()=>Promise.resolve().then(()=>(hE(),pE)),da:()=>Promise.resolve().then(()=>(mE(),fE)),de:()=>Promise.resolve().then(()=>(bE(),gE)),dv:()=>Promise.resolve().then(()=>(yE(),vE)),el:()=>Promise.resolve().then(()=>(wE(),$E)),es:()=>Promise.resolve().then(()=>(xE(),kE)),et:()=>Promise.resolve().then(()=>(SE(),_E)),eu:()=>Promise.resolve().then(()=>(AE(),EE)),fa:()=>Promise.resolve().then(()=>(CE(),TE)),fi:()=>Promise.resolve().then(()=>(ME(),zE)),fil:()=>Promise.resolve().then(()=>(PE(),OE)),fr:()=>Promise.resolve().then(()=>(LE(),NE)),ga:()=>Promise.resolve().then(()=>(RE(),IE)),gl:()=>Promise.resolve().then(()=>(jE(),DE)),gu:()=>Promise.resolve().then(()=>(BE(),FE)),ha:()=>Promise.resolve().then(()=>(WE(),HE)),he:()=>Promise.resolve().then(()=>(VE(),qE)),hi:()=>Promise.resolve().then(()=>(KE(),UE)),hr:()=>Promise.resolve().then(()=>(ZE(),GE)),hu:()=>Promise.resolve().then(()=>(JE(),YE)),hy:()=>Promise.resolve().then(()=>(QE(),XE)),id:()=>Promise.resolve().then(()=>(eA(),tA)),is:()=>Promise.resolve().then(()=>(oA(),iA)),it:()=>Promise.resolve().then(()=>(nA(),sA)),ja:()=>Promise.resolve().then(()=>(aA(),rA)),jv:()=>Promise.resolve().then(()=>(cA(),lA)),ka:()=>Promise.resolve().then(()=>(uA(),dA)),kk:()=>Promise.resolve().then(()=>(hA(),pA)),km:()=>Promise.resolve().then(()=>(mA(),fA)),kn:()=>Promise.resolve().then(()=>(bA(),gA)),ko:()=>Promise.resolve().then(()=>(yA(),vA)),ku:()=>Promise.resolve().then(()=>(wA(),$A)),"ku-Arab":()=>Promise.resolve().then(()=>(xA(),kA)),"ku-Latn":()=>Promise.resolve().then(()=>(SA(),_A)),ky:()=>Promise.resolve().then(()=>(AA(),EA)),la:()=>Promise.resolve().then(()=>(CA(),TA)),lb:()=>Promise.resolve().then(()=>(MA(),zA)),lo:()=>Promise.resolve().then(()=>(PA(),OA)),lt:()=>Promise.resolve().then(()=>(LA(),NA)),lv:()=>Promise.resolve().then(()=>(RA(),IA)),mk:()=>Promise.resolve().then(()=>(jA(),DA)),ml:()=>Promise.resolve().then(()=>(BA(),FA)),mn:()=>Promise.resolve().then(()=>(WA(),HA)),mr:()=>Promise.resolve().then(()=>(VA(),qA)),ms:()=>Promise.resolve().then(()=>(KA(),UA)),mt:()=>Promise.resolve().then(()=>(ZA(),GA)),my:()=>Promise.resolve().then(()=>(JA(),YA)),nb:()=>Promise.resolve().then(()=>(QA(),XA)),ne:()=>Promise.resolve().then(()=>(e5(),t5)),nl:()=>Promise.resolve().then(()=>(o5(),i5)),nn:()=>Promise.resolve().then(()=>(n5(),s5)),no:()=>Promise.resolve().then(()=>(a5(),r5)),om:()=>Promise.resolve().then(()=>(c5(),l5)),or:()=>Promise.resolve().then(()=>(u5(),d5)),pa:()=>Promise.resolve().then(()=>(h5(),p5)),pl:()=>Promise.resolve().then(()=>(m5(),f5)),ps:()=>Promise.resolve().then(()=>(b5(),g5)),pt:()=>Promise.resolve().then(()=>(y5(),v5)),"pt-BR":()=>Promise.resolve().then(()=>(w5(),$5)),"pt-PT":()=>Promise.resolve().then(()=>(x5(),k5)),ro:()=>Promise.resolve().then(()=>(S5(),_5)),ru:()=>Promise.resolve().then(()=>(A5(),E5)),si:()=>Promise.resolve().then(()=>(C5(),T5)),sk:()=>Promise.resolve().then(()=>(M5(),z5)),sl:()=>Promise.resolve().then(()=>(P5(),O5)),so:()=>Promise.resolve().then(()=>(L5(),N5)),sq:()=>Promise.resolve().then(()=>(R5(),I5)),sr:()=>Promise.resolve().then(()=>(j5(),D5)),"sr-Cyrl":()=>Promise.resolve().then(()=>(B5(),F5)),"sr-Latn":()=>Promise.resolve().then(()=>(W5(),H5)),"sr-ME":()=>Promise.resolve().then(()=>(V5(),q5)),"sr-ijekavsk":()=>Promise.resolve().then(()=>(K5(),U5)),sv:()=>Promise.resolve().then(()=>(Z5(),G5)),sw:()=>Promise.resolve().then(()=>(J5(),Y5)),ta:()=>Promise.resolve().then(()=>(Q5(),X5)),te:()=>Promise.resolve().then(()=>(e3(),t3)),tg:()=>Promise.resolve().then(()=>(o3(),i3)),th:()=>Promise.resolve().then(()=>(n3(),s3)),ti:()=>Promise.resolve().then(()=>(a3(),r3)),tk:()=>Promise.resolve().then(()=>(c3(),l3)),tpi:()=>Promise.resolve().then(()=>(u3(),d3)),tr:()=>Promise.resolve().then(()=>(h3(),p3)),uk:()=>Promise.resolve().then(()=>(m3(),f3)),ur:()=>Promise.resolve().then(()=>(b3(),g3)),uz:()=>Promise.resolve().then(()=>(y3(),v3)),vi:()=>Promise.resolve().then(()=>(w3(),$3)),"yue-Hans":()=>Promise.resolve().then(()=>(x3(),k3)),"yue-Hant":()=>Promise.resolve().then(()=>(S3(),_3)),zh:()=>Promise.resolve().then(()=>(A3(),E3)),"zh-Hans":()=>Promise.resolve().then(()=>(C3(),T3)),"zh-Hant":()=>Promise.resolve().then(()=>(M3(),z3))};var P3=hi({picked:t=>`Picked up ${t}. Use the arrow keys to choose a place, Enter to drop, Escape to cancel.`,pickedLink:t=>`Linking ${t}. Use the arrow keys to choose what to link it to, Enter to link, Escape to cancel.`,selected:t=>`Selected ${t}. Click where it should go, or click it again to cancel.`,nextTarget:"Tab moves to the next target.",over:(t,e)=>e?`${t?`${t}, `:""}position ${e.index} of ${e.count}`:t,at:(t,e,i)=>`${t?`${t}, `:""}${e} from the left, ${i} from the top`,dropped:(t,e)=>e?`Dropped ${t} on ${e}.`:`Dropped ${t}.`,copied:(t,e)=>e?`Added ${t} to ${e}.`:`Added ${t}.`,linked:(t,e)=>`Linked ${t} to ${e}.`,cancelled:()=>"Cancelled.",notAllowed:"Cancelled. This is no longer allowed here."},O3);var I3=`
[data-ww-drag-overlay] { position: fixed; inset: 0; z-index: 2147483647; width: auto; height: auto; margin: 0; border: 0; padding: 0; overflow: visible; background: none; color: inherit; pointer-events: none; }
[data-ww-drop-marker] { position: absolute; border-radius: 1px; background: var(--ww-drop-marker-color, Highlight); }
[data-ww-drag-overlay] svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
[data-ww-drag-connector] { stroke: var(--ww-drag-connector-color, Highlight); stroke-width: 2; stroke-linecap: round; }
`,N3="http://www.w3.org/2000/svg",Ir=class{#t;#o;#e=null;#i=null;#s=null;constructor(e,i){this.#t=e,this.#o=i.cssRules[i.insertRule("[data-ww-drop-marker] {}",i.cssRules.length)]}marker(e){if(!e)return this.#i?.remove(),this.#a();let i=this.#n();this.#i??=L3(i.ownerDocument.createElement("div"),"data-ww-drop-marker","ww-drop-marker"),this.#i.parentNode!==i&&i.append(this.#i);let o=mc(i);for(let s of["left","top","width","height"])this.#o.style.setProperty(s,`${e[s]/o}px`)}connector(e,i){if(!e||!i)return this.#s?.parentNode?.parentNode?.removeChild(this.#s.parentNode),this.#a();let o=this.#n();this.#s||(this.#s=L3(o.ownerDocument.createElementNS(N3,"line"),"data-ww-drag-connector","ww-drag-connector"),o.ownerDocument.createElementNS(N3,"svg").append(this.#s));let s=this.#s.parentNode;s.parentNode!==o&&o.append(s);let n=mc(o),r={x1:e.x,y1:e.y,x2:i.x,y2:i.y};for(let[a,l]of Object.entries(r))this.#s.setAttribute(a,String(l/n))}remove(){this.#e?.remove(),this.#e=this.#i=this.#s=null}#n(){let e=this.#t();this.#e||(this.#e=e.ownerDocument.createElement("div"),this.#e.setAttribute("data-ww-drag-overlay",""),this.#e.setAttribute("aria-hidden","true"),this.#e.setAttribute("popover","manual"));let i=this.#e;return i.parentNode!==e&&e.append(i),typeof i.showPopover=="function"&&!i.matches(":popover-open")&&i.showPopover(),i}#a(){this.#e&&!this.#e.firstChild&&this.#e.remove()}};function L3(t,e,i){return t.setAttribute(e,""),t.setAttribute("part",i),t}var nF=64,R3=12;function rF(t){let e=0;for(let i=Mo(t);i;i=Mo(i))e++;return e}var Rr=class{#t=[];constructor(e){let i=document.scrollingElement,o=new Set;for(let s of e)for(let n=s;n&&n!==i&&n!==document.body&&!o.has(n);n=Mo(n)){o.add(n);let r=getComputedStyle(n),a=/auto|scroll/.test(r.overflowX)?n.scrollWidth-n.clientWidth:0,l=/auto|scroll/.test(r.overflowY)?n.scrollHeight-n.clientHeight:0;(a>0||l>0)&&this.#t.push({element:n,page:!1,depth:rF(n),maxX:a,maxY:l})}this.#t.sort((s,n)=>n.depth-s.depth),i&&this.#t.push({element:i,page:!0,depth:0,maxX:Math.max(0,i.scrollWidth-i.clientWidth),maxY:Math.max(0,i.scrollHeight-i.clientHeight)})}step(e,i){for(let o of this.#t){let{element:s}=o;if(!s.isConnected)continue;let n=o.page?{left:0,top:0,right:window.innerWidth,bottom:window.innerHeight}:s.getBoundingClientRect();if(e<n.left||e>n.right||i<n.top||i>n.bottom)continue;let r=(p,m,b)=>{let y=Math.min(nF,(b-m)/4);return p<m+y?-1:p>b-y?1:0},a=r(e,n.left,n.right),l=r(i,n.top,n.bottom),c=getComputedStyle(s).direction==="rtl",u=a?D3(s.scrollLeft+a*R3,c?-o.maxX:0,c?0:o.maxX):s.scrollLeft,d=l?D3(s.scrollTop+l*R3,0,o.maxY):s.scrollTop;if(!(Math.abs(u-s.scrollLeft)<.5&&Math.abs(d-s.scrollTop)<.5))return s.scrollLeft=u,s.scrollTop=d,!0}return!1}};function D3(t,e,i){return Math.min(i,Math.max(e,t))}var j3={item:null,via:null},aF={ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0},ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1}},lF=10,B3="input, textarea, select",cF=`a[href], button, summary, label, ${B3}`,wc='[data-ww-drag-via]:not([data-ww-drag-via~="pointer"])',dF=`
[data-ww-drag]:not(slot, ${wc}, :has([data-ww-drag-handle])), [data-ww-drag-handle]:not(slot, ${wc} *) { touch-action: none; }
slot[data-ww-drag]:not([data-ww-drag-handle], ${wc})::slotted(*) { touch-action: none; }
`,F3=t=>t.localName==="slot",Dr=class extends ue{#t;#o;#e=()=>{};#i=j3;#s=!1;#n=null;#a=null;#c=null;#r=null;#u=new Set;#_=!1;#$=!1;constructor(e,i={}){super(e,i),this.#t=i,this.#o=new Ve(e,P3,i.messages)}getSnapshot(){return this.#i}onConnect(){let e=this.root,i=Xe(e,I3);this.cleanup(i),this.#c=new Ir(()=>this.root,i.sheet);let o=An(e);this.cleanup(o.release),this.#e=o.announce,this.cleanup(this.#o.follow(()=>{})),this.listen(e,"pointerdown",this.#nt),this.listen(e,"click",this.#J),this.listen(e,"keydown",this.#ht),this.listen(e,"focusout",this.#ot);let s=new MutationObserver(()=>this.#S());s.observe(this.host,{attributes:!0}),this.cleanup(()=>{s.disconnect(),this.#a?.cancel(),this.#n&&this.#A(this.#n);for(let n of this.#u)n.cancel();this.#u.clear(),this.#c?.remove(),this.#c=null,this.#r?.(),this.#r=null,this.#e=()=>{}}),this.onRefresh()}onRefresh(){for(let i of this.root.querySelectorAll("[data-ww-drag]:not(slot):not([tabindex])"))this.#k(i,"keyboard")&&(i.tabIndex=0);this.#S();let e=this.#n;if(!(!e||this.#s)){if(!this.#H(e))return this.#T(e);e.via!=="pointer"&&(this.#it(e),this.#L(e))}}#p(){return this.#t.can?this.#t.can():!0}#S(){let e=this.#p();e&&!this.#r?this.#r=Xe(this.root,dF):!e&&this.#r&&(this.#r(),this.#r=null)}#v(e,i=null){e!==this.#i.item&&(this.#i=e?{item:e,via:i}:j3,this.notify())}#l(e){let i=e.getRootNode()===this.root?e:e.assignedSlot;return i?.hasAttribute("data-ww-drag")&&i.getRootNode()===this.root?i:null}#h(e){return e.getRootNode()!==this.root}#k(e,i){let o=this.#l(e)?.dataset.wwDragVia;return o===void 0||o.split(/\s+/).includes(i)}#x(e){return Array.from(e.querySelectorAll("[data-ww-drag]")).flatMap(i=>F3(i)?i.assignedElements({flatten:!0}):[i])}#w(e,i){return this.#x(this.root).find(o=>o.dataset.wwKey===e&&(i===void 0||this.#l(o)?.dataset.wwDrag===i))??null}#f(e){let i=this.root,o=null;for(let s of e.composedPath()){if(s===i)break;if(!(s instanceof HTMLElement)||F3(s))continue;if(!o&&s.hasAttribute("data-ww-drag-handle")&&(o=s),s.hasAttribute("data-ww-drag")&&s.getRootNode()===i)return{item:s,handle:o,needsHandle:!!s.querySelector("[data-ww-drag-handle]")};let n=s.assignedSlot;if(n?.hasAttribute("data-ww-drag")&&n.getRootNode()===i)return{item:s,handle:o,needsHandle:n.hasAttribute("data-ww-drag-handle")}}return null}#C(e,i){if(e.handle)return!0;if(e.needsHandle)return!1;for(let o of i.composedPath()){if(o instanceof HTMLElement&&(o.matches(B3)||this.#z(o)))return!1;if(o===e.item)break}return!0}#z(e){return e.hasAttribute("contenteditable")?e.contentEditable!=="false":e!==this.host&&this.host.contains(e)&&e.isContentEditable}#M(e){return this.#l(e)?.closest("[data-ww-drop]")??null}#m(e,i){let o=i.dataset.wwDropPosition;return e.effect!=="link"&&(o==="index"||o==="point")?o:null}#y(e,i){return this.#x(i).filter(o=>o!==e.item)}#P(e,i){return e.effect==="copy"?this.#x(i):e.effect==="move"?this.#y(e,i):vc(i).filter(o=>o!==e.key).flatMap(o=>this.#w(o)??[])}#d(e){let i=this.#M(e.item);return Array.from(this.root.querySelectorAll("[data-ww-drop]")).filter(o=>{if(!o.dataset.wwDrop.split(/\s+/).includes(e.kind))return!1;if(o===i&&e.effect!=="copy")return this.#m(e,o)!==null;let s=bc(o);return s===null||this.#P(e,o).length<s||o.dataset.wwDropFull==="swap"})}#g(e){return e.candidates.flatMap(i=>{let o={target:i,index:null,before:null,trailing:!1,x:null,y:null};return this.#m(e,i)!=="index"?[o]:[...this.#y(e,i),null].map((s,n)=>({...o,index:n,before:s}))})}#F(e,i){return e.effect!=="move"||i.target!==this.#M(e.item)?!1:i.index===null||i.index===this.#x(i.target).indexOf(e.item)}#R(e,i){return e.effect==="link"?e.key!==void 0&&vc(i.target).includes(e.key):this.#F(e,i)?i.x===null||i.x===e.home?.x&&i.y===e.home.y:!1}#G(e,i){if(i.dataset.wwDropSpace==="world"){let s=this.#t.viewport;if(s)return NS(s,e.item,Number(i.dataset.wwDropGrid)||0);_e(this.host.constructor,"drag:world",`<${this.host.localName}>: data-ww-drop-space="world" needs the viewport option of Drag. The target is measured as an ordinary point target.`)}let o=e.extents.get(i)??{width:i.scrollWidth,height:i.scrollHeight};return PS(i,e.item,o,Number(i.dataset.wwDropGrid)||0)}#B(e,i,o){for(let s of this.root.elementsFromPoint(i,o)){if(e.lift&&e.item.contains(s))continue;let n=s.closest("[data-ww-drop]");for(;n&&!e.candidates.includes(n);)n=n.parentElement?.closest("[data-ww-drop]")??null;if(n)return this.#b(e,n,{x:i,y:o})}return null}#b(e,i,o){let s={target:i,index:null,before:null,trailing:!1,x:null,y:null};if(this.#m(e,i)!=="index")return s;let n=this.#y(e,i);if(!o)return{...s,index:n.length};let r=n.map(c=>c.getBoundingClientRect()),{index:a,trailing:l}=LS(gc(i,r),r,o.x,o.y);return{...s,index:a,before:n[a]??null,trailing:l}}#N(e,i,o){for(let r of this.root.querySelectorAll("[data-ww-drop]"))r.toggleAttribute("data-ww-drop-candidate",!!e?.candidates.includes(r)),r.toggleAttribute("data-ww-drop-over",r===i?.target);let s=this.#c;if(!s)return;if(e&&i&&i.index!==null){let r=this.#y(e,i.target).map(a=>a.getBoundingClientRect());s.marker(RS(gc(i.target,r),r,i.index,i.trailing,i.target.getBoundingClientRect()))}else s.marker(null);let n=e?.effect==="link"?o??(i?Pe(i.target):void 0):void 0;s.connector(e&&n?Pe(e.item):null,n)}#L(e){let i=e.places[e.index];this.#N(e,i&&(e.index!==e.origin||e.lift)?i:null)}#et(e,i){let s=this.#m(e,i.target)?i.target.dataset.wwLabel??i.target.getAttribute("aria-label")??"":js(i.target),n=this.#o.current;return i.index!==null?n.over(s,{index:i.index+1,count:this.#y(e,i.target).length+1}):i.x!==null&&i.y!==null?n.at(s,i.x,i.y):n.over(s)}#E(e,i){let o=this.#l(e),s=o?.dataset.wwDrag;if(!o||!s||this.#s||!this.#p()||!this.#k(e,i))return null;for(let m of this.#u)m.finish();this.#u.clear();let{wwDragEffect:n,wwDragAxis:r}=o.dataset,a=Oo(e.ownerDocument),l={item:e,key:e.dataset.wwKey,kind:s,effect:n==="copy"||n==="link"?n:"move",axis:r==="x"||r==="y"?r:void 0,via:i,over:new AbortController,candidates:[],extents:new Map,home:null,lift:null,places:[],index:-1,origin:-1,focus:a instanceof HTMLElement&&Yi(e,a)?a:null};if(!this.#Z(l))return null;let c=this.#M(e);if(c&&l.candidates.includes(c)&&this.#m(l,c)==="point"&&(l.home=this.#G(l,c).pointFor(Pe(e))),i!=="pointer"&&(l.places=this.#g(l),l.index=l.origin=l.places.findIndex(m=>this.#F(l,m))),this.#n=l,this.#h(e)||e.setAttribute("data-ww-dragging",""),this.#v(e,i),this.whileAllowed(()=>this.#p(),l.over.signal).addEventListener("abort",()=>this.#T(l,!0),{once:!0}),i==="pointer")return l;let u={capture:!0,signal:l.over.signal},d=m=>{m.key==="Escape"&&(m.preventDefault(),this.#T(l))},p=m=>{m.composedPath().includes(this.root)||this.#T(l)};return window.addEventListener("keydown",d,u),window.addEventListener("click",p,u),l}#Z(e){let i=this.#d(e),o={item:e.item,key:e.key,kind:e.kind,effect:e.effect,source:this.#M(e.item),candidates:[...i]};if(!e.item.dispatchEvent(new CustomEvent("ww-dragpick",{detail:o,bubbles:!0,composed:!0,cancelable:!0})))return!1;let s=o.candidates;return e.candidates=i.filter(n=>Array.isArray(s)&&s.includes(n)),e.extents=new Map(e.candidates.filter(n=>this.#m(e,n)==="point").map(n=>[n,{width:n.scrollWidth,height:n.scrollHeight}])),!0}#H(e){let{item:i,key:o}=e,s=!i.isConnected||i.dataset.wwKey!==o||this.#l(i)?.dataset.wwDrag!==e.kind;if(s){let n=o===void 0?null:this.#w(o,e.kind);if(!n)return!1;let r=e.via!=="pointer"&&e.focus!==null;e.lift?.cancel(),i.removeAttribute("data-ww-dragging"),e.item=n,e.focus=r?n:null,this.#h(n)||n.setAttribute("data-ww-dragging",""),e.lift&&(e.lift=new Po(n,this.#t.lift)),r&&n.focus(),this.#v(n,e.via)}return s||e.candidates.some(n=>!n.isConnected)?this.#Z(e):!0}#it(e){let i=e.places[e.index],o=e.places.length;if(e.places=this.#g(e),e.origin=e.places.findIndex(r=>this.#F(e,r)),!i)return;let s=e.places.findIndex(r=>r.target===i.target&&r.index===i.index),n=s<0&&!i.target.isConnected&&e.places.length===o?e.index:s;e.index=n<0?e.origin:n,n>=0?Object.assign(e.places[n],{x:i.x,y:i.y}):this.#V(e)}#V(e){e.lift?.cancel(),e.lift=null}#A(e){e.over.abort(),this.#V(e),e.item.removeAttribute("data-ww-dragging"),this.#n===e&&(this.#n=null,this.#$=!1,this.#N(null,null),this.#v(null))}#T(e,i=!1){if(this.#n!==e)return;let o=this.#tt();this.#A(e),e.via==="pointer"&&this.#a?.cancel();let s=this.#o.current;i?this.#e(s.notAllowed):e.via!=="pointer"&&this.#e(s.cancelled()),Promise.resolve(this.#t.rendered?.()).then(()=>{this.connected&&this.#st(o)})}#nt=e=>{this.#_=!1;let i=this.#n;if(i&&i.via!=="pointer"&&this.#U(i),this.#s||this.#a||e.button!==0)return;let o=this.#f(e);!o||!this.#C(o,e)||!this.#p()||!this.#k(o.item,"pointer")||this.#Y(o.item,e)};#U(e){this.#$=!0;let i=new AbortController,o={capture:!0,signal:AbortSignal.any([i.signal,e.over.signal])},s=()=>{this.#$=!1,i.abort()};window.addEventListener("pointerup",s,o),window.addEventListener("pointercancel",s,o)}async#Y(e,i){let o=this.#a=new fe(e,i),s={capture:!0,signal:o.ended};window.addEventListener("selectstart",p=>p.preventDefault(),s),window.addEventListener("dragstart",p=>p.preventDefault(),s);let n=null,r=null,a=!1,l=Pe(e),c={x:i.clientX-l.x,y:i.clientY-l.y},u=0;o.ended.addEventListener("abort",()=>{cancelAnimationFrame(u),this.#a===o&&(this.#a=null)});let d=()=>{if(!n||this.#n!==n)return;if(!this.#p())return this.#T(n,!0);if(!this.#H(n))return this.#T(n);let p={x:o.last.clientX,y:o.last.clientY};r?.step(p.x,p.y),a&&this.#t.viewport.autoPan(p.x,p.y),this.#N(n,this.#q(n,p,c),p),u=requestAnimationFrame(d)};for await(let p of o)if(!n){if(this.#_=!0,this.#n&&this.#T(this.#n),n=this.#E(e,"pointer"),!n){o.cancel();break}a=!!this.#t.viewport?.autoPan&&n.candidates.some(m=>this.#m(n,m)==="point"&&m.dataset.wwDropSpace==="world"),r=new Rr(n.candidates),n.effect!=="link"&&(n.lift=new Po(e,this.#t.lift)),d()}if(!(!n||this.#n!==n)){if(o.cancelled||!this.connected)return this.#T(n);await this.#I(n,this.#q(n,{x:o.last.clientX,y:o.last.clientY},c))}}#q(e,i,o){let s=this.#B(e,i.x,i.y),n=e.lift;if(!n)return s;let r=n.reach({x:i.x-o.x,y:i.y-o.y},e.axis);if(!s||this.#m(e,s.target)!=="point")return n.moveTo(r,e.axis),s;let a=this.#G(e,s.target),l=a.fit(a.pointFor(r),e.axis&&(e.axis==="x"?"y":"x"));return n.moveTo(a.centreFor(l),e.axis),{...s,...l}}#J=e=>{let i=this.#_&&e.detail!==0;if(this.#_=!1,i||e.defaultPrevented||this.#s)return;let o=this.#n;if(!o){let a=this.#rt(e);a&&this.#K(a.item);return}if(o.via==="pointer"||o.via==="keyboard"&&e.detail===0)return;let s=e.composedPath();if(s.includes(o.item))return this.#T(o);let n=s.find(a=>a instanceof HTMLElement&&o.candidates.includes(a));if(n&&!this.#W(e,n)){let a=e.detail===0?null:{x:e.clientX,y:e.clientY},l=this.#b(o,n,a);if(this.#m(o,n)==="point"){let c=this.#G(o,n);Object.assign(l,c.fit(c.pointFor(a??Pe(n))))}return void this.#I(o,l)}let r=this.#rt(e);this.#T(o),r&&this.#K(r.item)};#rt(e){let i=this.#f(e);return i&&this.#C(i,e)&&!this.#W(e,i.handle??i.item)?i:null}#W(e,i){for(let o of e.composedPath()){if(o===i)break;if(o instanceof HTMLElement&&o.matches(cF)&&!o.hasAttribute("data-ww-drag-handle")&&!this.#l(o))return!0}return!1}#K(e){let i=this.#E(e,"click");if(i){if(i.places.length===0)return this.#A(i);this.#N(i,null),this.#e(this.#o.current.selected(js(e)))}}#ht=e=>{if(this.#s||this.#a)return;let i=this.#n;if(!i){(e.key===" "||e.key==="Enter")&&this.#ft(e);return}if(!e.composedPath().includes(i.item))return;let o=aF[e.key];o?(e.preventDefault(),this.#mt(i,o,e.shiftKey)):e.key==="Tab"&&new Set(i.places.map(s=>s.target)).size>1?(e.preventDefault(),this.#D(i,e.shiftKey?-1:1)):(e.key===" "||e.key==="Enter")&&(e.preventDefault(),this.#I(i,i.places[i.index]??null))};#ft(e){let i=this.#f(e);if(!i)return;let{item:o}=i;if(e.composedPath()[0]!==o&&!i.handle||!i.handle&&this.#h(o)&&o.isContentEditable)return;let s=this.#E(o,"keyboard");if(!s)return;if(e.preventDefault(),s.places.length-(s.origin<0?0:1)===0&&!s.home)return this.#A(s);this.#N(s,null);let n=this.#o.current,r=new Set(s.places.map(l=>l.target)),a=r.size>1&&[...r].some(l=>this.#m(s,l)==="point")?` ${n.nextTarget}`:"";this.#e((s.effect==="link"?n.pickedLink:n.picked)(js(o))+a)}#mt(e,i,o){let s=e.places[e.index];if(s&&this.#m(e,s.target)==="point")return this.#Q(e,s,i,o);let n=e.places.length;if(n===0)return;let r=i.x+i.y;this.#X(e,e.index<0?r>0?0:n-1:(e.index+r+n)%n)}#D(e,i){let o=[...new Set(e.places.map(r=>r.target))],s=o.indexOf(e.places[e.index]?.target),n=o[s<0?i>0?0:o.length-1:(s+i+o.length)%o.length];this.#X(e,e.places.findIndex(r=>r.target===n))}#X(e,i){e.index=i;let o=e.places[i];this.#m(e,o.target)==="point"?this.#O(e,o):this.#V(e),this.#L(e),((o.index!==null?o.before??this.#y(e,o.target).at(-1):e.lift?e.item:void 0)??o.target).scrollIntoView({block:"nearest",inline:"nearest"}),this.#e(this.#et(e,o))}#O(e,i){let o=this.#G(e,i.target);if(i.x===null||i.y===null){let s=this.#F(e,i)&&e.home||o.fit(o.pointFor(Pe(i.target)));Object.assign(i,s)}e.lift??=new Po(e.item,this.#t.lift),e.lift.moveTo(o.centreFor({x:i.x,y:i.y}))}#Q(e,i,o,s){if(e.axis==="x"&&o.y||e.axis==="y"&&o.x)return;(i.x===null||i.y===null)&&this.#O(e,i);let n=Number(i.target.dataset.wwDropGrid)||(s?1:lF),r=this.#G(e,i.target).fit({x:i.x+o.x*n,y:i.y+o.y*n},e.axis&&(e.axis==="x"?"y":"x"));Object.assign(i,r),this.#O(e,i),e.item.scrollIntoView({block:"nearest",inline:"nearest"}),this.#O(e,i),this.#L(e),this.#e(this.#et(e,i))}#ot=e=>{let i=this.#n;if(!i||i.via==="pointer"||this.#$||!e.composedPath().includes(i.item))return;let o=e.relatedTarget;if(o instanceof Node){Yi(i.item,o)||this.#T(i);return}queueMicrotask(()=>{let{item:s}=i;this.#n===i&&s.isConnected&&!Yi(s,Oo(s.ownerDocument))&&this.#T(i)})};async#I(e,i){let o=this.#p();if(!(i&&o&&this.#H(e)&&e.candidates.includes(i.target)&&(!i.before||i.before.isConnected))||this.#R(e,i))return this.#T(e,!!i&&!o),!1;this.#s=!0;try{let{item:n,effect:r}=e,a=this.#at(e,i),l=[js(n),this.#et(e,i)],c=this.#tt();this.#A(e);let u=!1;if(await ho(this.host,async()=>{u=i.target.dispatchEvent(new CustomEvent("ww-dragcommit",{detail:a,bubbles:!0,composed:!0,cancelable:!0})),u&&a.slot!==null&&this.#lt(a),await this.#t.rendered?.()}),!this.connected)return u;if(e.via!=="pointer"){let d=this.#o.current,p=r==="link"?d.linked:r==="copy"?d.copied:d.dropped;this.#e(u?p(...l):d.cancelled()),this.#j(e)}return u&&r==="copy"&&(c.items=c.items.filter(d=>d.element!==n)),this.#st(c),u}finally{this.#s=!1}}#at(e,i){let{item:o,key:s,kind:n,effect:r}=e,{target:a,index:l,before:c,x:u,y:d}=i,p=bc(a),m=this.#P(e,a),b=p!==null&&m.length>=p?(l!==null?c??m.at(-1):m[p-1])??null:null,y=r==="move"&&this.#h(o)?Array.from(a.querySelectorAll("slot[data-ww-drag]")).find(x=>x.dataset.wwDrag===n):void 0;return{item:o,key:s,kind:n,effect:r,source:this.#M(o),target:a,displaced:b,index:l,before:c,x:u,y:d,slot:y?y.name:null}}#lt({item:e,target:i,before:o,displaced:s,slot:n}){let r={parent:e.parentNode,next:e.nextSibling===s?s?.nextSibling??null:e.nextSibling,slot:e.getAttribute("slot")??""},a=o??this.#x(i).filter(l=>l!==e).at(-1);a?.parentNode&&yc(e,a.parentNode,o??a.nextSibling),$c(e,n??""),!(!s||s===e||!r.parent)&&(yc(s,r.parent,r.next),$c(s,r.slot))}#j(e){if(e.via==="click"&&!e.focus)return;let i=e.key===void 0?e.item:this.#w(e.key,e.kind);if(!i)return;let o=e.focus?.isConnected&&Yi(i,e.focus)?e.focus:i;Oo(i.ownerDocument)!==o&&o.focus()}#tt(){let e=this.#x(this.root).map(o=>({element:o,key:o.dataset.wwKey,rect:o.getBoundingClientRect()})),i=new Map;for(let o of this.root.querySelectorAll("[data-ww-drop]"))i.set(o,o.getBoundingClientRect().height);return{items:e,heights:i}}#st(e){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let i={duration:this.#t.duration??200,easing:this.#t.easing??"cubic-bezier(0.2, 0, 0, 1)"},o=(s,n)=>{let r=s.animate(n,i);this.#u.add(r);let a=()=>this.#u.delete(r);r.finished.then(a,a)};for(let[s,n]of e.heights){let r=s.getBoundingClientRect().height;s.isConnected&&Math.abs(n-r)>=.5&&o(s,[{height:`${n}px`},{height:`${r}px`}])}for(let s of this.#x(this.root)){let n=s.dataset.wwKey,r=e.items.find(u=>n!==void 0?u.key===n:u.element===s)?.rect;if(!r)continue;let a=s.getBoundingClientRect(),l=r.left-a.left,c=r.top-a.top;Math.abs(l)<.5&&Math.abs(c)<.5||o(s,[{translate:`${l}px ${c}px`,zIndex:1e3},{translate:"0 0",zIndex:1e3}])}}};var jr=class extends Le{constructor(e,i={}){super(e,o=>new Dr(e,{rendered:()=>e.updateComplete,...i,root:o}))}get item(){return this.core.getSnapshot().item}get via(){return this.core.getSnapshot().via}};var H3,W3,q3,V3,U3,K3,G3,Ct,kc,xc,_c,Sc,Ec,Ac,we=class extends(G3=Se,K3=[$({type:Array})],U3=[$({type:Boolean,attribute:!0,reflect:!0})],V3=[$({type:Boolean,attribute:!0,reflect:!0})],q3=[$({type:Boolean,attribute:!0,reflect:!0})],W3=[$({attribute:!1})],H3=[B()],G3){constructor(){super();this.msg=OS(this);this._stack=new Hi;H(this,kc,_(Ct,8,this,[])),_(Ct,11,this);H(this,xc,_(Ct,12,this,!0)),_(Ct,15,this);H(this,_c,_(Ct,16,this,!0)),_(Ct,19,this);H(this,Sc,_(Ct,20,this,!0)),_(Ct,23,this);H(this,Ec,_(Ct,24,this,!1)),_(Ct,27,this);this.drag=new jr(this,{can:()=>this.canDragStack()});H(this,Ac,_(Ct,28,this,!1)),_(Ct,31,this);this._stack.on(()=>{this.stack=[...this._stack.get()]})}static get styles(){return TS}isEditable(){return this.contentEditable==="true"}getStack(){return this._stack.get().map(i=>i.symbol).reverse()}setStack(i){let o=this.getStack();i.length===o.length&&i.every((s,n)=>s===o[n])||(vt.log("Setting stack:",i),this._stack.clear(),this._stack.add([...i].reverse().map((s,n)=>({id:n,symbol:s}))))}push(i){this.pushItemToStack(i)}pop(){this.popItemFromStack()}getTopItem(){return this._stack.get(0)?.symbol||""}checkEmpty(){return this._stack.length===0}checkSymbol(i){return this._stack.get(0)?.symbol===i}render(){let{msg:i}=this,o=i("Stack"),s=this.isEditable()&&this.delete,n=this.isEditable()&&this.change,r=s&&this.drag.item!==null;return v`<div class=${this.showHelp?"pda__stack pda__stack--help":"pda__stack"}
            @ww-dragcommit=${this.commitStackDrop}>
            <div class="pda__stack-title">${o}</div>
            ${this.showHelp?v`<sl-tag size="small" class="pda__stack-help">
                ${s?i("Remove stack items with ×"):o}
            </sl-tag>`:""}
            <button
                type="button"
                class="pda__stack-toggle"
                aria-expanded=${this._stackOpen}
                aria-controls="pda__stack-button pda__stack-items"
                @click=${()=>{this._stackOpen=!this._stackOpen}}
            >${o}</button>
            <sl-button
                class="pda__stack-button"
                data-ww-drop=${s?"stack":M}
                data-ww-label=${i("Remove stack item")}
                ?hidden=${!this.isEditable()}
                size="small"
                id="pda__stack-button"
                circle
                ?disabled=${!this.add&&!r}
                aria-label=${i(r?"Remove stack item":"Add symbol")}
                @click=${()=>{!this.isEditable()||!this.add||this.drag.item||(this.pushItemToStack("a"),this.notifyStackEdit())}}
                >${r?Ms:"+"}</sl-button
            >
            ${this.stack.length>0?v`
            <div
                class="pda__stack-items"
                id="pda__stack-items"
                data-ww-drop=${n?"stack":M}
                data-ww-drop-position="index"
                data-ww-label=${o}
            >
                ${this.stack.map((a,l)=>v`
                        <div
                            class="pda__stack-item"
                            data-ww-drag=${n||s?"stack":M}
                            data-ww-key=${l}
                            data-ww-label=${a.symbol}
                            data-index=${l}
                        >
                            ${n||s?v`
                                <button type="button" class="pda__stack-grip" data-ww-drag-handle
                                    aria-label="${i("Position")}: ${a.symbol}"
                                    title=${i("Move the elements by drag and drop")}
                                >⠿</button>
                            `:""}
                            <sl-tooltip content=${a.symbol} placement="left" class="pda__stack-item__tooltip">
                                <sl-input
                                    size="small"
                                    @sl-input=${c=>this.changeStackSymbol(l,c.target.value)}
                                    value=${a.symbol}
                                    ?disabled=${!this.isEditable()||!this.change}
                                    autocomplete="off"
                                    autocorrect="off"
                                    autocapitalize="off"
                                    spellcheck="false"
                                ></sl-input>
                            </sl-tooltip>
                            ${s?v`
                                <button type="button" class="pda__stack-remove"
                                    aria-label=${i("Remove stack item")}
                                    title=${i("Remove stack item")}
                                    @click=${()=>this.deleteStackSymbol(l)}>×</button>
                            `:""}
                        </div>
                    `)}
            </div>
            `:v`
            <div class="pda__stack-items" id="pda__stack-items">
                <div class="pda__stack-item pda__stack-item--empty">
                ${i("empty")}
                </div>
            </div>
            `}
        </div>`}pushItemToStack(i){let o=this._stack.get().map(s=>s.symbol);o.unshift(i),this._stack.clear(),this._stack.add(o.map((s,n)=>({id:n,symbol:s})))}popItemFromStack(){let i=this._stack.get().map(o=>o.symbol);i.shift(),this._stack.clear(),this._stack.add(i.map((o,s)=>({id:s,symbol:o})))}changeStackSymbol(i,o){!this.isEditable()||!this.change||!this._stack.get(i)||(vt.log("changeStackSymbol",i,o),this._stack.update({id:i,symbol:o}),this.notifyStackEdit())}deleteStackSymbol(i){if(!this.isEditable()||!this.delete||!this._stack.get(i))return;vt.log("deleteStackSymbol",i,this._stack.get()),this._stack.remove(i);let o=this._stack.get().map(s=>s.symbol);this._stack.clear(),this._stack.add(o.map((s,n)=>({id:n,symbol:s}))),this.notifyStackEdit()}notifyStackEdit(){this.dispatchEvent(new Event("starting-stack-change",{bubbles:!0}))}canDragStack(){return this.isEditable()&&!this.showHelp&&(this.change||this.delete)}commitStackDrop(i){let{key:o,target:s,index:n}=i.detail,r=Number(o);s.id==="pda__stack-button"?this.deleteStackSymbol(r):n!==null&&this.reorderStack(r,n)}reorderStack(i,o){if(i===o||!this._stack.get(i))return;vt.log("reorderStack",i,o);let s=this._stack.get().map(r=>r.symbol),n=s.splice(i,1);s.splice(o,0,n[0]),this._stack.clear(),this._stack.add(s.map((r,a)=>({id:a,symbol:r}))),this.notifyStackEdit()}};Ct=Ne(G3),kc=new WeakMap,xc=new WeakMap,_c=new WeakMap,Sc=new WeakMap,Ec=new WeakMap,Ac=new WeakMap,F(Ct,4,"stack",K3,we,kc),F(Ct,4,"add",U3,we,xc),F(Ct,4,"delete",V3,we,_c),F(Ct,4,"change",q3,we,Sc),F(Ct,4,"showHelp",W3,we,Ec),F(Ct,4,"_stackOpen",H3,we,Ac),qe(Ct,we),we.scopedElements={"sl-icon":rt,"sl-button":X,"sl-input":U,"sl-tag":re,"sl-tooltip":mt};var Z3="en-US",Y3=["af","am","ar","az","be","bg","bn","bs","ca","ca-balear","ca-valencia","cnr","cs","cy","da","de","de-AT","de-CH","el","en","en-AU","en-CA","en-GB","en-IN","es","et","eu","fa","fi","fr","ga","gl","gu","ha","he","hi","hr","hu","hy","id","is","it","ja","jv","ka","kk","km","kn","ko","ky","la","lb","lt","lv","mk","ml","mn","mr","ms","mt","my","nb","ne","nl","nn","no","or","pa","pl","pt","pt-BR","pt-PT","ro","ru","si","sk","sl","so","sq","sr","sv","sw","ta","te","tg","th","tl","tr","uk","ur","uz","vi","zh","zh-Hans","zh-Hant"];var No={stringArray:{fromAttribute:t=>t===null?null:t===""?[]:t.split(" ").map(e=>e.trim()),toAttribute:t=>t===null?null:t.join(" ")}};var Fr=class extends Se{get selectedPermissions(){return this.settings.selectedPermissions}set selectedPermissions(e){this.settings.selectedPermissions=e}get allowedTypeOptions(){return this.allowedTypes}set allowedTypeOptions(e){this.writeSetting("allowedtypes",No.stringArray.toAttribute(e))}get sinkStateEnabled(){return this.allowedTransformations.includes("sink")}set sinkStateEnabled(e){let i=this.allowedTransformations.filter(s=>s!=="sink");if(e===null&&!i.length){this.removeAttribute("allowedtransformations");return}let o=e??!0;this.sinkStateEnabled!==o&&(o&&i.push("sink"),this.writeSetting("allowedtransformations",No.stringArray.toAttribute(i)))}get allowedModeOptions(){return this.allowedModes}set allowedModeOptions(e){this.writeSetting("allowedmodes",No.stringArray.toAttribute(e))}get helpEnabled(){return this.showHelp==="true"}set helpEnabled(e){this.writeSetting("showhelp",e===null?null:String(e))}get formalDefinitionEnabled(){return this.showFormalDefinition==="true"}set formalDefinitionEnabled(e){this.writeSetting("showformaldefinition",e===null?null:String(e))}get transitionsTableEnabled(){return this.showTransitionsTable==="true"}set transitionsTableEnabled(e){this.writeSetting("showtransitionstable",e===null?null:String(e))}get testWordsInput(){return(this.testWords??[]).join(",")}set testWordsInput(e){this.writeSetting("testwords",e===null?null:JSON.stringify(e?e.split(","):[]))}writeSetting(e,i){i===null?this.removeAttribute(e):this.setAttribute(e,i)}};function Br({operation:t,symbol:e,condition:i}){switch(t){case"push":return{pop:i,push:e+i,emptyStack:!1};case"pop":return{pop:e,push:"",emptyStack:!1};case"empty":return{pop:"",push:"",emptyStack:!0};default:return{pop:i,push:i,emptyStack:!1}}}function J3(t,e){let[i,o]=[Array.from(t),Array.from(e)];if(i.length>1||o.length>2)return;if(!i.length)return o.length?o.length===1?{operation:"push",symbol:e,condition:""}:void 0:{operation:"none",symbol:"",condition:""};let[s]=i;return o.length?o.length===1?o[0]===s?{operation:"none",symbol:"",condition:s}:void 0:o[1]===s?{operation:"push",symbol:o[0],condition:s}:void 0:{operation:"pop",symbol:s,condition:""}}var Hr="ε",uF="⊥";function X3(t,e){let i=new Map(t.nodes.map(n=>[n.id,n.label]));if(t.type==="pda"){let n=t.transitions.flatMap(r=>r.symbols.map((a,l)=>{let{pop:c,push:u,emptyStack:d}=Br(r.stackOperations?.[l]??{operation:"none",symbol:"",condition:""});return[i.get(r.from)??"",a||Hr,d?uF:c||Hr,u||Hr,i.get(r.to)??""]}));return{columns:[e.from,e.read,e.pop,e.push,e.to],rows:n}}let o=[...new Set(t.transitions.flatMap(n=>n.symbols))].sort((n,r)=>n===""?1:r===""?-1:n.localeCompare(r)),s=t.nodes.map(n=>[`${n.initial?"→":""}${n.final?"*":""}${n.initial||n.final?" ":""}${n.label}`,...o.map(r=>{let a=t.transitions.filter(l=>l.from===n.id&&l.symbols.includes(r)).map(l=>i.get(l.to)??"");return a.length?[...new Set(a)].join(", "):null})]);return{columns:[e.state,...o.map(n=>n||Hr)],rows:s}}var Q3=t=>t.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Wr=t=>Math.round(t*100)/100,tT=60;function eT({type:t,nodes:e,transitions:i}){let o=Math.min(...e.map(l=>l.x??0)),s=Math.min(...e.map(l=>l.y??0)),n=e.map(l=>`		<state id="${l.id}" name="${Q3(l.label)}">
			<x>${Wr((l.x??0)-o+tT)}</x>
			<y>${Wr((l.y??0)-s+tT)}</y>${l.initial?`
			<initial/>`:""}${l.final?`
			<final/>`:""}
		</state>`),r=(l,c)=>c?`<${l}>${Q3(c)}</${l}>`:`<${l}/>`,a=i.flatMap(l=>l.symbols.map((c,u)=>{let d=t==="pda"?Br(l.stackOperations?.[u]??{operation:"none",symbol:"",condition:""}):void 0;return`		<transition>
			<from>${l.from}</from>
			<to>${l.to}</to>
			${r("read",c)}${d?`
			${r("pop",d.pop)}
			${r("push",d.push)}`:""}
		</transition>`}));return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<structure>
	<type>${t==="pda"?"pda":"fa"}</type>
	<automaton>
${[...n,...a].join(`
`)}
	</automaton>
</structure>
`}function iT(t,e){let i=new DOMParser().parseFromString(t,"application/xml"),o=i.documentElement;if(i.querySelector("parsererror")||o.tagName!=="structure")throw new Error(e("This is not a JFLAP file."));let s=o.querySelector(":scope > type")?.textContent?.trim();if(s!=="fa"&&s!=="pda")throw new Error(e("Only JFLAP finite automata and pushdown automata can be imported."));let n=o.querySelector(":scope > automaton")??o,r=()=>new Error(e("The JFLAP file is incomplete or uses a feature the automaton cannot represent.")),a=(S,E)=>S.querySelector(`:scope > ${E}`)?.textContent?.trim()??"",l=(S,E)=>{let L=Number(a(S,E)||0);if(!Number.isFinite(L))throw r();return L},c=[...n.querySelectorAll(":scope > state")];if(!c.length||c.filter(S=>S.querySelector(":scope > initial")).length>1)throw r();let u=c.map(S=>{let E=Number(S.getAttribute("id"));if(!Number.isSafeInteger(E)||E<0)throw r();return{id:E,label:S.getAttribute("name")||`q${E}`,x:l(S,"x"),y:l(S,"y"),initial:!!S.querySelector(":scope > initial"),final:!!S.querySelector(":scope > final")}}),d=S=>Math.round((Math.min(...S)+Math.max(...S))/2),[p,m]=[d(u.map(S=>S.x)),d(u.map(S=>S.y))],b=u.map(S=>({...S,x:Wr(S.x-p),y:Wr(S.y-m)})),y=new Set(u.map(S=>S.id)),x=new Map;for(let S of n.querySelectorAll(":scope > transition")){let[E,L]=[Number(a(S,"from")||NaN),Number(a(S,"to")||NaN)];if(!y.has(E)||!y.has(L))throw r();let I=a(S,"read");if(Array.from(I).length>1)throw r();let C;if(s==="pda"&&(C=J3(a(S,"pop"),a(S,"push")),!C))throw r();let R=`${E}>${L}`,D=x.get(R)??{id:x.size,from:E,to:L,label:"",symbols:[],stackOperations:s==="pda"?[]:void 0};D.symbols.push(I),D.stackOperations?.push(C),x.set(R,D)}let w=[...x.values()],k=new Set,T=s==="fa"&&w.every(S=>S.symbols.every(E=>{let L=`${S.from} ${E}`;return E!==""&&!k.has(L)&&!!k.add(L)})),A={type:s==="pda"?"pda":T?"dfa":"nfa",nodes:b,transitions:w,requiredAlphabet:[],startingStack:[]};try{return Pr(Co(A))}catch{throw r()}}async function oT(t){let e=iT(await t.text(),this.msg);if(!this.allowedTypes.includes(e.type))throw new Error(this.msg("This automaton type is not allowed in this widget."));return()=>this.replaceMachine(e)}function sT(){let t=this.machineForExport();return t&&new File([eT(t)],"automaton.jff",{type:"application/xml"})}async function nT(){await this.updateComplete;let t=this.renderRoot.querySelector(".print-machine svg");if(!t)return null;let e=t.cloneNode(!0),{x:i,y:o,width:s,height:n}=t.viewBox.baseVal;e.setAttribute("xmlns","http://www.w3.org/2000/svg"),e.setAttribute("width",String(Math.round(s))),e.setAttribute("height",String(Math.round(n))),e.removeAttribute("style");let r=e.ownerDocument.createElementNS("http://www.w3.org/2000/svg","rect");for(let[a,l]of Object.entries({x:i,y:o,width:s,height:n,fill:"#fff"}))r.setAttribute(a,String(l));return e.prepend(r),new File([new XMLSerializer().serializeToString(e)],"automaton.svg",{type:"image/svg+xml"})}function rT(){let t=this.machineForExport();if(!t)return null;let{msg:e}=this,{columns:i,rows:o}=X3(t,{state:e("State"),from:e("From"),read:e("Read"),pop:e("Pop"),push:e("Push"),to:e("To")}),s=this.ownerDocument,n=s.createElement("table"),r=n.createTHead().insertRow();for(let l of i)r.append(Object.assign(s.createElement("th"),{scope:"col",textContent:l}));let a=n.createTBody();for(let l of o){let c=a.insertRow();l.forEach((u,d)=>{let p=s.createElement(t.type!=="pda"&&d===0?"th":"td");p.localName==="th"&&(p.scope="row"),p.textContent=u===null?"":String(u),c.append(p)})}return n}var QB=od({"../../localization/generated/af.ts":()=>Promise.resolve().then(()=>(lT(),aT)),"../../localization/generated/am.ts":()=>Promise.resolve().then(()=>(dT(),cT)),"../../localization/generated/ar.ts":()=>Promise.resolve().then(()=>(pT(),uT)),"../../localization/generated/az.ts":()=>Promise.resolve().then(()=>(fT(),hT)),"../../localization/generated/be.ts":()=>Promise.resolve().then(()=>(gT(),mT)),"../../localization/generated/bg.ts":()=>Promise.resolve().then(()=>(vT(),bT)),"../../localization/generated/bn.ts":()=>Promise.resolve().then(()=>($T(),yT)),"../../localization/generated/bs.ts":()=>Promise.resolve().then(()=>(kT(),wT)),"../../localization/generated/ca-balear.ts":()=>Promise.resolve().then(()=>(_T(),xT)),"../../localization/generated/ca-valencia.ts":()=>Promise.resolve().then(()=>(ET(),ST)),"../../localization/generated/ca.ts":()=>Promise.resolve().then(()=>(TT(),AT)),"../../localization/generated/cnr.ts":()=>Promise.resolve().then(()=>(zT(),CT)),"../../localization/generated/cs.ts":()=>Promise.resolve().then(()=>(OT(),MT)),"../../localization/generated/cy.ts":()=>Promise.resolve().then(()=>(NT(),PT)),"../../localization/generated/da.ts":()=>Promise.resolve().then(()=>(IT(),LT)),"../../localization/generated/de-AT.ts":()=>Promise.resolve().then(()=>(DT(),RT)),"../../localization/generated/de-CH.ts":()=>Promise.resolve().then(()=>(FT(),jT)),"../../localization/generated/de.ts":()=>Promise.resolve().then(()=>(HT(),BT)),"../../localization/generated/el.ts":()=>Promise.resolve().then(()=>(qT(),WT)),"../../localization/generated/en-AU.ts":()=>Promise.resolve().then(()=>(UT(),VT)),"../../localization/generated/en-CA.ts":()=>Promise.resolve().then(()=>(GT(),KT)),"../../localization/generated/en-GB.ts":()=>Promise.resolve().then(()=>(YT(),ZT)),"../../localization/generated/en-IN.ts":()=>Promise.resolve().then(()=>(XT(),JT)),"../../localization/generated/en.ts":()=>Promise.resolve().then(()=>(t4(),QT)),"../../localization/generated/es.ts":()=>Promise.resolve().then(()=>(i4(),e4)),"../../localization/generated/et.ts":()=>Promise.resolve().then(()=>(s4(),o4)),"../../localization/generated/eu.ts":()=>Promise.resolve().then(()=>(r4(),n4)),"../../localization/generated/fa.ts":()=>Promise.resolve().then(()=>(l4(),a4)),"../../localization/generated/fi.ts":()=>Promise.resolve().then(()=>(d4(),c4)),"../../localization/generated/fr.ts":()=>Promise.resolve().then(()=>(p4(),u4)),"../../localization/generated/ga.ts":()=>Promise.resolve().then(()=>(f4(),h4)),"../../localization/generated/gl.ts":()=>Promise.resolve().then(()=>(g4(),m4)),"../../localization/generated/gu.ts":()=>Promise.resolve().then(()=>(v4(),b4)),"../../localization/generated/ha.ts":()=>Promise.resolve().then(()=>($4(),y4)),"../../localization/generated/he.ts":()=>Promise.resolve().then(()=>(k4(),w4)),"../../localization/generated/hi.ts":()=>Promise.resolve().then(()=>(_4(),x4)),"../../localization/generated/hr.ts":()=>Promise.resolve().then(()=>(E4(),S4)),"../../localization/generated/hu.ts":()=>Promise.resolve().then(()=>(T4(),A4)),"../../localization/generated/hy.ts":()=>Promise.resolve().then(()=>(z4(),C4)),"../../localization/generated/id.ts":()=>Promise.resolve().then(()=>(O4(),M4)),"../../localization/generated/is.ts":()=>Promise.resolve().then(()=>(N4(),P4)),"../../localization/generated/it.ts":()=>Promise.resolve().then(()=>(I4(),L4)),"../../localization/generated/ja.ts":()=>Promise.resolve().then(()=>(D4(),R4)),"../../localization/generated/jv.ts":()=>Promise.resolve().then(()=>(F4(),j4)),"../../localization/generated/ka.ts":()=>Promise.resolve().then(()=>(H4(),B4)),"../../localization/generated/kk.ts":()=>Promise.resolve().then(()=>(q4(),W4)),"../../localization/generated/km.ts":()=>Promise.resolve().then(()=>(U4(),V4)),"../../localization/generated/kn.ts":()=>Promise.resolve().then(()=>(G4(),K4)),"../../localization/generated/ko.ts":()=>Promise.resolve().then(()=>(Y4(),Z4)),"../../localization/generated/ky.ts":()=>Promise.resolve().then(()=>(X4(),J4)),"../../localization/generated/la.ts":()=>Promise.resolve().then(()=>(t6(),Q4)),"../../localization/generated/lb.ts":()=>Promise.resolve().then(()=>(i6(),e6)),"../../localization/generated/lt.ts":()=>Promise.resolve().then(()=>(s6(),o6)),"../../localization/generated/lv.ts":()=>Promise.resolve().then(()=>(r6(),n6)),"../../localization/generated/mk.ts":()=>Promise.resolve().then(()=>(l6(),a6)),"../../localization/generated/ml.ts":()=>Promise.resolve().then(()=>(d6(),c6)),"../../localization/generated/mn.ts":()=>Promise.resolve().then(()=>(p6(),u6)),"../../localization/generated/mr.ts":()=>Promise.resolve().then(()=>(f6(),h6)),"../../localization/generated/ms.ts":()=>Promise.resolve().then(()=>(g6(),m6)),"../../localization/generated/mt.ts":()=>Promise.resolve().then(()=>(v6(),b6)),"../../localization/generated/my.ts":()=>Promise.resolve().then(()=>($6(),y6)),"../../localization/generated/nb.ts":()=>Promise.resolve().then(()=>(k6(),w6)),"../../localization/generated/ne.ts":()=>Promise.resolve().then(()=>(_6(),x6)),"../../localization/generated/nl.ts":()=>Promise.resolve().then(()=>(E6(),S6)),"../../localization/generated/nn.ts":()=>Promise.resolve().then(()=>(T6(),A6)),"../../localization/generated/no.ts":()=>Promise.resolve().then(()=>(z6(),C6)),"../../localization/generated/or.ts":()=>Promise.resolve().then(()=>(O6(),M6)),"../../localization/generated/pa.ts":()=>Promise.resolve().then(()=>(N6(),P6)),"../../localization/generated/pl.ts":()=>Promise.resolve().then(()=>(I6(),L6)),"../../localization/generated/pt-BR.ts":()=>Promise.resolve().then(()=>(D6(),R6)),"../../localization/generated/pt-PT.ts":()=>Promise.resolve().then(()=>(F6(),j6)),"../../localization/generated/pt.ts":()=>Promise.resolve().then(()=>(H6(),B6)),"../../localization/generated/ro.ts":()=>Promise.resolve().then(()=>(q6(),W6)),"../../localization/generated/ru.ts":()=>Promise.resolve().then(()=>(U6(),V6)),"../../localization/generated/si.ts":()=>Promise.resolve().then(()=>(G6(),K6)),"../../localization/generated/sk.ts":()=>Promise.resolve().then(()=>(Y6(),Z6)),"../../localization/generated/sl.ts":()=>Promise.resolve().then(()=>(X6(),J6)),"../../localization/generated/so.ts":()=>Promise.resolve().then(()=>(tC(),Q6)),"../../localization/generated/sq.ts":()=>Promise.resolve().then(()=>(iC(),eC)),"../../localization/generated/sr.ts":()=>Promise.resolve().then(()=>(sC(),oC)),"../../localization/generated/sv.ts":()=>Promise.resolve().then(()=>(rC(),nC)),"../../localization/generated/sw.ts":()=>Promise.resolve().then(()=>(lC(),aC)),"../../localization/generated/ta.ts":()=>Promise.resolve().then(()=>(dC(),cC)),"../../localization/generated/te.ts":()=>Promise.resolve().then(()=>(pC(),uC)),"../../localization/generated/tg.ts":()=>Promise.resolve().then(()=>(fC(),hC)),"../../localization/generated/th.ts":()=>Promise.resolve().then(()=>(gC(),mC)),"../../localization/generated/tl.ts":()=>Promise.resolve().then(()=>(vC(),bC)),"../../localization/generated/tr.ts":()=>Promise.resolve().then(()=>($C(),yC)),"../../localization/generated/uk.ts":()=>Promise.resolve().then(()=>(kC(),wC)),"../../localization/generated/ur.ts":()=>Promise.resolve().then(()=>(_C(),xC)),"../../localization/generated/uz.ts":()=>Promise.resolve().then(()=>(EC(),SC)),"../../localization/generated/vi.ts":()=>Promise.resolve().then(()=>(TC(),AC)),"../../localization/generated/zh-Hans.ts":()=>Promise.resolve().then(()=>(zC(),CC)),"../../localization/generated/zh-Hant.ts":()=>Promise.resolve().then(()=>(OC(),MC)),"../../localization/generated/zh.ts":()=>Promise.resolve().then(()=>(NC(),PC))});var Tc={type:Array,attribute:!0,reflect:!0,useDefault:!0,converter:No.stringArray},IC,RC,DC,jC,FC,BC,HC,WC,qC,VC,UC,KC,GC,ZC,YC,JC,XC,QC,t8,e8,i8,o8,N,Cc,zc,Mc,Oc,Pc,Nc,Lc,Ic,Rc,Dc,Lo,jc,Fc,Bc,Hc,Wc,qc,Vc,Uc,Kc;o8=[Lf("webwriter-automaton")];var ct=class ct extends(i8=Fr,e8=[$({type:String,attribute:!0,reflect:!0,useDefault:!0})],t8=[$({type:String,attribute:!0,reflect:!0,useDefault:!0})],QC=[$({type:Array,attribute:!0,reflect:!0,useDefault:!0})],XC=[$({type:Boolean,attribute:!0,reflect:!0})],JC=[$({type:String,attribute:!0,reflect:!0,useDefault:!0})],YC=[$({type:String,attribute:!0,reflect:!0,useDefault:!0})],ZC=[$({type:String,attribute:!0,reflect:!0,useDefault:!0})],GC=[$({type:String,attribute:!0,reflect:!0,useDefault:!0})],KC=[$(Tc)],UC=[$(Tc)],VC=[$(Tc)],qC=[W("#toolMenu")],WC=[W("#simulatorMenu")],HC=[W("#topMenu")],BC=[B()],FC=[B()],jC=[B()],DC=[$({type:Object,attribute:!1})],RC=[$({type:Boolean,attribute:!1})],IC=[B()],i8){constructor(){super();_(N,5,this);this.localize=zS(this,{sourceLocale:Z3,targetLocales:Y3,load:i=>QB(`../../localization/generated/${i}.ts`),drawer:!0});this.msg=this.localize.msg;this.settings=new zr(this);H(this,Cc,_(N,8,this,"edit")),_(N,11,this);H(this,zc,_(N,12,this,"")),_(N,15,this);H(this,Mc,_(N,16,this,[])),_(N,19,this);this._verbose=!1;H(this,Oc,_(N,20,this,"777")),_(N,23,this);H(this,Pc,_(N,24,this,"true")),_(N,27,this);H(this,Nc,_(N,28,this,"true")),_(N,31,this);H(this,Lc,_(N,32,this,"true")),_(N,35,this);H(this,Ic,_(N,36,this,["dfa","nfa","pda"])),_(N,39,this);H(this,Rc,_(N,40,this,["edit","simulate"])),_(N,43,this);H(this,Dc,_(N,44,this,["sink"])),_(N,47,this);H(this,Lo,Gf(!1));this.signals={accepted:{signal:Zf(()=>Ji(this,Lo).get()),shape:"boolean",label:"Word accepted"}};H(this,jc,_(N,48,this)),_(N,51,this);H(this,Fc,_(N,52,this)),_(N,55,this);H(this,Bc,_(N,56,this)),_(N,59,this);H(this,Hc,_(N,60,this,uc())),_(N,63,this);H(this,Wc,_(N,64,this,!1)),_(N,67,this);this.machineText=null;this.machineReadPending=!1;this.viewport=new In(this,{bounds:()=>this.scene.extent(),margin:400,can:()=>!this.scene.marquee});this.scene=new Mn(this,{viewport:this.viewport.core,can:i=>this._graph?.can(i)??!1});H(this,qc,_(N,68,this)),_(N,71,this);H(this,Vc,_(N,72,this,new ze([],[]))),_(N,75,this);H(this,Uc,_(N,76,this,!1)),_(N,79,this);H(this,Kc,_(N,80,this,!1)),_(N,83,this);vt.verbose=this.verbose,vt.log("constructor")}async importJff([i]){return await ff(this,i),oT.call(this,i)}exportJff(){return sT.call(this)}exportSvg(){return nT.call(this)}get options(){return{importJff:{type:"file",accept:".jff",label:{_:"Import JFLAP",de:"JFLAP importieren"}},exportJff:{type:"button",label:{_:"Export JFLAP",de:"JFLAP exportieren"}},exportSvg:{type:"button",label:{_:"Export SVG",de:"SVG exportieren"}},...bS(this)}}set verbose(i){this._verbose=i,vt.verbose=i}get verbose(){return this._verbose}get nodes(){return this._machine.nodes}get transitions(){return this._machine.transitions}get startingStack(){return this._machine.startingStack}get type(){return this._machine.type}get forcedAlphabet(){return this._machine.requiredAlphabet}get forcedAlphabetInput(){return(this.forcedAlphabet??[]).join(",")}set forcedAlphabetInput(i){let o=i?.split(",").filter(s=>s.length===1)??[];this.canWriteMachine()&&this.saveMachine({...this._machine,requiredAlphabet:[...new Set(o)]})}get graph(){return this._graph}connectedCallback(){super.connectedCallback(),this._graph=new rr(this.automaton,this),this._graph.toggleMode=()=>this.toggleMode(),this._graph.setInteractive(this.mode==="edit"&&!this._invalidMachineData),this.hasUpdated&&this.requestUpdate()}disconnectedCallback(){this._graph&&(this.simulatorMenu?.reset(),this.simulatorMenu&&(this.simulatorMenu.graph=void 0),this._graph.destroy(),this._graph=void 0),super.disconnectedCallback()}willUpdate(i){super.willUpdate(i),this.syncMachine();let{type:o,nodes:s,transitions:n,startingStack:r,requiredAlphabet:a}=this._machine,l=i.get("_machine"),c=i.has("_machine"),u=c&&l?.requiredAlphabet!==a,d=this.machineReadPending;this.machineReadPending=!1;let p=o!==this.automaton.type;p?this.replaceAutomaton(this.createAutomaton(o,s,n)):d&&(this._graph?.loaded(),this.automaton.loadAutomaton({nodes:s,transitions:n})),!p&&u&&this.automaton instanceof ze&&(this.automaton.requiredAlphabet=a),i.has("showHelp")&&(this.automaton.showErrors=this.showHelp==="true"),!p&&(u||i.has("showHelp"))&&this._graph?.invalidate(),i.has("allowedModes")&&!this.allowedModes.includes(this.mode)&&this.allowedModes.length>0&&(this.mode=this.allowedModes[0]);let m=i.has("mode"),b=c&&l?.startingStack!==r;if(this.automaton instanceof li){let y=this.automaton.extension,x=this.settings.permissions.stack,w=String(this.mode==="edit"&&!this._invalidMachineData);y.contentEditable!==w&&(y.contentEditable=w),y.add=x.add,y.delete=x.delete,y.change=x.change,y.showHelp=this._helpOverlay&&!this._topMenuCollapsed,(p||b||m||d)&&this.automaton.setStartingStack(r)}(m||p||d||b&&this.mode==="simulate")&&(this.allowedModes.includes(this.mode)?(m&&this._graph?.clearSelection(),this.automaton.clearHighlights(),this.simulatorMenu?.reset(),this.mode==="simulate"&&this.simulatorMenu?.init(),this._graph?.setInteractive(this.mode==="edit"&&!this._invalidMachineData)):m&&this.allowedModes.length>0&&(this.mode=this.allowedModes[0])),vt.log("will update")}updated(i){super.updated(i),this.wireMenus(),["_machine","_invalidMachineData","mode","permissions","allowedTypes","allowedModes","allowedTransformations","showHelp","showFormalDefinition","showTransitionsTable","testLanguage","testWords"].some(o=>i.has(o))&&this.dispatchEvent(new Event("optionschange",{bubbles:!0}))}requestUpdate(i,o,s){super.requestUpdate(i,o,s),this.toolMenu?.requestUpdate(),this.simulatorMenu?.requestUpdate(),this.topMenu?.requestUpdate()}async completeDfaWithSink(){let{automaton:i}=this;!this.canWriteMachine()||!(i instanceof ze)||this.settings.sinkDisabledReason||!gS(i)||(this.commitGraphEdit(),this._graph?.invalidate(),await this.updateComplete)}switchToDfa(){return this.switchType("dfa")}switchToNfa(){return this.switchType("nfa")}switchToPda(){return this.switchType("pda")}async switchType(i){this.mode!=="edit"||!this.allowedTypes.includes(i)||this.type===i||!this.settings.typeSwitchPermitted||!this.canWriteMachine()||(this.saveMachine({...this._machine,type:i,nodes:this.authoredNodes(),transitions:B1(this.authoredTransitions(),i)}),await this.updateComplete)}createAutomaton(i,o,s){return i==="pda"?new li(o,s,this.registry):i==="nfa"?new Nr(o,s):new ze(o,s)}replaceAutomaton(i){this._graph&&this.automaton.simulator.reset(),i instanceof ze&&(i.requiredAlphabet=this._machine.requiredAlphabet),i.showErrors=this.showHelp==="true",this._automaton=i,this._graph?.setAutomaton(this._automaton),this.simulatorMenu&&(this.simulatorMenu.automaton=this._automaton),this._graph?.setInteractive(this.mode==="edit"&&!this._invalidMachineData),vt.log("Automaton set",this._automaton.transitions.get())}get automaton(){return this._automaton}wireMenus(){let i=this._graph;!i||this.simulatorMenu.graph===i||(this.topMenu.component=this,this.topMenu.setHelpOverlay=o=>{this._helpOverlay=o},this.topMenu.setCollapsed=o=>{this._topMenuCollapsed=o},this.simulatorMenu.automaton=this.automaton,this.simulatorMenu.graph=i,this.mode==="simulate"&&this.simulatorMenu.init())}canSimulate(){return!this._invalidMachineData&&this.allowedModes.includes("simulate")&&this._graph?.errors.length===0}toggleMode(){this.mode==="edit"?this.canSimulate()&&(this.mode="simulate"):this.allowedModes.includes("edit")&&(this.mode="edit")}authoredNodes(i=this.automaton){return i.nodes.get().map(Qn)}authoredTransitions(i=this.automaton){return i.transitions.get().map(tr)}get machineBlock(){return this.querySelector(AS)}syncMachine(){let i=this.machineBlock?.textContent??null;if(i!==this.machineText){this.machineText=i,this.machineReadPending=!0;try{this._machine=Pr(i),this._invalidMachineData=!1}catch{this._invalidMachineData=!0}this.requestUpdate()}}canWriteMachine(){return this.syncMachine(),this.isConnected&&!this.machineReadPending&&!this._invalidMachineData}commitGraphEdit(){this.canWriteMachine()&&this.saveMachine({...this._machine,nodes:this.authoredNodes(),transitions:this.authoredTransitions()})}saveMachine(i){let o=Co(i);o!==Co(this._machine)&&(this.writeBlock(o),this.machineText=o,this._machine=i)}writeBlock(i){let o=this.machineBlock,s=o??this.ownerDocument.createElement("script");o||(s.type=ct.dataType,s.slot="data"),s.textContent=i,o||this.append(s)}machineForExport(){return this.syncMachine(),this._invalidMachineData||!this._machine.nodes.length?null:this._machine}replaceMachine(i){this.isConnected&&(this.writeBlock(Co(i)),Ji(this,Lo).set(!1),this.syncMachine())}setAccepted(i){Ji(this,Lo).set(i.detail)}saveStartingStack(i){this.mode!=="edit"||!(this.automaton instanceof li)||i.target!==this.automaton.extension||!this.canWriteMachine()||this.saveMachine({...this._machine,startingStack:this.automaton.extension.getStack()})}render(){return v`
			<div class=${this._topMenuCollapsed?"editor editor--compact":"editor"}>
				<div class="workspace" data-mode=${this.mode} @starting-stack-change=${this.saveStartingStack}>
					<div class="graph">
						${this._helpOverlay&&!this._topMenuCollapsed?wS(this.helpArgs()):""}
						${this._graph?U_(this._graph):""}
						${this.mode==="edit"&&this.settings.permissions.node.add&&this.automaton.nodes.length===0?v`
								<div class="empty-canvas-hint">${this.msg("Double click / long tap to add a node")}</div>
							`:""}
						<div class="view-controls" data-ww-viewport-controls></div>
						${xS({msg:this.msg,mode:this.mode,canEdit:this.allowedModes.includes("edit"),canSimulate:this.canSimulate(),showWarningIndicator:this.showHelp==="true"&&!!this._graph?.errors.length,setMode:i=>{this.mode=i}})}
						<webwriter-automaton-topmenu id="topMenu"></webwriter-automaton-topmenu>
						<webwriter-automaton-toolmenu
							id="toolMenu"
							.graph=${this._graph}
							style=${Oe({display:this.mode==="edit"?"flex":"none"})}
						></webwriter-automaton-toolmenu>
						<webwriter-automaton-simulatormenu
							id="simulatorMenu"
								@simulation-result=${this.setAccepted}
							?hidden=${this.mode!=="simulate"||this._invalidMachineData||this._graph?.errors.length!==0}
						></webwriter-automaton-simulatormenu>
					</div>
					${SS([this.automaton],()=>this.automaton.extension)}
					<div class="workspace-footer">
						${_S({msg:this.msg,invalid:this._invalidMachineData,showHelp:this.showHelp==="true",graph:this._graph})}
						${this._graph?.renderEditingBar()}
					</div>
				</div>
				${this._helpOverlay&&this._topMenuCollapsed?kS({...this.helpArgs(),isPda:this.automaton instanceof li,canDeleteStackItems:this.mode==="edit"&&this.settings.permissions.stack.delete}):""}
			</div>
			${$S({msg:this.msg,type:this.type,invalid:this._invalidMachineData,startingStack:this.startingStack,nodes:this.automaton.nodes.get(),layout:this._graph?.layout})}
		`}helpArgs(){return{msg:this.msg,mode:this.mode,offersSink:this.automaton instanceof ze&&this.sinkStateEnabled===!0&&this.settings.sinkPermitted,canAddNode:this.settings.permissions.node.add}}};N=Ne(i8),Cc=new WeakMap,zc=new WeakMap,Mc=new WeakMap,Oc=new WeakMap,Pc=new WeakMap,Nc=new WeakMap,Lc=new WeakMap,Ic=new WeakMap,Rc=new WeakMap,Dc=new WeakMap,Lo=new WeakMap,jc=new WeakMap,Fc=new WeakMap,Bc=new WeakMap,Hc=new WeakMap,Wc=new WeakMap,qc=new WeakMap,Vc=new WeakMap,Uc=new WeakMap,Kc=new WeakMap,F(N,4,"mode",e8,ct,Cc),F(N,4,"testLanguage",t8,ct,zc),F(N,4,"testWords",QC,ct,Mc),F(N,3,"verbose",XC,ct),F(N,4,"permissions",JC,ct,Oc),F(N,4,"showHelp",YC,ct,Pc),F(N,4,"showFormalDefinition",ZC,ct,Nc),F(N,4,"showTransitionsTable",GC,ct,Lc),F(N,4,"allowedTypes",KC,ct,Ic),F(N,4,"allowedModes",UC,ct,Rc),F(N,4,"allowedTransformations",VC,ct,Dc),F(N,4,"toolMenu",qC,ct,jc),F(N,4,"simulatorMenu",WC,ct,Fc),F(N,4,"topMenu",HC,ct,Bc),F(N,4,"_machine",BC,ct,Hc),F(N,4,"_invalidMachineData",FC,ct,Wc),F(N,4,"_graph",jC,ct,qc),F(N,4,"_automaton",DC,ct,Vc),F(N,4,"_helpOverlay",RC,ct,Uc),F(N,4,"_topMenuCollapsed",IC,ct,Kc),ct=F(N,0,"AutomatonComponent",o8,ct),ct.styles=yx,ct.scopedElements={...F1,...hy,"ww-scene":Xa()?Rn:fo,"webwriter-automaton-toolmenu":Gi,"webwriter-automaton-simulatormenu":Ft,"webwriter-automaton-topmenu":Jt,"stack-extension":we},ct.shadowRootOptions={...de.shadowRootOptions,delegatesFocus:!0},ct.dataType="application/json",ct.conversions={table:{to:rT}},_(N,1,ct);var LC=ct;function Io(t,e={},...i){let{dataset:o,attributes:s,...n}=e,r=Object.assign(document.createElement(t),n);Object.assign(r.dataset,o);for(let[a,l]of Object.entries(s??{}))r.setAttribute(a,l);return r.append(...i),r}function s8(t,{pauseMs:e=400,api:i=window.TechExam}={}){let o=null;function s(n){o?.stop();let r=n.readOnly,a,l=!1;function c(){l=!1;let{data:p,...m}=d.read();i.saveAnswer(p,m)}function u(){clearTimeout(a),l&&!r&&(a=setTimeout(c,e))}let d=t(n,()=>{l=!0,u()});return d.lock(r),{read:d.read,lock(p){r=p,d.lock(r),u()},stop(){clearTimeout(a),d.stop?.()}}}i.onInit(n=>{o=s(n)}),i.onReadOnly(n=>o?.lock(n)),i.onRequestAnswer(()=>o.read())}function n8(t,e){return t[e.slice(0,2)]??t.en}var r8={de:{dfa:"Deterministischer endlicher Automat",nfa:"Nichtdeterministischer endlicher Automat",pda:"Kellerautomat",states:"Zustände",initial:"Start",final:"Ende",transitions:"Übergänge",push:"legt",pop:"nimmt",empty:"Stapel leer",top:"oben",stack:"Stapel am Anfang",none:"keine"},en:{dfa:"Deterministic finite automaton",nfa:"Nondeterministic finite automaton",pda:"Pushdown automaton",states:"States",initial:"start",final:"final",transitions:"Transitions",push:"pushes",pop:"pops",empty:"stack empty",top:"top",stack:"Stack at the start",none:"none"},fr:{dfa:"Automate fini déterministe",nfa:"Automate fini non déterministe",pda:"Automate à pile",states:"États",initial:"initial",final:"final",transitions:"Transitions",push:"empile",pop:"dépile",empty:"pile vide",top:"sommet",stack:"Pile au départ",none:"aucune"},it:{dfa:"Automa finito deterministico",nfa:"Automa finito non deterministico",pda:"Automa a pila",states:"Stati",initial:"iniziale",final:"finale",transitions:"Transizioni",push:"impila",pop:"toglie",empty:"pila vuota",top:"in cima",stack:"Pila all’inizio",none:"nessuna"}},a8=19e3,tH=63e3;function eH({op:t,symbol:e,ifTop:i},o){if(t==="empty")return o.empty;let s=[];return i&&s.push(`${o.top} ${i}`),(t==="push"||t==="pop")&&s.push(`${o[t]} ${e??""}`.trim()),s.join(", ")}function iH({read:t,stack:e},i){let o=e?eH(e,i):"";return(t===""?"ε":t)+(o===""?"":` (${o})`)}function oH(t,e){let i=new Map(t.states.map(({id:n,label:r})=>[n,r])),o=t.states.map(({label:n,initial:r,final:a})=>{let l=[r&&e.initial,a&&e.final].filter(Boolean);return l.length>0?`${n} (${l.join(", ")})`:n}),s=t.transitions.map(({from:n,to:r,rules:a})=>`${i.get(n)} → ${i.get(r)}: ${a.map(l=>iH(l,e)).join("; ")}`);return[e[t.type],`${e.states}: ${o.join(", ")||e.none}`,...t.startingStack?.length>0?[`${e.stack}: ${t.startingStack.join(" ")}`]:[],`${e.transitions}: ${s.length===0?e.none:""}`.trim(),...s].join(`
`)}function l8(t){return JSON.stringify(t).length<=tH}function Gc(t,e){if(t.states.length===0&&!t.startingStack?.length)return{data:null,text:"",complete:!1};let i=oH(t,r8[e.slice(0,2)]??r8.en),o=t.states.some(({initial:s})=>s)&&t.states.some(({final:s})=>s);return{data:t,text:i.length>a8?`${i.slice(0,a8).toWellFormed()} …`:i,complete:o}}function c8(t){let e=[t],i=0;return{get current(){return e[i]},canUndo:()=>i>0,canRedo:()=>i<e.length-1,add(o){return o===e[i]?!1:(e.splice(i+1,1/0,o),e.length>100&&e.shift(),i=e.length-1,!0)},undo:()=>e[i=Math.max(0,i-1)],redo:()=>e[i=Math.min(e.length-1,i+1)]}}function d8(t){return{format:"webwriter-automaton",version:1,type:t,states:[],transitions:[]}}function u8(t,e){if(t.type===e)return t;let{startingStack:i,...o}=t,s=t.transitions.map(n=>({...n,rules:n.rules.map(({read:r})=>({read:r}))}));return{...o,type:e,transitions:s}}function sH(t){return[...new Set(t.split(/[\s,;]+/).filter(Boolean))]}function p8(t,e){let{requiredAlphabet:i,...o}=t,s=sH(e);return t.type==="dfa"&&s.length>0?{...o,requiredAlphabet:s}:o}var h8={de:{undo:"Rückgängig",redo:"Wiederholen"},en:{undo:"Undo",redo:"Redo"},fr:{undo:"Annuler",redo:"Rétablir"},it:{undo:"Annulla",redo:"Ripeti"}};AbortSignal.any??=t=>{let e=new AbortController;for(let i of t)i.aborted&&e.abort(i.reason),i.addEventListener("abort",()=>e.abort(i.reason),{once:!0,signal:e.signal});return e.signal};var nH=document.getElementById("app"),rH="777",aH="000";function lH({settings:t,answer:e,starter:i,locale:o},s){let n=n8(h8,o),r=o.startsWith("de")?"de-CH":o.slice(0,2);document.documentElement.lang=r;let a=e??u8(i?.data??d8(t.type),t.type),l=c8(JSON.stringify(p8(a,t.alphabet))),c=!1,u=Io("script",{type:"application/json",slot:"data"},l.current),d=Io("webwriter-automaton",{lang:r,attributes:{allowedtypes:t.type,allowedmodes:t.simulate?"edit simulate":"edit",allowedtransformations:"",showhelp:String(t.hints)}},u),p=Io("button",{type:"button",onclick:()=>x(l.undo())},`↶ ${n.undo}`),m=Io("button",{type:"button",onclick:()=>x(l.redo())},`↷ ${n.redo}`);nH.replaceChildren(Io("div",{className:"bar"},p,m),d);let b=()=>d.querySelector("script").textContent;function y(){p.disabled=c||!l.canUndo(),m.disabled=c||!l.canRedo()}function x(T){d.querySelector("script").textContent=T,y(),s()}function w(){let T=b();if(!l8(Gc(JSON.parse(T),o)))return x(l.current);l.add(T)&&(y(),s())}let k=new MutationObserver(w);return k.observe(d,{childList:!0,subtree:!0,characterData:!0}),{read:()=>Gc(JSON.parse(b()),o),lock(T){c=T,d.setAttribute("permissions",c?aH:rH),y()},stop:()=>k.disconnect()}}s8(lH);})();
