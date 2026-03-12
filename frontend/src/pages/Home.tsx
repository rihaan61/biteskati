import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-5xl font-extrabold leading-tight">
              <span className="text-neon-green" style={{textShadow:'0 0 12px #00ff88'}}>BITES KATI ZONE</span>
              <br/>Delicious Kati Rolls & Street Food
            </h1>
            <p className="mt-6 text-gray-300">Freshly rolled, flame-grilled, and packed with flavor. Taste the streets of Kolkata with every bite.</p>
            <div className="mt-8 flex gap-4">
              <Link to="/menu" className="btn-primary">Order Now</Link>
              <a href="#story" className="px-4 py-2 rounded-md border border-gray-700 hover:border-neon-green transition">Our Story</a>
            </div>
          </div>
          <motion.div initial={{opacity:0, y:30}} whileInView={{opacity:1, y:0}} transition={{duration:0.6}}>
            <div className="card p-4">
              <img src="https://images.unsplash.com/photo-1615719413546-198b25453f55?q=80&w=1200" alt="Kati Roll" className="rounded-lg" loading="lazy"/>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-12" id="featured">
        <h2 className="text-2xl font-bold mb-6">Featured Dishes</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {["Chicken Kati Roll","Paneer Tikka Roll","Masala Fries"].map((t,i)=> (
            <div key={i} className="card p-4">
              <img className="rounded-md mb-3" loading="lazy" src={`https://picsum.photos/seed/kati${i}/600/400`} />
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">{t}</h3>
                  <p className="text-sm text-gray-400">Crispy, juicy, unforgettable.</p>
                </div>
                <Link to="/menu" className="btn-primary">Add</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-12" id="story">
        <h2 className="text-2xl font-bold mb-6">Our Story</h2>
        <div className="card p-6 text-gray-300">Started as a tiny kiosk, BITES KATI ZONE has grown into a local favorite by keeping it simple: great ingredients, bold flavors, and fast service.</div>
      </section>
    </div>
  )
}
