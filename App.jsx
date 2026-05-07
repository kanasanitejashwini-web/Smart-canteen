
import React from 'react'

export default function App() {
  const menu = [
    {
      category: 'Tiffin',
      items: [
        { name: 'Idli', price: 30 },
        { name: 'Masala Dosa', price: 60 },
        { name: 'Vada', price: 25 },
      ],
    },
    {
      category: 'Meals',
      items: [
        { name: 'Veg Meals', price: 90 },
        { name: 'Chicken Meals', price: 140 },
        { name: 'Fried Rice', price: 100 },
      ],
    },
    {
      category: 'Snacks',
      items: [
        { name: 'Veg Sandwich', price: 50 },
        { name: 'Samosa', price: 20 },
        { name: 'Puffs', price: 25 },
      ],
    },
    {
      category: 'Beverages',
      items: [
        { name: 'Tea', price: 15 },
        { name: 'Coffee', price: 20 },
        { name: 'Cold Coffee', price: 45 },
      ],
    },
  ]

  const [cart, setCart] = React.useState([])
  const [orderPlaced, setOrderPlaced] = React.useState(false)
  const [status, setStatus] = React.useState('Preparing')

  const addToCart = (item) => {
    setCart([...cart, item])
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0)

  const placeOrder = () => {
    setOrderPlaced(true)

    setTimeout(() => {
      setStatus('Ready for Pickup')
    }, 5000)

    setTimeout(() => {
      setStatus('Completed')
    }, 10000)
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="bg-orange-500 text-white rounded-3xl p-6 shadow-xl mb-6">
          <h1 className="text-4xl font-bold">Smart Canteen</h1>
          <p className="mt-2 text-lg">Scan • Order • Pay • Track</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            {menu.map((section, index) => (
              <div key={index} className="bg-white rounded-2xl p-5 shadow-md">
                <h2 className="text-2xl font-bold mb-4 text-orange-600">
                  {section.category}
                </h2>

                <div className="grid sm:grid-cols-2 gap-4">
                  {section.items.map((item, i) => (
                    <div
                      key={i}
                      className="border rounded-2xl p-4 flex justify-between items-center hover:shadow-lg transition"
                    >
                      <div>
                        <h3 className="font-semibold text-lg">{item.name}</h3>
                        <p className="text-gray-600">₹{item.price}</p>
                      </div>

                      <button
                        onClick={() => addToCart(item)}
                        className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-xl"
                      >
                        Add
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-md h-fit sticky top-4">
            <h2 className="text-2xl font-bold mb-4">Your Cart</h2>

            {cart.length === 0 ? (
              <p className="text-gray-500">No items added yet.</p>
            ) : (
              <div className="space-y-3">
                {cart.map((item, index) => (
                  <div key={index} className="flex justify-between border-b pb-2">
                    <span>{item.name}</span>
                    <span>₹{item.price}</span>
                  </div>
                ))}

                <div className="flex justify-between font-bold text-lg pt-4">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>

                {!orderPlaced ? (
                  <button
                    onClick={placeOrder}
                    className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl text-lg font-semibold"
                  >
                    Proceed to Payment
                  </button>
                ) : (
                  <div className="mt-4">
                    <div className="bg-green-100 text-green-700 p-3 rounded-xl mb-3">
                      Payment Successful ✅
                    </div>

                    <div className="bg-orange-100 text-orange-700 p-4 rounded-xl">
                      <h3 className="font-bold text-lg mb-2">Order Tracking</h3>

                      <p className="mb-2">Token Number: #104</p>

                      <div className="font-semibold text-xl">
                        Status: {status}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="mt-10 bg-white rounded-2xl p-6 shadow-md">
          <h2 className="text-2xl font-bold mb-4 text-orange-600">
            Admin Dashboard (Prototype)
          </h2>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-yellow-100 p-4 rounded-xl">
              <h3 className="font-bold text-lg">Preparing</h3>
              <p>5 Orders</p>
            </div>

            <div className="bg-green-100 p-4 rounded-xl">
              <h3 className="font-bold text-lg">Ready</h3>
              <p>3 Orders</p>
            </div>

            <div className="bg-blue-100 p-4 rounded-xl">
              <h3 className="font-bold text-lg">Completed</h3>
              <p>12 Orders</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}