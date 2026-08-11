const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = 'https://fdrocljrvdqkgsorxqvg.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZkcm9jbGpydmRxa2dzb3J4cXZnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODYwMzkyNjQsImV4cCI6MjEwMTYxNTI2NH0.MoXV1Z7_Zc8Q5e-CWWQNoodvDwTl5teglN5GnxgBeeo'
const supabase = createClient(supabaseUrl, supabaseKey)

async function test() {
  const { data: companies, error: compErr } = await supabase.from('companies').select('id').limit(1)
  if (compErr || !companies.length) {
    console.error('Failed to get company:', compErr)
    return
  }
  const companyId = companies[0].id

  const client = {
    id: "00000000-0000-0000-0000-000000000001",
    company_id: companyId,
    name: 'Test Client',
    email: null,
    phone: null,
    address: null,
    city: null,
    country: 'Sénégal',
    notes: null,
    total_invoiced: 0,
    total_paid: 0
  }

  const { data, error } = await supabase.from('clients').insert(client)
  console.log('Insert error:', error)
  console.log('Insert data:', data)
}

test()
