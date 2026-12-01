const ButtonApp = (props) => {
  const { texto, estilo, enlace } = props;

  return (
    <a
      href={enlace}
      target="_blank"
      style={{
        borderRadius: "10px",
        padding: "5px 10px",
        fontSize: "20px",
      }}
      className={`btn ${estilo}`}
    >
      {texto}
    </a>
  );
};

export default ButtonApp;
