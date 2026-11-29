import { Route, Routes } from 'react-router-dom';
import { PublicOnly, RequireRole } from './routes/guards';
import PublicLayout from './components/layout/PublicLayout';
import DashboardLayout from './components/layout/DashboardLayout';

import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Events from './pages/Events';
import { Forbidden, NotFound } from './pages/StatusPages';

import VolunteerDashboard from './pages/volunteer/VolunteerDashboard';
import Profile from './pages/volunteer/Profile';
import VolunteerAttendance from './pages/volunteer/Attendance';
import History from './pages/volunteer/History';

import AdminDashboard from './pages/admin/AdminDashboard';
import ManageEvents from './pages/admin/ManageEvents';
import Volunteers from './pages/admin/Volunteers';
import AdminAttendance from './pages/admin/AdminAttendance';
import Reports from './pages/admin/Reports';
import Announcements from './pages/admin/Announcements';

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<Landing />} />
        <Route path="events" element={<Events />} />
        <Route path="forbidden" element={<Forbidden />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route element={<PublicOnly />}>
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
      </Route>

      {/* Volunteer area. UI-level guard only; the API enforces roles. */}
      <Route element={<RequireRole role="volunteer" />}>
        <Route path="volunteer" element={<DashboardLayout role="volunteer" />}>
          <Route index element={<VolunteerDashboard />} />
          <Route path="events" element={<Events embedded />} />
          <Route path="attendance" element={<VolunteerAttendance />} />
          <Route path="history" element={<History />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Route>

      {/* Admin area. UI-level guard only; the API enforces roles. */}
      <Route element={<RequireRole role="admin" />}>
        <Route path="admin" element={<DashboardLayout role="admin" />}>
          <Route index element={<AdminDashboard />} />
          <Route path="events" element={<ManageEvents />} />
          <Route path="volunteers" element={<Volunteers />} />
          <Route path="attendance" element={<AdminAttendance />} />
          <Route path="reports" element={<Reports />} />
          <Route path="announcements" element={<Announcements />} />
        </Route>
      </Route>
    </Routes>
  );
}
