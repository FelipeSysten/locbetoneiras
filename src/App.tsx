import React, { useState } from 'react';
import { Menu, X, Phone, Mail, MapPin, MessageCircle, Star, CheckCircle, Wrench, Clock, Shield, Users } from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const equipamentos = [
    {
      nome: "Betoneira",
      imagem: "https://blog.csferramentas.com.br/wp-content/uploads/2023/09/Rental-Max-ambientada-1024x819-1.jpg?auto=compress&cs=tinysrgb&w=400",
      descricao: "Betoneiras de alta qualidade para preparo de concreto"
    },
    {
      nome: "Compactador",
      imagem: "https://imageswscdn.wslojas.com.br/files/28939/MED_produto-compactador-de-solo-a-gasolina-ttr80zm-xp-toyama-7230.png?auto=compress&cs=tinysrgb&w=400",
      descricao: "Compactadores para solo e pavimentação"
    },
    {
      nome: "Andaimes",
      imagem: "https://http2.mlstatic.com/D_NQ_NP_829681-MLB83394054762_042025-O.webp?auto=compress&cs=tinysrgb&w=400",
      descricao: "Andaimes seguros para trabalhos em altura"
    },
    {
      nome: "Marteletes",
      imagem: "https://m.media-amazon.com/images/I/81SmE7oR40L._UF894,1000_QL80_.jpg?auto=compress&cs=tinysrgb&w=400",
      descricao: "Marteletes pneumáticos e elétricos"
    }
  ];

  const depoimentos = [
    {
      nome: "João Silva",
      empresa: "Construtora Silva & Filhos",
      texto: "Excelente atendimento e equipamentos sempre em perfeito estado. Recomendo!",
      rating: 5
    },
    {
      nome: "Maria Santos",
      empresa: "Engenharia Santos",
      texto: "Rapidez na entrega e preços justos. Parceria de confiança há mais de 2 anos.",
      rating: 5
    },
    {
      nome: "Carlos Oliveira",
      empresa: "Reformas CO",
      texto: "Suporte técnico excepcional e equipamentos que fazem a diferença na obra.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white shadow-lg z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <img 
                src="/LOCbETONEIRA LOGO amarela.png" 
                alt="LOCBetoneira" 
                className="h-12 w-auto"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling.style.display = 'block';
                }}
              />
              <div className="hidden text-2xl font-bold text-amber-500">
                LOC<span className="text-orange-500">Betoneira</span>
              </div>
            </div>

            {/* Desktop Menu */}
            <nav className="hidden md:flex space-x-8">
              <a href="#inicio" className="text-gray-700 hover:text-amber-500 font-medium transition-colors">Início</a>
              <a href="#equipamentos" className="text-gray-700 hover:text-amber-500 font-medium transition-colors">Equipamentos</a>
              <a href="#como-funciona" className="text-gray-700 hover:text-amber-500 font-medium transition-colors">Como Funciona</a>
              <a href="#contato" className="text-gray-700 hover:text-amber-500 font-medium transition-colors">Contato</a>
            </nav>

           {/* CTA Button */}
<div className="hidden md:block">
  <a
    href="https://wa.me/5573988891401?text=Olá,%20gostaria%20de%20solicitar%20um%20orçamento."
    target="_blank"
    rel="noopener noreferrer"
  >
    <button className="bg-gradient-to-r from-amber-400 to-orange-500 text-white px-6 py-2 rounded-full font-semibold hover:from-amber-500 hover:to-orange-600 transition-all duration-300 shadow-lg">
      Solicitar Orçamento
    </button>
  </a>
</div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 hover:text-amber-500"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden bg-white border-t">
              <div className="px-2 pt-2 pb-3 space-y-1">
                <a href="#inicio" className="block px-3 py-2 text-gray-700 hover:text-amber-500">Início</a>
                <a href="#equipamentos" className="block px-3 py-2 text-gray-700 hover:text-amber-500">Equipamentos</a>
                <a href="#como-funciona" className="block px-3 py-2 text-gray-700 hover:text-amber-500">Como Funciona</a>
                <a href="#contato" className="block px-3 py-2 text-gray-700 hover:text-amber-500">Contato</a>
                <button className="w-full mt-2 bg-gradient-to-r from-amber-400 to-orange-500 text-white px-6 py-2 rounded-full font-semibold">
                  Solicitar Orçamento
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="pt-16 min-h-screen flex items-center relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://locacaoequipamentosgoiania.com.br/wp-content/uploads/2023/12/394264528_6380914888681013_7322522931472164552_n-e1701886957902.jpg?auto=compress&cs=tinysrgb&w=1600')"
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Alugue equipamentos de construção com 
              <span className="text-amber-400"> rapidez</span> e 
              <span className="text-orange-400"> segurança</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200">
              Praticidade, economia e confiabilidade para sua obra. 
              Equipamentos revisados e suporte especializado.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
               <a
    href="https://wa.me/5573988891401?text=Olá,%20gostaria%20de%20solicitar%20um%20orçamento."
    target="_blank"
    rel="noopener noreferrer"
  >
              <button className="bg-gradient-to-r from-amber-400 to-orange-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-amber-500 hover:to-orange-600 transition-all duration-300 shadow-xl transform hover:scale-105">
                Solicitar Orçamento
              </button></a>
              <a href="#equipamentos" >
              <button className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-gray-900 transition-all duration-300">
                Ver Equipamentos
              </button></a>
            </div>
          </div>
        </div>
      </section>

      {/* Equipamentos Section */}
      <section id="equipamentos" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Nossos <span className="text-amber-500">Equipamentos</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Equipamentos de alta qualidade, sempre revisados e prontos para uso em sua obra
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {equipamentos.map((equipamento, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="h-48 bg-gray-200 overflow-hidden">
                  <img 
                    src={equipamento.imagem} 
                    alt={equipamento.nome}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{equipamento.nome}</h3>
                  <p className="text-gray-600 mb-4">{equipamento.descricao}</p>
                    <a
    href="https://wa.me/5573988891401?text=Olá,%20gostaria%20de%20solicitar%20um%20orçamento."
    target="_blank"
    rel="noopener noreferrer"
  >
                  <button className="w-full bg-gradient-to-r from-amber-400 to-orange-500 text-white py-2 rounded-full font-semibold hover:from-amber-500 hover:to-orange-600 transition-all duration-300">
                    Saiba Mais
                  </button> </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Como Funciona Section */}
      <section id="como-funciona" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Como <span className="text-orange-500">Funciona</span>
            </h2>
            <p className="text-xl text-gray-600">
              Processo simples e rápido em apenas 3 passos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Escolha o Equipamento</h3>
              <p className="text-gray-600">
                Navegue por nosso catálogo e selecione o equipamento ideal para sua obra
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Solicite Orçamento</h3>
              <p className="text-gray-600">
                Entre em contato conosco e receba um orçamento personalizado rapidamente
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Receba e Use</h3>
              <p className="text-gray-600">
                Entregamos rapidamente em sua obra e você pode começar a usar imediatamente
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefícios Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Por que escolher a <span className="text-amber-500">LOCBetoneira</span>?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Economia</h3>
              <p className="text-gray-600">Preços competitivos e sem custos de manutenção</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Agilidade</h3>
              <p className="text-gray-600">Entrega rápida e processo simplificado</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Equipamentos Revisados</h3>
              <p className="text-gray-600">Todos os equipamentos passam por revisão técnica</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Suporte Especializado</h3>
              <p className="text-gray-600">Equipe técnica qualificada para te ajudar</p>
            </div>
          </div>
        </div>
      </section>

      {/* Depoimentos Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              O que nossos <span className="text-orange-500">clientes</span> dizem
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {depoimentos.map((depoimento, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-8 shadow-lg">
                <div className="flex mb-4">
                  {[...Array(depoimento.rating)].map((_, i) => (
                    <Star key={i} className="text-amber-400 fill-current" size={20} />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{depoimento.texto}"</p>
                <div>
                  <p className="font-bold text-gray-900">{depoimento.nome}</p>
                  <p className="text-gray-600">{depoimento.empresa}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final Section */}
      <section className="py-20 bg-gradient-to-r from-amber-400 to-orange-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Facilite sua obra com a LOCBetoneira
          </h2>
          <p className="text-xl text-white mb-8 max-w-3xl mx-auto">
            Peça seu orçamento agora mesmo e tenha os melhores equipamentos na sua obra!
          </p>
            <a
    href="https://wa.me/5573988891401?text=Olá,%20gostaria%20de%20solicitar%20um%20orçamento."
    target="_blank"
    rel="noopener noreferrer"
  >
          <button className="bg-white text-orange-500 px-12 py-4 rounded-full font-bold text-xl hover:bg-gray-100 transition-all duration-300 shadow-xl transform hover:scale-105">
            Solicitar Orçamento
          </button></a>
        </div>
      </section>

      {/* Contato Section */}
      <section id="contato" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Entre em <span className="text-amber-500">Contato</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Formulário */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Solicite seu Orçamento</h3>
              <form className="space-y-6">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Nome Completo</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                    placeholder="Seu nome completo"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Telefone</label>
                  <input 
                    type="tel" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                    placeholder="(00) 00000-0000"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Mensagem</label>
                  <textarea 
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                    placeholder="Descreva os equipamentos que precisa e o período de locação"
                  ></textarea>
                </div>
                <button className="w-full bg-gradient-to-r from-amber-400 to-orange-500 text-white py-3 rounded-lg font-bold hover:from-amber-500 hover:to-orange-600 transition-all duration-300">
                  Enviar Solicitação
                </button>
              </form>
            </div>

            {/* Informações de Contato */}
            <div className="space-y-8">
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Informações de Contato</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <Phone className="text-amber-500 mr-4" size={24} />
                    <div>
                      <p className="font-semibold text-gray-900">(73)  98889-1401</p>
                      <p className="text-gray-600">Ligue ou mande WhatsApp</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Mail className="text-amber-500 mr-4" size={24} />
                    <div>
                      <p className="font-semibold text-gray-900">locbetoneiras@gmail.com</p>
                      <p className="text-gray-600">Resposta em até 2 horas</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="text-amber-500 mr-4" size={24} />
                    <div>
                      <p className="font-semibold text-gray-900">Itabuna - BA</p>
                      <p className="text-gray-600">Atendemos toda a região</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl shadow-lg p-8 text-white text-center">
                <MessageCircle size={48} className="mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">WhatsApp Direto</h3>
                <p className="mb-4">Fale conosco agora mesmo!</p>
                  <a
    href="https://wa.me/5573988891401?text=Olá,%20gostaria%20de%20solicitar%20um%20orçamento."
    target="_blank"
    rel="noopener noreferrer"
  >
                <button className="bg-white text-orange-500 px-6 py-3 rounded-full font-bold hover:bg-gray-100 transition-all duration-300">
                  Chamar no WhatsApp
                </button></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <img 
                  src="/LOCbETONEIRA LOGO amarela.png" 
                  alt="LOCBetoneira" 
                  className="h-10 w-auto mr-2"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextElementSibling.style.display = 'block';
                  }}
                />
                <div className="hidden text-xl font-bold text-amber-400">
                  LOC<span className="text-orange-400">Betoneira</span>
                </div>
              </div>
              <p className="text-gray-400">
                Locação de equipamentos para construção civil com qualidade e confiabilidade.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">Links Rápidos</h4>
              <ul className="space-y-2">
                <li><a href="#inicio" className="text-gray-400 hover:text-amber-400 transition-colors">Início</a></li>
                <li><a href="#equipamentos" className="text-gray-400 hover:text-amber-400 transition-colors">Equipamentos</a></li>
                <li><a href="#como-funciona" className="text-gray-400 hover:text-amber-400 transition-colors">Como Funciona</a></li>
                <li><a href="#contato" className="text-gray-400 hover:text-amber-400 transition-colors">Contato</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">Contato</h4>
              <div className="space-y-2">
                <p className="text-gray-400 flex items-center">
                  <Phone size={16} className="mr-2" />
                  (73)  98889-1401
                </p>
                <p className="text-gray-400 flex items-center">
                  <Mail size={16} className="mr-2" />
                  locbetoneiras@gmail.com
                </p>
                <p className="text-gray-400 flex items-center">
                  <MapPin size={16} className="mr-2" />
                  Itabuna - BA
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">Redes Sociais</h4>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors">
                  <span className="text-white font-bold">f</span>
                </a>
                <a href="https://www.instagram.com/locbetoneiras/" className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors">
                  <span className="text-white font-bold">@</span>
                </a>
                <a href="#" className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors">
                  <MessageCircle size={20} className="text-white" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-400">
              © 2025 LOCBetoneira - Locação de Equipamentos. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition-all duration-300 transform hover:scale-110">
          <MessageCircle className="text-white" size={28} />
        </button>
      </div>
    </div>
  );
}

export default App;