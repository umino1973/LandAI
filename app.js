async function createOrder() {
  const service = document.getElementById('service').value
  const address = document.getElementById('address').value

  const { data, error } = await supabaseClient
    .from('orders')
    .insert([{
      user_id: "TEST_USER",
      service_type: service,
      pickup_address: address,
      status: "received"
    }])

  alert("Ordine creato!")

  loadOrders()
}

async function loadOrders() {
  const { data } = await supabaseClient
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false })

  const container = document.getElementById('orders')
  container.innerHTML = ""

  data.forEach(o => {
    const div = document.createElement('div')
    div.className = "card"
    div.innerHTML = `
      <b>${o.service_type}</b><br/>
      📍 ${o.pickup_address}<br/>
      📦 Stato: ${o.status}
    `
    container.appendChild(div)
  })
}

loadOrders()
