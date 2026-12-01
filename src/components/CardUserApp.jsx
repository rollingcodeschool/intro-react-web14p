const CardUserApp = (props) => {
  const { usuario } = props;

  return (
    <article className="user-card">
      <header>
        <img
          className="user-card__avatar"
          src={usuario.avatar}
          alt={usuario.first_name + " " + usuario.last_name}
        />
      </header>
      <section>
        <p className="user-card__name">
          {usuario.first_name + " " + usuario.last_name}
        </p>
        <p className="user-card__email">{usuario.email}</p>
      </section>
    </article>
  );
};

export default CardUserApp;
