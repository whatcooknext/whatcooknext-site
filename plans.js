// ============================================================
// WHAT COOK NEXT: weekly plans
// To add a new week: copy one block below, change the text, and
// put it at the TOP of the list. The first week is "this week"
// (shown as a teaser); older weeks show in full on the archive.
// Each day: [day, theme, colour, [breakfast, time, note], [main, time, note]]
// ============================================================
window.PLANS = [
{
  id: "dec-21-27", label: "Dec 21–27", file: "this-week.html",
  intro: "Holiday season = your call. Nahi bulaya? Fikar not, hum hai na!",
  prep: ["Check fridge: use last week's leftover veggies first", "Clean methi + soak chana dal for Monday", "Soak green moong to sprout (ready Tue)", "Freeze Wednesday's chicken, buy Sunday's on Sat", "Wed night: soak green moong · Fri night: soak chole"],
  days: [
    ["Monday", "Greens day", "#7a9a74", ["Rava idli + chutney", "25 min"], ["Methi bhaji + yellow dal + rice", "45 min", "Reel on our page this week"]],
    ["Tuesday", "Sprouts day", "#9bb055", ["Veg uttapam", "20 min", "use store-bought dosa batter"], ["Moong sprouts curry + roti", "40 min", "green moong soaked Sunday"]],
    ["Wednesday", "Non-veg day", "#c4561f", ["Cheese garlic toast", "10 min"], ["Chicken sukka + chapati", "50 min", "veg: soya sukka"]],
    ["Thursday", "Veg protein", "#8a6a4a", ["Pesarattu + ginger chutney", "25 min", "green moong soaked Wed night"], ["Kadai paneer + roti", "35 min"]],
    ["Friday", "Christmas chutti 🎄", "", ["Banana pancakes", "20 min"], ["Kitchen closed. Merry Christmas! 🎄", "", "Cake for dinner is a valid meal today"]],
    ["Saturday", "Backup plan", "#923842", ["Masala French toast", "15 min"], ["Chole bhature", "60 min", "chole soaked Fri night"]],
    ["Sunday", "Backup plan", "#923842", ["Puri bhaji", "35 min"], ["White chicken pulao", "50 min", "veg: paneer pulao"]]
  ],
  grocery: [
    ["Dals & grains", "#d9b867", ["Whole green moong (x2 uses)", "Chana dal (methi bhaji)", "Kabuli chana (chole)", "Toor + moong dal", "Rice", "Rava", "Atta", "Maida (bhature)"]],
    ["Dairy, eggs & chicken", "#9bb055", ["Paneer (Thu + veg swap)", "Cheese", "Butter", "Curd", "Ghee", "Eggs + milk", "Chicken (Wed + Sun)"]],
    ["Veggies", "#7a9a74", ["Methi (2 bunches)", "Capsicum", "Dosa batter", "Potatoes", "Onions", "Tomatoes", "Ginger + garlic", "Green chillies", "Coriander + mint", "Lemons", "Bananas (2)"]],
    ["Pantry", "#8a6a4a", ["Bread", "Coconut (chutney)", "Whole spices", "Cake, obviously"]]
  ]
},
{
  id: "dec-14-20", label: "Dec 14–20", file: "plan-dec-14-20.html",
  intro: "Sweet potato paratha, egg curry and our first pudina soya pulao.",
  prep: ["Check fridge: use last week's leftover veggies first", "Clean methi for Monday", "Soak whole moong to sprout (ready Tue)", "Wash mint + coriander, store in paper towel", "Sweet potato: steam it Sun, Mon night or same day"],
  days: [
    ["Monday", "Greens day", "#7a9a74", ["Vegetable dalia", "20 min"], ["Methi sabzi + yellow dal + rice", "40 min", "toss in last week's leftover veggies"]],
    ["Tuesday", "Sprouts day", "#9bb055", ["Sweet potato carrot paratha", "35 min"], ["Moong sprouts sabzi + roti", "30 min", "moong soaked Sunday"]],
    ["Wednesday", "Non-veg day", "#c4561f", ["Anda paratha", "20 min", "veg: veggie sandwich"], ["Egg curry + rice", "40 min", "veg: mushroom masala"]],
    ["Thursday", "Veg protein", "#8a6a4a", ["Moong dal chilla", "20 min", "moong dal soaked Wed night"], ["Pudina soya pulao + raita", "35 min"]],
    ["Friday", "Simple day", "#d9b867", ["Avocado toast", "10 min", "or sevai upma"], ["Varan bhaat + cabbage sabzi", "40 min", "ghee + lemon on top"]],
    ["Saturday", "Chef's day off", "", ["Instant rava dosa", "25 min"], ["Chef's day off", "", "eat out, order in, or leftovers"]],
    ["Sunday", "Sunday special", "#923842", ["Egg bhurji + toast", "15 min", "veg: paneer bhurji"], ["Chicken kheema for lunch & dinner", "45 min", "veg: paneer kheema"]]
  ],
  grocery: [
    ["Dals & grains", "#d9b867", ["Toor dal (yellow dal)", "Whole moong (to sprout)", "Moong dal", "Rice", "Atta", "Rava", "Dalia", "Sevai", "Soya chunks"]],
    ["Dairy, eggs & meat", "#9bb055", ["Eggs (about 10)", "Curd", "Ghee / butter", "Paneer (veg swaps)", "Chicken mince (Sunday)"]],
    ["Veggies", "#7a9a74", ["Methi", "Sweet potato (1)", "Carrots", "Cabbage", "Green peas", "Onions", "Tomatoes", "Mint", "Coriander", "Green chillies", "Ginger-garlic", "Lemons", "Avocado (1-2)"]],
    ["Pantry", "#8a6a4a", ["Bread + pav", "Til + ajwain", "Mushrooms (veg swap)"]]
  ]
},
{
  id: "dec-07-13", label: "Dec 7–13", file: "plan-dec-07-13.html",
  intro: "Our very first plan: palak dal, matki usal and a Saturday off.",
  prep: ["Clean palak for Monday", "Soak matki to sprout (ready Tue)", "Cut beans, carrots, capsicum (Tue–Thu)", "Freeze Wednesday's chicken"],
  days: [
    ["Monday", "Greens day", "#7a9a74", ["Kanda poha", "15 min"], ["Palak dal + jowar bhakri / rice", "45 min", "palak cleaned on Sunday"]],
    ["Tuesday", "Sprouts day", "#9bb055", ["Veggie rava upma", "20 min"], ["Matki usal + roti", "45 min", "matki soaked Sunday"]],
    ["Wednesday", "Non-veg day", "#c4561f", ["Bread omelette", "15 min", "veg: besan chilla"], ["Chicken fry + dal-rice", "60 min", "veg: chana masala"]],
    ["Thursday", "Veg protein", "#8a6a4a", ["Thalipeeth + curd", "25 min"], ["Matar paneer + dal + roti", "45 min"]],
    ["Friday", "Simple day", "#d9b867", ["Leftover roti + chai", "5 min"], ["Dal tadka + aloo gobi + rice", "45 min"]],
    ["Saturday", "Chutti", "", ["Sabudana khichdi", "25 min"], ["No cooking! Eat out / order in", "", "you deserve it"]],
    ["Sunday", "Sunday special", "#923842", ["Boiled eggs + toast", "15 min", "veg: upma"], ["Chicken curry for lunch & dinner", "60 min", "veg: rajma"]]
  ],
  grocery: null
}
];
