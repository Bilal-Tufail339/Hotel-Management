import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import Card from './Components/Card'
import Footer from './Components/Footer'
import './App.css'

function App() {
  const chickenItems = [
    "Chicken Karahi – Rs 1,200 (half)",
    "Chicken Biryani – Rs 350 (single plate)",
    "Chicken Tikka – Rs 300 (per piece)",
    "Chicken Handi – Rs 1,100 (half)",
    "Chicken Chowmein – Rs 450"
  ]

  const beefItems = [
    "Beef Nihari – Rs 300 (single plate)",
    "Beef Seekh Kabab – Rs 300 (per skewer)",
    "Beef Pulao – Rs 370 (half kg)",
    "Mongolian Beef (Chinese style) – Rs 1,600",
   
  ]

  const saladItems = [
    "Russian Salad – Rs 350",
    "Fresh Green Salad – Rs 150",
    "Chicken Macaroni Salad – Rs 400",
    "Coleslaw – Rs 100",
    "Fruit Chaat – Rs 250"
  ]

  const sabziItems = [
    "Palak Paneer – Rs 450",
    "Aloo Matar – Rs 350",
    "Mix Sabzi – Rs 400",
    "Bhindi Masala – Rs 380",
    "Daal Fry – Rs 300"
  ]

  const rotiItems = [
    "Tandoori Roti – Rs 20",
    "Roghni Naan – Rs 60",
    "Garlic Naan – Rs 80",
    "Cheese Naan – Rs 150",
    "Plain Paratha – Rs 50"
  ]

  const drinksItems = [
    "Mineral Water (small) – Rs 60",
    "Cold Drink (500ml) – Rs 100",
    "Fresh Lime – Rs 120",
    "Mango Shake – Rs 200",
    "Tea (Chai) – Rs 80"
  ]

  return (
    <>
      <Navbar />
      <div className='cards'>
        <Card title=" Chicken Items" items={chickenItems} />
        <Card title=" Beef Items" items={beefItems} />
        <Card title=" Salad" items={saladItems} />
        <Card title=" Sabzi (Vegetables)" items={sabziItems} />
        <Card title=" Roti / Naan" items={rotiItems} />
        <Card title=" Drinks" items={drinksItems} />
      </div>
      <Hero />
      {/* <Footer/> */}
    </>
  )
}

export default App
