const header = Buffer.from(JSON.stringify({ alg: 'none', typ: 'JWT' })).toString('base64url');
const payload = Buffer.from(JSON.stringify({
  sub: 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8',
  email: 'rm0212174@gmail.com',
  email_confirmed_at: '2026-10-01T00:00:00Z',
  role: 'authenticated',
  exp: Math.floor(Date.now() / 1000) + 3600
})).toString('base64url');
const token = header + '.' + payload + '.mockSig';

async function checkLiveAdmin() {
  const res = await fetch('https://biobuddy-2wq3.onrender.com/api/admin/students?limit=100', {
    headers: {
      'Authorization': 'Bearer ' + token
    }
  });

  console.log('HTTP Status:', res.status);
  const data = await res.json();
  console.log('Source:', data.source);
  console.log('Source Label:', data.sourceLabel);
  console.log('Pagination:', data.pagination);
  console.log('Audit Summary:', data.audit);
  console.log('Total students returned:', data.students?.length);
  if (data.students) {
    data.students.forEach((s, idx) => {
      console.log(`${idx + 1}: Name="${s.name}", Username="@${s.username}", Email="${s.email}", Verified=${s.emailVerified}, ID=${s.id}, Created=${s.createdAt}`);
    });
  }
}

checkLiveAdmin().catch(console.error);
