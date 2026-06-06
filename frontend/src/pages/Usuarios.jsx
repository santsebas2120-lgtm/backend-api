import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);

  const obtenerUsuarios = async () => {
    try {
      // 🔐 Obtener token guardado en el navegador
      const token = localStorage.getItem("token");

      // ⚠️ Si no hay token, no continuar
      if (!token) {
        alert("No hay token, inicia sesión nuevamente");
        return;
      }

      // 📡 Petición al backend con token
      const res = await api.get("/usuarios", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // 📋 Guardar usuarios en estado
      setUsuarios(res.data);

    } catch (error) {
      console.log(error);
      alert("Error al obtener usuarios");
    }
  };

  useEffect(() => {
    obtenerUsuarios();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Lista de Usuarios</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Email</th>
            <th>Fecha</th>
          </tr>
        </thead>

        <tbody>
          {usuarios.length > 0 ? (
            usuarios.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.nombre}</td>
                <td>{u.email}</td>
                <td>{u.created_at}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">No hay usuarios</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}