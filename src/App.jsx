function App() {
 const products = [
  {
    name: "Agarbatti",
    image: "/agarbatti.jpg",
  },
  {
    name: "God Idols",
    image: "/god-idols.jpg",
  },
  {
    name: "Pooja Thali",
    image: "/pooja-thali.jpg",
  },
  {
    name: "Festival Kits",
    image: "/festival-kit.jpg",
  },
];

  return (
    <div className="bg-[#2d0b0b] text-white min-h-screen">

      {/* NAVBAR */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#2d0b0b]/90 backdrop-blur-md border-b border-yellow-500/20">
        <nav className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-yellow-400">
              🛕 Divine Pooja Store
            </h1>

            <p className="text-sm text-yellow-200">
              Everything For Your Divine Rituals
            </p>
          </div>

          <div className="hidden md:flex gap-8 text-yellow-100">
            <a href="#about" className="hover:text-yellow-400">
              About
            </a>

            <a href="#products" className="hover:text-yellow-400">
              Products
            </a>

            <a href="#contact" className="hover:text-yellow-400">
              Contact
            </a>
          </div>

          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noreferrer"
            className="bg-yellow-500 hover:bg-yellow-400 text-black px-6 py-3 rounded-full font-bold"
          >
            Order Now
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section className="min-h-screen flex items-center pt-40 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          <div>
            <span className="border border-yellow-500 px-4 py-2 rounded-full text-yellow-300">
              Premium Pooja Essentials
            </span>

            <h2 className="text-5xl md:text-7xl font-bold leading-tight mt-8">
              Everything for Your
              <span className="text-yellow-400 block">
                Divine Rituals
              </span>
            </h2>

            <p className="text-yellow-100 mt-8 text-lg leading-8">
              Premium pooja items, samagri, flowers,
              idols, kumkum, diyas and festival
              essentials delivered to your doorstep.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <a
                href="#products"
                className="bg-yellow-500 hover:bg-yellow-400 text-black px-8 py-4 rounded-full font-bold"
              >
                View Products
              </a>

              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                className="border border-yellow-500 hover:bg-yellow-500 hover:text-black px-8 py-4 rounded-full font-bold text-yellow-300"
              >
                WhatsApp Order
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute w-[400px] h-[400px] bg-yellow-500/20 blur-[140px] rounded-full"></div>

            <img
              src="/pooja-hero.png"
              alt="Temple"
              className="relative z-10 rounded-[40px] shadow-2xl border border-yellow-500/20"
            />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="max-w-7xl mx-auto py-24 px-6"
      >
        <div className="text-center mb-16">
          <p className="text-yellow-400 uppercase tracking-[4px]">
            About Us
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Your Trusted Pooja Store
          </h2>
        </div>

        <div className="bg-[#3a1212] border border-yellow-500/20 rounded-[35px] p-10 text-center">
          <p className="text-yellow-100 text-lg leading-8 max-w-4xl mx-auto">
            Divine Pooja Store provides premium pooja
            samagri, idols, flowers, diyas, kumkum,
            coconuts and festival essentials with
            quality and devotion. We ensure all your
            spiritual needs are fulfilled in one place.
          </p>
        </div>
      </section>

      {/* PRODUCTS */}
      <section
        id="products"
        className="max-w-7xl mx-auto py-24 px-6"
      >
        <div className="text-center mb-16">
          <p className="text-yellow-400 uppercase tracking-[4px]">
            Featured Products
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Popular Pooja Essentials
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-[#3a1212] border border-yellow-500/20 rounded-[35px] overflow-hidden hover:border-yellow-400 transition hover:-translate-y-2"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-[250px] object-cover"
              />

              <div className="p-6 text-center">
                <h3 className="text-2xl font-bold text-yellow-300">
                  {product.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>
      {/* FESTIVAL SPECIALS */}
<section className="max-w-7xl mx-auto py-24 px-6">
  <div className="text-center mb-16">
    <p className="text-yellow-400 uppercase tracking-[4px]">
      Festival Specials
    </p>

    <h2 className="text-5xl font-bold mt-4">
      Special Pooja Kits
    </h2>
  </div>

  <div className="grid md:grid-cols-3 gap-8">

    <div className="bg-[#3a1212] border border-yellow-500/20 rounded-[35px] p-8 text-center hover:border-yellow-400 transition">
      <h3 className="text-3xl font-bold text-yellow-300">
        Ganesh Festival Kit
      </h3>

      <p className="text-yellow-100 mt-4 leading-7">
        Complete pooja essentials for
        Ganesh Chaturthi celebrations.
      </p>
    </div>

    <div className="bg-[#3a1212] border border-yellow-500/20 rounded-[35px] p-8 text-center hover:border-yellow-400 transition">
      <h3 className="text-3xl font-bold text-yellow-300">
        Diwali Pooja Kit
      </h3>

      <p className="text-yellow-100 mt-4 leading-7">
        Diyas, oils, incense sticks
        and festival essentials.
      </p>
    </div>

    <div className="bg-[#3a1212] border border-yellow-500/20 rounded-[35px] p-8 text-center hover:border-yellow-400 transition">
      <h3 className="text-3xl font-bold text-yellow-300">
        Lakshmi Pooja Kit
      </h3>

      <p className="text-yellow-100 mt-4 leading-7">
        Premium pooja items for
        wealth and prosperity rituals.
      </p>
    </div>
  </div>
</section>

{/* WHY CHOOSE US */}
<section className="max-w-7xl mx-auto py-24 px-6">
  <div className="text-center mb-16">
    <p className="text-yellow-400 uppercase tracking-[4px]">
      Why Choose Us
    </p>

    <h2 className="text-5xl font-bold mt-4">
      Trusted By Devotees
    </h2>
  </div>

  <div className="grid md:grid-cols-3 gap-8">

    <div className="bg-[#3a1212] rounded-[35px] p-8 text-center">
      <h3 className="text-2xl font-bold text-yellow-300">
        Premium Quality
      </h3>

      <p className="text-yellow-100 mt-4">
        Fresh flowers, pure samagri
        and premium pooja items.
      </p>
    </div>

    <div className="bg-[#3a1212] rounded-[35px] p-8 text-center">
      <h3 className="text-2xl font-bold text-yellow-300">
        Fast Delivery
      </h3>

      <p className="text-yellow-100 mt-4">
        Get pooja essentials delivered
        quickly to your home.
      </p>
    </div>

    <div className="bg-[#3a1212] rounded-[35px] p-8 text-center">
      <h3 className="text-2xl font-bold text-yellow-300">
        Festival Ready
      </h3>

      <p className="text-yellow-100 mt-4">
        Complete festival kits for
        all special occasions.
      </p>
    </div>
  </div>
</section>

{/* TESTIMONIALS */}
<section className="max-w-7xl mx-auto py-24 px-6">
  <div className="text-center mb-16">
    <p className="text-yellow-400 uppercase tracking-[4px]">
      Testimonials
    </p>

    <h2 className="text-5xl font-bold mt-4">
      What Devotees Say
    </h2>
  </div>

  <div className="grid md:grid-cols-3 gap-8">

    <div className="bg-[#3a1212] rounded-[35px] p-8">
      <p className="text-yellow-100 leading-7">
        “Best pooja store! Everything
        needed for festivals is available.”
      </p>

      <h4 className="mt-6 font-bold text-yellow-300">
        – Priya Sharma
      </h4>
    </div>

    <div className="bg-[#3a1212] rounded-[35px] p-8">
      <p className="text-yellow-100 leading-7">
        “Very premium quality pooja
        samagri and quick delivery.”
      </p>

      <h4 className="mt-6 font-bold text-yellow-300">
        – Rajesh Kumar
      </h4>
    </div>

    <div className="bg-[#3a1212] rounded-[35px] p-8">
      <p className="text-yellow-100 leading-7">
        “Loved the festival kits.
        Everything was perfectly packed.”
      </p>

      <h4 className="mt-6 font-bold text-yellow-300">
        – Lakshmi Devi
      </h4>
    </div>
  </div>
</section>

{/* CTA */}
<section className="max-w-6xl mx-auto px-6 py-24">
  <div className="bg-yellow-500 rounded-[40px] p-12 text-center text-black">

    <h2 className="text-4xl md:text-6xl font-bold">
      Ready To Order Pooja Items?
    </h2>

    <p className="mt-4 text-lg">
      Order premium pooja essentials
      directly on WhatsApp.
    </p>

    <a
      href="https://wa.me/917396959547"
      target="_blank"
      rel="noreferrer"
      className="inline-block mt-8 bg-[#2d0b0b] text-yellow-400 px-8 py-4 rounded-2xl font-bold hover:scale-105 transition"
    >
      Order on WhatsApp
    </a>
  </div>
</section>

{/* CONTACT */}
<section
  id="contact"
  className="max-w-7xl mx-auto py-20 px-6 text-center border-t border-yellow-500/20"
>
  <h2 className="text-4xl font-bold text-yellow-400">
    Divine Pooja Store
  </h2>

  <p className="text-yellow-100 mt-4">
    Hyderabad, Telangana
  </p>

  <p className="text-yellow-100 mt-2">
    +91 98765 43210
  </p>

  <p className="text-yellow-100 mt-2">
    divinepoojastore@gmail.com
  </p>
</section>
    </div>
  );
}

export default App;