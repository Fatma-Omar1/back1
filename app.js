const fs = require("fs");
const yargs = require("yargs/yargs");
const { hideBin } = require("yargs/helpers");

const filePath = "items.json";

// Load items from JSON file
function loadItems() {
  try {
    const dataBuffer = fs.readFileSync(filePath);
    return JSON.parse(dataBuffer.toString());
  } catch (e) {
    return [];
  }
}

// Save items to JSON file
function saveItems(items) {
  fs.writeFileSync(filePath, JSON.stringify(items, null, 2));
}

yargs(hideBin(process.argv))
  .command({
    command: "add",
    describe: "Add a new item",
    builder: {
      fname: { describe: "First name", demandOption: true, type: "string" },
      lname: { describe: "Last name", demandOption: true, type: "string" },
      age: { describe: "Age", demandOption: false, type: "number" },
      city: { describe: "City", demandOption: false, type: "string" },
    },
    handler: (argv) => {
      const items = loadItems();
      const newItem = {
        id: Date.now(),
        fname: argv.fname,
        lname: argv.lname,
        age: argv.age,
        city: argv.city,
      };
      items.push(newItem);
      saveItems(items);
      console.log("Item added:", newItem);
    },
  })
  .command({
    command: "read",
    describe: "Read all items (only fname and lname)",
    handler: () => {
      const items = loadItems();
      const names = items.map((item) => ({
        fname: item.fname,
        lname: item.lname,
      }));
      console.log("Current items:", names);
    },
  })
  .command({
    command: "delete",
    describe: "Delete one item by id",
    builder: {
      id: { describe: "Item ID", demandOption: true, type: "number" },
    },
    handler: (argv) => {
      let items = loadItems();
      const newItems = items.filter((item) => item.id !== argv.id);
      saveItems(newItems);
      console.log("Deleted item with id:", argv.id);
    },
  })
  .command({
    command: "deleteAll",
    describe: "Delete all items",
    handler: () => {
      saveItems([]);
      console.log("All items deleted");
    },
  })
  .parse();