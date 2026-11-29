const url = 'https://ydcksomyjcgpkytgafzn.supabase.co';
const key = 'sb_publishable_NSsaX1humVq9SMIaaAsfQA_bWK7tLQi';

async function getOpenApi() {
  try {
    const res = await fetch(`${url}/rest/v1/`, {
      headers: { apikey: key }
    });
    console.log('OpenAPI Status:', res.status);
    const spec = await res.json();
    console.log('Definitions:', Object.keys(spec.definitions || {}));
    console.log('Paths:', Object.keys(spec.paths || {}));
  } catch (e) {
    console.error('Error fetching OpenAPI:', e.message);
  }
}

getOpenApi();
