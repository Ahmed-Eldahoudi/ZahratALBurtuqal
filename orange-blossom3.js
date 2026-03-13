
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



let location1 = document.getElementById("location1");

const body = document.getElementById("body");

let logo3 = document.getElementById("logo3");
let navbar1 = document.getElementById("navbar1");
let navbar2 = document.getElementById("navbar2");
let navbar3 = document.getElementById("navbar3");
let navbar4 = document.getElementById("navbar4");
let navbar5 = document.getElementById("navbar5");




let A1 = document.getElementById("A1");
let more_btn3 = document.getElementById("more_btn3");




let A2 = document.getElementById("A2");
let P2 = document.getElementById("P2");


let A3 = document.getElementById("A3");



let Product1 = document.getElementById("Product1");
let Product2 = document.getElementById("Product2");
let Product3 = document.getElementById("Product3");
let Product4 = document.getElementById("Product4");
let Price1 = document.getElementById("Price1");
let Price2 = document.getElementById("Price2");
let Price3 = document.getElementById("Price3");
let Price4 = document.getElementById("Price4");
let btn_product1 = document.getElementById("btn_product1")
let btn_product2 = document.getElementById("btn_product2")
let btn_product3 = document.getElementById("btn_product3")
let btn_product4 = document.getElementById("btn_product4")


let A4 = document.getElementById("A4");




let Product5 = document.getElementById("Product5");
let Product6 = document.getElementById("Product6");
let Product7 = document.getElementById("Product7");
let btn_product5 = document.getElementById("btn_product5")
let btn_product6 = document.getElementById("btn_product6")
let btn_product7 = document.getElementById("btn_product7")
let Price5 = document.getElementById("Price5");
let Price6 = document.getElementById("Price6");
let Price7 = document.getElementById("Price7");



let footer_title3 = document.getElementById("footer_title3");
let footer_p3 = document.getElementById("footer_p3");
let navigation_title3 = document.getElementById("navigation_title3");


let footer1 = document.getElementById("footer1")
let footer2 = document.getElementById("footer2")
let footer3 = document.getElementById("footer3")
let footer4 = document.getElementById("footer4")
let footer5 = document.getElementById("footer5")
let navigation_title4 = document.getElementById("navigation_title4");
let footer6 = document.getElementById("footer6")
let Copyright3 = document.getElementById("Copyright3")
let MadeIn3 = document.getElementById("MadeIn3")




let translations = {


english : {

location1 : "Location",

logo3 : "Zahrat AlBurtuqal",
navbar1 : "Home",
navbar2 : "who us",
navbar3 : "offers",
navbar4 : "products",
navbar5 : "Contact",
toggleBtn : "Dark Mode",
A1 : "Products",
more_btn3 : "Home Page",


A2: "Our Products",
P2 : "In this section, we've gathered the best deals on a selection of the world's most luxurious perfumes. We believe that fine fragrance should be accessible to everyone, so we offer exclusive discounts and special packages that give you high quality at the best prices. Enjoy our constantly updated offers, which include men's and women's perfumes to suit all tastes and occasions. Whether you're looking for an elegant fragrance for everyday wear or a special gift for a loved one, you'll find the perfect opportunity here to get your favorite scent at an unbeatable price.",


A3: "Men's",

Product1 : "Dolce & Gabbana",
Product2 : "Narciso Rodrigueze",
Product3 : "Gentleman Society",
Product4 : "None",
Price1 : "0 Dinnar",
Price2 : "0 Dinnar",
Price3 : "0 Dinnar",
Price4 : "0 Dinnar",
btn_product1 : "Reservation",
btn_product2 : "Reservation",
btn_product3 : "Reservation",
btn_product4 : "Reservation",


A4 :"Women's",


Product5 : "Issey Miyake",
Product6 : "Narciso Rodrigueze",
Product7 : "None",
Price5 : "0 Dinnar",
Price6 : "0 Dinnar",
Price7 : "0 Dinnar",
btn_product5 : "Reservation",
btn_product6 : "Reservation",
btn_product7 : "Reservation",


footer_title3 : "Zahrat AlBurtuqal Company",
footer_p3 : "For importing decorative items, hardware, and cleaning materials",
navigation_title3 : "Quick Links",
footer1 : "Home",
footer2 : "who us",
footer3 : "offers",
footer4 : "products",
footer5 : "contact",
navigation_title4 : "Call Us",
footer6 :"Libya - Tripoli - Abusleem",
Copyright3 : "All rights reserved to Zahrat Al-Burtuqal Company ©2026",
MadeIn3 : "Made by"


},


arabic : {

location1 : "موقعنا",


logo3 : "زهرة البرتقال",
navbar1 : "الرئيسية",
navbar2 : "من نحن",
navbar3 : "عروضات",
navbar4 : "منتجاتنا",
navbar5 : "قسم التواصل",
toggleBtn : "الوضع الليلي",
A1 : "المنتجات",
more_btn3 : "الرئيسية",



A2: "منتجاتنا",
P2 : "في هذا القسم جمعنا لك أفضل العروض المميزة على مجموعة مختارة من أفخم العطور العالمية. نحن نؤمن أن العطر الفاخر يجب أن يكون في متناول الجميع، لذلك نقدم لك خصومات حصرية وباقات خاصة تمنحك الجودة العالية بأفضل الأسعار. استمتع بعروضنا المتجددة التي تشمل عطورًا رجالية ونسائية تناسب جميع الأذواق والمناسبات. سواء كنت تبحث عن عطر أنيق للاستخدام اليومي أو هدية مميزة لمن تحب، ستجد هنا الفرصة المثالية للحصول على عطرك المفضل بسعر لا يُفوّت.",



A3: "رجالي",


Product1 : "Dolce & Gabbana",
Product2 : "Narciso Rodrigueze",
Product3 : "Gentleman Society",
Product4 : "None",
Price1 : "0 دينار",
Price2 : "0 دينار",
Price3 : "0 دينار",
Price4 : "0 دينار",
btn_product1 : "حجز",
btn_product2 : "حجز",
btn_product3 : "حجز",
btn_product4 : "حجز",


A4 :"نسائي",

Product5 : "Issey Miyake",
Product6 : "Narciso Rodrigueze",
Product7 : "None",
Price5 : "0 دينار",
Price6 : "0 دينار",
Price7 : "0 دينار",
btn_product5 : "حجز",
btn_product6 : "حجز",
btn_product7 : "حجز",


footer_title3 : "شركة زهرة البرتقال",
footer_p3 : "لاستيراد مواد الزينة والخردوات ومواد التنظيف",
navigation_title3 : "روابط سريعة",


footer1 : "الرئيسية",
footer2 : "من نحن",
footer3 : "عروضات",
footer4 : "منتجاتنا",
footer5 : "قسم التواصل",
navigation_title4 : "اتصل بنا",
footer6 :"ليبيا - طرابلس - ابوسليم",
Copyright3 : "جميع الحقوق محفوظة لشركة زهرة البرتقال @2026",
MadeIn3 : "صنع من قبل"

}


}

const languageSelector = document.querySelector("select");

languageSelector.addEventListener("change", (event) => {

setLanguage(event.target.value);

});

const setLanguage = (Language) => {

if (Language == "english") {

body.style.direction = "ltr";

location1.innerText = translations.english.location1;


logo3.innerText = translations.english.logo3;
navbar1.innerText = translations.english.navbar1;
navbar2.innerText = translations.english.navbar2;
navbar3.innerText = translations.english.navbar3;
navbar4.innerText = translations.english.navbar4;
navbar5.innerText = translations.english.navbar5;
toggleBtn.innerText = translations.english.toggleBtn;
A1.innerText = translations.english.A1;
more_btn3.innerText = translations.english.more_btn3;



A2.innerText = translations.english.A2;
P2.innerText = translations.english.P2;


A3.innerText = translations.english.A3;


Product1.innerText = translations.english.Product1;
Product2.innerText = translations.english.Product2;
Product3.innerText = translations.english.Product3;
Product4.innerText = translations.english.Product4;
Price1.innerText = translations.english.Price1;
Price2.innerText = translations.english.Price2;
Price3.innerText = translations.english.Price3;
Price4.innerText = translations.english.Price4;
btn_product1.innerText = translations.english.btn_product1;
btn_product2.innerText = translations.english.btn_product2;
btn_product3.innerText = translations.english.btn_product3;
btn_product4.innerText = translations.english.btn_product4;



A4.innerText = translations.english.A4;



Product5.innerText = translations.english.Product5;
Product6.innerText = translations.english.Product6;
Product7.innerText = translations.english.Product7;
Price5.innerText = translations.english.Price5;
Price6.innerText = translations.english.Price6;
Price7.innerText = translations.english.Price7;
btn_product5.innerText = translations.english.btn_product5;
btn_product6.innerText = translations.english.btn_product6;
btn_product7.innerText = translations.english.btn_product7;



footer_title3.innerText = translations.english.footer_title3;
footer_p3.innerText = translations.english.footer_p3;
navigation_title3.innerText = translations.english.navigation_title3;
footer1.innerText = translations.english.footer1;
footer2.innerText = translations.english.footer2;
footer3.innerText = translations.english.footer3;
footer4.innerText = translations.english.footer4;
footer5.innerText = translations.english.footer5;
footer6.innerText = translations.english.footer6;
Copyright3.innerText = translations.english.Copyright3;
MadeIn3.innerText = translations.english.MadeIn3;



}

else if (Language == "arabic") {

body.style.direction = "rtl";

location1.innerText = translations.arabic.location1;

logo3.innerText = translations.arabic.logo3;
navbar1.innerText = translations.arabic.navbar1;
navbar2.innerText = translations.arabic.navbar2;
navbar3.innerText = translations.arabic.navbar3;
navbar4.innerText = translations.arabic.navbar4;
navbar5.innerText = translations.arabic.navbar5;
toggleBtn.innerText = translations.arabic.toggleBtn;

A1.innerText = translations.arabic.A1;
more_btn3.innerText = translations.arabic.more_btn3;



A2.innerText = translations.arabic.A2;
P2.innerText = translations.arabic.P2;


A3.innerText = translations.arabic.A3;




Product1.innerText = translations.arabic.Product1;
Product2.innerText = translations.arabic.Product2;
Product3.innerText = translations.arabic.Product3;
Product4.innerText = translations.arabic.Product4;
Price1.innerText = translations.arabic.Price1;
Price2.innerText = translations.arabic.Price2;
Price3.innerText = translations.arabic.Price3;
Price4.innerText = translations.arabic.Price4;
btn_product1.innerText = translations.arabic.btn_product1;
btn_product2.innerText = translations.arabic.btn_product2;
btn_product3.innerText = translations.arabic.btn_product3;
btn_product4.innerText = translations.arabic.btn_product4;


A4.innerText = translations.arabic.A4;

Product5.innerText = translations.arabic.Product5;
Product6.innerText = translations.arabic.Product6;
Product7.innerText = translations.arabic.Product7;
Price5.innerText = translations.arabic.Price5;
Price6.innerText = translations.arabic.Price6;
Price7.innerText = translations.arabic.Price7;
btn_product5.innerText = translations.arabic.btn_product5;
btn_product6.innerText = translations.arabic.btn_product6;
btn_product7.innerText = translations.arabic.btn_product7;



footer_title3.innerText = translations.arabic.footer_title3;
footer_p3.innerText = translations.arabic.footer_p3;
navigation_title3.innerText = translations.arabic.navigation_title3;
footer1.innerText = translations.arabic.footer1;
footer2.innerText = translations.arabic.footer2;
footer3.innerText = translations.arabic.footer3;
footer4.innerText = translations.arabic.footer4;
footer5.innerText = translations.arabic.footer5;
footer6.innerText = translations.arabic.footer6;
Copyright3.innerText = translations.arabic.Copyright3;
MadeIn3.innerText = translations.arabic.MadeIn3;



}



}



