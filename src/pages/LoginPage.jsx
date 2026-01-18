import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { TextInput, PasswordInput, Button, Paper, Title, Text, Container, Alert } from '@mantine/core';
import { IconAlertCircle } from '@tabler/icons-react';

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await login(email, password);

    if (!result.success) {
      setError(result.error);
    }

    setLoading(false);
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }}>
      <Container size={420}>
        <Paper shadow="xl" p={30} radius="md">
          <Title order={2} ta="center" mb={8}>
            Bem-vindo de volta
          </Title>
          <Text c="dimmed" size="sm" ta="center" mb={24}>
            Entre com sua conta para continuar
          </Text>

          {error && (
            <Alert icon={<IconAlertCircle size={16} />} color="red" mb={16}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            <TextInput
              label="Email"
              placeholder="seu@email.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              mb={16}
              disabled={loading}
            />

            <PasswordInput
              label="Senha"
              placeholder="Sua senha"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              mb={24}
              disabled={loading}
            />

            <Button 
              type="submit" 
              fullWidth 
              size="md"
              loading={loading}
            >
              Entrar
            </Button>
          </form>

          <Text ta="center" mt={20} size="sm">
            Não tem uma conta?{' '}
            <Link to="/register" style={{ color: '#667eea', fontWeight: 600 }}>
              Criar conta
            </Link>
          </Text>
        </Paper>
      </Container>
    </div>
  );
}
