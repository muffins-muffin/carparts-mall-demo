import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as adminApi from '../../api/adminApi';
import { formatPrice } from '../../utils/format';
import { STATUS_LABEL, ORDER_STATUSES } from '../../utils/orderStatus';
import Spinner from '../../components/common/Spinner';
import ErrorMessage from '../../components/common/ErrorMessage';

export default function AdminOrderList() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = () => {
    setLoading(true);
    adminApi
      .listAllOrders()
      .then((data) => setOrders(data.orders))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleStatusChange = async (id, status) => {
    try {
      await adminApi.updateOrderStatus(id, status);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="page">
      <h1>주문 관리</h1>
      <ErrorMessage message={error} />
      <table className="admin-table">
        <thead>
          <tr>
            <th>주문번호</th><th>고객</th><th>금액</th><th>상태</th><th>주문일</th><th></th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td><Link to={`/orders/${order.id}`}>#{order.id}</Link></td>
              <td>{order.user?.name} ({order.user?.email})</td>
              <td>{formatPrice(order.totalAmount)}</td>
              <td>
                <select value={order.status} onChange={(e) => handleStatusChange(order.id, e.target.value)}>
                  {ORDER_STATUSES.map((s) => (
                    <option key={s} value={s}>{STATUS_LABEL[s]}</option>
                  ))}
                </select>
              </td>
              <td>{new Date(order.createdAt).toLocaleDateString('ko-KR')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
