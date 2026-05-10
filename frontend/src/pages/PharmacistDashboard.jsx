import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Package, Plus, Minus, AlertCircle } from 'lucide-react';

const PharmacistDashboard = () => {
  const { user } = useContext(AuthContext);
  const [inventory, setInventory] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newMedicine, setNewMedicine] = useState({
    name: '', category: '', stock: 0, price: 0, expiryDate: '', unit: 'Tablet'
  });

  useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.get('/api/medicines', config);
      setInventory(data);
    } catch (error) {
      console.error('Error fetching inventory', error);
    }
  };

  const handleAddMedicine = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.post('/api/medicines', newMedicine, config);
      setShowAddForm(false);
      fetchInventory();
      alert('Medicine added to inventory!');
    } catch (error) {
      alert('Error adding medicine');
    }
  };

  const updateStock = async (id, action) => {
    const quantity = prompt(`Enter quantity to ${action}:`);
    if (!quantity || isNaN(quantity)) return;

    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.put(`/api/medicines/${id}/stock`, { quantity, action }, config);
      fetchInventory();
    } catch (error) {
      alert(error.response?.data?.message || 'Error updating stock');
    }
  };

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <div className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2>Pharmacy Management</h2>
          <p className="text-light">Inventory and Stock Control</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAddForm(!showAddForm)}>
          <Plus size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
          Add Medicine
        </button>
      </div>

      {showAddForm && (
        <div className="card" style={{ marginBottom: '30px' }}>
          <h3>Add New Medicine</h3>
          <form onSubmit={handleAddMedicine} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '20px' }}>
            <div className="form-group">
              <label>Medicine Name</label>
              <input type="text" value={newMedicine.name} onChange={(e) => setNewMedicine({...newMedicine, name: e.target.value})} required />
            </div>
            <div className="form-group">
              <label>Category</label>
              <input type="text" value={newMedicine.category} onChange={(e) => setNewMedicine({...newMedicine, category: e.target.value})} required />
            </div>
            <div className="form-group">
              <label>Stock</label>
              <input type="number" value={newMedicine.stock} onChange={(e) => setNewMedicine({...newMedicine, stock: e.target.value})} required />
            </div>
            <div className="form-group">
              <label>Price</label>
              <input type="number" step="0.01" value={newMedicine.price} onChange={(e) => setNewMedicine({...newMedicine, price: e.target.value})} required />
            </div>
            <div className="form-group">
              <label>Expiry Date</label>
              <input type="date" value={newMedicine.expiryDate} onChange={(e) => setNewMedicine({...newMedicine, expiryDate: e.target.value})} required />
            </div>
            <button type="submit" className="btn btn-secondary" style={{ alignSelf: 'end', marginBottom: '20px' }}>Save Medicine</button>
          </form>
        </div>
      )}

      <div className="card">
        <h3 style={{ marginBottom: '20px' }}>Current Inventory</h3>
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Medicine Name</th>
                <th>Category</th>
                <th>Stock</th>
                <th>Price</th>
                <th>Expiry</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map(med => (
                <tr key={med._id}>
                  <td>{med.name}</td>
                  <td>{med.category}</td>
                  <td>{med.stock} {med.unit}s</td>
                  <td>${med.price.toFixed(2)}</td>
                  <td>{new Date(med.expiryDate).toLocaleDateString()}</td>
                  <td>
                    {med.stock <= med.minStockLevel ? (
                      <span className="badge badge-danger">Low Stock</span>
                    ) : (
                      <span className="badge badge-success">In Stock</span>
                    )}
                  </td>
                  <td style={{ display: 'flex', gap: '5px' }}>
                    <button className="btn btn-outline btn-sm" onClick={() => updateStock(med._id, 'add')} title="Add Stock">
                      <Plus size={14} />
                    </button>
                    <button className="btn btn-outline btn-sm" onClick={() => updateStock(med._id, 'subtract')} title="Remove Stock">
                      <Minus size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PharmacistDashboard;
