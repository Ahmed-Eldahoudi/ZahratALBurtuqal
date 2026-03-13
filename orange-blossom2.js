
let menu = document.querySelector("#menu-icon");
let navlist = document.querySelector(".navlist");

menu.onclick = () => {
menu.classList.toggle('fa-x');
navlist.classList.toggle('open');
}



//----------darkmode--------------------




const toggleBtn = document.getElementById("toggleBtn");






if(localStorage.getItem('darkMode') === 'enabled') {


document.body.classList.add('dark-them');
document.body.classList.add('dark-mode');
toggleBtn.textContent = "الوضع النهاري";



}




toggleBtn.addEventListener('click', () =>{

document.body.classList.toggle('dark-mode');
document.body.classList.toggle('dark-them');




if(document.body.classList.contains('dark-mode')) {

toggleBtn.textContent = "الوضع النهاري";







localStorage.setItem('darkMode', 'enabled');
 


}
else{
toggleBtn.textContent = "الوضع الليلي";



localStorage.setItem('darkMode', 'disabled');


}


});



//---------------------translation----------------------


//------------AllVariables---------------

const body = document.getElementById("body");


let location3 = document.getElementById("location3");

let logo2 = document.getElementById("logo2");
let who_nav1 = document.getElementById("who_nav1");
let who_nav2 = document.getElementById("who_nav2");
let who_nav3 = document.getElementById("who_nav3");
let who_nav4 = document.getElementById("who_nav4");
let who_nav5 = document.getElementById("who_nav5");


let A1 = document.getElementById("A1");
let btn_more = document.getElementById("btn_more");


let A2 = document.getElementById("A2");
let P1 = document.getElementById("P1");



let A3 = document.getElementById("A3");
let P2 = document.getElementById("P2");




let footer_title2 = document.getElementById("footer_title2");
let footer_p2 = document.getElementById("footer_p2");
let navigation_title2 = document.getElementById("navigation_title2");
let footer1_1 =document.getElementById("footer1_1");
let footer2_2 =document.getElementById("footer2_2");
let footer3_3 =document.getElementById("footer3_3");
let footer4_4 =document.getElementById("footer4_4");
let footer5_5 =document.getElementById("footer5_5");
let navigation_title3 = document.getElementById("navigation_title3");
let footer6_6 =document.getElementById("footer6_6");
let Copyright2 = document.getElementById("Copyright2");
let madeIn2 = document.getElementById("madeIn2");




let translations = {


english : {


    location3 :"Location",
logo2 : "Zahrat AlBurtuqal",
navigation1 : "Home",
navigation2 : "who us",
navigation3 : "offers",
navigation4 : "Products",
navigation5 : "Contact",
toggleBtn : "Dark Mode",



A1 : "Who Us ?",
btn_more : "Home Page",


A2 : "Our Vision",
P1 : "We strive to be among the leading companies in the import and distribution of perfumes, offering high-quality, authentic products that cater to diverse tastes and keep pace with the latest trends in the world of fragrance. Our vision is to build a trusted brand that combines luxury, quality, and affordability, providing our customers with an exceptional and unforgettable fragrance experience. We also aspire to expand our operations and reach a wider customer base while maintaining the highest standards of professionalism and transparency, becoming the premier destination for anyone seeking excellence in the world of perfumery. 🌟 Because we believe that fragrance is more than just a scent; it's an identity that reflects personality and tells a unique story for each individual.",


A3 : "Our message",
P2 : "At our company, we strive to offer the finest imported perfumes, carefully selected from the world's most renowned brands. We are committed to providing authentic, high-quality products that cater to diverse tastes and aspirations. Our mission is to build long-lasting relationships with our clients based on trust, credibility, and excellence. We achieve this by offering a seamless shopping experience and professional customer service that attentively addresses their needs. We continuously develop our services and expand our selection of luxury perfumes and distinctive products, providing our clients with a unique fragrance experience that reflects elegance, sophistication, and distinction. ✨ We believe that perfume is not just a product, but a sensory experience that expresses personality and leaves a lasting impression. 🌹",




footer_title2 : "Zahrat AlBurtuqal Company",
footer_p2 : "For importing decorative items, hardware, and cleaning materials",
navigation_title2 :"Quick links",
footer1_1 : "Home",
footer2_2 : "who us",
footer3_3 : "offers",
footer4_4 : "products",
footer5_5 : "Contact",
navigation_title3 :"Call Us",
footer6_6 :"Libya - Tripoli - Abusleem",
Copyright2 : "All rights reserved to Zahrat Al-Burtuqal Company ©2026",
madeIn2 : "Made by ALFastor"



},


arabic : {

    location3 :"موقعنا",

logo2 : "زهرة البرتقال",
navigation1 : "الرئيسية",
navigation2 : "من نحن",
navigation3 : "عروضات",
navigation4 : "منتجاتنا",
navigation5 : "قسم التواصل",
toggleBtn : "الوضع الليلي",



A1 : "من نحن ؟",
btn_more : "الرئيسية",




A2 : "رؤيتنا",
P1 : "نسعى لأن نكون من الشركات الرائدة في مجال استيراد وتوزيع العطور، من خلال تقديم منتجات أصلية عالية الجودة تلبي مختلف الأذواق وتواكب أحدث الاتجاهات في عالم العطور. رؤيتنا تقوم على بناء علامة تجارية موثوقة تجمع بين الفخامة والجودة والسعر المناسب، لنمنح عملاءنا تجربة عطرية استثنائية تترك أثرًا لا يُنسى. كما نطمح إلى توسيع نطاق أعمالنا والوصول إلى شريحة أكبر من العملاء، مع الحفاظ على أعلى معايير الاحترافية والشفافية في التعامل، لنصبح الوجهة الأولى لكل من يبحث عن التميز في عالم العطور. 🌟 لأننا نؤمن أن العطر ليس مجرد رائحة، بل هوية تعكس الشخصية وتروي قصة خاصة بكل فرد.",


A3 : "رسالتنا",
P2 : "نسعى في شركتنا إلى تقديم أفضل العطور المستوردة بعناية فائقة من أشهر العلامات التجارية العالمية، مع الحرص على توفير منتجات أصلية عالية الجودة تلبي مختلف الأذواق والتطلعات. تتمثل رسالتنا في بناء علاقة طويلة الأمد مع عملائنا قائمة على الثقة والمصداقية والتميز، من خلال تقديم تجربة شراء مريحة وخدمة عملاء احترافية تلبي احتياجاتهم بكل اهتمام. كما نعمل باستمرار على تطوير خدماتنا وتوسيع خياراتنا من العطور الفاخرة والمنتجات المميزة، لنمنح عملاءنا تجربة عطرية فريدة تعكس الأناقة والرقي والتميز. ✨ نؤمن أن العطر ليس مجرد منتج، بل تجربة حسية تعبر عن الشخصية وتترك انطباعًا يدوم. 🌹",


footer_title2 : "شركة زهرة البرتقال",
footer_p2 : "لاستيراد مواد الزينة والخردوات ومواد التنظيف",
navigation_title2 :"روابط سريعة",
footer1_1 : "الرئيسية",
footer2_2 : "من نحن",
footer3_3 : "عروضات",
footer4_4 : "منتجاتنا",
footer5_5 : "قسم التواصل",
navigation_title3 :"اتصل بنا",
footer6_6 :"ليبيا - طرابلس - ابوسليم",
Copyright2 : "جميع الحقوق محفوظة لشركة زهرة البرتقال @2026",
madeIn2 : "صنع من قبل AlFastor"


}



}

const languageSelector = document.querySelector("select");

languageSelector.addEventListener("change", (event) => {

setLanguage(event.target.value);

});

const setLanguage = (Language) => {

if (Language == "english") {

body.style.direction = "ltr";

location3.innerText = translations.english.location3;

logo2.innerText = translations.english.logo2;
navigation1.innerText = translations.english.navigation1;
navigation2.innerText = translations.english.navigation2;
navigation3.innerText = translations.english.navigation3;
navigation4.innerText = translations.english.navigation4;
navigation5.innerText = translations.english.navigation5;
toggleBtn.innerText = translations.english.toggleBtn;



A1.innerText  = translations.english.A1;
btn_more.innerText = translations.english.btn_more;


A2.innerText  = translations.english.A2;
P1.innerText  = translations.english.P1;




A3.innerText  = translations.english.A3;
P2.innerText  = translations.english.P2;




footer_title2.innerText = translations.english.footer_title2;
footer_p2.innerText = translations.english.footer_p2;
navigation_title2.innerText = translations.english.navigation_title2;
footer1_1.innerText = translations.english.footer1_1;
footer2_2.innerText = translations.english.footer2_2;
footer3_3.innerText = translations.english.footer3_3;
footer4_4.innerText = translations.english.footer4_4;
footer5_5.innerText = translations.english.footer5_5;
navigation_title3.innerText = translations.english.navigation_title3;
footer6_6.innerText = translations.english.footer6_6;

Copyright2.innerText = translations.english.Copyright2;
madeIn2.innerText = translations.english.madeIn2;









}

else if (Language == "arabic") {

body.style.direction = "rtl";

location3.innerText = translations.arabic.location3;

logo2.innerText = translations.arabic.logo2;
navigation1.innerText = translations.arabic.navigation1;
navigation2.innerText = translations.arabic.navigation2;
navigation3.innerText = translations.arabic.navigation3;
navigation4.innerText = translations.arabic.navigation4;
navigation5.innerText = translations.arabic.navigation5;
toggleBtn.innerText = translations.arabic.toggleBtn;



A1.innerText  = translations.arabic.A1;
btn_more.innerText = translations.arabic.btn_more;



A2.innerText  = translations.arabic.A2;
P1.innerText  = translations.arabic.P1;

A3.innerText  = translations.arabic.A3;
P2.innerText  = translations.arabic.P2;




footer_title2.innerText = translations.arabic.footer_title2;
footer_p2.innerText = translations.arabic.footer_p2;
navigation_title2.innerText = translations.arabic.navigation_title2;
footer1_1.innerText = translations.arabic.footer1_1;
footer2_2.innerText = translations.arabic.footer2_2;
footer3_3.innerText = translations.arabic.footer3_3;
footer4_4.innerText = translations.arabic.footer4_4;
footer5_5.innerText = translations.arabic.footer5_5;
navigation_title3.innerText = translations.arabic.navigation_title3;
footer6_6.innerText = translations.arabic.footer6_6;
Copyright2.innerText = translations.arabic.Copyright2;
madeIn2.innerText = translations.arabic.madeIn2;




}



}



