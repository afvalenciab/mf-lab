import { Link, useParams } from "react-router";

function List() {
  return (
    <ul>
      {["101", "102", "123"].map((id) => (
        <li key={id}>
          <Link to={`/${id}`}>Transacción {id}</Link>
        </li>
      ))}
    </ul>
  );
}

function Detail() {
  const { id } = useParams();
  return (
    <div>
      <h3>Detalle {id}</h3>
      <Link to="edit">Editar</Link> · <Link to="/">Volver</Link>
    </div>
  );
}

function Edit() {
  const { id } = useParams();
  return (
    <div>
      <h3>Editando {id}</h3>
      <Link to={`/${id}`}>Cancelar</Link>
    </div>
  );
}

export const routes = [
  { path: "/", element: <List /> },
  { path: "/:id", element: <Detail /> },
  { path: "/:id/edit", element: <Edit /> },
  { path: "*", element: <p>404 dentro de Transactions</p> },
];
