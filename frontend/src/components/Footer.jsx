function Footer() {
  return (
    <footer className="bg-orange-600/95  text-white py-12 mt-20 rounded-t-2xl">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
          <h2 className="text-3xl font-black italic tracking-tighter">
            Mata<span className="text-gray-900">Fome</span>
          </h2>
          <p className="mt-2 text-orange-100 font-medium">
            O seu delivery favorito, pronto para qualquer fome.
          </p>
        </div>
        <div className="text-center md:text-right">
          <p className="text-sm font-bold opacity-90">
            &copy; {new Date().getFullYear()} MataFome Delivery.
          </p>
          <p className="text-xs mt-1 text-orange-200">
            Desenvolvido com React + Django REST
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer