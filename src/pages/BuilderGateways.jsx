import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API_BASE_URL from '../config/api';
import {
  AppShell,
  Container,
  Stack,
  Group,
  Button,
  Text,
  Title,
  Card,
  Badge,
  ActionIcon,
  TextInput,
  Select,
  Modal,
  Alert,
  Paper,
  Grid,
  Divider,
  PasswordInput,
  Loader,
  Center,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { notifications } from '@mantine/notifications';
import {
  IconChevronLeft,
  IconCreditCard,
  IconCheck,
  IconAlertCircle,
  IconTrash,
  IconPlayerPlay,
  IconPlugConnected,
  IconPlugOff,
  IconShieldCheck,
} from '@tabler/icons-react';

export default function BuilderGateways() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [gateways, setGateways] = useState([]);
  const [modalOpened, { open: openModal, close: closeModal }] = useDisclosure(false);
  const [currentGateway, setCurrentGateway] = useState(null);
  const [formData, setFormData] = useState({
    secretKey: '',
    productKey: '',
    environment: 'production'
  });
  const [saving, setSaving] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState(null);

  useEffect(() => {
    loadGateways();
  }, []);

  const loadGateways = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/gateways`);
      const data = await response.json();
      
      if (data.success) {
        setGateways(data.gateways || []);
      }
    } catch (error) {
      notifications.show({
        title: 'Erro',
        message: 'Não foi possível carregar os gateways',
        color: 'red',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleOpenConfig = async (gateway) => {
    setCurrentGateway(gateway);
    setTestResult(null);
    
    if (gateway.status !== 'not-integrated' && gateway.config) {
      setFormData({
        secretKey: '',
        productKey: gateway.config.productKey || '',
        environment: gateway.config.environment || 'production'
      });
    } else {
      setFormData({
        secretKey: '',
        productKey: '',
        environment: 'production'
      });
    }
    
    openModal();
  };

  const handleSave = async () => {
    if (!formData.secretKey || !formData.productKey) {
      notifications.show({
        title: 'Campos obrigatórios',
        message: 'Preencha a Secret Key e Product Hash',
        color: 'orange',
      });
      return;
    }

    setSaving(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/gateways/${currentGateway.id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        notifications.show({
          title: 'Sucesso',
          message: 'Gateway configurado com sucesso',
          color: 'green',
          icon: <IconCheck size={18} />,
        });
        closeModal();
        loadGateways();
      } else {
        notifications.show({
          title: 'Erro',
          message: data.message || 'Não foi possível salvar a configuração',
          color: 'red',
        });
      }
    } catch (error) {
      notifications.show({
        title: 'Erro',
        message: 'Não foi possível salvar a configuração',
        color: 'red',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleTest = async () => {
    if (!formData.secretKey || !formData.productKey) {
      notifications.show({
        title: 'Campos obrigatórios',
        message: 'Preencha a Secret Key e Product Hash para testar',
        color: 'orange',
      });
      return;
    }

    setTesting(true);
    setTestResult(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/gateways/${currentGateway.id}/test`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          secretKey: formData.secretKey,
          productKey: formData.productKey
        }),
      });

      const data = await response.json();
      setTestResult(data);

      if (data.success) {
        notifications.show({
          title: 'Teste concluído',
          message: data.message,
          color: 'green',
          icon: <IconCheck size={18} />,
        });
      } else {
        notifications.show({
          title: 'Teste falhou',
          message: data.message,
          color: 'red',
          icon: <IconAlertCircle size={18} />,
        });
      }
    } catch (error) {
      notifications.show({
        title: 'Erro',
        message: 'Não foi possível executar o teste',
        color: 'red',
      });
    } finally {
      setTesting(false);
    }
  };

  const handleDisconnect = async (gatewayId) => {
    if (!confirm('Tem certeza que deseja desconectar este gateway? Os checkouts não poderão processar pagamentos até que você reconecte.')) return;

    try {
      const response = await fetch(`${API_BASE_URL}/api/gateways/${gatewayId}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (data.success) {
        notifications.show({
          title: 'Sucesso',
          message: 'Gateway desconectado',
          color: 'green',
        });
        loadGateways();
      }
    } catch (error) {
      notifications.show({
        title: 'Erro',
        message: 'Não foi possível desconectar o gateway',
        color: 'red',
      });
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      'not-integrated': { label: 'Não integrado', color: 'gray' },
      'active': { label: 'Ativo', color: 'green' },
      'inactive': { label: 'Inativo', color: 'orange' },
    };
    return badges[status] || badges['not-integrated'];
  };

  if (loading) {
    return (
      <Container size="xl" p="xl">
        <Center py={100}>
          <Stack align="center" gap="md">
            <Loader size="lg" />
            <Text c="dimmed">Carregando gateways...</Text>
          </Stack>
        </Center>
      </Container>
    );
  }

  return (
    <AppShell padding={0}>
      <AppShell.Main style={{ background: '#F8F9FA' }}>
        <Container size="xl" p="xl">
          <Stack gap="xl">
            <Group justify="space-between">
              <Group>
                <ActionIcon variant="subtle" onClick={() => navigate('/builder')} size="lg">
                  <IconChevronLeft size={20} />
                </ActionIcon>
                <div>
                  <Title order={2}>Gateways de Pagamento</Title>
                  <Text size="sm" c="dimmed">
                    Configure suas credenciais para processar pagamentos
                  </Text>
                </div>
              </Group>
            </Group>

            <Alert color="blue" icon={<IconShieldCheck size={18} />}>
              <Text size="sm">
                Suas credenciais são armazenadas de forma segura e nunca são expostas no checkout público.
              </Text>
            </Alert>

            <Grid>
              {gateways.map((gateway) => {
                const statusBadge = getStatusBadge(gateway.status);
                const isActive = gateway.status === 'active';

                return (
                  <Grid.Col key={gateway.id} span={{ base: 12, sm: 6, md: 4 }}>
                    <Card shadow="sm" padding="lg" radius="md" withBorder h="100%">
                      <Stack gap="md" justify="space-between" h="100%">
                        <div>
                          <Group justify="space-between" mb="md">
                            <Group>
                              <div
                                style={{
                                  width: '48px',
                                  height: '48px',
                                  borderRadius: '12px',
                                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  color: 'white',
                                }}
                              >
                                <IconCreditCard size={24} />
                              </div>
                              <div>
                                <Text fw={600} size="lg">
                                  {gateway.name}
                                </Text>
                                <Badge size="sm" color={statusBadge.color} variant="light">
                                  {statusBadge.label}
                                </Badge>
                              </div>
                            </Group>
                          </Group>

                          <Text size="sm" c="dimmed" mb="md">
                            {gateway.description}
                          </Text>

                          {isActive && gateway.config && (
                            <Paper p="sm" withBorder bg="gray.0" mb="md">
                              <Stack gap="xs">
                                <Group gap="xs">
                                  <Text size="xs" fw={500} c="dimmed">Ambiente:</Text>
                                  <Badge size="xs" variant="dot">
                                    {gateway.config.environment === 'production' ? 'Produção' : 'Sandbox'}
                                  </Badge>
                                </Group>
                                {gateway.lastTestedAt && (
                                  <Group gap="xs">
                                    <IconCheck size={14} color="green" />
                                    <Text size="xs" c="dimmed">
                                      Testado {new Date(gateway.lastTestedAt).toLocaleDateString('pt-BR')}
                                    </Text>
                                  </Group>
                                )}
                              </Stack>
                            </Paper>
                          )}
                        </div>

                        <Stack gap="xs">
                          {isActive ? (
                            <>
                              <Button
                                fullWidth
                                variant="light"
                                leftSection={<IconPlugConnected size={16} />}
                                onClick={() => handleOpenConfig(gateway)}
                              >
                                Editar configuração
                              </Button>
                              <Button
                                fullWidth
                                variant="subtle"
                                color="red"
                                leftSection={<IconPlugOff size={16} />}
                                onClick={() => handleDisconnect(gateway.id)}
                              >
                                Desconectar
                              </Button>
                            </>
                          ) : (
                            <Button
                              fullWidth
                              leftSection={<IconPlugConnected size={16} />}
                              onClick={() => handleOpenConfig(gateway)}
                            >
                              Integrar gateway
                            </Button>
                          )}
                        </Stack>
                      </Stack>
                    </Card>
                  </Grid.Col>
                );
              })}
            </Grid>

            <Divider my="md" />

            <Paper p="lg" withBorder>
              <Stack gap="sm">
                <Group>
                  <IconCreditCard size={20} />
                  <Text fw={600}>Mais gateways em breve</Text>
                </Group>
                <Text size="sm" c="dimmed">
                  Estamos trabalhando para adicionar suporte a Stripe, Mercado Pago e outros gateways populares.
                </Text>
              </Stack>
            </Paper>
          </Stack>
        </Container>

        <Modal
          opened={modalOpened}
          onClose={closeModal}
          title={
            <Group>
              <IconCreditCard size={20} />
              <Text fw={600} size="lg">
                Configurar {currentGateway?.name}
              </Text>
            </Group>
          }
          size="lg"
        >
          {currentGateway && (
            <Stack gap="lg">
              <Alert color="blue" icon={<IconShieldCheck size={16} />}>
                <Text size="sm">
                  Suas credenciais são criptografadas e armazenadas com segurança. A Secret Key nunca será exibida novamente após salvar.
                </Text>
              </Alert>

              <PasswordInput
                label="Secret Key"
                placeholder="sk_live_..."
                description="Chave secreta fornecida pelo gateway"
                value={formData.secretKey}
                onChange={(e) => setFormData({ ...formData, secretKey: e.target.value })}
                required
                leftSection={<IconShieldCheck size={16} />}
              />

              <TextInput
                label="Product Hash"
                placeholder="prod_abc123xyz789"
                description="Hash do produto fornecido pelo Paradise Pay"
                value={formData.productKey}
                onChange={(e) => setFormData({ ...formData, productKey: e.target.value })}
                required
              />

              <Select
                label="Ambiente"
                value={formData.environment}
                onChange={(value) => setFormData({ ...formData, environment: value })}
                data={[
                  { value: 'production', label: 'Produção' },
                  { value: 'sandbox', label: 'Sandbox (Testes)' },
                ]}
              />

              {testResult && (
                <Alert
                  color={testResult.success ? 'green' : 'red'}
                  icon={testResult.success ? <IconCheck size={16} /> : <IconAlertCircle size={16} />}
                >
                  <Text size="sm" fw={500}>
                    {testResult.message}
                  </Text>
                  {testResult.details && (
                    <Text size="xs" c="dimmed" mt="xs">
                      {JSON.stringify(testResult.details, null, 2)}
                    </Text>
                  )}
                </Alert>
              )}

              <Divider />

              <Group justify="space-between">
                <Button
                  variant="light"
                  leftSection={<IconPlayerPlay size={16} />}
                  onClick={handleTest}
                  loading={testing}
                >
                  Testar conexão
                </Button>

                <Group>
                  <Button variant="subtle" onClick={closeModal}>
                    Cancelar
                  </Button>
                  <Button
                    onClick={handleSave}
                    loading={saving}
                    leftSection={<IconCheck size={16} />}
                  >
                    Salvar configuração
                  </Button>
                </Group>
              </Group>
            </Stack>
          )}
        </Modal>
      </AppShell.Main>
    </AppShell>
  );
}
