import React, { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    status: ""
  });

  const [dataList, setDataList] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setDataList([...dataList, formData]);

    setFormData({
      id: "",
      name: "",
      status: ""
    });
  };

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h2>Invoice Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="id"
          placeholder="Enter ID"
          value={formData.id}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="text"
          name="status"
          placeholder="Enter Status"
          value={formData.status}
          onChange={handleChange}
        />
        <br /><br />

        <button type="submit">Add</button>
      </form>

      <h3>Submitted Data</h3>

      <table border="1" align="center">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {dataList.map((item, index) => (
            <tr key={index}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
