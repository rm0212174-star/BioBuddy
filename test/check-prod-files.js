async function checkProd() {
  const htmlRes = await fetch('https://biobuddy-2wq3.onrender.com/?nocache=' + Date.now());
  const html = await htmlRes.text();
  console.log('Production HTML length:', html.length);
  console.log('Contains theme-engine.js:', html.includes('theme-engine.js'));
  console.log('Contains theme.css:', html.includes('theme.css'));
  console.log('Theme buttons:', html.match(/data-set-theme="[^"]+"/g));
  
  const cssRes = await fetch('https://biobuddy-2wq3.onrender.com/css/theme.css?nocache=' + Date.now());
  const themeCss = await cssRes.text();
  console.log('theme.css status:', cssRes.status, 'length:', themeCss.length);

  const styleRes = await fetch('https://biobuddy-2wq3.onrender.com/css/style.css?nocache=' + Date.now());
  const styleText = await styleRes.text();
  console.log('style.css status:', styleRes.status, 'length:', styleText.length);
  console.log('Contains nav-badge-teal:', styleText.includes('nav-badge-teal'));
}

checkProd().catch(console.error);
