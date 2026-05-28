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
   <div className="bg-[#2d0b0b] text-white min-h-screen overflow-hidden relative">

  <div className="fixed top-0 left-0 w-[500px] h-[500px] bg-yellow-500/10 blur-[180px] rounded-full"></div>

  <div className="fixed bottom-0 right-0 w-[500px] h-[500px] bg-orange-500/10 blur-[180px] rounded-full"></div>
      {/* NAVBAR */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#2d0b0b]/70 shadow-[0_10px_40px_rgba(0,0,0,0.3)] backdrop-blur-md border-b border-yellow-500/20">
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
      <section className="min-h-screen flex items-center pt-32 pb-20 px-6">
        <div>
  <span className="border border-yellow-500 px-5 py-2 rounded-full text-yellow-300 bg-yellow-500/10">
    🪔 Trusted By Devotees Across Hyderabad
  </span>

  <h2 className="text-5xl md:text-7xl max-w-3xl font-bold leading-tight mt-8">
    Sacred Items For
    <span className="block bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent">
      Divine Rituals
    </span>
  </h2>

  <p className="text-yellow-100 mt-8 text-xl leading-9 max-w-2xl">
    Premium pooja samagri, idols, flowers,
    diyas, kumkum and festival essentials
    delivered to your doorstep with devotion.
  </p>

  <div className="flex flex-wrap gap-5 mt-10">

    <a
      href="#products"
      className="bg-gradient-to-r from-yellow-400 to-yellow-600 hover:scale-105 transition text-black px-8 py-4 rounded-full font-bold shadow-xl"
    >
      Explore Products
    </a>

    <a
      href="https://wa.me/917396959547"
      target="_blank"
      rel="noreferrer"
      className="border border-yellow-500 hover:bg-yellow-500 hover:text-black transition px-8 py-4 rounded-full font-bold text-yellow-300"
    >
      WhatsApp Order
    </a>

  </div>
</div>
<div className="relative hidden md:flex justify-center">

  <div className="absolute w-[450px] h-[450px] bg-yellow-500/20 blur-[120px] rounded-full"></div>

  <img
    src="/pooja-hero.png"
    alt="Temple"
    className="relative z-10 w-[470px] rounded-[40px] border border-yellow-500/20 shadow-[0_0_60px_rgba(234,179,8,0.25)] hover:scale-105 transition duration-500"
  />

</div>
      </section>
<section className="max-w-7xl mx-auto px-6 py-16">
  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

    <div className="bg-[#3a1212]/80 border border-yellow-500/20 rounded-[30px] p-8 text-center backdrop-blur-sm">
      <h3 className="text-4xl font-bold text-yellow-400">
        5000+
      </h3>
      <p className="text-yellow-100 mt-2">
        Happy Devotees
      </p>
    </div>

    <div className="bg-[#3a1212]/80 border border-yellow-500/20 rounded-[30px] p-8 text-center backdrop-blur-sm">
      <h3 className="text-4xl font-bold text-yellow-400">
        100+
      </h3>
      <p className="text-yellow-100 mt-2">
        Pooja Products
      </p>
    </div>

    <div className="bg-[#3a1212]/80 border border-yellow-500/20 rounded-[30px] p-8 text-center backdrop-blur-sm">
      <h3 className="text-4xl font-bold text-yellow-400">
        24/7
      </h3>
      <p className="text-yellow-100 mt-2">
        WhatsApp Orders
      </p>
    </div>

    <div className="bg-[#3a1212]/80 border border-yellow-500/20 rounded-[30px] p-8 text-center backdrop-blur-sm">
      <h3 className="text-4xl font-bold text-yellow-400">
        100%
      </h3>
      <p className="text-yellow-100 mt-2">
        Pure Samagri
      </p>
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
              className="bg-[#3a1212] border border-yellow-500/20 rounded-[35px] overflow-hidden hover:border-yellow-400 transition hover:-translate-y-4 hover:shadow-[0_0_40px_rgba(234,179,8,0.25)]"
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
      className="inline-block mt-8 bg-[#2d0b0b] text-yellow-400 px-8 py-4 rounded-2xl font-bold hover:shadow-[0_0_30px_rgba(234,179,8,0.4)]"
    >
      Order on WhatsApp
    </a>
  </div>
</section>

{/* CONTACT */}
<footer
  id="contact"
  className="border-t border-yellow-500/20 mt-24"
>
  <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-10">

    <div>
      <h2 className="text-3xl font-bold text-yellow-400">
        🛕 Divine Pooja Store
      </h2>

      <p className="text-yellow-100 mt-4 leading-7">
        Premium pooja samagri, diyas,
        idols, flowers and festival
        essentials delivered with devotion.
      </p>
    </div>

    <div>
      <h3 className="text-xl font-bold text-yellow-300 mb-4">
        Quick Links
      </h3>

      <div className="flex flex-col gap-3 text-yellow-100">
        <a href="#about">About</a>
        <a href="#products">Products</a>
        <a href="#contact">Contact</a>
      </div>
    </div>

    <div>
      <h3 className="text-xl font-bold text-yellow-300 mb-4">
        Contact
      </h3>

      <p className="text-yellow-100">
        📍 Hyderabad, Telangana
      </p>

      <p className="text-yellow-100 mt-2">
        📞 +91 7396959547
      </p>

      <p className="text-yellow-100 mt-2">
        ✉ divinepoojastore@gmail.com
      </p>
    </div>
  </div>

  <div className="border-t border-yellow-500/10 text-center py-6 text-yellow-200">
    © 2026 Divine Pooja Store. All Rights Reserved.
  </div>
</footer>
    </div>
  );
}

export default App;