/* ==================================================================
   EDIT THIS FILE to change what your website shows.
   Save it, upload it to GitHub next to index.html, done.
   Anything you leave empty ("" or []) is simply hidden or skipped.
   ================================================================== */
window.MACS={
  /* A banner shown at the very top, for example your festival offer. */
  offer:"",

  /* Details that build trust. Only the ones you fill in are shown. */
  business:{owner:"",since:"",email:"",gst:"",warranty:""},

  /* Links. Leave "" to use the automatic Google Maps search. */
  mapUrl:"https://www.google.com/maps/dir/?api=1&destination=Maa+Advance+Computing+Solutions%2C+Main+Road%2C+Adapa+Mandap%2C+Soroda%2C+Odisha+761108",      /* your exact Google Maps share link */
  reviewUrl:"",   /* your Google review link (from your Google Business Profile) */
  social:{facebook:"",instagram:"",youtube:""},

  /* Google rating you want to show, for example {value:4.8,count:120} */
  rating:null,

  /* Real customer reviews. Example: {name:"Ravi",stars:5,text:"Fixed my laptop the same day.",date:"Nov 2026"} */
  reviews:[],

  /* Photos of your shop and work. Put the pictures in a folder called photos.
     Example: {src:"photos/shop.jpg",alt:"Our shop front"} */
  gallery:[],

  /* Pincodes where you offer doorstep service. */
  servicePincodes:["761108"],

  /* Price guide. Example: {s:"Laptop screen replacement",p:"From Rs. 3,500"} */
  prices:[],

  /* Request status for customers (repair or product enquiry).
     Every booking and enquiry gets an ID such as MACS-261221-K7QD. The customer sees it on the site
     and it is in the WhatsApp message you receive, so you both have the same ID.
     To update a status: add or edit a row here, or in your Google Sheet (see trackingCsv below).
     status = received | checking | parts | ready | delivered
     Example: {ref:"MACS-261221-K7QD",device:"Laptop",status:"checking",note:"Screen ordered",updated:"21 Dec"}
     Use owner.html to create the row and a WhatsApp message with the customer's tracking link.
     Do NOT put names or phone numbers in a public sheet or list. */
  tracking:[],

  /* OPTIONAL online helpers (leave "" if you do not use them):
     formEndpoint : a form service address (Formspree, Web3Forms or your Google Apps Script)
                    that saves every booking request. WhatsApp still opens for the customer.
     productsCsv  : a Google Sheet published as CSV, so you can edit products in the Sheet.
     trackingCsv  : a Google Sheet published as CSV for status. Columns: ref,device,status,note,updated (see tracking-template.csv). */
  formEndpoint:"",
  productsCsv:"",
  trackingCsv:"",

  /* Visitor statistics, for example Plausible: {src:"https://plausible.io/js/script.js",attrs:{"data-domain":"yourdomain.com"}} */
  analytics:null,

  /* true = the site keeps working with a poor connection after the first visit (needs sw.js uploaded) */
  offline:true,

  /* Products. c = category (keep these exact names): Laptops, CPUs and desktops, Printers,
     CCTV and security, Networking, Monitors, Parts and accessories
     f:1 = show in Featured.  p = price in rupees (0 = "Call for price").
     st = stock label: "" or "in" or "few" or "order".  u = best for: Study, Office, Heavy work, Home.
     These are EXAMPLES. Replace them with your real stock. */
  products:[
{c:"Laptops",f:1,n:"Everyday Laptop",u:["Study","Home"],p:38000,st:"",s:[["Processor","Intel Core i3 / AMD Ryzen 3"],["RAM","8 GB"],["Storage","256 GB SSD"],["Display","15.6 inch HD"]]},
{c:"Laptops",f:1,n:"Office Laptop",u:["Office","Study"],p:52000,st:"",s:[["Processor","Intel Core i5 / AMD Ryzen 5"],["RAM","8 GB"],["Storage","512 GB SSD"],["Display","15.6 inch Full HD"]]},
{c:"Laptops",n:"Performance Laptop",u:["Heavy work"],p:70000,st:"",s:[["Processor","Intel Core i7 / AMD Ryzen 7"],["RAM","16 GB"],["Storage","512 GB SSD"],["Display","15.6 inch Full HD"]]},
{c:"CPUs and desktops",f:1,n:"Office Desktop",u:["Office","Home"],p:28000,st:"",s:[["Processor","Intel Core i3"],["RAM","8 GB"],["Storage","256 GB SSD"],["Graphics","Integrated graphics"]]},
{c:"CPUs and desktops",n:"Custom Desktop",u:["Heavy work","Home"],p:55000,st:"",s:[["Processor","Intel Core i5 / AMD Ryzen 5"],["RAM","16 GB"],["Storage","512 GB SSD"],["Graphics","Dedicated graphics card (on request)"]]},
{c:"Printers",n:"Inkjet All-in-One Printer",u:[],p:4500,st:"",s:[["Type","Print, scan and copy"],["Connectivity","USB + Wi-Fi"]]},
{c:"Printers",n:"Mono Laser Printer",u:[],p:12000,st:"",s:[["Type","Print only"],["Connectivity","USB"]]},
{c:"CCTV and security",n:"CCTV Camera Kit",u:[],p:14000,st:"",s:[["Cameras","4 cameras"],["Recording","DVR with hard disk"],["Includes","Wiring and setup"]]},
{c:"Networking",n:"Wi-Fi Router",u:[],p:1500,st:"",s:[["Type","Dual band Wi-Fi"],["Ports","LAN + WAN"]]},
{c:"Monitors",n:"Full HD Monitor",u:[],p:6500,st:"",s:[["Size","21.5 inch"],["Display","Full HD"],["Ports","HDMI + VGA"]]},
{c:"Parts and accessories",n:"RAM and SSD upgrades",u:[],p:2500,st:"",s:[["RAM","4 GB to 16 GB"],["Storage","SSD 256 GB to 1 TB"]]},
{c:"Parts and accessories",n:"Tech desk items",u:[],p:250,st:"",s:[["Includes","Keyboards, mice, cables and more"]]}]
};
