import './App.css'
import Product_Card from './components/Product_Card'
import Components from './components/images/Components.jsx'

export default function App() {
  const inventory =[
    // handle bards
    { id:"alvx_hb", category: "hdnlbrs", title: "ALVX Handle Bars", price: "4,550", image: Components.Alvx_hb},
    // { id:"ds_hb", category: "hdnlbrs", title: "Devon SmillieHandle Bars", price: "4,550", image: "../public/images/HB/DS_HB.jpg"},
    // { id:"alvx_hb", category: "hdnlbrs", title: "ALVX Handle Bars", price: "4,550", image: "../public/images/HB/ALVX_HB.jpg"},
    // { id:"ds_hb", category: "hdnlbrs", title: "Devon SmillieHandle Bars", price: "4,550", image: "../public/images/HB/DS_HB.jpg"},
    // { id:"ds_hb", category: "hdnlbrs", title: "Devon SmillieHandle Bars", price: "4,550", image: "../public/images/HB/DS_HB.jpg"},
    // stem
    ]
  return (
    <>
      <h1>Welcome to Cult Crew Bmx Shop!</h1>
      <div className="Product_Container">
        {inventory.map((part) => (
        <Product_Card 
            image={part.image}
            key={part.id}
            category={part.category}
            title={part.title}
            price={part.price}
          />
        ))}        
      </div>
    </>
  )
}