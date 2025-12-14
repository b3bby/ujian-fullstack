import { useState, useEffect } from "react";
import axios from "axios";
import {Link} from "react-router-dom";

const UserList = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    getUsers();
  }, []);

  const getUsers = async () => {
    const response = await axios.get("http://localhost:5000/users");
    setUsers(response.data);
  };

  const deleteUser = async (id) =>{
    try {
      await axios.delete(`http://localhost:5000/users/${id}`);
      getUsers();
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <section className="section">
      <div className="container">
        <div className="columns is-centered">
          <div className="column is-8">
            <Link to ={`add`} className="button is-success">Add New</Link>
            <div className="card">
              <header className="card-header">
                <p className="card-header-title">
                  Daftar Anggota Perpustakaan
                </p>
              </header>
              <div className="card-content">
                <table className="table is-striped is-hoverable is-fullwidth">
                  <thead>
                    <tr>
                      <th>No</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Gender</th>
                      <th className="has-text-centered">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="has-text-centered">
                          Data belum tersedia
                        </td>
                      </tr>
                    ) : (
                      users.map((user, index) => (
                        <tr key={user.id}>
                          <td>{index + 1}</td>
                          <td>{user.name}</td>
                          <td>{user.email}</td>
                          <td>{user.gender}</td>
                          <td className="has-text-centered">
                            <div className="buttons is-centered">
                              <Link to={`edit/${user.id}`} className="button is-small is-info is-light">
                                Edit
                              </Link>
                              <button onClick={()=> deleteUser(user.id)} className="button is-small is-danger is-light">
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UserList;
