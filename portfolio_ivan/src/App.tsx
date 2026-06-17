// App.tsx

import "./App.css";

function App() {
  return (
    <>
      <header>
        <div className="logo">
          Portal <span>Vaquejada Nordeste</span>
        </div>

        <nav>
          <ul>
            <li><span>Início</span></li>
            <li><span>Eventos</span></li>
            <li><span>Galeria</span></li>
          </ul>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-content">
          <h1>O Portal da Vaquejada Nordestina</h1>
          <p>
            Notícias, eventos e resultados dos principais campeonatos
            de vaquejada do Nordeste.
          </p>
          <button className="btn">VER EVENTOS</button>
        </div>
      </section>

      <section className="sobre">
        <h2 className="titulo">Quem Somos</h2>
        <p>
          Somos um portal dedicado à cultura da vaquejada, com informações
          simples e diretas sobre o que acontece nas pistas.
        </p>
      </section>

      <section className="eventos">
        <h2 className="titulo">Próximos Eventos</h2>

        <div className="grid">
          <div className="card">
            <img
              src="http://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNWHKIY-SWIRZ933nrxBtCoJzKBHDHRcrZpw&s"
              alt="Evento"
            />

            <div className="card-info">
              <span>05 a 08 de Setembro</span>
              <h3>53ª Vaquejada de Surubim</h3>
              <p>Uma das maiores festas de vaquejada do Nordeste.</p>
            </div>
          </div>

          <div className="card">
            <img
              src="https://radiosampaio.com.br/wp-content/uploads/2026/01/Circuito-Nacional-BYD-de-Vaquejada.jpg"
              alt="Evento"
            />

            <div className="card-info">
              <span>12 a 14 de Outubro</span>
              <h3>Circuito Nacional BYD</h3>
              <p>Etapa importante para o ranking nacional.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="numeros">
        <div className="numero">
          <h3>150+</h3>
          <p>Eventos</p>
        </div>

        <div className="numero">
          <h3>20 Mil+</h3>
          <p>Fotos</p>
        </div>

        <div className="numero">
          <h3>5 Mil+</h3>
          <p>Competidores</p>
        </div>
      </section>

      <section className="noticias">
        <h2 className="titulo">Últimas Notícias</h2>

        <div className="noticia">
          <h3>Parque Acauã confirma edição histórica para 2026</h3>
          <p>A expectativa é grande para mais uma temporada de sucesso.</p>
        </div>

        <div className="noticia">
          <h3>Ranking estadual ganha nova liderança</h3>
          <p>A disputa segue aberta até o fim da temporada.</p>
        </div>
      </section>

      <section className="galeria">
        <h2 className="titulo">Galeria</h2>

        <div className="galeria-grid">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaxjGKmPpxBiTy0W1wwE_dJeM0_fXxg3H0KA&s"
            alt="Galeria"
          />

          <img
            src="https://www.abqm.com.br/source/files/originals/qui_7353_0.760726001678998599_0.747816001678998633.jpg"
            alt="Galeria"
          />
        </div>
      </section>

      <footer>
        <h2>Portal Vaquejada Nordeste</h2>
        <p>Feito para quem vive a tradição da vaquejada nordestina.</p>
      </footer>
    </>
  );
}

export default App;