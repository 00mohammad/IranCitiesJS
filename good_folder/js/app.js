const provinces = {
  tehran: ["ورامین", "تهران", "ری"],
  fars: ["لار", "کازرون", "شیراز", "مرودشت"],
  mashhad: ["مشهد", "تربت جام", "سبزوار", "گنااباد"],
  tabris: ["تبریز", "اذرشهر", "جلفا", "احر"],
};

const province = prompt("لطفا اسم استان مورد نظر را وارد نماید ؟");

const provinceCities = provinces[province];

// console.log("Cities ->", provinceCities);

if (provinceCities === undefined) {
  alert("استان وارد شده صحیح نمی باشد ");
} else {
  let citiesText = "";
  provinceCities.forEach(function (city) {
    citiesText += city + "\n";
  });

  alert(citiesText);
}
