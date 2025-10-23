const restaurantNames = [
    "The Golden Spoon",
    "Urban Bites",
    "Saffron & Sage",
    "Crave Kitchen",
    "The Rustic Table",
    "Ocean's Delight",
    "The Hungry Fork",
    "Grill & Chill",
    "Taste of Tuscany",
    "Fusion Fiesta",
    "Spice Symphony",
    "The Daily Dish",
    "Forkful of Flavor",
    "Cedar & Stone",
    "Bamboo Bistro",
    "Sunset Grille",
    "Harvest Moon Cafe",
    "The Crispy Catch",
    "Lavender Lounge",
    "Curry & Korma",
    "The Melting Pot",
    "Maple Street Diner",
    "Fire & Ice BBQ",
    "Olive Tree Eatery",
    "Midnight Munchies",
    "The Garden Plate",
    "Peppercorn Palace",
    "Nom Nom Nook",
    "Salt & Ember",
    "Whisk & Ladle"
  ];
  const restaurantAddresses = [
    "123 Maple St, New York, NY 10001",
    "456 Ocean Ave, Los Angeles, CA 90001",
    "789 Elm Rd, Chicago, IL 60601",
    "321 Sunset Blvd, Miami, FL 33101",
    "654 Riverwalk Dr, Austin, TX 73301",
    "987 Pine Ln, San Francisco, CA 94101",
    "135 Cedar Ct, Seattle, WA 98101",
    "246 Birch Way, Denver, CO 80201",
    "579 Oakwood Ave, Atlanta, GA 30301",
    "864 Spruce St, Portland, OR 97201",
    "302 Willow Dr, Nashville, TN 37201",
    "753 Palm Ave, San Diego, CA 92101",
    "147 Magnolia Blvd, Phoenix, AZ 85001",
    "638 Chestnut St, Philadelphia, PA 19101",
    "219 Ash St, Boston, MA 02101",
    "840 Hickory Ln, Minneapolis, MN 55401",
    "911 Cypress Rd, Las Vegas, NV 89101",
    "374 Redwood Blvd, Charlotte, NC 28201",
    "583 Juniper Way, Indianapolis, IN 46201",
    "406 Dogwood Dr, Columbus, OH 43004",
    "128 Bayview Ave, Tampa, FL 33601",
    "290 Horizon Dr, Salt Lake City, UT 84101",
    "764 Harbor St, Baltimore, MD 21201",
    "312 Ivy Ln, Kansas City, MO 64101",
    "658 Sycamore St, Milwaukee, WI 53201",
    "875 Meadow Ct, New Orleans, LA 70112",
    "143 Grove Rd, Albuquerque, NM 87101",
    "921 Vineyard Blvd, Honolulu, HI 96801",
    "417 Parkside Ave, Detroit, MI 48201",
    "388 Highland Dr, Raleigh, NC 27601"
  ];
  
restaurants = [];
for(let i = 0; i < 100; i++){
    newResto = {};
    newResto.name = restaurantNames[Math.floor(Math.random()*restaurantNames.length)];
    newResto.image = `./images/${Math.floor(Math.random()*13 + 1)}.avif`;
    newResto.rating = Math.round(Math.random()*50)/10;
    newResto.alcoholAllowed = Math.random() < 0.5;
    newResto.open = Math.random() < 0.8;
    newResto.distance = Math.round((Math.random()*100))/10;
    newResto.price = Math.round(Math.random()*100)*100;
    newResto.address = restaurantAddresses[Math.floor(Math.random()*restaurantAddresses.length)];
    restaurants.push(newResto);
}

const fs = require('fs');


// Convert to JSON string
const jsonData = JSON.stringify(restaurants, null, 2);

// Write to file
fs.writeFileSync('restaurants.json', jsonData);

console.log('List saved to myList.json');
