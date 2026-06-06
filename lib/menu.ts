// Canonical, typed menu data for The Brahman Gastro Pub.
// This is the single source of truth for both the /menu page and the
// home-page highlights. Prices are USD strings (kept as strings so values
// like "$2.50" and "On request" render verbatim — no float rounding).

export interface PriceOption {
  /** e.g. "Glass", "Bottle", "Single", "Bucket", "340ml", "500ml" */
  label: string;
  /** e.g. "$3", "$12", "On request" */
  price: string;
}

export interface MenuItem {
  name: string;
  description?: string;
  /** Single price, e.g. "$7". Omit when `options` is used. */
  price?: string;
  /** Multi-price items (glass/bottle, single/bucket, tot, sizes). */
  options?: PriceOption[];
}

/** A labelled cluster of items inside a category (e.g. Vodka, Gin under Spirits). */
export interface SubGroup {
  title: string;
  items: MenuItem[];
}

export interface MenuCategory {
  id: string;
  title: string;
  /** Optional short note shown under the category heading. */
  note?: string;
  items?: MenuItem[];
  subgroups?: SubGroup[];
}

export interface MenuGroup {
  id: "food" | "drinks";
  title: string;
  categories: MenuCategory[];
}

export const MENU: MenuGroup[] = [
  {
    id: "food",
    title: "Food",
    categories: [
      {
        id: "small-plates",
        title: "Small Plates",
        items: [
          { name: "Hummus, Pita & Kalamata Olives", price: "$7" },
          { name: "Deep Fried Halloumi", description: "Za'atar & honey", price: "$10" },
          {
            name: "Loaded Fries",
            description: "Bacon, sour cream, cheese & chives",
            price: "$7",
          },
          { name: "Crumbed Chicken Strips", description: "Tangy mayo", price: "$8" },
          {
            name: "Chicken Liver Peri Peri",
            description: "Homemade bread",
            price: "$7",
          },
          {
            name: "Char-grilled Chicken Wings",
            description: "Peri peri or lemon & herb",
            price: "$8",
          },
          { name: "Crumbed Chicken Wings", description: "BBQ sauce", price: "$8" },
          {
            name: "Smoked Ham Hock Croquettes",
            description: "Dijonnaise",
            price: "$9",
          },
          { name: "Pigs in Blankets", description: "Bourbon glazed", price: "$7" },
          {
            name: "Braised Beef Tomato Bredie Samosas",
            description: "Tzatziki",
            price: "$7",
          },
          {
            name: "Sliced Medium-Rare Char-grilled Rump Steak",
            description: "Chimichurri",
            price: "$10",
          },
          {
            name: "Baked Camembert",
            description: "Toasted ciabatta & caraway jam",
            price: "$12",
          },
        ],
      },
      {
        id: "mains",
        title: "Mains",
        items: [
          {
            name: "Caesar Salad",
            description:
              "Green leaves, croutons, parmesan, eggs, anchovies, Dijon, lemon vinaigrette",
            price: "$15",
          },
          {
            name: "Dhal Veg Curry",
            description: "Naan & onion bhajis · vegetarian",
            price: "$15",
          },
          {
            name: "Steamed Mussels",
            description: "White wine & cream reduction, fresh bread",
            price: "$15",
          },
          {
            name: "Beer Battered Fish & Chips",
            description: "Homemade tartar",
            price: "$15",
          },
          {
            name: "Beef Liver, Bacon & Onions",
            description: "Sourdough",
            price: "$11",
          },
          {
            name: "De-boned Chicken Roast",
            description: "Yorkshire pudding, potatoes, seasonal veg, gravy",
            price: "$16",
          },
          {
            name: "Bangers & Mash",
            description: "Roast gravy & caramelised onions",
            price: "$15",
          },
          {
            name: "Slow Roasted Pork Loin",
            description: "Mash, seasonal veg, gravy",
            price: "$15",
          },
          {
            name: "Pulled Lamb Meatball",
            description: "Mash & red wine gravy",
            price: "$16",
          },
          {
            name: "Cheeseburger",
            description: "Tallow fries & onion rings",
            price: "$15",
          },
          { name: "Prego Steak Roll", description: "Tallow fries", price: "$13" },
          {
            name: "Beef & Ale Pot Pie",
            description: "Gravy & mash",
            price: "$15",
          },
          {
            name: "Beef Wellington",
            description: "Green peas & red wine gravy",
            price: "$19",
          },
          {
            name: "Ladies Fillet Steak with Onion Rings",
            description: "Side of your choice",
            price: "$16",
          },
          {
            name: "Dry Aged Sirloin with Onion Rings",
            description: "Side of your choice",
            price: "$19",
          },
          {
            name: "Dry Aged Rump with Onion Rings",
            description: "Side of your choice",
            price: "$19",
          },
        ],
      },
      {
        id: "desserts",
        title: "Desserts",
        items: [
          {
            name: "Sticky Toffee Pudding",
            description: "Homemade custard",
            price: "$8",
          },
          {
            name: "Apple Crumble",
            description: "Vanilla bean ice cream",
            price: "$8",
          },
          { name: "Salted Chocolate Tart", price: "$8" },
        ],
      },
      {
        id: "sides",
        title: "Sides",
        items: [
          { name: "Mashed Potatoes", price: "$3" },
          { name: "Tallow Fries", description: "Fried in beef fat", price: "$3" },
          { name: "Pan-Roasted Provencal Veg", price: "$3" },
          { name: "Minted Peas, Wild Rocket & Feta Salad", price: "$4" },
          { name: "Orange-Roasted Pumpkin", price: "$3" },
          { name: "Spiced Aubergine Salad", price: "$3" },
        ],
      },
      {
        id: "sauces",
        title: "Sauces",
        items: [
          { name: "Mushroom & Thyme", price: "$2" },
          { name: "Madagascan Green Peppercorn", price: "$2" },
          { name: "Chimichurri", price: "$2" },
        ],
      },
    ],
  },
  {
    id: "drinks",
    title: "Drinks",
    categories: [
      {
        id: "white-wine",
        title: "White Wine",
        items: [
          {
            name: "Pandora's Box Sauv Blanc",
            options: [
              { label: "Glass", price: "$3" },
              { label: "Bottle", price: "$12" },
            ],
          },
          {
            name: "Balance Sauv Blanc",
            options: [
              { label: "Glass", price: "$4" },
              { label: "Bottle", price: "$16" },
            ],
          },
          { name: "Diemersdal Sauv Blanc", price: "$18" },
          { name: "Nitidia Sauv Blanc", price: "$18" },
          { name: "Kumusha Chenin Blanc", price: "$18" },
          { name: "Haute Cabriere Chardonnay Pinot Noir", price: "$20" },
          { name: "Foothills Sauv Blanc", price: "$20" },
          { name: "Casal Garcia", price: "$22" },
          { name: "Tokara Sauv Blanc", price: "$22" },
          { name: "Oak Valley Chardonnay", price: "$26" },
        ],
      },
      {
        id: "red-wine",
        title: "Red Wine",
        items: [
          {
            name: "Pandora's Box Cab Sauv",
            options: [
              { label: "Glass", price: "$3" },
              { label: "Bottle", price: "$12" },
            ],
          },
          {
            name: "Balance Cab Sauv",
            options: [
              { label: "Glass", price: "$4" },
              { label: "Bottle", price: "$16" },
            ],
          },
          { name: "Balance Shiraz", price: "$16" },
          { name: "Kumusha Cab Sauv", price: "$20" },
          { name: "Backsberg Pinotage", price: "$22" },
          { name: "Cederberg Cab Sauv", price: "$30" },
          { name: "Oak Valley Pinot Noir", price: "$25" },
          { name: "Kanonkop Kadette", price: "$28" },
          { name: "Rupert & Rothschild Classique", price: "$30" },
          { name: "Meerlust Rubicon", price: "$75" },
          { name: "De Toren Délicate", price: "$34" },
          { name: "Springfield The Work of Time", price: "$40" },
          { name: "Anthonij Rupert Optima", price: "$40" },
        ],
      },
      {
        id: "rose",
        title: "Rosé",
        items: [
          { name: "Goats do Roam", price: "$15" },
          { name: "Cederberg", price: "$20" },
          { name: "Fairview Quartz", price: "$22" },
        ],
      },
      {
        id: "bubbly",
        title: "Bubbly",
        items: [
          { name: "Da Luca Prosecco", price: "$30" },
          { name: "Da Luca Rosé", price: "$25" },
          { name: "Moët", price: "$120" },
        ],
      },
      {
        id: "beers",
        title: "Beers",
        note: "Single / bucket",
        items: [
          {
            name: "Local Beers",
            options: [
              { label: "Single", price: "$2.50" },
              { label: "Bucket", price: "$12" },
            ],
          },
          {
            name: "Castle Lite",
            description: "Imported",
            options: [
              { label: "Single", price: "$3" },
              { label: "Bucket", price: "$15" },
            ],
          },
          {
            name: "Heineken Silver",
            options: [
              { label: "Single", price: "$3" },
              { label: "Bucket", price: "$15" },
            ],
          },
          {
            name: "Windhoek Draught",
            options: [
              { label: "Single", price: "$4" },
              { label: "Bucket", price: "$20" },
            ],
          },
          {
            name: "Corona",
            options: [
              { label: "Single", price: "$4" },
              { label: "Bucket", price: "$20" },
            ],
          },
          {
            name: "2M",
            options: [
              { label: "Single", price: "$3" },
              { label: "Bucket", price: "$15" },
            ],
          },
          {
            name: "Sol",
            options: [
              { label: "Single", price: "$3" },
              { label: "Bucket", price: "$18" },
            ],
          },
          {
            name: "Long Neck",
            options: [
              { label: "Single", price: "$4" },
              { label: "Bucket", price: "$20" },
            ],
          },
        ],
      },
      {
        id: "draught",
        title: "Draught Beer",
        note: "340ml / 500ml",
        items: [
          {
            name: "Castle Lite",
            options: [
              { label: "340ml", price: "$3" },
              { label: "500ml", price: "$5" },
            ],
          },
          {
            name: "Long Neck",
            options: [
              { label: "340ml", price: "$3" },
              { label: "500ml", price: "$5" },
            ],
          },
          {
            name: "Heineken",
            options: [
              { label: "340ml", price: "$4" },
              { label: "500ml", price: "$6" },
            ],
          },
          {
            name: "River Brew IPA",
            options: [
              { label: "340ml", price: "$4" },
              { label: "500ml", price: "$6" },
            ],
          },
          {
            name: "Leffe",
            description: "Belgium",
            options: [
              { label: "340ml", price: "$4" },
              { label: "500ml", price: "$6" },
            ],
          },
          {
            name: "Guinness / Murphy's",
            options: [
              { label: "340ml", price: "$4" },
              { label: "500ml", price: "$6" },
            ],
          },
          { name: "Rotating Tap", price: "On request" },
        ],
      },
      {
        id: "ciders",
        title: "Ciders",
        items: [
          { name: "Savanna Light", price: "$3" },
          { name: "Savanna Dry", price: "$3" },
          { name: "Belgravia Dry Lemon", price: "$3" },
          { name: "Hunters Dry", price: "$3" },
        ],
      },
      {
        id: "alcohol-free",
        title: "Alcohol-Free",
        items: [
          { name: "Heineken Zero", price: "$3" },
          { name: "Savanna Lemon Zero", price: "$3" },
        ],
      },
      {
        id: "cocktails",
        title: "Cocktails",
        items: [
          { name: "Long Island Iced Tea", price: "$8" },
          { name: "Aperol Spritz", price: "$8" },
          { name: "Martini", price: "$8" },
          { name: "Espresso Martini", price: "$8" },
          { name: "Sex on the Beach", price: "$7" },
          { name: "Pimms", price: "$7" },
          { name: "Mojito", price: "$7" },
          { name: "Strawberry Mojito", price: "$7" },
          { name: "Strawberry Daiquiri", price: "$7" },
          { name: "Margarita", price: "$7" },
          { name: "Negroni", price: "$7" },
          { name: "Whiskey Sour", price: "$7" },
          { name: "Old Fashioned", price: "$7" },
          { name: "Irish Coffee", price: "$7" },
          { name: "Dom Pedro", price: "$7" },
          { name: "Piña Colada", price: "$7" },
        ],
      },
      {
        id: "gin-cocktails",
        title: "Gin Cocktails",
        note: "All $6",
        items: [
          {
            name: "Elderflower Tom Collins",
            description:
              "Falls Gin Monkey Finger, elderflower, lime cordial, sugar syrup, soda",
            price: "$6",
          },
          {
            name: "Bramble Cocktail",
            description:
              "Falls Gin Waterberry, lemon juice, blackberry liqueur, sugar syrup",
            price: "$6",
          },
          {
            name: "Very-Berry Collins",
            description:
              "Three Monkeys Mischief Gin, mixed berries, lemon juice, sugar syrup, soda",
            price: "$6",
          },
        ],
      },
      {
        id: "mocktails",
        title: "Mocktails",
        items: [
          { name: "Rock Shandy", price: "$3" },
          { name: "Malawi Shandy", price: "$3" },
          { name: "Mojito", price: "$4" },
          { name: "Strawberry Mojito", price: "$4" },
          { name: "Strawberry Daiquiri", price: "$5" },
        ],
      },
      {
        id: "mixers",
        title: "Mixers",
        items: [
          { name: "Vodka Coke", price: "$2" },
          { name: "Vodka Goby", price: "$2" },
          { name: "Gin & Tonic", price: "$3" },
          { name: "Whisky & Soda", price: "$3" },
          { name: "Rum & Coke", price: "$3" },
        ],
      },
      {
        id: "shooters",
        title: "Shooters",
        items: [
          { name: "Hasenrache", price: "$2" },
          { name: "Jägermeister", price: "$3" },
          { name: "FireBall", price: "$3" },
          { name: "Cactus Jack", price: "$3" },
          { name: "Disaronno", price: "$3" },
          { name: "Limoncino", price: "$3" },
          { name: "Tequila Bomb", price: "$4" },
          { name: "Jäger Bomb", price: "$4" },
          { name: "Blow Job", price: "$3" },
          { name: "Springbok", price: "$3" },
          { name: "Liquid Cocaine", price: "$3" },
        ],
      },
      {
        id: "spirits",
        title: "Spirits",
        note: "Per tot · bottle price on request",
        subgroups: [
          {
            title: "Vodka",
            items: [
              { name: "Smirnoff", price: "$1.50" },
              { name: "Grey Goose", price: "$4" },
              { name: "Absolut", price: "$3" },
            ],
          },
          {
            title: "Gin",
            items: [
              { name: "Gordon's", price: "$2" },
              { name: "Tanqueray", price: "$3" },
              { name: "Bombay Sapphire", price: "$3" },
              { name: "Whitley Neill Raspberry", price: "$2" },
              { name: "Falls Gin", price: "$2" },
              { name: "Seesu Amber", price: "$2" },
              { name: "Three Monkeys Mischief", price: "$2" },
              { name: "Inverroche Amber", price: "$3" },
            ],
          },
          {
            title: "Whisky",
            items: [
              { name: "Jameson", price: "$3" },
              { name: "Bells", price: "$2" },
              { name: "Pogues", price: "$3" },
              { name: "Glenfiddich 12", price: "$4" },
              { name: "Glenfiddich 15", price: "$5" },
              { name: "Glenfiddich 18", price: "$8" },
              { name: "Southern Comfort", price: "$2" },
              { name: "J&B", price: "$2" },
              { name: "JW Red", price: "$2.50" },
              { name: "JW Black", price: "$4" },
              { name: "JW Gold", price: "$5" },
              { name: "JW Platinum", price: "$7" },
              { name: "Jack Daniels", price: "$3" },
              { name: "Jim Beam", price: "$3" },
              { name: "Chivas Regal 12", price: "$4" },
              { name: "Macallan 12", price: "$8" },
              { name: "Gentleman Jack", price: "$3" },
              { name: "Woodford Reserve", price: "$4" },
              { name: "Glenmorangie Lasanta", price: "$5" },
              { name: "JW Blue Label", price: "$15" },
            ],
          },
          {
            title: "Brandy & Cane",
            items: [
              { name: "Bacardi", price: "$3" },
              { name: "Captain Morgan Dark / Spiced Gold", price: "$2" },
              { name: "Mainstay", price: "$1.50" },
              { name: "Viceroy", price: "$1.50" },
              { name: "KWV 3yr", price: "$1.50" },
              { name: "KWV 5yr", price: "$2.50" },
              { name: "KWV 10yr", price: "$4" },
              { name: "Hennessy", price: "$4" },
              { name: "Hennessy VSOP", price: "$6" },
              { name: "Klipdrift", price: "$2" },
              { name: "Olmeca", price: "$4" },
              { name: "Caribbean Twist", price: "$2" },
            ],
          },
        ],
      },
      {
        id: "coffee-shakes",
        title: "Coffee & Shakes",
        items: [
          {
            name: "Milkshakes",
            options: [
              { label: "Small", price: "$3" },
              { label: "Large", price: "$5" },
            ],
          },
          { name: "Cappuccino", price: "$4" },
          { name: "Latté", price: "$4" },
          { name: "Espresso", price: "$2" },
          { name: "Affogato", price: "$5" },
        ],
      },
      {
        id: "soft-drinks",
        title: "Soft Drinks",
        items: [
          { name: "Soft Drinks", price: "$1.50" },
          { name: "Soda Water", price: "$1" },
          { name: "Red Bull", price: "$4" },
          { name: "Mineral Water", price: "$1" },
          { name: "Juices", price: "$3" },
          { name: "La Vie De Luc Sparkling", price: "$3" },
          { name: "La Vie De Luc Still", price: "$3" },
        ],
      },
    ],
  },
];

/** A curated dish surfaced on the home page; links through to the full menu. */
export interface Highlight {
  name: string;
  blurb: string;
  price: string;
  /** Motif key used by the placeholder art (see DishArt). */
  motif: "wellington" | "fish" | "bangers" | "camembert";
}

// Four signature plates for the home highlights section.
export const HIGHLIGHTS: Highlight[] = [
  {
    name: "Beef Wellington",
    blurb: "Tender fillet in golden pastry, green peas & red wine gravy.",
    price: "$19",
    motif: "wellington",
  },
  {
    name: "Beer Battered Fish & Chips",
    blurb: "A proper British plate with homemade tartar.",
    price: "$15",
    motif: "fish",
  },
  {
    name: "Bangers & Mash",
    blurb: "Roast gravy & caramelised onions over buttery mash.",
    price: "$15",
    motif: "bangers",
  },
  {
    name: "Baked Camembert",
    blurb: "Oozing, toasted ciabatta & caraway jam to share.",
    price: "$12",
    motif: "camembert",
  },
];
