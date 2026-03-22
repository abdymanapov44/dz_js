
var a = Number(prompt("Введите сумму покупки:"));
var result;
if (a<100) {
    result=a;
    console.log("у вас нету скидки, Итоговая сумма к оплате:", result);
}
else if (a<500) {
    result=a-(a*0.05);
    console.log("ваша скидка 5%, Итоговая сумма к оплате:",result);
}
else if (a<1000) {
    result=a-(a*0.1);
    console.log("ваша скидка 10%, Итоговая сумма к оплате:", result);
}
else {
    result=a-(a*0.15);
    console.log("ваша скидка 15%, Итоговая сумма к оплате:", result);
}