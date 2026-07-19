import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  return (
    <div className="page">
      <h1>관리자 대시보드</h1>
      <ul className="admin-menu">
        <li><Link to="/admin/products">상품 관리</Link></li>
        <li><Link to="/admin/orders">주문 관리</Link></li>
      </ul>
    </div>
  );
}
