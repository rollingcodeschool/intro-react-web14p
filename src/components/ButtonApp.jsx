const ButtonApp = (props) => {
  const { texto, estilo } = props;

  return (
    <button
      style={{
        borderRadius: "10px",
        padding: "5px 10px",
        fontSize: "20px",
      }}
      className={`btn ${estilo}`}
    >
      {texto}
    </button>
  );
};

export default ButtonApp;
