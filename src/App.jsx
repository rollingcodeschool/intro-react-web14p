import ButtonApp from "./components/ButtonApp";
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
      <div
        style={{
          display: "flex",
          gap: "10px",
          justifyContent: "center",
          marginTop: "10px",
        }}
      >
        <ButtonApp texto="Google Page" estilo="btn-google" />
        <ButtonApp texto="Ir a Rolling" estilo="btn-rolling" />
        <ButtonApp texto="Ir a Youtube" estilo="btn-youtube" />

        {/* <button
          style={{
            borderRadius: "10px",
            padding: "5px 10px",
            fontSize: "20px",
          }}
          className="btn btn-google"
        >
          Ir a Google
        </button> */}
      </div>
    </>
  );
};

export default App;
