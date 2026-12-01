import ButtonApp from "./components/ButtonApp";
import CardUserApp from "./components/CardUserApp";
import CounterApp from "./components/CounterApp";
import usuarios from "./data/users.json";
const App = () => {
  //Código de javascript
  const message = "Hola Estudiantes avanzados";
  console.log(usuarios);
  return (
    <>
      <div>
        <h1>{message}</h1>
        <p
          style={{
            fontFamily: "Arial",
            textAlign: "left",
            padding: "5px 10px",
          }}
        >
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis
          doloremque iusto dolores soluta obcaecati quod a voluptatum? Inventore
          qui ut dolore sequi laborum sunt culpa, suscipit repellendus beatae.
          Repellat eum quo quisquam illo deleniti quidem mollitia pariatur
          commodi. Quam itaque voluptate eius deserunt obcaecati tempore
          similique, non ut maxime quis?
        </p>
      </div>
      <div>
        <CounterApp />
      </div>
      <div
        style={{
          display: "flex",
          gap: "10px",
          justifyContent: "center",
          marginTop: "10px",
        }}
      >
        <ButtonApp
          texto="Google Page"
          estilo="btn-google"
          enlace="https://google.com"
        />
        <ButtonApp
          texto="Ir a Rolling"
          estilo="btn-rolling"
          enlace="https://web.rollingcodeschool.com"
        />
        <ButtonApp
          texto="Ir a Youtube"
          estilo="btn-youtube"
          enlace="https://youtube.com"
        />
      </div>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          marginTop: "30px",
          gap: "10px",
          marginBottom: "30px",
        }}
      >
        {usuarios.map((usuario) => (
          <CardUserApp usuario={usuario} key={usuario.id} />
        ))}
      </div>
    </>
  );
};

export default App;
