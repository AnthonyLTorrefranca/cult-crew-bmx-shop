import './App.css'
import Product_Card from './components/Product_Card'
import PrdctImg from './components/images/Product_images.jsx'

export default function App() {
  const component = [
    // handle bars
    { id:"alvx_hb", image: PrdctImg.alvx_hb, category: "HandleBars", title: "ALVX Handle Bars", price: "4,550"}, 
    { id:"sc_hb", image: PrdctImg.sc_hb, category: "HandleBars", title: "Scotty C Snafu Handle Bars", price: "5,550"},
    { id:"ck_v2", image: PrdctImg.ck_v2, category: "HandleBars", title: "Chad K Haro v2 Handle Bars", price: "3,950"},
    { id:"gr_hb", image: PrdctImg.gr_hb, category: "HandleBars", title: "Garrett R Fiend Handle Bars", price: "3,550"},
    { id:"ds_hb", image: PrdctImg.ds_hb, category: "HandleBars", title: "Devon S Kink Handle Bars", price: "3,980"},
    // stem
    { id:"bsd_stm", image: PrdctImg.bsd_stm, category: "Stem", title: "BSD stock stem", price: "2,980"},
    { id:"ck_stm", image: PrdctImg.ck_stm, category: "Stem", title: "Chad K Haro Stem", price: "3,580"},
    { id:"flybks", image: PrdctImg.flybks_stm, category: "Stem", title: "Flybikes stock stem", price: "2,980"},
    { id:"gr_stm", image: PrdctImg.gr_stm, category: "Stem", title: "Garret R Signature Stem", price: "2,980"},
    { id:"clt_stm", image: PrdctImg.clt_stm, category: "Stem", title: "Cult stock Stem", price: "2,980"},
    // frame
    { id:"alvx_frm", image: PrdctImg.alvx_frm, category: "Frame", title: "Frame", price: "18,980"},
    { id:"ck_frm", image: PrdctImg.ck_frm, category: "Frame", title: "Frame", price: "19,980"},
    { id:"ds_frm", image: PrdctImg.ds_frm, category: "Frame", title: "Frame", price: "16,980"},
    { id:"gr_frm", image: PrdctImg.gr_frm, category: "Frame", title: "Frame", price: "16,980"},
    { id:"ks_frm", image: PrdctImg.ks_frm, category: "Frame", title: "Frame", price: "16,980"},
  ]
  return (
    <>
      <h1>Welcome to Cult Crew Bmx Shop!</h1>
      <div className="Product_Container">
        {component.map((item) =>(
          <Product_Card 
          image={item.image}
          key={item.id}
          id={item.id}
          category={item.category}
          title={item.title}
          price={item.price}
          />
        ))}
      </div>
    </>
  )
}