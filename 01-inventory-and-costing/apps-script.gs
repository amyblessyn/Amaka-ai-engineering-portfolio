/**
 * PROJECT: Smart Inventory and Food Costing Automation
 * ORGANIZATION: SMART AI KITCHEN (Mama's Kitchen)
 * PROGRAM: TechCrush AI Prompt Engineering Capstone
 * TEAM: Group 12
 * YEAR: 2026
 * INDUSTRY: Food, Restaurants and Catering in Nigeria
 *
 * DESCRIPTION:
 * An AI-powered restaurant operations workflow integrating
 * Google Forms, Google Sheets, Google Apps Script,
 * OpenAI API and automated management email reporting.
 *
 * FEATURES:
 * - Automated form and spreadsheet creation
 * - Inventory tracking and stock reconciliation
 * - Recipe-based ingredient deduction
 * - Weighted average ingredient costing
 * - Profit-margin-based menu pricing
 * - Business performance dashboard
 * - Transaction validation
 * - AI-generated management reports
 * - Scheduled email automation
 *
 * SECURITY:
 * Confidential configuration values are stored in
 * Google Apps Script Properties.
 *
 * STATUS:
 * Capstone demonstration prototype.
 *
 * DATA:
 * Fictional business and illustrative operational data.
 *
 * ATTRIBUTION:
 * Developed as part of the Group 12 capstone project.
 */

// Group 12 demonstration. Run setup once in a new standalone Apps Script project.
const P = PropertiesService.getScriptProperties();
const ITEMS = [['Rice','kg',50,1800,10],['Tomatoes','kg',20,1200,5],['Oil','litre',15,2200,4],['Chicken','kg',25,3500,5]];
const RECIPES = [['Jollof rice','Rice',0.15],['Jollof rice','Tomatoes',0.08],['Jollof rice','Oil',0.03],['Chicken rice','Rice',0.15],['Chicken rice','Chicken',0.2],['Chicken rice','Oil',0.03]];
function setup(){
 if(P.getProperty('SHEET_ID')) throw Error('Already installed. Run showLinks.');
 const s=SpreadsheetApp.create('Smart Restaurant AI | Group 12'); s.setSpreadsheetTimeZone('Africa/Lagos');
 const f=FormApp.create('Mama’s Kitchen | Daily Operations');
 f.setDescription('Fictional capstone demonstration. Enter one transaction per submission. Sales automatically deduct recipe ingredients; do not record the same usage again.');
 f.addDateItem().setTitle('Business date').setRequired(true);
 f.addListItem().setTitle('Transaction').setChoiceValues(['Purchase','Usage','Waste','Sale']).setRequired(true);
 f.addListItem().setTitle('Item').setChoiceValues([...ITEMS.map(x=>x[0]),...new Set(RECIPES.map(x=>x[0]))]).setRequired(true);
 f.addTextItem().setTitle('Quantity').setHelpText('Use kg, litres or portions as appropriate.').setValidation(FormApp.createTextValidation().requireNumberGreaterThan(0).build()).setRequired(true);
 f.addTextItem().setTitle('Unit price NGN').setHelpText('Required for purchase and sale; leave blank for usage or waste.').setValidation(FormApp.createTextValidation().requireNumberGreaterThan(0).build());
 f.addParagraphTextItem().setTitle('Notes');
 f.setDestination(FormApp.DestinationType.SPREADSHEET,s.getId());
 const tables={'Inventory master':[['Ingredient','Unit','Opening stock','Opening unit cost','Reorder level'],...ITEMS], 'Recipes':[['Meal','Ingredient','Quantity per portion'],...RECIPES], 'Pricing settings':[['Meal','Packaging and other direct cost','Target margin','Overhead per portion'],['Jollof rice',250,0.35,300],['Chicken rice',250,0.35,300]],'Inventory':[['Ingredient','Unit','Stock','Average cost','Stock value','Status']], 'Menu pricing':[['Meal','Ingredient cost','Direct extras','Overhead','Total cost','Target margin','Suggested price']], 'Dashboard':[['Metric','Value']], 'AI reports':[['Generated at','Report']], 'Validation errors':[['Response row','Issue']]};
 Object.entries(tables).forEach(([n,r])=>{const sh=s.insertSheet(n);write(sh,r);});
 s.deleteSheet(s.getSheetByName('Sheet1')); P.setProperties({SHEET_ID:s.getId(),FORM_ID:f.getId()});
 ScriptApp.newTrigger('onSubmit').forSpreadsheet(s).onFormSubmit().create();
 ScriptApp.newTrigger('dailyReport').timeBased().everyDays(1).atHour(18).inTimezone('Africa/Lagos').create();
 refresh();showLinks();
}
function write(sh,rows){sh.clearContents();sh.getRange(1,1,rows.length,rows[0].length).setValues(rows);sh.getRange(1,1,1,rows[0].length).setBackground('#174c45').setFontColor('white').setFontWeight('bold');sh.setFrozenRows(1);sh.autoResizeColumns(1,rows[0].length);}
function showLinks(){console.log('Spreadsheet: '+SpreadsheetApp.openById(P.getProperty('SHEET_ID')).getUrl());const f=FormApp.openById(P.getProperty('FORM_ID'));console.log('Form editor: '+f.getEditUrl());console.log('Staff form: '+f.getPublishedUrl());}
function onSubmit(){refresh();}
function refresh(){const lock=LockService.getScriptLock();lock.waitLock(30000);try{return calculate();}finally{lock.releaseLock();}}
function calculate(){
 const s=SpreadsheetApp.openById(P.getProperty('SHEET_ID'));const rows=n=>s.getSheetByName(n).getDataRange().getValues().slice(1);const out=(n,r)=>write(s.getSheetByName(n),r);
 const inv={};rows('Inventory master').forEach(([n,u,q,c,r])=>inv[n]={u,q:+q,c:+c,r:+r});
 const recipes = {};
 rows('Recipes').forEach(([m, i, q]) => {
   if (!recipes[m]) { recipes[m] = []; }
   recipes[m].push([i, +q]);
 });
 const response=s.getSheets().find(sh=>sh.getFormUrl());const errors=[['Response row','Issue']];let revenue=0,cogs=0,waste=0,sales=0;const daily={};
 if(response){const data=response.getDataRange().getValues();const h=data[0];const idx=n=>h.indexOf(n);data.slice(1).forEach((r,k)=>{const t=r[idx('Transaction')],n=r[idx('Item')],q=Number(r[idx('Quantity')]),p=Number(r[idx('Unit price NGN')]);const bad=m=>errors.push([k+2,m]);if(!(q>0)||!Number.isFinite(q))return bad('Invalid quantity');if(t==='Sale'){if(!recipes[n]||!(p>0))return bad('Invalid meal or price');if(recipes[n].some(([i,a])=>!inv[i]||inv[i].q<a*q))return bad('Insufficient recipe stock');let cost=0;recipes[n].forEach(([i,a])=>{inv[i].q-=a*q;cost+=a*q*inv[i].c;});const settings=rows('Pricing settings').find(x=>x[0]===n);cost+=q*Number(settings?settings[1]:0);revenue+=q*p;cogs+=cost;sales+=q;const d=Utilities.formatDate(new Date(r[idx('Business date')]),'Africa/Lagos','yyyy-MM-dd');daily[d]=(daily[d]||0)+q*p;}else{const a=inv[n];if(!a)return bad('Choose an ingredient');if(t==='Purchase'){if(!(p>0))return bad('Purchase price required');a.c=(a.q*a.c+q*p)/(a.q+q);a.q+=q;}else if(t==='Usage'||t==='Waste'){if(a.q<q)return bad('Insufficient stock');a.q-=q;if(t==='Waste')waste+=q*a.c;}else return bad('Unknown transaction');}});}
 const inventory=Object.entries(inv).map(([n,a])=>[n,a.u,a.q,a.c,a.q*a.c,a.q<=a.r?'REORDER':'OK']);
 const pricing=rows('Pricing settings').map(([m,e,g,o])=>{const c=(recipes[m]||[]).reduce((v,[i,q])=>v+inv[i].c*q,0);const total=c+Number(e)+Number(o);return [m,c,e,o,total,g,g>=0&&g<1?Math.ceil(total/(1-g)/50)*50:'INVALID MARGIN'];});
 const metrics=[['Metric','Value'],['Sales revenue NGN',revenue],['Direct cost of sales NGN',cogs],['Gross profit NGN',revenue-cogs],['Gross margin',revenue?(revenue-cogs)/revenue:0],['Portions sold',sales],['Waste cost NGN',waste],['Stock value NGN',inventory.reduce((v,r)=>v+r[4],0)],['Reorder items',inventory.filter(r=>r[5]==='REORDER').length],['Rejected records',errors.length-1]];
 out('Inventory',[['Ingredient','Unit','Stock','Average cost','Stock value','Status'],...inventory]);out('Menu pricing',[['Meal','Ingredient cost','Direct extras','Overhead','Total cost','Target margin','Suggested price'],...pricing]);out('Dashboard',metrics);out('Validation errors',errors);s.getSheetByName('Dashboard').getRange('B5').setNumberFormat('0.0%');s.getSheetByName('Menu pricing').getRange('F2:F').setNumberFormat('0%');return {metrics,inventory,pricing,daily};
}
function dailyReport(){const data=refresh();const key=P.getProperty('OPENAI_API_KEY');const model=P.getProperty('OPENAI_MODEL');if(!key||!model)throw Error('Set OPENAI_API_KEY and OPENAI_MODEL in script properties.');const res=UrlFetchApp.fetch('https://api.openai.com/v1/responses',{method:'post',contentType:'application/json',headers:{Authorization:'Bearer '+key},payload:JSON.stringify({model,instructions:'You are a Nigerian restaurant business analyst working for SMART AI KITCHEN (Mamas Kitchen). Use only supplied figures. Report cumulative KPIs, stock risks, waste, pricing, and three prioritized management actions. Distinguish gross profit from net profit. Explain missing data. Do not invent market prices or business figures. Generate a professional plain-text report. Do not use Markdown, hashtags, asterisks, backticks or pipe symbols. Use uppercase section headings. Present each KPI on a separate line. Separate sections with blank lines. Use numbered recommendations. Format monetary values in Nigerian Naira (NGN). Organize the report into six sections: CUMULATIVE BUSINESS PERFORMANCE, INVENTORY AND STOCK RISK ASSESSMENT, FOOD WASTAGE ANALYSIS, FOOD COSTING AND MENU PRICING, PRIORITIZED MANAGEMENT RECOMMENDATIONS, and DATA LIMITATIONS AND FINANCIAL OBSERVATIONS. Clearly distinguish recorded facts, calculations, assumptions and missing information. Ensure the report is readable in Google Sheets and management emails.',input:JSON.stringify(data),max_output_tokens:1500}),muteHttpExceptions:true});if(res.getResponseCode()>=300)throw Error('AI API request failed: '+res.getResponseCode());const j=JSON.parse(res.getContentText());const report=(j.output||[]).flatMap(x=>x.content||[]).filter(x=>x.type==='output_text').map(x=>x.text).join('\n');if(!report)throw Error('No AI text returned');const sh=SpreadsheetApp.openById(P.getProperty('SHEET_ID')).getSheetByName('AI reports');sh.appendRow([new Date(),report]);sh.setColumnWidth(2,650);sh.getRange(sh.getLastRow(),2).setWrap(true);const email=P.getProperty('MANAGER_EMAIL');if(email)MailApp.sendEmail(email,'Smart Restaurant AI | Management report',report);}
