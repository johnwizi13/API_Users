import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './components/Login';
import UserList from './components/UserList';

function AppContent() {
  const { isAuthenticated } = useAuth();

  return isAuthenticated ? <UserList /> : <Login />;
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
