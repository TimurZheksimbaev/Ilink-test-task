import React, { useState, useEffect } from 'react';
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, CartesianGrid } from 'recharts';
import './Chart.css';
import arrowIcon from '../assets/arrow.svg';
import heartIcon from '../assets/heart.svg';
import settingsIcon from '../assets/settings.svg';

const Chart = () => {
  const [chartData, setChartData] = useState([]);
  const [activeInterval, setActiveInterval] = useState('1M');
  const [currentPrice, setCurrentPrice] = useState(15069.12);
  const [priceChange, setPriceChange] = useState(2.3);

  useEffect(() => {
    const generateData = () => {
      const data = [];
      let price = 14000;
      const startTime = new Date();
      startTime.setHours(10, 0, 0, 0);

      for (let i = 0; i < 50; i++) {
        const jump = (Math.random() - 0.5) * 3000;
        price += jump;
        const wave = Math.sin(i / 4) * 800;
        const finalPrice = Math.max(12000, Math.min(16000, price + wave));

        const time = new Date(startTime.getTime() + i * 15 * 60 * 1000);
        const timeStr = time.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });

        data.push({
          time: timeStr,
          price: Math.round(finalPrice * 100) / 100,
          timestamp: i
        });
      }

      // Устанавливаем начальную цену
      const lastPrice = data[data.length - 1].price;
      const firstPrice = data[0].price;
      setCurrentPrice(lastPrice);
      setPriceChange(((lastPrice - firstPrice) / firstPrice) * 100);

      return data;
    };

    setChartData(generateData());

    const interval = setInterval(() => {
      setChartData(prevData => {
        const newData = [...prevData];
        const firstPrice = newData[0].price;
        newData.shift();
        const lastPrice = newData[newData.length - 1].price;
        const lastTime = newData[newData.length - 1].time;

        const [hours, minutes] = lastTime.split(':').map(Number);
        const newDate = new Date();
        newDate.setHours(hours, minutes + 15, 0, 0);
        const newTimeStr = newDate.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });

        const jump = (Math.random() - 0.5) * 2400;
        const newPrice = Math.max(12000, Math.min(16000, lastPrice + jump));

        newData.push({
          time: newTimeStr,
          price: Math.round(newPrice * 100) / 100,
          timestamp: newData[newData.length - 1].timestamp + 1
        });

        setCurrentPrice(newPrice);
        setPriceChange(((newPrice - firstPrice) / firstPrice) * 100);

        return newData;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const intervals = ['15S', '1M', '1H', '1D'];

  return (
    <div className="chart-container">
      <div className="chart-header">
        <div className='chart-header-left'>
          <div className="current-price">{currentPrice.toFixed(2)}</div>
          <div className={`price-change ${priceChange >= 0 ? 'positive' : 'negative'}`}>
            {priceChange >= 0 ? '+' : ''}{priceChange.toFixed(1)}%
          </div>
        </div>

        <div className='chart-header-icons'>
          <div className='chart-header-icon-item'>
            <img src={heartIcon} alt="heart" width={20} height={20} />
          </div>
          <div className='chart-header-icon-item'>
            <img src={settingsIcon} alt="settings" width={20} height={20} />
          </div>
        </div>
      </div>

      <div className="chart-wrapper">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 10, right: 35, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" />
            <XAxis
              dataKey="time"
              tick={{ fill: 'rgba(255, 255, 255, 0.6)', fontSize: 10 }}
              axisLine={{ stroke: 'rgba(255, 255, 255, 0.1)' }}
              tickLine={false}
              interval="preserveStartEnd"
              minTickGap={50}
            />
            <YAxis
              orientation="right"
              tick={{ fill: 'rgba(255, 255, 255, 0.6)', fontSize: 10 }}
              axisLine={{ stroke: 'rgba(255, 255, 255, 0.1)' }}
              tickLine={false}
              domain={['dataMin - 200', 'dataMax + 200']}
              tickFormatter={(value) => value.toFixed(0)}
            />
            <Line
              type="monotone"
              dataKey="price"
              stroke="#F59E0B"
              strokeWidth={2}
              dot={false}
              animationDuration={300}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-controls">
        <div className="time-intervals">
          {intervals.map(interval => (
            <button
              key={interval}
              className={`interval-btn ${activeInterval === interval ? 'active' : ''}`}
              onClick={() => setActiveInterval(interval)}
            >
              {interval}
            </button>
          ))}
        </div>

        <div className="pagination-dots">
          <span className="dot active"></span>
          <span className="dot"></span>
          <span className="dot"></span>
          <span className="dot"></span>
          <span className="dot"></span>
        </div>
      </div>

      <div className="trading-section">
        <div className="trading-section-header">
          <p>Position Details</p>
          <div className="trading-info">
            <div className="info-badge">Margin $10</div>
            <div className="info-badge">Leverage 10x</div>
            <img src={arrowIcon} alt="info" width={20} height={20} />
          </div>
        </div>

        <div className="trading-buttons">
          <button className="trading-btn long-btn">Long</button>
          <button className="trading-btn short-btn">Short</button>
        </div>
      </div>
    </div>
  );
};

export default Chart;
