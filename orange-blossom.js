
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

let location2 = document.getElementById("location2");


let logo = document.getElementById("logo");
let nav1 = document.getElementById("nav1");
let nav2 = document.getElementById("nav2");
let nav3 = document.getElementById("nav3");
let nav4 = document.getElementById("nav4");
let nav5 = document.getElementById("nav5");



let A1 = document.getElementById("A1");
let P1 = document.getElementById("P1");
let P2 = document.getElementById("P2");
let btn_more = document.getElementById("btn_more");



let A2 = document.getElementById("A2");
let P3 = document.getElementById("P3");
let P4 = document.getElementById("P4");
let btn_more2 = document.getElementById("btn_more2");




let A3 = document.getElementById("A3");
let P5 = document.getElementById("P5");
let btn_more3 = document.getElementById("btn_more3");



let A4 = document.getElementById("A4");
let P6 = document.getElementById("P6");



let Product1 = document.getElementById("Product1");
let Price1 = document.getElementById("Price1");
let btn_book1 = document.getElementById("btn_book1");



let Product2 = document.getElementById("product2");
let Price2 = document.getElementById("price2");
let btn_book2 = document.getElementById("btn_book2");



let Product3 = document.getElementById("Product3");
let Price3 = document.getElementById("Price3");
let btn_book3 = document.getElementById("btn_book3");




let Product4 = document.getElementById("Product4");
let Price4 = document.getElementById("Price4");
let btn_book4 = document.getElementById("btn_book4");



let A5 = document.getElementById("A5");



let A6 = document.getElementById("A6");
let P7 = document.getElementById("P7");
let P8 = document.getElementById("P8");
let P9 = document.getElementById("P9");



let footer_title = document.getElementById("footer_title");
let footer_p = document.getElementById("footer_p");
let navigation_title = document.getElementById("navigation_title");
let footer1 = document.getElementById("footer1");
let footer2 = document.getElementById("footer2");
let footer3 = document.getElementById("footer3");
let footer4 = document.getElementById("footer4");
let footer5 = document.getElementById("footer5");
let navigation_title2 = document.getElementById("navigation_title2");
let footer6 = document.getElementById("footer6");

let Copyright = document.getElementById("Copyright");
let madeIn = document.getElementById("madeIn");












let translation = {

english : {

    location2 : "Location",

logo : "Zahrat AlBurtuqal",
navigation1 : "Home",
navigation2 : "who us",
navigation3 : "offers",
navigation4 : "Products",
navigation5 : "Contact",
toggleBtn : "Dark mode",



A1 : "Zahrat AlBurtuqal",
P1 : "For the import of decorative items, hardware, and cleaning materials",
P2 : "We strive to offer high-quality, original products that meet the aspirations of perfume lovers and suit different tastes",
btn_more : "More",



A2 : "Zahrat AlBurtuqal Company",
P3 : "Something You don't know About us - who us ?",
P4 : "We are a company specializing in importing and supplying distinctive perfumes from the most renowned international manufacturers and brands. We strive to provide authentic, high-quality products that meet the expectations of perfume enthusiasts and cater to diverse tastes. Our work relies on selecting the best suppliers worldwide and dealing with trusted sources to ensure the delivery of genuine perfumes with unique scents and long-lasting fragrance. Our goal is to offer a diverse range of perfumes that combine luxury, quality, and affordability. We believe that fragrance is an integral part of a person's identity and lifestyle, and therefore, we are committed to providing our clients with an exceptional experience through distinctive products and reliable service that meets the needs of both individuals and retailers. We continuously work and develop to be among the leading companies in the perfume import sector, while maintaining our commitment to professionalism, transparency, and building long-term relationships with our clients and partners.",
btn_more2 : "More",




A3 : "Take a look at our products",
P5 : "Our company offers a distinguished collection of authentic perfumes carefully imported from the world's finest brands, providing our customers with a luxurious fragrance experience that combines quality, longevity, and captivating scent. We are committed to selecting our products according to the highest standards to ensure we offer perfumes to suit diverse tastes and occasions. Our collection includes a wide range of men's and women's fragrances, as well as luxurious and modern perfumes that meet the needs of both retail and commercial markets. We also offer our products in multiple options suitable for wholesale and retail distribution, while maintaining quality and competitive pricing.",
btn_more3 : "Products",



A4 : "The Best Offers",
P6 : "In this section, we've gathered the best deals on a selection of the world's most luxurious perfumes. We believe that fine fragrance should be accessible to everyone, so we offer exclusive discounts and special packages that give you high quality at the best prices. Enjoy our constantly updated offers, which include men's and women's perfumes to suit all tastes and occasions. Whether you're looking for an elegant fragrance for everyday wear or a special gift for a loved one, you'll find the perfect opportunity here to get your favorite scent at an unbeatable price.",



Product1 : "Dolce & Gabbana",
Price1 : "0 Dinnar",
btn_book1 : "Reservation",




Product2 : "Issey Miyake",
Price2 : "0 Dinnar",
btn_book2 : "Reservation",




Product3 : "Gentleman Society",
Price3 : "0 Dinnar",
btn_book3 : "Reservation",




Product4 : "Narciso Rodrigueze",
Price4 : "0 Dinnar",
btn_book4 : "Reservation",


A5 : "Our product photo gallery",



A6 : "Contact and address",
P7 : "Our location :",
P8 : "Libya - Tripoli Abusleem",
P9 : "Communication methods :",




footer_title : "Zahrat AlBurtuqal Company",
footer_p : "For importing decorative items, hardware, and cleaning materials",
navigation_title : "Quick links",
footer1 : "Home",
footer2 : "who us",
footer3 : "Offers",
footer4 : "Products",
footer5 : "Contact",
navigation_title2 : "Call us",
footer6 : "Libya - Tripoli - Abusleem",
Copyright : "All rights reserved to Zahra AlBurtuqal Company ©2026",
madeIn : "Made by AlFastor",












},

arabic : {

    location2 : "موقعنا",


logo : " زهرة البرتقال",
navigation1 : "الرئيسية",
navigation2 : "من نحن",
navigation3 : "عروضات",
navigation4 : "منتجاتنا",
navigation5 : "قسم التواصل",
toggleBtn : "الوضع الليلي",



A1 : "زهــــــرة البـــرتــــــــقـــــــال",
P1 : "لاســتـــيــــــــراد مــــــواد الزيــــــنــــــة والــــــخــــــردوات ومــــــواد التــــــنظــــــيــــــف",
P2 : "نسعى إلى تقديم منتجات أصلية بجودة عالية تلبي تطلعات عشاق العطور وتناسب مختلف الأذواق",
btn_more : "المزيد",





A2 : "زهرة البرتقال",
P3 : "ما لا تعرفه عنا - من نحن ؟",
P4 : "نحن شركة متخصصة في استيراد وتوفير العطور المميزة من أشهر المصانع والعلامات العالمية، حيث نسعى إلى تقديم منتجات أصلية بجودة عالية تلبي تطلعات عشاق العطور وتناسب مختلف الأذواق. نعتمد في عملنا على اختيار أفضل الموردين حول العالم، ونتعامل مع مصادر موثوقة لضمان وصول عطور أصيلة بروائح فريدة وثبات يدوم طويلًا. هدفنا هو توفير تشكيلة متنوعة من العطور التي تجمع بين الفخامة والجودة والسعر المناسب. نؤمن أن العطر هو جزء من هوية الإنسان وأسلوب حياته، لذلك نحرص على أن نقدم لعملائنا تجربة استثنائية من خلال منتجات مميزة وخدمة موثوقة تلبي احتياجات الأفراد والتجار على حد سواء. نواصل العمل والتطوير باستمرار لنكون من الشركات الرائدة في مجال استيراد العطور، مع التزامنا بالاحترافية والشفافية وبناء علاقات طويلة الأمد مع عملائنا وشركائنا",
btn_more2 : "المزيد",





A3 : "القي نظرة عن منتجاتنا",
P5 : "نقدم في شركتنا مجموعة مميزة من العطور الأصلية المستوردة بعناية من أفضل الشركات العالمية، لنمنح عملاءنا تجربة عطرية فاخرة تجمع بين الجودة والثبات والرائحة الآسرة. نحن نحرص على اختيار منتجاتنا وفق أعلى المعايير لضمان تقديم عطور تناسب مختلف الأذواق والمناسبات. تشمل مجموعتنا تشكيلة واسعة من العطور الرجالية والنسائية، بالإضافة إلى العطور الفاخرة والحديثة التي تلبي احتياجات الأسواق والمتاجر. كما نوفر منتجاتنا بخيارات متعددة تناسب البيع بالجملة والتوزيع التجاري، مع الحفاظ على الجودة والأسعار التنافسية",
btn_more3 : "منتجات",


A4 : "افضل العروض",
P6 : "في هذا القسم جمعنا لك أفضل العروض المميزة على مجموعة مختارة من أفخم العطور العالمية. نحن نؤمن أن العطر الفاخر يجب أن يكون في متناول الجميع، لذلك نقدم لك خصومات حصرية وباقات خاصة تمنحك الجودة العالية بأفضل الأسعار. استمتع بعروضنا المتجددة التي تشمل عطورًا رجالية ونسائية تناسب جميع الأذواق والمناسبات. سواء كنت تبحث عن عطر أنيق للاستخدام اليومي أو هدية مميزة لمن تحب، ستجد هنا الفرصة المثالية للحصول على عطرك المفضل بسعر لا يُفوّت",



Product1 : "Dolce & Gabbana",
Price1 : "0 دينار",
btn_book1 : "حجز",




Product2 : "Issey Miyake",
Price2 : "0 دينار",
btn_book2 : "حجز",




Product3 : "Gentleman Society",
Price3 : "0 دينار",
btn_book3 : "حجز",



Product4 : "Narciso Rodrigueze",
Price4 : "0 دينار",
btn_book4 : "حجز",


A5 : "معرض صور لمنتجاتنا",




A6 : "قسم التواصل و الموقعقسم التواصل و الموقع",
P7 : ": موقعنا",
P8 : "ليبيا - طرابلس - ابوسليم",
P9 : "': طرق التواصل",



footer_title : "شركة زهرة البرتقال",
footer_p : "لاستيراد مواد الزينة والخردوات ومواد التنظيف",
navigation_title : "روابط سريعة",
footer1 : "الرئيسية",
footer2 : "من نحن",
footer3 : "عروضات",
footer4 : "منتجاتنا",
footer5 : "قسم التواصل",
navigation_title2 : "اتصل بنا",
footer6 : "ليبيا - طرابلس - ابوسليم",
Copyright : "جميع الحقوق محفوظة لشركة زهرة البرتقال @2026",
madeIn : "صنع من قبل ALFastor"




}

}

const body = document.getElementById("body");

const languageSelector = document.querySelector("select");


languageSelector.addEventListener("change", (event) => {

setLanguage(event.target.value);

});

const setLanguage = (language) => {

if (language == "english"){

    
    body.style.direction = "ltr";

location2.innerText = translation.english.location2;
    
logo.innerText = translation.english.logo;

nav1.innerText = translation.english.navigation1;
nav2.innerText = translation.english.navigation2;
nav3.innerText = translation.english.navigation3;
nav4.innerText = translation.english.navigation4;
nav5.innerText = translation.english.navigation5;
toggleBtn.innerText  = translation.english.toggleBtn;



A1.innerText  =translation.english.A1;
P1.innerText  =translation.english.P1;
P2.innerText  =translation.english.P2;
btn_more.innerText = translation.english.btn_more;


A2.innerText  =translation.english.A2;
P3.innerText  =translation.english.P3;
P4.innerText  =translation.english.P4;
btn_more2.innerText = translation.english.btn_more2;




A3.innerText  =translation.english.A3;
P5.innerText  =translation.english.P5;
btn_more3.innerText = translation.english.btn_more3;




A4.innerText  =translation.english.A4;
P6.innerText  =translation.english.P6;


Product1.innerText = translation.english.Product1;
Price1.innerText = translation.english.Price1;
btn_book1.innerText = translation.english.btn_book1;




Product2.innerText = translation.english.Product2;
Price2.innerText = translation.english.Price2;
btn_book2.innerText = translation.english.btn_book2;




Product3.innerText = translation.english.Product3;
Price3.innerText = translation.english.Price3;
btn_book3.innerText = translation.english.btn_book3;




Product4.innerText = translation.english.Product4;
Price4.innerText = translation.english.Price4;
btn_book4.innerText = translation.english.btn_book4;



A5.innerText  =translation.english.A5;



A6.innerText  =translation.english.A6;
P7.innerText  =translation.english.P7;
P8.innerText  =translation.english.P8;
P9.innerText  =translation.english.P9;




footer_title.innerText = translation.english.footer_title;
footer_p.innerText = translation.english.footer_p;
navigation_title.innerText = translation.english.navigation_title;
navigation_title.innerText = translation.english.navigation_title;
footer1.innerText = translation.english.footer1;
footer2.innerText = translation.english.footer2;
footer3.innerText = translation.english.footer3;
footer4.innerText = translation.english.footer4;
footer5.innerText = translation.english.footer5;
navigation_title2.innerText = translation.english.navigation_title2;
footer6.innerText = translation.english.footer6;
Copyright.innerText = translation.english.Copyright;
madeIn.innerText = translation.english.madeIn;







}






else if (language == "arabic"){

    body.style.direction = "rtl";


location2.innerText = translation.arabic.location2;

logo.innerText = translation.arabic.logo;

nav1.innerText = translation.arabic.navigation1;
nav2.innerText = translation.arabic.navigation2;
nav3.innerText = translation.arabic.navigation3;
nav4.innerText = translation.arabic.navigation4;
nav5.innerText = translation.arabic.navigation5;
toggleBtn.innerText  =translation.arabic.toggleBtn;



A1.innerText  =translation.arabic.A1;
P1.innerText  =translation.arabic.P1;
P2.innerText  =translation.arabic.P2;
btn_more.innerText = translation.arabic.btn_more;





A2.innerText  =translation.arabic.A2;
P3.innerText  =translation.arabic.P3;
P4.innerText  =translation.arabic.P4;
btn_more2.innerText = translation.arabic.btn_more2;




A3.innerText  =translation.arabic.A3;
P5.innerText  =translation.arabic.P5;
btn_more3.innerText = translation.arabic.btn_more3;



A4.innerText  =translation.arabic.A4;
P6.innerText  =translation.arabic.P6;




Product1.innerText = translation.arabic.Product1;
Price1.innerText = translation.arabic.Price1;
btn_book1.innerText = translation.arabic.btn_book1;



Product2.innerText = translation.arabic.Product2;
Price2.innerText = translation.arabic.Price2;
btn_book2.innerText = translation.arabic.btn_book2;




Product3.innerText = translation.arabic.Product3;
Price3.innerText = translation.arabic.Price3;
btn_book3.innerText = translation.arabic.btn_book3;




Product4.innerText = translation.arabic.Product4;
Price4.innerText = translation.arabic.Price4;
btn_book4.innerText = translation.arabic.btn_book4;



A5.innerText  =translation.arabic.A5;



A6.innerText  =translation.arabic.A6;
P7.innerText  =translation.arabic.P7;
P8.innerText  =translation.arabic.P8;
P9.innerText  =translation.arabic.P9;




footer_title.innerText = translation.arabic.footer_title;
footer_p.innerText = translation.arabic.footer_p;
navigation_title.innerText = translation.arabic.navigation_title;
navigation_title.innerText = translation.arabic.navigation_title;
footer1.innerText = translation.arabic.footer1;
footer2.innerText = translation.arabic.footer2;
footer3.innerText = translation.arabic.footer3;
footer4.innerText = translation.arabic.footer4;
footer5.innerText = translation.arabic.footer5;
navigation_title2.innerText = translation.arabic.navigation_title2;
footer6.innerText = translation.arabic.footer6;
Copyright.innerText = translation.arabic.Copyright;
madeIn.innerText = translation.arabic.madeIn;







}



}









