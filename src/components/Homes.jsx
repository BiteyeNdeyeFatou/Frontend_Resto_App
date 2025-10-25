import React from 'react';
import {  
  BsFillArchiveFill, 
  BsFillGrid3X3GapFill,
  BsPeopleFill,  
  BsFillBellFill 
} from "react-icons/bs";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';

function Homes() {

  const data = [
    { name: 'Lundi', uv: 4000, pv: 2400, amt: 2400 },
    { name: 'Mardi', uv: 3500, pv: 1398, amt: 2210 },
    { name: 'Mercredi', uv: 3000, pv: 9800, amt: 2290 },
    { name: 'Jeudi', uv: 3580, pv: 3908, amt: 2000 },
    { name: 'Vendredi', uv: 2000, pv: 4800, amt: 2181 },
    { name: 'Samedi', uv: 1500, pv: 3800, amt: 2500 },
    { name: 'Dimanche', uv: 500, pv: 4300, amt: 2100 },
  ];

  return (
    <main className='main-container'>
      <div className='main-tilte'>
        <h3>DASHBOARD</h3>
      </div>

      <div className='main-cards'>
        <div className='card'>
          <div className='card-inner'>
            <h3>PRODUCTS</h3>
            <BsFillArchiveFill className='card_icon'/>
          </div>
          <h1>50</h1>
        </div>
        <div className='card'>
          <div className='card-inner'>
            <h3>CATEGORIES</h3>
            <BsFillGrid3X3GapFill className='card_icon'/>
          </div>
          <h1>20</h1>
        </div>
        <div className='card'>
          <div className='card-inner'>
            <h3>CUSTOMERS</h3>
            <BsPeopleFill className='card_icon'/>
          </div>
          <h1>33</h1>
        </div>
        <div className='card'>
          <div className='card-inner'>
            <h3>ALERTS</h3>
            <BsFillBellFill className='card_icon'/>
          </div>
          <h1>15</h1>
        </div>
      </div>
      <h2>Evolution des ventes dans la semaine</h2>

      {/* ✅ Zone du graphique corrigée */}
      <div className='charts'>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart
            data={data}
            margin={{
              top: 20,
              right: 30,
              left: 0,
              bottom: 0,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Area type="monotone" dataKey="uv" stroke="#8884d8" fill="#8884d8" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <section className="recent-activity">
        <h3>Activité récente</h3>
        <table>
          <thead>
            <tr>
              <th>Client</th>
              <th>Commande</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Jonh</td>
              <td>Burger</td>
              <td>07/10/2025</td>
              <td><span className="status status-success">Validée</span></td>
            </tr>
            <tr>
              <td>Fatou Ndiaye</td>
              <td>Pizza 4 Fromages</td>
              <td>07/10/2025</td>
              <td><span className="status status-pending">En attente</span></td>
            </tr>
            <tr>
              <td>Moussa Ba</td>
              <td>Tacos XL</td>
              <td>06/10/2025</td>
              <td><span className="status status-cancel">Annulée</span></td>
            </tr>
          </tbody>
        </table>
      </section>
    </main>
  );
}

export default Homes;
