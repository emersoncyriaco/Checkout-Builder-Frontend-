import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { TextInput, PasswordInput, Button, Paper, Title, Text, Container, Alert } from '@mantine/core';
import { IconAlertCircle } from '@tabler/icons-react';

export default function RegisterPage() {
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('As senhas não coincidem');
      return;
    }

    if (password.length < 6) {
      setError('A senha deve ter no mínimo 6 caracteres');
      return;
    }

    setLoading(true);

    const result = await register(email, password, name);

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
            Criar conta
          </Title>
          <Text c="dimmed" size="sm" ta="center" mb={24}>
            Comece a criar seus checkouts agora
          </Text>

          {error && (
            <Alert icon={<IconAlertCircle size={16} />} color="red" mb={16}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            <TextInput
              label="Nome"
              placeholder="Seu nome"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              mb={16}
              disabled={loading}
            />

            <TextInput
              label="Email"
              placeholder="seu@email.com"
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              mb={16}
              disabled={loading}
            />

            <PasswordInput
              label="Senha"
              placeholder="Mínimo 6 caracteres"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              mb={16}
              disabled={loading}
            />

            <PasswordInput
              label="Confirmar Senha"
              placeholder="Digite a senha novamente"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              mb={24}
              disabled={loading}
            />

            <Button 
              type="submit" 
              fullWidth 
              size="md"
              loading={loading}
            >
              Criar Conta
            </Button>
          </form>

          <Text ta="center" mt={20} size="sm">
            Já tem uma conta?{' '}
            <Link to="/login" style={{ color: '#667eea', fontWeight: 600 }}>
              Fazer login
            </Link>
          </Text>
        </Paper>
      </Container>
    </div>
  );
}
