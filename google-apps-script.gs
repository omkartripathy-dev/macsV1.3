/* Saves every booking and product enquiry from the website into a Google Sheet.
   1. Create a Google Sheet. Extensions > Apps Script. Delete the sample code and paste this file.
   2. Deploy > New deployment > type "Web app" > Execute as: Me > Who has access: Anyone > Deploy.
   3. Copy the Web app URL into formEndpoint in site-data.js.
   Each request becomes one row with the same ID the customer and you see on WhatsApp. */
const COLS=["created","ref","kind","name","phone","device","service","address","landmark","time","problem"];
function doPost(e){
  const d=JSON.parse(e.postData.contents);
  const sh=SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if(sh.getLastRow()===0)sh.appendRow(COLS);
  sh.appendRow(COLS.map(k=>String(d[k]||"").slice(0,1000)));
  return ContentService.createTextOutput(JSON.stringify({ok:true})).setMimeType(ContentService.MimeType.JSON);
}
