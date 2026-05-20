const XLSX = require('xlsx');
const path = require('path');

const data = [
  {
    SpaceID: "AD-NY-001",
    LocationName: "Times Square Spectacular LED",
    Address: "Broadway & W 46th St, New York, NY 10036",
    Dimensions: "14' x 48'",
    FormatType: "Digital LED",
    MonthlyPrice: 15000,
    Status: "Rented",
    NextAvailableDate: "2026-09-01",
    Promotions: "10% off for 6+ month contracts",
    ClientName: "Nike Corporate US",
    ContactPhone: "+1-212-555-0144",
    ContractValue: 13500,
    InternalNotes: "High-priority client. Wants to renew for winter holiday campaign."
  },
  {
    SpaceID: "AD-NY-002",
    LocationName: "Central Park West Wall Mural",
    Address: "8th Ave & W 72nd St, New York, NY 10023",
    Dimensions: "30' x 40'",
    FormatType: "Wall Mural",
    MonthlyPrice: 8500,
    Status: "Available",
    NextAvailableDate: "Immediately",
    Promotions: "None",
    ClientName: "",
    ContactPhone: "",
    ContractValue: 0,
    InternalNotes: "Recently cleaned. Scaffolding is fully clear."
  },
  {
    SpaceID: "AD-LA-001",
    LocationName: "Sunset Boulevard Digital Bulletins",
    Address: "Sunset Blvd & La Cienega Blvd, Los Angeles, CA 90069",
    Dimensions: "14' x 48'",
    FormatType: "Digital LED",
    MonthlyPrice: 9500,
    Status: "Available",
    NextAvailableDate: "Immediately",
    Promotions: "Get 1 week free for every 4 weeks booked",
    ClientName: "",
    ContactPhone: "",
    ContractValue: 0,
    InternalNotes: "Premium spot near celebrity hotspots."
  },
  {
    SpaceID: "AD-LA-002",
    LocationName: "LAX Highway Backlit Billboard",
    Address: "Century Blvd & Aviation Blvd, Los Angeles, CA 90045",
    Dimensions: "20' x 60'",
    FormatType: "Backlit Billboard",
    MonthlyPrice: 11000,
    Status: "Rented",
    NextAvailableDate: "2026-07-15",
    Promotions: "None",
    ClientName: "Samsung America",
    ContactPhone: "+1-310-555-0188",
    ContractValue: 10000,
    InternalNotes: "Contract is on auto-renew. Contact person: Sarah Lee."
  },
  {
    SpaceID: "AD-CH-001",
    LocationName: "Michigan Avenue Digital Panel",
    Address: "N Michigan Ave & E Wacker Dr, Chicago, IL 60601",
    Dimensions: "6' x 8'",
    FormatType: "Digital Panel",
    MonthlyPrice: 3200,
    Status: "Available",
    NextAvailableDate: "Immediately",
    Promotions: "15% off for local small businesses",
    ClientName: "",
    ContactPhone: "",
    ContractValue: 0,
    InternalNotes: "High pedestrian foot traffic. Lower price to attract local cafes."
  },
  {
    SpaceID: "AD-MI-001",
    LocationName: "Miami Brickell Ave Spectacular",
    Address: "Brickell Ave & SE 8th St, Miami, FL 33131",
    Dimensions: "16' x 50'",
    FormatType: "Static Billboard",
    MonthlyPrice: 7800,
    Status: "Rented",
    NextAvailableDate: "2026-06-30",
    Promotions: "None",
    ClientName: "Delta Air Lines",
    ContactPhone: "+1-305-555-0122",
    ContractValue: 7800,
    InternalNotes: "Client requested monthly analytics reports on traffic count."
  },
  {
    SpaceID: "AD-MI-002",
    LocationName: "South Beach Ocean Drive Poster",
    Address: "Ocean Dr & 11th St, Miami Beach, FL 33139",
    Dimensions: "12' x 24'",
    FormatType: "Transit Poster",
    MonthlyPrice: 4500,
    Status: "Available",
    NextAvailableDate: "Immediately",
    Promotions: "10% off during summer off-season",
    ClientName: "",
    ContactPhone: "",
    ContractValue: 0,
    InternalNotes: "Subject to high humidity. Regular vinyl checks needed."
  }
];

const ws = XLSX.utils.json_to_sheet(data);
const wb = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(wb, ws, "Inventory");
XLSX.writeFile(wb, path.join(__dirname, "inventory.xlsx"));
console.log("Mock Excel inventory configured successfully at " + path.join(__dirname, "inventory.xlsx"));
