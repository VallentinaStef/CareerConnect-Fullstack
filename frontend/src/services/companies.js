const URL='https://jsonplaceholder.typicode.com/users';
export async function getCompanies(simulateError=false){if(simulateError)throw new Error('Simulasi error: data perusahaan gagal dimuat.');const r=await fetch(URL);if(!r.ok)throw new Error(`HTTP ${r.status}: gagal mengambil data`);return r.json();}
